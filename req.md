# Subscription Tracker — Requirement

## Masalah
Langganan numpuk (musik, cloud, AI, hosting, streaming) dan susah tahu: total per bulan berapa, mana yang sebentar lagi ditagih, mana yang lupa tidak dipakai.

## Fitur inti (versi paling sederhana)

1. **Daftar langganan** — nama, harga, siklus tagihan, tanggal tagihan berikutnya, kategori, status.
2. **Tambah / edit / hapus** langganan.
3. **Total biaya** — total per bulan dan per tahun (semua siklus disamakan ke bulanan).
4. **Jatuh tempo terdekat** — daftar langganan yang tagihannya ≤ 7 hari lagi.
5. **Status aktif / jeda / berhenti** — yang jeda & berhenti tidak dihitung ke total.

Empat itu sudah cukup jadi aplikasi yang berguna. Sisanya nanti.

## Model data (paling sederhana)

Langganan:

| field | tipe | keterangan |
|---|---|---|
| id | number | otomatis |
| name | string | "Netflix" |
| price | number | harga per siklus, rupiah |
| cycle | `monthly` \| `yearly` | default `monthly` |
| nextDueDate | string `YYYY-MM-DD` | tanggal tagihan berikutnya |
| category | string | "Hiburan", "Kerja", "Hosting" |
| status | `active` \| `paused` \| `cancelled` | default `active` |

Endpoint minimal:

| method | path | fungsi |
|---|---|---|
| GET | /subscriptions | daftar + ringkasan total |
| POST | /subscriptions | tambah |
| PATCH | /subscriptions/:id | edit (mis. jeda) |
| DELETE | /subscriptions/:id | hapus |

## Aturan hitung

- Biaya bulanan: `monthly` → price; `yearly` → price / 12.
- Total bulanan = jumlah biaya bulanan semua langganan `active`.
- Total tahunan = total bulanan × 12.
- Setelah tagihan lewat, `nextDueDate` maju 1 bulan (monthly) atau 1 tahun (yearly).

## Belum dikerjakan (sengaja)

- Login / multi-user
- Database — mulai dari data di memori, pindah DB kalau sudah stabil
- Reminder email/WA/push
- Kurs mata uang asing, konversi otomatis
- Grafik, kategori kustom, filter & sorting lanjutan
- Integrasi payment gateway / tarik data tagihan otomatis

## Selesai kalau

Bisa mengisi 5 langganan dengan siklus campuran, total bulanan & tahunan keluar angka benar, dan langganan yang tagihannya ≤ 7 hari tampil di daftar jatuh tempo.
