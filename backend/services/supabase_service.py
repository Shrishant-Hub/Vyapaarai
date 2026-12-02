
import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import Header, HTTPException
from supabase import create_client

ENV_PATH = Path(__file__).resolve().parents[1] / ".env"
load_dotenv(dotenv_path=ENV_PATH)

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_ANON_KEY = os.getenv("SUPABASE_ANON_KEY")


def get_authenticated_supabase(
    authorization: str | None = Header(default=None),
):
    if not SUPABASE_URL or not SUPABASE_ANON_KEY:
        raise HTTPException(
            status_code=500,
            detail="Supabase backend configuration is missing."
        )

    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=401,
            detail="Please log in first."
        )

    token = authorization.split(" ", 1)[1].strip()

    if not token:
        raise HTTPException(
            status_code=401,
            detail="Invalid login token."
        )

    try:
        client = create_client(SUPABASE_URL, SUPABASE_ANON_KEY)

        user_response = client.auth.get_user(token)
        user = user_response.user

        if not user:
            raise HTTPException(
                status_code=401,
                detail="Invalid user session."
            )

        client.postgrest.auth(token)

        return client, user

    except HTTPException:
        raise

    except Exception as error:
        print("Supabase authentication error:", error)
        raise HTTPException(
            status_code=401,
            detail="Your session is invalid or expired."
        )
