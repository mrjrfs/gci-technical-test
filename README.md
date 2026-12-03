# AGENTS.md — Technical Test PT Garuda Cyber Indonesia

Panduan ini WAJIB dibaca dan diikuti oleh AI coding agent (Claude Code, Cursor, Copilot, dll.) sebelum menulis atau mengubah kode apa pun di repository ini.

Dokumen soal tes adalah sumber kebenaran. File ini adalah terjemahan teknisnya. Jika ada konflik antara file ini dan soal tes, soal tes yang menang.

Bagian yang ditandai **TAMBAHAN** (landing page publik: bagian 4.1, 6.1, dan 8.2) adalah permintaan tambahan dari saya di luar soal. Tambahan ini TIDAK boleh mengubah atau melemahkan kontrak soal.

---

## 1. Aturan Emas

1. Kerjakan HANYA yang ada di scope (bagian 4). Tidak ada fitur tambahan, walaupun terlihat "bagus untuk dimiliki".
2. Jangan mengubah path endpoint, HTTP method, atau stack yang diwajibkan.
3. Jika ada hal ambigu yang berdampak besar, TANYA dulu. Jika dampaknya kecil, pilih opsi paling sederhana dan catat di bagian "Keputusan Teknis" pada README.
4. Sederhana lebih baik daripada pintar. Tes ini menilai konsistensi dan pemahaman dasar yang benar, bukan kerumitan arsitektur.
5. Kerjakan satu fase pada satu waktu dan verifikasi sebelum lanjut (bagian 11).
6. Jangan menambah dependency baru tanpa alasan jelas dan persetujuan dari saya.
7. Jangan refactor, rename, atau menata ulang file di luar fase yang sedang dikerjakan.
8. Design system (bagian 8.1) hanya mengatur TAMPILAN. Jangan menambah halaman, fitur, atau komponen baru atas nama "improve UI".
9. Backend WAJIB mengikuti pemisahan layer di bagian 7.1 (Controller tipis, Action untuk tulis, Service untuk baca, Request untuk validasi). Jangan menaruh logic di Controller atau Model.

---

## 2. Ringkasan Tes

Bangun web app sederhana dengan:

- Authentication: Sign Up, Sign In, Sign Out
- Post Management (CRUD): daftar (paginated), detail, buat, edit, hapus
- **TAMBAHAN:** Landing page publik yang menampilkan semua post tanpa login (bagian 8.2)

Arsitektur: **Laravel = backend REST API**, **Next.js (App Router) = frontend** yang memakai API tersebut. UI memakai **DaisyUI** dengan custom theme `brand` (lihat bagian 8.1).

### Interpretasi soal (default yang dipakai)

Soal menyebut "implementasikan fungsionalitas yang sama pada masing-masing stack". Karena bagian API Requirement menyatakan Laravel menyediakan REST API yang dipakai frontend Next.js, interpretasi default adalah:

- Laravel hanya sebagai API (tanpa Blade, Livewire, atau Inertia).
- Next.js hanya sebagai frontend yang memakai API Laravel.
- Fungsionalitas diimplementasikan SATU kali, terbagi di dua layer tersebut. TIDAK membuat dua aplikasi lengkap yang terpisah.

Jika saya meminta mengubah interpretasi ini, ikuti instruksi saya.

---

## 3. Tech Stack (Wajib)

| Layer    | Teknologi                                                      | Catatan                                                             |
| -------- | -------------------------------------------------------------- | ------------------------------------------------------------------- |
| Backend  | Laravel (versi stabil terbaru yang cocok dengan PHP terpasang) | REST API                                                            |
| Auth     | Laravel Sanctum (personal access token)                        | Laravel 11+: `php artisan install:api`                              |
| Frontend | Next.js dengan App Router (`app/`)                             | Dilarang memakai `pages/` router                                    |
| UI       | DaisyUI di atas Tailwind CSS                                   | Ikuti dokumentasi DaisyUI untuk versi Tailwind yang terpasang       |
| Database | MySQL ATAU PostgreSQL                                          | Default: MySQL 8. SQLite TIDAK boleh dipakai sebagai database akhir |

Catatan penting: project Laravel baru bisa saja men-default `DB_CONNECTION=sqlite`. Ubah ke MySQL/PostgreSQL di `.env` dan `.env.example`.

---

## 4. Scope

### 4.1 DALAM scope (wajib dikerjakan)

- Register, login (mengembalikan token), logout
- Post: list (pagination server-side), detail, create, update, delete
- Hanya pemilik post yang boleh mengedit/menghapus post-nya
- Status code yang sesuai: 200, 201, 401, 403, 404, 422
- Semua tabel dibuat lewat migration; ada `.env.example`
- UI Next.js dengan komponen DaisyUI, memakai custom theme `brand` (bagian 8.1)
- Backend mengikuti pemisahan layer: Controller, Request, Action, Service (bagian 7.1)
- **TAMBAHAN:** Landing page publik `/` yang menampilkan semua post dari semua user tanpa login (daftar + pagination), plus detail publik `/read/[id]` (bagian 8.2)
- **TAMBAHAN:** Dua endpoint publik read-only: `GET /api/public/posts` dan `GET /api/public/posts/{id}` (bagian 6.1)
- README.md (bagian 10)
- Satu repository Git dengan struktur direktori jelas

