# BREW TIME ☕

### Your Coffee Companion

**BREW TIME** adalah platform web eksplorasi kopi yang dikembangkan sebagai proyek penerapan konsep **Matematika Diskrit**. Platform ini membantu pengguna mengenal kopi, mempelajari metode penyeduhan, menjelajahi asal kopi, serta menemukan kedai kopi di sekitar lokasi pengguna.

## 📌 Tentang Proyek

BREW TIME menggabungkan teknologi web modern dengan penerapan konsep Matematika Diskrit dalam sebuah platform eksplorasi kopi yang interaktif.

## 📸 Tampilan Aplikasi

### Halaman Utama

![Halaman Utama BREW TIME](docs/screenshots/homepage.png)

## ✨ Fitur Utama

| Fitur | Deskripsi |
|---|---|
| Coffee Explorer | Menjelajahi berbagai jenis kopi dan karakteristik rasanya. |
| Brewing Guide | Mempelajari metode penyeduhan kopi beserta panduan dan kalkulator rasio. |
| Coffee Origins | Mengenal daerah asal dan karakteristik kopi dari berbagai negara. |
| Coffee History | Mempelajari perjalanan sejarah kopi dari masa ke masa. |
| Coffee Map | Menemukan kedai kopi berdasarkan lokasi pengguna. |
| Authentication | Registrasi dan login pengguna. |
| Favorites | Menyimpan kedai kopi favorit. |
| Ratings | Memberikan penilaian terhadap kedai kopi. |
| Shortest Path | Menentukan jalur terpendek menggunakan algoritma Dijkstra. |

## 🛠️ Teknologi yang Digunakan

**Frontend**
- Next.js
- React
- TypeScript
- Tailwind CSS
- Leaflet

**Backend**
- Python
- FastAPI

**Database dan Layanan Eksternal**
- Supabase
- Geoapify
- OpenStreetMap
- OSRM

## 📚 Penerapan Matematika Diskrit

Proyek ini menerapkan beberapa konsep Matematika Diskrit, antara lain:

| Konsep | Implementasi |
|---|---|
| Himpunan | Mengelompokkan dan mengelola data kopi serta kedai kopi. |
| Relasi | Menghubungkan pengguna dengan kedai kopi favorit dan penilaian. |
| Logika Proposisional | Menerapkan operasi AND, OR, NOT, dan XOR. |
| Teori Graf | Merepresentasikan hubungan antar lokasi sebagai graf. |
| Algoritma Dijkstra | Menentukan jalur terpendek berdasarkan bobot jarak. |

## 📁 Struktur Proyek

```text
BREW-TIME/
├── backend/
│   ├── main.py
│   └── tests/
├── frontend/
│   ├── app/
│   ├── components/
│   ├── public/
│   └── package.json
├── docs/
├── tests/
├── .env.example
├── .gitignore
└── README.md
```

## ⚙️ Persyaratan Sistem

Pastikan perangkat telah memiliki:

- Python 3.11 atau lebih baru.
- Node.js 22 LTS atau lebih baru.
- npm.
- Git.
- Akun Supabase.
- API Key Geoapify untuk fitur pencarian kedai kopi.

## 🚀 Instalasi dan Menjalankan Proyek

### 1. Clone Repository

```bash
git clone https://github.com/USERNAME/BREW-TIME.git
cd BREW-TIME
```

### 2. Menjalankan Backend

Buat dan aktifkan virtual environment:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

Instal dependensi:

```powershell
pip install -r backend/requirements.txt
```

Salin konfigurasi lingkungan:

```powershell
Copy-Item .env.example .env
```

Sesuaikan konfigurasi `.env` dengan kredensial layanan yang digunakan.

Jalankan backend:

```powershell
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
```

Backend dapat diakses melalui:

`http://127.0.0.1:8000`

Dokumentasi API:

`http://127.0.0.1:8000/docs`

### 3. Menjalankan Frontend

Buka terminal baru, kemudian masuk ke direktori frontend:

```powershell
cd frontend
```

Instal dependensi:

```powershell
npm.cmd ci
```

Salin konfigurasi lingkungan:

```powershell
Copy-Item .env.example .env.local
```

Sesuaikan konfigurasi Supabase dan URL backend pada `.env.local`.

Jalankan frontend:

```powershell
npm.cmd run dev
```

Website dapat diakses melalui:

`http://localhost:3000`

## 🔐 Konfigurasi Layanan Eksternal

BREW TIME menggunakan beberapa layanan eksternal:

- **Supabase:** autentikasi, database, dan pengelolaan data pengguna.
- **Geoapify:** pencarian informasi kedai kopi berdasarkan lokasi.
- **OpenStreetMap:** penyedia data peta.
- **OSRM:** layanan perhitungan rute perjalanan.

Pastikan seluruh konfigurasi API dan database telah diatur sebelum menjalankan aplikasi.

## 🔒 Keamanan

- Jangan mengunggah file `.env` atau `.env.local` ke repository publik.
- Jangan menyimpan API Key, password, atau token akses secara langsung di dalam source code.
- Gunakan file `.env.example` sebagai contoh konfigurasi.
- Gunakan kredensial masing-masing ketika menjalankan aplikasi.

## 🎓 Tujuan Pengembangan

BREW TIME dikembangkan untuk mengintegrasikan penerapan Matematika Diskrit dengan pengembangan aplikasi web. Melalui proyek ini, konsep-konsep seperti himpunan, relasi, logika proposisional, teori graf, dan algoritma Dijkstra diterapkan dalam sebuah platform yang memiliki kegunaan nyata.

---

**BREW TIME — Your Coffee Companion ☕**
