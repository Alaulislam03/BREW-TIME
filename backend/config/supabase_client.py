
import os
from pathlib import Path

from dotenv import load_dotenv
from supabase import create_client, Client


# Membaca file .env dari folder utama project
BASE_DIR = Path(__file__).resolve().parents[2]
load_dotenv(BASE_DIR / ".env")


# Mengambil kredensial Supabase
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")


# Memastikan konfigurasi tersedia
if not SUPABASE_URL or not SUPABASE_KEY:
    raise ValueError(
        "SUPABASE_URL atau SUPABASE_KEY belum dikonfigurasi."
    )


# Membuat Supabase client
supabase: Client = create_client(
    SUPABASE_URL,
    SUPABASE_KEY
)