### 4.2 Boleh, tapi tetap minimal

- Factory dan seeder kecil (1 user demo + sekitar 15 post) agar pagination bisa dilihat reviewer. Dokumentasikan di README.
- Halaman `not-found` / pesan error sederhana untuk 404 dan 403.
- `loading.tsx` sederhana jika dibutuhkan.

### 4.3 Bonus (kerjakan TERAKHIR, hanya setelah semua fitur inti selesai dan terverifikasi)

- `docker-compose.yml` yang menjalankan seluruh stack sekaligus (bagian 9)

### 4.4 DI LUAR scope (DILARANG kecuali saya minta eksplisit)

- Role/permission, admin panel, multi-tenant
- Verifikasi email, lupa/reset password, ganti password
- Login sosial/OAuth, 2FA
- Halaman profil atau edit profil
- Komentar, like, tag, kategori, slug, soft delete
- Status draft/publish: tidak ada kolom status. Setiap post yang dibuat langsung dianggap publish dan tampil di landing page
- Upload gambar/file
- Search, filter, sort di UI (termasuk di landing page)
- Konten marketing di landing page (section fitur, harga, testimoni, FAQ, footer panjang), carousel, newsletter, sitemap/OG image
- Rich text editor atau markdown renderer
- Infinite scroll, realtime/WebSocket
- Dark mode (toggle maupun tema gelap) dan animasi kompleks
- Logo, wordmark, atau slogan di UI
- Halaman, fitur, atau komponen baru atas nama design system (design system hanya mengubah tampilan)
- Multi-bahasa (i18n)
- Cache, Redis, queue, job, scheduler, event/listener
- Swagger/OpenAPI generator, GraphQL
- Library UI lain (shadcn, MUI, Chakra, dll.) selain DaisyUI
- State management global (Redux, Zustand, dll.) dan library form/validasi tambahan, kecuali benar-benar diperlukan dan saya setujui
- Pola arsitektur berat di backend: repository, DTO, CQRS, Modules, event/contract antar module. Layer yang diizinkan HANYA yang ada di bagian 7.1 (Action dan Service)
- CI/CD, konfigurasi deploy, Kubernetes
- Automated test: tidak diwajibkan oleh soal. Jangan ditambahkan kecuali saya minta.

Jika sebuah ide tidak ada di bagian 4.1–4.3, anggap itu di luar scope dan jangan dikerjakan. Boleh disebutkan sebagai saran, tapi jangan diimplementasikan.

---

## 5. Struktur Repository

```
/
├── laravel/            # Backend API
├── nextjs/             # Frontend
├── docker-compose.yml  # Bonus (opsional, dibuat terakhir)
├── README.md
└── AGENTS.md
```

- Tidak ada folder atau project lain di root.
- `.env` asli tidak boleh di-commit. Yang di-commit hanya `.env.example` (di `laravel/` dan `nextjs/`).

---

## 6. Spesifikasi API (kontrak yang tidak boleh diubah)

Base path: `/api`. Semua request dan response berformat JSON. Frontend wajib mengirim header `Accept: application/json` agar Laravel mengembalikan JSON (401/422), bukan redirect.

| Method | Path              | Butuh token  | Sukses          | Error yang mungkin          |
| ------ | ----------------- | ------------ | --------------- | --------------------------- |
| POST   | `/api/register`   | Tidak        | 201             | 422                         |
| POST   | `/api/login`      | Tidak        | 200 + token     | 401 (kredensial salah), 422 |
| POST   | `/api/logout`     | Ya           | 200             | 401                         |
| GET    | `/api/posts`      | Ya           | 200 (paginated) | 401                         |
| GET    | `/api/posts/{id}` | Ya           | 200             | 401, 404                    |
| POST   | `/api/posts`      | Ya           | 201             | 401, 422                    |
| PUT    | `/api/posts/{id}` | Ya (pemilik) | 200             | 401, 403, 404, 422          |
| DELETE | `/api/posts/{id}` | Ya (pemilik) | 200             | 401, 403, 404               |

Aturan tambahan:

- Gunakan `PUT` untuk update. Jangan menambah `PATCH`.
- Delete mengembalikan **200 dengan pesan JSON**, bukan 204, karena soal hanya menyebut 200/201/401/403/404/422.
- Jangan menambah endpoint lain di luar tabel di atas dan tabel endpoint publik di bagian 6.1.
- Sesuai soal, SEMUA endpoint `/api/posts*` wajib login. Jangan dilonggarkan demi landing page.
- Pagination server-side, **10 data per halaman, fixed**. Client hanya boleh mengirim `page`. Jangan terima `per_page` dari client.
- `GET /api/posts` menampilkan SEMUA post dari semua user, diurutkan terbaru lebih dulu, termasuk nama penulis (eager load, hindari N+1).
- Gunakan format pagination standar Laravel (`data`, `links`, `meta`) lewat API Resource collection.

