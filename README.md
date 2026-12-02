# Simple Post App — Technical Test PT Garuda Cyber Indonesia

Aplikasi web manajemen post sederhana dengan autentikasi (Sign Up, Sign In, Sign Out) dan manajemen post (CRUD + pagination).

## Tech Stack

- **Backend**: Laravel 13 (REST API) + Laravel Sanctum (Personal Access Token)
- **Database**: MySQL 8
- **Frontend**: Next.js 16 (App Router, TypeScript)
- **UI**: Tailwind CSS v4 + DaisyUI v5 (tema default)

---

## Prasyarat

- PHP `^8.3` & Composer
- MySQL `8.x` (atau kompatibel)
- Node.js `^20` / `22.x` & npm
- *(Opsional)* Docker & Docker Compose untuk menjalankan seluruh stack sekaligus

---

## Cara Instal & Menjalankan (Manual)

### 1. Backend (`laravel/`)

```bash
cd laravel
composer install
cp .env.example .env
php artisan key:generate
```

Sesuaikan konfigurasi database MySQL pada `laravel/.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=gci_test
DB_USERNAME=root
DB_PASSWORD=
```

Lalu jalankan migration (dan seeder demo opsional):

```bash
php artisan migrate
php artisan db:seed
php artisan serve
```

Backend API akan berjalan di `http://localhost:8000`.

> **Akun & Data Demo (`php artisan db:seed`)**
> Seeder membuat 1 user demo (`email`: `demo@example.com`, `password`: `password`) dan 15 post agar pagination (10 post per halaman) dapat langsung diuji.

### 2. Frontend (`nextjs/`)

Buka terminal baru:

```bash
cd nextjs
npm install
cp .env.example .env.local
```

Pastikan isi `nextjs/.env.local` mengarah ke backend Laravel:

```env
API_URL=http://localhost:8000/api
```

Jalankan server development:

```bash
npm run dev
```

Frontend akan berjalan di `http://localhost:3000`.

---

## Cara Menjalankan dengan Docker Compose

> Pastikan port `3000`, `8000`, dan `3306` tidak sedang dipakai oleh service lokal lain.

```bash
docker compose up --build
```

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8000`
- Database MySQL: port `3306` (`DB_DATABASE=gci_test`)

Container Laravel akan menjalankan `php artisan migrate --force` secara otomatis saat startup.

---

## Daftar Endpoint API

Base URL: `/api` (semua request wajib menyertakan header `Accept: application/json`).

| Method | Path              | Auth         | Deskripsi                              | Status Code                  |
| ------ | ----------------- | ------------ | -------------------------------------- | ---------------------------- |
| POST   | `/api/register`   | Publik       | Registrasi akun baru                   | `201`, `422`                 |
| POST   | `/api/login`      | Publik       | Login & mendapatkan Sanctum token      | `200`, `401`, `422`          |
| POST   | `/api/logout`     | Bearer Token | Hapus token yang sedang dipakai        | `200`, `401`                 |
| GET    | `/api/posts`      | Bearer Token | Daftar semua post (10/halaman, terbaru)| `200`, `401`                 |
| GET    | `/api/posts/{id}` | Bearer Token | Detail satu post                       | `200`, `401`, `404`          |
| POST   | `/api/posts`      | Bearer Token | Buat post baru                         | `201`, `401`, `422`          |
| PUT    | `/api/posts/{id}` | Bearer Token | Update post (khusus pemilik)           | `200`, `401`, `403`, `404`, `422` |
| DELETE | `/api/posts/{id}` | Bearer Token | Hapus post (khusus pemilik)            | `200`, `401`, `403`, `404`   |

---

## Struktur Proyek

```text
/
├── laravel/            # Backend REST API (Laravel + Sanctum)
├── nextjs/             # Frontend App Router (Next.js + Tailwind CSS + DaisyUI)
├── docker-compose.yml  # Menjalankan db, laravel, dan nextjs sekaligus
├── README.md
└── AGENTS.md
```

---

## Keputusan Teknis

1. **Interpretasi "masing-masing stack"**: Laravel hanya berperan sebagai REST API backend (tanpa Blade/Livewire/Inertia), sedangkan Next.js berperan sebagai frontend yang mengonsumsi API Laravel. Fungsionalitas diimplementasikan satu kali lintas kedua layer tersebut.
2. **Laravel Sanctum (Personal Access Token)**: Dipakai untuk autentikasi API berbasis bearer token tanpa sesi/cookie lintas domain di Laravel, dengan logout mencabut token aktif saja (`currentAccessToken()->delete()`).
3. **Token disimpan di cookie `httpOnly` sisi Next.js**: Seluruh pemanggilan ke Laravel dilakukan dari sisi server Next.js (Server Components, Server Actions, dan Route Handler) menggunakan env server-only `API_URL`. Token tidak disimpan di `localStorage` dan tidak diekspos ke client JavaScript.
4. **Penanganan `401` di Server Component**: Karena Server Component Next.js tidak dapat memodifikasi cookie secara langsung saat render, respons `401` dari API Laravel diarahkan ke Route Handler `/api/auth/clear` yang menghapus cookie `auth_token` lalu me-redirect ke `/login`.
5. **Proteksi rute dengan `proxy.ts` (Next.js 16)**: Next.js 16 menggantikan konvensi `middleware.ts` dengan `proxy.ts` untuk me-redirect tamu dari `/posts*` ke `/login` dan user login dari `/login` atau `/register` ke `/posts`.
6. **Pagination server-side fixed 10/halaman**: `PostController@index` mengunci `paginate(10)` dengan eager loading `user` (`with('user')`) dan pengurutan terbaru lebih dulu (`latest()->orderByDesc('id')`), mengabaikan parameter `per_page` dari client.
7. **Otorisasi via `PostPolicy`**: Kepemilikan post ditegakkan di backend melalui `PostPolicy` (`update` dan `delete`) yang mengembalikan `403`, walaupun frontend juga menyembunyikan tombol Edit/Delete bila `is_owner` bernilai `false`.
8. **Response Delete `200`**: `DELETE /api/posts/{id}` mengembalikan status `200` dengan pesan JSON (bukan `204`) sesuai kontrak API pada spesifikasi tes.
9. **Kompilasi Tailwind v4 + DaisyUI v5 dengan `@tailwindcss/postcss` (`--webpack`)**: Menggunakan `@tailwindcss/postcss` melalui `postcss.config.mjs` dan flag `--webpack` pada script `dev`/`build` di `nextjs/package.json` untuk memastikan kompatibilitas penuh saat build di Windows maupun Linux container.
