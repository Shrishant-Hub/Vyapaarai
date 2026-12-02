
import base64
import binascii
import json

from fastapi import APIRouter, Header, HTTPException

from models.chat_models import ChatRequest, ChatResponse
from services.gemini_service import (
    generate_ai_reply,
    extract_product_update,
)
from services.supabase_service import get_authenticated_supabase

router = APIRouter(
    prefix="/api/chat",
    tags=["AI Chat"]
)


def validate_image(image_bytes: bytes, mime_type: str) -> bool:
    if len(image_bytes) > 5 * 1024 * 1024:
        raise HTTPException(
            status_code=413,
            detail="Image must be smaller than 5 MB."
        )

    if mime_type == "image/jpeg":
        return image_bytes.startswith(b"\xff\xd8\xff")

    if mime_type == "image/png":
        return image_bytes.startswith(b"\x89PNG\r\n\x1a\n")

    if mime_type == "image/webp":
        return (
            len(image_bytes) >= 12
            and image_bytes[:4] == b"RIFF"
            and image_bytes[8:12] == b"WEBP"
        )

    return False


def get_business_context(business_id: str, authorization: str | None):
    supabase, user = get_authenticated_supabase(authorization)

    business_result = (
        supabase.table("businesses")
        .select("id, name, owner_id")
        .eq("id", business_id)
        .limit(1)
        .execute()
    )

    businesses = business_result.data or []

    if not businesses or businesses[0]["owner_id"] != user.id:
        raise HTTPException(
            status_code=403,
            detail="You do not have access to this business."
        )

    products_result = (
        supabase.table("products")
        .select(
            "id, name, description, price, stock_quantity, is_available"
        )
        .eq("business_id", business_id)
        .order("name")
        .execute()
    )

    return supabase, businesses[0], products_result.data or []


def update_existing_product(supabase, business_id: str, products: list, action: dict):
    product_name = str(action["product_name"]).strip()
    normalized_name = product_name.casefold()

    matches = [
        product for product in products
        if product["name"].strip().casefold() == normalized_name
    ]

    if not matches:
        return {
            "success": False,
            "message": f"I couldn't find a product named '{product_name}' in your store."
        }

    if len(matches) > 1:
        return {
            "success": False,
            "message": f"I found multiple products named '{product_name}'. Please use a more specific product name."
        }

    product = matches[0]
    field = action["field"]
    value = action["value"]

    if field == "price":
        if isinstance(value, bool):
            return {"success": False, "message": "Please provide a valid price."}

        try:
            value = float(value)
        except (TypeError, ValueError):
            return {"success": False, "message": "Please provide a valid price."}

        if value < 0 or value > 100000000:
            return {"success": False, "message": "The price must be between ₹0 and ₹10 crore."}

    elif field == "stock_quantity":
        if isinstance(value, bool):
            return {"success": False, "message": "Please provide a whole-number stock quantity."}

        try:
            numeric_value = float(value)
            if not numeric_value.is_integer():
                raise ValueError()
            value = int(numeric_value)
        except (TypeError, ValueError):
            return {"success": False, "message": "Please provide a whole-number stock quantity."}

        if value < 0 or value > 100000000:
            return {"success": False, "message": "Stock quantity must be a non-negative whole number."}

    elif field == "description":
        if not isinstance(value, str) or not value.strip():
            return {"success": False, "message": "Please provide a valid product description."}

        value = value.strip()

        if len(value) > 1000:
            return {"success": False, "message": "The description must be 1000 characters or fewer."}

    else:
        return {"success": False, "message": "That product field cannot be updated."}

    result = (
        supabase.table("products")
        .update({field: value})
        .eq("id", product["id"])
        .eq("business_id", business_id)
        .select("id, name, price, stock_quantity, description")
        .execute()
    )

    updated_products = result.data or []

    if not updated_products:
        raise HTTPException(
            status_code=500,
            detail="The product update could not be confirmed."
        )

    return {
        "success": True,
        "product": updated_products[0],
        "updated_field": field,
    }


@router.post("/message", response_model=ChatResponse)
def chat_message(
    request: ChatRequest,
    authorization: str | None = Header(default=None),
):
    image_bytes = None

    if request.image_base64:
        if not request.image_mime_type:
            raise HTTPException(
                status_code=400,
                detail="Image type is missing."
            )

        try:
            image_bytes = base64.b64decode(
                request.image_base64,
                validate=True
            )
        except (binascii.Error, ValueError):
            raise HTTPException(
                status_code=400,
                detail="The uploaded image data is invalid."
            )

        if not validate_image(image_bytes, request.image_mime_type):
            raise HTTPException(
                status_code=400,
                detail="Invalid or unsupported image. Use JPEG, PNG or WebP."
            )

    if not request.message.strip() and image_bytes is None:
        raise HTTPException(
            status_code=400,
            detail="Please enter a message or attach an image."
        )

    try:
        message = request.message

        if request.business_id:
            supabase, business, products = get_business_context(
                request.business_id,
                authorization,
            )

            # Only attempt product updates for text messages.
            if message.strip() and image_bytes is None:
                action = extract_product_update(message)

                if action.get("action") == "update":
                    result = update_existing_product(
                        supabase,
                        request.business_id,
                        products,
                        action,
                    )

                    if not result["success"]:
                        return ChatResponse(
                            reply=result["message"],
                            language=request.language,
                        )

                    message += (
                        "\n\nSYSTEM CONFIRMATION: The database update "
                        "has succeeded. The updated product record is: "
                        + json.dumps(
                            result["product"],
                            ensure_ascii=False,
                            default=str,
                        )
                        + ". Tell the owner the update is complete. "
                        "Mention the updated value accurately."
                    )

            database_context = {
                "business_name": business["name"],
                "products": products,
            }

            message += (
                "\n\nVERIFIED STORE DATABASE INFORMATION:\n"
                + json.dumps(
                    database_context,
                    ensure_ascii=False,
                    default=str,
                )
                + "\nUse these actual database records to answer store "
                  "questions. Never invent products, prices or stock."
            )

        reply = generate_ai_reply(
            message=message,
            language=request.language,
            history=request.history,
            image_bytes=image_bytes,
            image_mime_type=request.image_mime_type,
        )

        return ChatResponse(
            reply=reply,
            language=request.language,
        )

    except HTTPException:
        raise

    except Exception as error:
        print(f"Chat error: {error}")

        raise HTTPException(
            status_code=502,
            detail="VyapaarAI could not process your request. Please try again."
        )