### 6.1 Endpoint Publik (TAMBAHAN, di luar soal)

Dipakai oleh landing page (bagian 8.2). Endpoint ini TERPISAH dari `/api/posts*` karena soal mewajibkan semua endpoint post memerlukan login. Jangan mengubah `/api/posts*` menjadi publik.

| Method | Path                     | Butuh token | Sukses          | Error yang mungkin |
| ------ | ------------------------ | ----------- | --------------- | ------------------ |
| GET    | `/api/public/posts`      | Tidak       | 200 (paginated) | -                  |
| GET    | `/api/public/posts/{id}` | Tidak       | 200             | 404                |

- Hanya `GET` (read-only). Tidak ada POST, PUT, atau DELETE publik.
- Memakai `PostService` yang sama dengan `/api/posts` (semua post dari semua user, terbaru dulu, 10 per halaman, fixed). Tidak boleh ada query atau aturan pagination sendiri.
- Respons memakai `PublicPostResource`: `id`, `title`, `content`, `author` (HANYA `name`), `created_at`, `updated_at`. Tanpa `is_owner`. JANGAN mengekspos `email`, id user, atau kolom user lain.
- Tidak ada kolom status. Setiap post yang dibuat langsung dianggap publish.
- `{id}` yang tidak ada menghasilkan 404 JSON (route model binding).
- Request tanpa token ke `/api/posts*` tetap harus 401. Menambah rute publik tidak boleh mengubah itu.

### Keputusan bentuk data (default)

- Register: field `name`, `email`, `password`, `password_confirmation`. Sukses mengembalikan data user (tanpa token). Frontend lalu mengarahkan ke halaman Sign In.
- Login: field `email`, `password`. Sukses mengembalikan `message`, `user`, dan `token`.
- Logout: menghapus token yang sedang dipakai saja (`currentAccessToken()->delete()`).
- Post: `id`, `title`, `content`, `author` (`id`, `name`), `is_owner` (boolean, dihitung terhadap user yang login), `created_at`, `updated_at`.
- Validasi post: `title` wajib, string, maks 255. `content` wajib, string.
- Error validasi memakai format standar Laravel (422 dengan `message` dan `errors`).

---

## 7. Aturan Backend (Laravel)

- Letakkan semua kode di `laravel/`.
- Rute API di `routes/api.php`, didaftarkan eksplisit (`Route::get/post/put/delete`), BUKAN `apiResource`, supaya tidak ada rute `PATCH`.
  - Publik: `POST /api/register` dan `POST /api/login`.
  - Grup `auth:sanctum`: `POST /api/logout` dan semua `/api/posts*`.
  - Publik read-only (TAMBAHAN, di luar grup auth): `GET /api/public/posts` dan `GET /api/public/posts/{id}`.
- Struktur kelas dan tanggung jawab tiap layer: lihat bagian 7.1. Tidak boleh ada kelas atau layer lain di luar yang tercantum di sana.
- `PostPolicy` (update dan delete: hanya pemilik, jika bukan maka 403).
- Model `Post` (relasi `author()` = `belongsTo` User lewat `user_id`) dan `User` (`hasMany` Post).
- Gunakan route model binding. Id yang tidak ada otomatis menghasilkan 404 JSON.
- Otorisasi WAJIB ditegakkan di backend lewat Policy, walaupun frontend sudah menyembunyikan tombol.
- Pastikan request tanpa/invalid token mengembalikan **401 JSON**, bukan redirect ke route `login`.
- Password di-hash (cast `hashed` bawaan Laravel). Jangan pernah mengembalikan password di response.
- Jangan mengubah file konfigurasi di luar kebutuhan (DB, Sanctum, CORS bila diperlukan).

### 7.1 Pemisahan Layer

Backend memakai pola layer berikut: **Controller hanya orkestrasi, Request untuk validasi, Action untuk fungsi tulis (aksi), Service untuk baca data**. Aturan ini WAJIB diikuti semua kode backend.

Alur request:

```
Route → Request (validasi, authorize) → Controller → Action (tulis) / Service (baca) → Eloquent Model → Resource → JSON
```

