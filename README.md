# BREW TIME
### Your Coffee Companion

BREW TIME adalah platform web eksplorasi kopi yang dikembangkan sebagai proyek Matematika Diskrit.

## Teknologi
- Next.js, React, TypeScript, Tailwind CSS
- Python dan FastAPI
- Supabase
- Leaflet dan OpenStreetMap
- Geoapify dan OSRM

## Fitur
- Coffee Explorer
- Brewing Guide
- Coffee Origins
- Coffee History
- Coffee Map
- User Authentication
- Favorites dan Ratings
- Algoritma Dijkstra
- Implementasi konsep Matematika Diskrit

## Persyaratan
- Python 3.11 atau lebih baru
- Node.js 22 LTS atau lebih baru
- npm
- Akun Supabase
- Geoapify API key untuk pencarian kedai kopi berbasis GPS

## Instalasi Backend

Jalankan dari folder utama proyek:

```powershell
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r backend\requirements.txt
```

Salin `.env.example` menjadi `.env`, kemudian isi kredensial milik sendiri:

```env
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
GEOAPIFY_API_KEY=your_geoapify_key
```

## Instalasi Frontend

Buka terminal kedua:

```powershell
cd frontend
npm ci
```

Salin `frontend\.env.example` menjadi `frontend\.env.local`, lalu isi konfigurasi:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

## Menjalankan Aplikasi

Terminal pertama, dari folder utama:

```powershell
.\.venv\Scripts\Activate.ps1
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
```

Terminal kedua, dari folder `frontend`:

```powershell
npm run dev -- --hostname 127.0.0.1
```

Buka aplikasi:

- Website: http://127.0.0.1:3000
- Backend API Documentation: http://127.0.0.1:8000/docs

## Konfigurasi Layanan Eksternal

Aplikasi membutuhkan konfigurasi Supabase milik pengguna yang menjalankannya.

Pastikan tabel, kebijakan Row Level Security (RLS), dan fungsi RPC yang digunakan aplikasi sudah dibuat di proyek Supabase.

Pencarian kedai kopi berbasis Geoapify membutuhkan API key yang valid.

Jangan membagikan file `.env` atau `.env.local` yang berisi kredensial asli.

## Catatan

Folder `node_modules`, `.next`, dan virtual environment Python tidak disertakan dalam paket pengumpulan. Semua dependensi dapat dipasang kembali mengikuti petunjuk instalasi di atas.
