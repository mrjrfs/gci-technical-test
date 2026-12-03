# Simple Post App — Technical Test PT Garuda Cyber Indonesia

Aplikasi web manajemen post sederhana dengan autentikasi berbasis **JWT (JSON Web Token)** (`Sign Up`, `Sign In`, `Sign Out`), manajemen post (`CRUD` + pagination), serta landing page publik untuk membaca semua post tanpa login.

## Tech Stack

- **Backend**: Laravel 13 (REST API) + JWT (`firebase/php-jwt`)
- **Database**: MySQL 8
- **Frontend**: Next.js 16 (App Router, TypeScript)
- **UI**: Tailwind CSS v4 + DaisyUI v5 (custom theme `rapikan`, font `Plus Jakarta Sans` & `Inter`)

---

## Prasyarat

- PHP `^8.3` & Composer
- MySQL `8.x` (atau kompatibel)
- Node.js `^20` / `22.x` & npm

---

## Cara Instal & Menjalankan

### 1. Backend (`laravel/`)

```bash
cd laravel
composer install
cp .env.example .env
php artisan key:generate
```

Generate secret acak untuk `JWT_SECRET` (minimal 32 karakter), misalnya lewat PHP CLI:

```bash
php -r "echo bin2hex(random_bytes(32)) . PHP_EOL;"
```

Lalu sesuaikan konfigurasi database MySQL dan JWT pada `laravel/.env` (contoh lengkap tersedia di `laravel/.env.example`):

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=gci_test
DB_USERNAME=root
DB_PASSWORD=

JWT_SECRET=isi_dengan_hasil_generate_64_karakter_hex
JWT_TTL=60
JWT_ALGO=HS256
```

Penjelasan variabel JWT pada `.env`:

- `JWT_SECRET`: kunci rahasia untuk menandatangani dan memverifikasi JWT. Jangan pernah melakukan commit nilai asli ke repository.
- `JWT_TTL`: masa berlaku token JWT dalam satuan menit (default `60` menit).
- `JWT_ALGO`: algoritma signing JWT (default `HS256`).

Setelah `.env` terisi, jalankan migration (plus seeder demo opsional) dan server Laravel:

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

Pastikan isi `nextjs/.env.local` mengarah ke backend Laravel (lihat contoh di `nextjs/.env.example`):

```env
API_URL=http://localhost:8000/api
COOKIE_SECURE=false
```

Jalankan server development:

```bash
npm run dev
```

Frontend akan berjalan di `http://localhost:3000`.

---

## Daftar Endpoint API

Base URL: `/api` (semua request wajib menyertakan header `Accept: application/json`). Endpoint terproteksi wajib menyertakan header `Authorization: Bearer <jwt_token>`.

| Method | Path                     | Auth       | Deskripsi                                            | Status Code                       |
| ------ | ------------------------ | ---------- | ---------------------------------------------------- | --------------------------------- |
| POST   | `/api/register`          | Publik     | Registrasi akun baru                                 | `201`, `422`                      |
| POST   | `/api/login`             | Publik     | Login & mendapatkan JWT token                        | `200`, `401`, `422`               |
| POST   | `/api/logout`            | Bearer JWT | Revoke JWT token yang sedang dipakai                 | `200`, `401`                      |
| GET    | `/api/public/posts`      | Publik     | Daftar semua post versi publik (10/halaman, terbaru) | `200`                             |
| GET    | `/api/public/posts/{id}` | Publik     | Detail post versi publik (hanya `author.name`)       | `200`, `404`                      |
| GET    | `/api/posts`             | Bearer JWT | Daftar semua post + `is_owner` (10/halaman, terbaru) | `200`, `401`                      |
| GET    | `/api/posts/{id}`        | Bearer JWT | Detail satu post + `is_owner`                        | `200`, `401`, `404`               |
| POST   | `/api/posts`             | Bearer JWT | Buat post baru                                       | `201`, `401`, `422`               |
| PUT    | `/api/posts/{id}`        | Bearer JWT | Update post (khusus pemilik)                         | `200`, `401`, `403`, `404`, `422` |
| DELETE | `/api/posts/{id}`        | Bearer JWT | Hapus post (khusus pemilik)                          | `200`, `401`, `403`, `404`        |

---

## Struktur Proyek

```text
/
├── laravel/                              # Backend REST API (Laravel + JWT)
│   ├── app/
│   │   ├── Actions/
│   │   │   ├── Auth/                     # RegisterUser, LoginUser, LogoutUser
│   │   │   └── Post/                     # CreatePost, UpdatePost, DeletePost
│   │   ├── Http/
│   │   │   ├── Controllers/Api/          # AuthController, PostController, PublicPostController
│   │   │   ├── Requests/                 # RegisterRequest, LoginRequest, StorePostRequest, UpdatePostRequest
│   │   │   └── Resources/                # UserResource, PostResource, PublicPostResource
│   │   ├── Models/                       # User, Post
│   │   ├── Policies/                     # PostPolicy
│   │   ├── Providers/                    # AppServiceProvider (registrasi JWT auth guard)
│   │   └── Services/                     # PostService (query baca & konstanta PER_PAGE)
│   ├── config/jwt.php                    # Konfigurasi JWT (secret, ttl, algo)
│   └── routes/api.php
├── nextjs/                               # Frontend App Router (Next.js + Tailwind CSS + DaisyUI)
│   ├── app/
│   │   ├── page.tsx                      # Landing page publik (/)
│   │   ├── read/[id]/page.tsx            # Detail post publik (/read/[id])
│   │   ├── login/page.tsx                # Halaman Sign In
│   │   ├── register/page.tsx             # Halaman Sign Up
│   │   ├── posts/                        # Halaman CRUD & daftar post terproteksi (/posts*)
│   │   └── actions/                      # Server Actions (auth & posts)
│   ├── components/                       # Navbar, AuthForm, PostForm, DeletePostButton, Pagination
│   ├── lib/                              # apiFetch, cookie auth helper, formatter, types
│   └── proxy.ts                          # Proteksi rute /posts* dan redirect /login, /register
└── README.md
```