| Layer      | Lokasi                     | Tugas                                                                                                     | DILARANG                                                                              |
| ---------- | -------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Controller | `app/Http/Controllers/Api` | Orkestrasi: terima Request, panggil Service atau Action, kembalikan Resource/JSON dengan status code      | Query Eloquent, validasi inline, aturan bisnis, `DB::`, hashing, membuat token        |
| Request    | `app/Http/Requests`        | Validasi input (`rules()`). `authorize()` hanya meneruskan ke Policy                                      | Query, aturan bisnis, menulis data                                                    |
| Action     | `app/Actions/{Domain}`     | SEMUA operasi tulis dan aksi (register, login, logout, create/update/delete post). Satu class = satu aksi | Menerima objek `Request`, mengembalikan Response/Resource/JSON, memanggil Action lain |
| Service    | `app/Services`             | SEMUA operasi baca untuk ditampilkan (list, paginate, detail)                                             | Menulis data, validasi, memformat JSON                                                |
| Policy     | `app/Policies`             | Aturan otorisasi (siapa boleh apa)                                                                        | Query lain, menulis data                                                              |
| Resource   | `app/Http/Resources`       | Bentuk output JSON                                                                                        | Query ke DB (cegah N+1), aturan bisnis                                                |
| Model      | `app/Models`               | Relasi, `$fillable` (hanya `title` dan `content` untuk Post), casts                                       | Aturan bisnis, query kompleks                                                         |

Struktur file (cukup ini, tidak boleh ada layer atau folder lain):

```
laravel/app/
├── Actions/
│   ├── Auth/   RegisterUser, LoginUser, LogoutUser
│   └── Post/   CreatePost, UpdatePost, DeletePost
├── Services/   PostService
├── Http/
│   ├── Controllers/Api/   AuthController, PostController, PublicPostController
│   ├── Requests/          RegisterRequest, LoginRequest, StorePostRequest, UpdatePostRequest
│   └── Resources/         UserResource, PostResource, PublicPostResource
├── Models/     User, Post
└── Policies/   PostPolicy
```

**Aturan Action**

- Satu method publik: `execute()`. Nama class `KataKerja + Objek` (mis. `CreatePost`), konsisten untuk semua Action.
- Parameter: data tervalidasi (`$request->validated()` berupa array), `User`, atau `Post`. JANGAN menerima objek `Request`. Return: model, array, atau `void`.
- Pakai Eloquent langsung (tanpa repository). Jika satu Action menulis lebih dari satu baris atau tabel, bungkus dengan `DB::transaction()`.
- Action yang mengembalikan `Post` harus memuat relasi `author` (`load('author')`).
- `LoginUser`: cari user dari email, cek `Hash::check`, buat token (`createToken('auth_token')->plainTextToken`), lalu kembalikan `['user' => $user, 'token' => $token]`. Kredensial salah: lempar `AuthenticationException('Email atau password salah.')` (hasilnya 401 JSON).
- `LogoutUser`: hapus token yang sedang dipakai saja.

**Aturan Service**

- `PostService` hanya membaca. Konstanta `PER_PAGE = 10` didefinisikan HANYA di sini.
- `paginate()`: semua post, `with('author')`, urut terbaru (`latest()` lalu `latest('id')`), `paginate(self::PER_PAGE)`. Dipakai bersama oleh `PostController@index` dan `PublicPostController@index`.
- `detail(Post $post)`: `$post->load('author')`. Dipakai bersama oleh `PostController@show` dan `PublicPostController@show`.
- Tidak ada Service untuk Auth (semua logic auth ada di Action).

**Aturan Controller**

- Isi method: otorisasi (jika perlu) → panggil Action atau Service → kembalikan Resource atau `response()->json()` dengan status code. Biasanya 3 sampai 6 baris.
- Pakai route model binding (`Post $post`). Controller tidak menulis query sendiri.
- Otorisasi ownership: `UpdatePostRequest::authorize()` memanggil Policy (agar 403 muncul SEBELUM 422). `destroy()` memakai `Gate::authorize('delete', $post)`.
- `PublicPostController` hanya punya `index` dan `show`, memakai `PostService` dan `PublicPostResource`.

Contoh bentuk (acuan, bukan kode final):

```php
// app/Http/Controllers/Api/PostController.php
public function index(PostService $posts)
{
    return PostResource::collection($posts->paginate());
}

public function show(Post $post, PostService $posts)
{
    return new PostResource($posts->detail($post));
}

public function store(StorePostRequest $request, CreatePost $createPost)
{
    $post = $createPost->execute($request->user(), $request->validated());

    return (new PostResource($post))->response()->setStatusCode(201);
}

public function update(UpdatePostRequest $request, Post $post, UpdatePost $updatePost)
{
    return new PostResource($updatePost->execute($post, $request->validated()));
}

public function destroy(Post $post, DeletePost $deletePost)
{
    Gate::authorize('delete', $post);
    $deletePost->execute($post);

    return response()->json(['message' => 'Post berhasil dihapus.']);
}
```

```php
// app/Actions/Post/CreatePost.php
class CreatePost
{
    public function execute(User $user, array $data): Post
    {
        return $user->posts()->create($data)->load('author');
    }
}
```

**TIDAK dipakai di tes ini (jangan ditambahkan):** Modules, event dan contract antar module, multi-tenant/tenant scope, caching, dan PHP Enum class (tes ini tidak punya kolom enum; jika kelak ada, pakai Enum class, bukan enum di migration).

### Database dan migration

