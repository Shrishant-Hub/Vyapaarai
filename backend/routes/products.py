
from fastapi import APIRouter, Depends, HTTPException

from services.supabase_service import get_authenticated_supabase

router = APIRouter(
    prefix="/api",
    tags=["Products"],
)


@router.get("/businesses/{business_id}/products")
def get_business_products(
    business_id: str,
    auth=Depends(get_authenticated_supabase),
):
    supabase, user = auth

    try:
        business_result = (
            supabase.table("businesses")
            .select("id, owner_id, name")
            .eq("id", business_id)
            .limit(1)
            .execute()
        )

        businesses = business_result.data or []

        if not businesses or businesses[0]["owner_id"] != user.id:
            raise HTTPException(
                status_code=403,
                detail="You do not have access to this business.",
            )

        business = businesses[0]

        products_result = (
            supabase.table("products")
            .select(
                "id, name, description, price, stock_quantity, "
                "image_url, is_available, category_id"
            )
            .eq("business_id", business_id)
            .order("name")
            .execute()
        )

        products = products_result.data or []

        return {
            "business": business,
            "products": products,
            "count": len(products),
        }

    except HTTPException:
        raise

    except Exception as error:
        print("Product fetch error:", error)
        raise HTTPException(
            status_code=500,
            detail="Unable to fetch products right now.",
        )
