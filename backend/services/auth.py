
from supabase import create_client

from backend.config.supabase_client import (
    SUPABASE_URL,
    SUPABASE_KEY
)


def create_auth_client():
    """Membuat client khusus untuk satu operasi autentikasi."""
    return create_client(
        SUPABASE_URL,
        SUPABASE_KEY
    )


def register_user(
    email: str,
    password: str,
    display_name: str
):
    client = create_auth_client()

    return client.auth.sign_up({
        "email": email,
        "password": password,
        "options": {
            "data": {
                "display_name": display_name
            }
        }
    })


def login_user(email: str, password: str):
    client = create_auth_client()

    return client.auth.sign_in_with_password({
        "email": email,
        "password": password
    })


def logout_user(access_token: str, refresh_token: str):
    client = create_auth_client()

    client.auth.set_session(
        access_token,
        refresh_token
    )

    client.auth.sign_out({
        "scope": "local"
    })