- Tabel: `users` (bawaan), `personal_access_tokens` (Sanctum), `posts`.
- `posts`: `id`, `user_id` (foreign key ke `users`, `cascadeOnDelete`), `title` (string 255), `content` (text), `timestamps`.
- Semua perubahan skema HARUS lewat migration. Jangan membuat tabel manual dan jangan mengedit migration lama yang sudah dipakai, buat migration baru.
- `.env.example` harus lengkap dan bebas rahasia, dengan `DB_CONNECTION` berisi `mysql` atau `pgsql`, serta `APP_KEY=` kosong.

---

## 8. Aturan Frontend (Next.js + DaisyUI)

- Letakkan semua kode di `nextjs/`. Hanya App Router. Gunakan TypeScript (default `create-next-app`).
- Server Component sebagai default. Pakai `'use client'` hanya jika perlu (form interaktif, modal konfirmasi).
- Semua pemanggilan ke Laravel dilakukan dari sisi server (Server Component, Server Action, atau Route Handler). URL API dibaca dari env server-only `API_URL` (contoh: `http://localhost:8000/api`).
- Token disimpan di cookie **httpOnly** yang di-set oleh Next.js saat login dan dihapus saat logout. Jangan simpan token di `localStorage`. Catat keputusan ini di README.
- Jika ada request dari browser langsung ke Laravel, konfigurasikan CORS hanya untuk origin Next.js. Jika semua request lewat server Next.js, CORS tidak perlu diubah.
- Jika API membalas 401 (token tidak valid/kedaluwarsa), hapus cookie lalu redirect ke `/login`.
- Gunakan konvensi proteksi rute versi Next.js yang terpasang (`middleware.ts` atau `proxy.ts` di versi terbaru). Proteksi login berlaku HANYA untuk `/posts*`. `/` dan `/read/*` harus bisa dibuka tanpa login.

### Halaman (cukup ini)

| Route              | Fungsi                                                                       | Akses                                         |
| ------------------ | ---------------------------------------------------------------------------- | --------------------------------------------- |
| `/`                | **TAMBAHAN:** Landing page publik, daftar semua post + pagination (`?page=`) | Publik (login atau tidak)                     |
| `/register`        | Form Sign Up                                                                 | Tamu (jika sudah login, redirect ke `/posts`) |
| `/login`           | Form Sign In                                                                 | Tamu (jika sudah login, redirect ke `/posts`) |
| `/posts`           | Daftar post + pagination (`?page=`)                                          | Login                                         |
| `/posts/new`       | Form buat post                                                               | Login                                         |
| `/posts/[id]`      | Detail post                                                                  | Login                                         |
| `/posts/[id]/edit` | Form edit post                                                               | Login (pemilik)                               |
| `/read/[id]`       | **TAMBAHAN:** Detail post versi publik                                       | Publik                                        |

- Tombol Edit dan Delete hanya tampil jika `is_owner` bernilai true. Backend tetap menjadi penentu akhir (403).
- Hapus post memakai modal konfirmasi DaisyUI, lalu redirect ke `/posts`.
- Error validasi 422 ditampilkan per field. Pesan error umum (login gagal, 403, 404) ditampilkan jelas dan sederhana.
- Navbar: judul app (link ke `/`). Saat login: link ke `/posts` dan tombol Sign Out. Saat tamu: link Sign In dan Sign Up.

### 8.1 UI dan Design System (DaisyUI)

Tujuan: tampilan yang rapi, lembut, dan konsisten, tetap memakai komponen DaisyUI. Design system ini hanya mengatur warna, font, bentuk, dan spasi. Tidak ada desain kompleks.

**Batasan**

- Implementasi lewat **custom theme DaisyUI** bernama `brand` (dijadikan default). Jangan memakai library UI lain.
- Satu tema terang saja. Tanpa dark mode.
- Navbar memakai teks judul sederhana. Tanpa logo, wordmark, atau slogan.
- Tanpa library ikon baru. Jika perlu ikon, pakai SVG inline kecil.
- Hanya transisi bawaan Tailwind/DaisyUI (hover, focus, modal). Tanpa animasi tambahan.

**Token merek (dikonfirmasi)**

| Token             | Nilai        | Dipakai untuk                             |
| ----------------- | ------------ | ----------------------------------------- |
| Brand Blue        | `#17548C`    | `primary`: tombol utama, link, item aktif |
| Brand Amber       | `#E8873A`    | `accent`: aksen kecil saja                |
| Plus Jakarta Sans | font heading | judul halaman, judul card                 |
| Inter             | font body    | teks, form, label, helper text            |

**Token turunan (usulan, ganti jika saya berikan file design system asli)**