### Pembagian Layer Backend

Alur request di backend mengikuti pemisahan tanggung jawab:

`Route → Request (validasi & authorize) → Controller → Action (tulis) / Service (baca) → Eloquent Model → Resource → JSON`

- **Controller** (`app/Http/Controllers/Api`): tipis, hanya orkestrasi request ke Action/Service dan mengembalikan Resource/JSON.
- **Request** (`app/Http/Requests`): validasi input dan otorisasi `UpdatePostRequest::authorize()` lewat `PostPolicy`.
- **Action** (`app/Actions/{Domain}`): seluruh operasi tulis/aksi (`RegisterUser`, `LoginUser`, `LogoutUser`, `CreatePost`, `UpdatePost`, `DeletePost`) dengan satu method `execute()`.
- **Service** (`app/Services/PostService`): seluruh operasi baca post (`paginate()` dengan `PER_PAGE = 10` dan `detail()`) yang dipakai bersama oleh `PostController` dan `PublicPostController`.
- **Policy** (`app/Policies/PostPolicy`): aturan kepemilikan post untuk `update` dan `delete`.
- **Resource** (`app/Http/Resources`): transformasi output JSON (`UserResource`, `PostResource`, `PublicPostResource`).

---

## Keputusan Teknis

1. **Autentikasi JWT (`firebase/php-jwt`) menggantikan Sanctum**: `LoginUser` menerbitkan JWT bertanda tangan HMAC (`HS256` dengan klaim `iss`, `sub`, `jti`, `iat`, `exp`) menggunakan library `firebase/php-jwt` tanpa memerlukan ekstensi `ext-sodium`. Guard `api` dengan driver `jwt` didaftarkan melalui `Auth::viaRequest()` di `AppServiceProvider`. Saat `POST /api/logout`, `LogoutUser` mencatat `jti` token aktif ke tabel `revoked_tokens` sehingga hanya token yang sedang dipakai yang dicabut dan tidak bisa digunakan ulang.
2. **Token disimpan di cookie `httpOnly` sisi Next.js**: Seluruh pemanggilan ke API Laravel dilakukan dari sisi server Next.js (Server Components, Server Actions, dan Route Handler) menggunakan variabel server-only `API_URL`. Token tidak disimpan di `localStorage` dan tidak diekspos ke JavaScript browser.
3. **Penanganan `401` di Server Component**: Respons `401` dari API Laravel (misalnya saat JWT kedaluwarsa atau sudah di-revoke) diarahkan ke Route Handler `/api/auth/clear` yang menghapus cookie `auth_token` lalu me-redirect ke `/login`.
4. **Proteksi rute dengan `proxy.ts` (Next.js 16)**: `proxy.ts` hanya mencegat rute `/posts*` untuk tamu dan rute `/login`, `/register` untuk pengguna yang sudah login. Halaman publik `/` dan `/read/[id]` tetap dapat diakses tanpa login.
5. **Endpoint publik terpisah (`/api/public/posts*`)**: Karena spesifikasi tes mewajibkan seluruh endpoint `/api/posts*` memerlukan token login, landing page publik dan halaman `/read/[id]` memakai endpoint terpisah `GET /api/public/posts` dan `GET /api/public/posts/{id}`. Keduanya tetap memakai `PostService` yang sama namun merender `PublicPostResource` yang hanya mengekspos `author.name` (tanpa `email`, `author.id`, ataupun `is_owner`).
6. **Semua post langsung dianggap publish**: Tidak ada kolom status draft/publish; setiap post yang dibuat langsung tampil di daftar `/posts` maupun landing page `/`.
7. **Pagination server-side fixed 10/halaman**: `PostService::PER_PAGE` dikunci `10` dengan eager loading `author` (`with('author')`) dan pengurutan terbaru lebih dulu (`latest()->latest('id')`), mengabaikan parameter `per_page` dari client.
8. **Otorisasi via `PostPolicy` & Response Delete `200`**: Kepemilikan post ditegakkan di backend melalui `PostPolicy` (`403` untuk non-pemilik), dan `DELETE /api/posts/{id}` mengembalikan status `200` dengan pesan JSON sesuai kontrak API tes.
9. **Custom Theme DaisyUI `rapikan`**: Design system diterapkan via custom theme `rapikan` di `nextjs/app/globals.css` (warna utama `#17548C`, aksen `#E8873A`, latar `#F5F7FA`, card `#FFFFFF`) dengan font `Plus Jakarta Sans` (heading) dan `Inter` (body) melalui `next/font/google`, tanpa dark mode maupun library ikon/UI tambahan.
10. **Interpretasi "masing-masing stack"**: Laravel berperan murni sebagai REST API backend (tanpa Blade/Livewire/Inertia), sedangkan Next.js berperan sebagai frontend yang mengonsumsi API tersebut.