| Token DaisyUI                     | Nilai                 | Catatan                                                              |
| --------------------------------- | --------------------- | -------------------------------------------------------------------- |
| `base-100`                        | `#FFFFFF`             | card, input, modal                                                   |
| `base-200`                        | `#F5F7FA`             | latar halaman                                                        |
| `base-300`                        | `#E3E8EF`             | border dan divider lembut                                            |
| `base-content`                    | `#1F2937`             | teks utama                                                           |
| `primary-content`                 | `#FFFFFF`             | teks di atas biru (kontras sekitar 7.8:1)                            |
| `secondary` / `secondary-content` | `#E6EEF6` / `#17548C` | tombol sekunder yang lembut                                          |
| `accent-content`                  | `#1F2937`             | teks di atas amber. JANGAN putih (kontras putih hanya sekitar 2.6:1) |
| `neutral` / `neutral-content`     | `#1F2937` / `#F5F7FA` |                                                                      |
| `info`                            | `#2B6CA8`             | konten putih                                                         |
| `success`                         | `#1F7A55`             | konten putih                                                         |
| `warning`                         | `#F2B84B`             | konten `#1F2937`                                                     |
| `error`                           | `#C93C3C`             | konten putih                                                         |

Kontras angka di atas adalah perkiraan. Periksa ulang dengan contrast checker dan pastikan semua teks minimal 4.5:1.

**Implementasi (Tailwind v4 + DaisyUI v5)**

Letakkan di CSS global (mis. `app/globals.css`). Jika versi yang terpasang berbeda (mis. DaisyUI v4 dengan `tailwind.config`), terjemahkan token yang sama ke format versi tersebut. Nilai token tidak berubah.

```css
@import "tailwindcss";
@plugin "daisyui";

@plugin "daisyui/theme" {
	name: "brand";
	default: true;
	color-scheme: light;

	--color-base-100: #ffffff;
	--color-base-200: #f5f7fa;
	--color-base-300: #e3e8ef;
	--color-base-content: #1f2937;

	--color-primary: #17548c;
	--color-primary-content: #ffffff;
	--color-secondary: #e6eef6;
	--color-secondary-content: #17548c;
	--color-accent: #e8873a;
	--color-accent-content: #1f2937;
	--color-neutral: #1f2937;
	--color-neutral-content: #f5f7fa;

	--color-info: #2b6ca8;
	--color-info-content: #ffffff;
	--color-success: #1f7a55;
	--color-success-content: #ffffff;
	--color-warning: #f2b84b;
	--color-warning-content: #1f2937;
	--color-error: #c93c3c;
	--color-error-content: #ffffff;

	--radius-selector: 0.5rem;
	--radius-field: 0.75rem;
	--radius-box: 1rem;
	--size-selector: 0.25rem;
	--size-field: 0.25rem;
	--border: 1px;
	--depth: 0;
	--noise: 0;
}

@theme inline {
	--font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
	--font-display:
		var(--font-jakarta), var(--font-inter), ui-sans-serif, system-ui, sans-serif;
}
```

Font dimuat lewat `next/font/google` di `app/layout.tsx` (tanpa CDN dan tanpa paket tambahan): `Inter` dengan `variable: '--font-inter'` dan `Plus_Jakarta_Sans` dengan `variable: '--font-jakarta'`. Pasang variabelnya di `<html>` dan set `data-theme="brand"`. Pakai kelas `font-display` untuk heading.

**Aturan tampilan (gaya lembut, tidak kaku)**

- Latar halaman `bg-base-200`. Konten ada di card putih (`bg-base-100`) dengan radius besar, border `base-300`, dan shadow tipis (`shadow-sm`). Hindari garis pemisah tebal dan kontras keras antar elemen.
- Satu aksi utama per layar memakai `btn btn-primary`. Aksi sekunder memakai `btn-secondary` atau `btn-ghost`. Hapus memakai `btn-error` (tombol di modal konfirmasi).
- Amber hanya untuk aksen kecil (mis. `badge`, penanda, hover link). Jangan untuk tombol utama atau area luas.
- Judul halaman dan judul card: `font-display` semibold. Teks lain: Inter. Hierarki sederhana: judul `text-2xl`, judul card `text-lg`, isi `text-base`, helper text `text-sm` dengan warna redup.
- Layout: konten terpusat, `max-w-3xl` untuk daftar/detail/form post, `max-w-md` untuk Sign In dan Sign Up (card di tengah). Spasi lega (mis. `p-6` pada card, `gap-4` antar elemen).
- Pagination memakai `join` dengan `join-item`. Halaman aktif memakai `btn-primary`.
- Form: label jelas di atas input, error 422 di bawah field (`text-error`), helper text satu baris. Tanpa penjelasan panjang.
- Empty state: jika belum ada post, tampilkan card dengan satu kalimat ringkas dan satu tombol "Buat post". Jangan biarkan area kosong polos.
- Mobile-first: di layar kecil terasa seperti aplikasi, bukan website. Card selebar layar, tombol utama form selebar layar, tinggi target sentuh minimal 44px. Harus rapi di mobile, tablet, dan desktop.
- Aksesibilitas: label terhubung ke input, focus ring terlihat, modal memakai elemen `dialog` DaisyUI, kontras teks minimal 4.5:1.
- Teks UI satu bahasa saja (tanpa i18n). Pakai istilah dari soal untuk autentikasi (Sign Up, Sign In, Sign Out). Teks lain Bahasa Indonesia yang ringkas dan konsisten.
- Hindari: gradien, ilustrasi, emoji sebagai ikon, shadow berat, dan warna di luar token di atas.

**Komponen DaisyUI yang cukup:** `navbar`, `hero` (landing page), `card`, `btn`, `input`, `textarea`, `fieldset`/`form-control` (sesuai versi), `alert`, `modal`, `join` (pagination), `badge`, dan `skeleton` jika `loading.tsx` dibuat.

### 8.2 Landing Page Publik (TAMBAHAN)

Tujuan: pengunjung tanpa login bisa melihat semua post dari semua user. Tampilan mengikuti bagian 8.1 (tema `brand`, card putih, `max-w-3xl`).

**Data**

- `/` dan `/read/[id]` adalah Server Component. Data diambil dari server Next.js lewat `GET {API_URL}/public/posts?page=N` dan `GET {API_URL}/public/posts/{id}`.
- JANGAN kirim header `Authorization` untuk data ini. Tetap kirim `Accept: application/json`. Cookie token hanya boleh dipakai untuk menentukan navbar dan tombol CTA (tamu atau sudah login).
- Pakai `fetch(..., { cache: 'no-store' })` agar data selalu segar. Tanpa ISR dan tanpa cache lain.
- Nomor halaman dari `?page=` (bilangan bulat 1 atau lebih, selain itu dianggap 1).

**Landing page `/`**

1. Navbar (bagian 8).
2. Hero sederhana (`hero`): judul app, satu kalimat ringkas, dan tombol sesuai sesi. Tamu: `Sign Up` (primary) dan `Sign In` (ghost). Sudah login: satu tombol `Kelola post` ke `/posts`. Tanpa gambar atau ilustrasi.
3. Daftar post: satu kolom, `max-w-3xl`. Tiap kartu berisi judul (link ke `/read/[id]`, `font-display`), baris `penulis · tanggal`, cuplikan isi dengan `line-clamp-3`, dan link "Baca selengkapnya". Tanggal diformat `Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' })`.
4. Pagination `join` (bagian 8.1) memakai link `?page=`, tanpa client JS. Disembunyikan jika hanya ada satu halaman.
5. Empty state: card dengan satu kalimat ("Belum ada post.") dan satu tombol: `Sign Up` untuk tamu, `Buat post` untuk yang sudah login.
6. Error state: jika API gagal, tampilkan `alert alert-error` ("Post belum bisa dimuat. Coba lagi nanti.") tanpa membuat halaman crash.

**Detail publik `/read/[id]`**

- Tampilkan judul, penulis, tanggal, dan isi lengkap sebagai teks biasa (`whitespace-pre-line`). JANGAN render HTML/markdown dan JANGAN memakai `dangerouslySetInnerHTML`.
- Id tidak ada (404 dari API): panggil `notFound()`.
- Link "Kembali" ke `/`. Tanpa tombol Edit atau Delete.

**Batasan**

- Tidak ada search, filter, sort, like, komentar, atau tombol share.
- Tanpa section marketing (fitur, harga, testimoni, FAQ), carousel, atau footer panjang.
- Pengguna yang sudah login tetap bisa membuka `/` (tanpa redirect).
- Proteksi login tidak boleh mencegat `/` dan `/read/*`.

---

## 9. Docker Compose (Bonus — kerjakan terakhir)

Kerjakan hanya setelah semua fitur inti selesai dan terverifikasi. Cara jalan manual (tanpa Docker) harus tetap berfungsi.

- Satu `docker-compose.yml` di root dengan 3 service: `db` (MySQL/PostgreSQL, dengan healthcheck), `laravel`, `nextjs`.
- Migration dijalankan otomatis saat service Laravel start.
- Port default: Laravel `8000`, Next.js `3000`.
- Di dalam jaringan Docker, `API_URL` Next.js menunjuk ke nama service (contoh: `http://laravel:8000/api`).
- Perintah target: `docker compose up --build`.
- Dilarang menambah service lain (Redis, phpMyAdmin, mailpit, dll.).

---

## 10. README.md (Wajib)

README harus memuat:

1. Ringkasan project dan stack.
2. Prasyarat (PHP, Composer, Node.js, database).
3. Cara instal dan menjalankan **Laravel**: `composer install`, salin `.env.example` ke `.env`, `php artisan key:generate`, atur koneksi DB, `php artisan migrate` (plus seeder jika ada), `php artisan serve`.
4. Cara instal dan menjalankan **Next.js**: `npm install`, salin `.env.example` ke `.env.local`, `npm run dev`.
5. Cara menjalankan dengan Docker Compose (jika bonus dikerjakan).
6. Daftar endpoint API (ringkas), termasuk endpoint publik.
7. Struktur proyek, termasuk pembagian layer backend (Controller, Request, Action, Service, Policy, Resource).
8. **Keputusan Teknis**: Sanctum, token di cookie httpOnly, per page 10 fixed, Policy untuk ownership, delete mengembalikan 200, interpretasi soal "masing-masing stack", custom theme DaisyUI `brand` (warna dan font), pola layer Action/Service, endpoint publik yang terpisah dari `/api/posts*` (karena soal mewajibkan login untuk endpoint post), semua post dianggap publish tanpa kolom status, dan keputusan kecil lain yang diambil.

Bahasa README: Bahasa Indonesia secara default. Jika diminta bahasa Inggris, gunakan bahasa Inggris yang sederhana.

---

## 11. Alur Kerja AI (Per Fase)

Kerjakan berurutan. Setelah setiap fase: jalankan/verifikasi, lapor singkat, lalu tunggu konfirmasi saya sebelum lanjut.

| Fase | Pekerjaan                                                                              | Verifikasi                                                                                            |
| ---- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 1    | Init repo, folder `laravel/` dan `nextjs/`, setup Laravel + DB + Sanctum               | `php artisan migrate` berhasil                                                                        |
| 2    | Migration dan model `Post`, relasi                                                     | Tabel terbentuk di DB                                                                                 |
| 3    | API auth (Request → Action → Controller, bagian 7.1)                                   | Uji dengan curl/Postman: 201, 200+token, 422, 401                                                     |
| 4    | API posts (Service, Action, Controller, Policy, Resource, pagination)                  | Uji semua status code, termasuk 403 dan 404. Tanpa token harus 401                                    |
| 5    | (TAMBAHAN) API publik (`PublicPostController`, `PublicPostResource`)                   | Kedua `GET /api/public/posts*` berhasil tanpa token, 404 untuk id tak ada, tidak ada email di respons |
| 6    | Setup Next.js + Tailwind + DaisyUI + theme `brand` + font (bagian 8.1), koneksi ke API | Halaman dasar tampil dengan warna dan font sesuai bagian 8.1                                          |
| 7    | UI auth (register, login, logout, proteksi rute)                                       | Alur lengkap berjalan di browser, tampilan sesuai bagian 8.1                                          |
| 8    | UI posts (list+pagination, detail, create, edit, delete)                               | Semua alur CRUD, termasuk akses non-pemilik. Cek tampilan di lebar mobile dan desktop                 |
| 9    | (TAMBAHAN) Landing page `/` dan detail publik `/read/[id]` (bagian 8.2)                | Terbuka tanpa login, pagination jalan, rapi di mobile dan desktop                                     |
| 10   | README dan finalisasi `.env.example`                                                   | Ikuti README dari nol, berhasil jalan                                                                 |
| 11   | (Bonus) Docker Compose                                                                 | `docker compose up --build` berhasil                                                                  |

Laporan setelah tiap fase (singkat): apa yang dibuat, cara memverifikasi, dan keputusan/asumsi yang diambil.

Larangan kerja:

- Jangan lompat fase atau mengerjakan beberapa fase sekaligus tanpa izin.
- Jangan mengklaim "selesai" tanpa benar-benar menjalankan dan memverifikasi.
- Jangan menyembunyikan error atau melewatkannya. Laporkan apa adanya.
- Jangan menghapus atau menimpa file milik saya tanpa konfirmasi.
- Commit kecil per fase dengan pesan singkat (bahasa Inggris, contoh: `feat: add post CRUD api`).

---

## 12. Definition of Done (Checklist Akhir)

- [ ] Sign Up, Sign In, Sign Out berfungsi end-to-end
- [ ] Daftar post dengan pagination server-side (10/halaman)
- [ ] Detail, buat, edit, hapus post berfungsi
- [ ] User hanya bisa edit/hapus post miliknya (403 jika bukan pemilik)
- [ ] Semua endpoint `/api/posts*` menolak akses tanpa login (401)
- [ ] (TAMBAHAN) Landing page `/` dan detail `/read/[id]` bisa dibuka tanpa login; endpoint publik tidak mengekspos email atau data user selain nama
- [ ] Backend mengikuti layer 7.1: Controller tipis, tulis di Action, baca di Service, validasi di Request, tanpa query atau logic di Controller
- [ ] Status code sesuai: 200, 201, 401, 403, 404, 422
- [ ] Semua tabel dibuat lewat migration; database MySQL/PostgreSQL
- [ ] `.env.example` ada (Laravel dan Next.js), tanpa rahasia
- [ ] UI memakai DaisyUI dengan theme `brand` (warna, font, radius sesuai bagian 8.1), bersih dan rapi
- [ ] Tampilan rapi di mobile dan desktop, teks lolos kontras 4.5:1, tanpa logo/slogan/dark mode
- [ ] README lengkap (instal, jalankan, struktur, keputusan teknis)
- [ ] Satu repo dengan `/laravel` dan `/nextjs`
- [ ] Tidak ada fitur dari daftar "di luar scope" (bagian 4.4)
- [ ] (Bonus) Docker Compose berjalan
