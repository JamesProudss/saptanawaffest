# 🎪 SAPTANAWAFEST 2026 — Sistem Tiket

## Struktur Project

```
saptanawafest/
├── server.js           ← Backend Node.js + Express
├── package.json
├── data/
│   └── tickets.json    ← Database tiket (auto-terisi)
└── public/
    ├── index.html      ← SPA shell (1 file HTML)
    ├── css/
    │   └── style.css   ← Semua styling
    └── js/
        └── app.js      ← SPA router + semua logic
```

## Cara Menjalankan

### 1. Install dependencies
```bash
npm install
```

### 2. Jalankan server
```bash
node server.js
```
atau pakai nodemon (auto-restart saat file berubah):
```bash
npm run dev
```

### 3. Buka browser
```
http://localhost:3000
```

---

## Halaman & Fitur

| Path | Fungsi |
|---|---|
| `/` | Landing page + form pesan tiket |
| `/ticket?id=XXX` | Tiket digital + QR code + download/print |
| `/validate?id=XXX` | Scan QR → info tiket (mode tamu) |
| `/validate?id=XXX&admin=1` | Scan QR → check-in (mode panitia) |
| `/admin` | Login + dashboard panitia |

---

## Login Panitia

| Username | Password |
|---|---|
| `panitia` | `snf2026` |
| `admin` | `admin123` |

> Bisa diubah di `server.js` bagian `const ADMINS`

---

## API Endpoints

| Method | Path | Keterangan |
|---|---|---|
| POST | `/api/order` | Pesan tiket baru |
| GET | `/api/ticket/:id` | Ambil data tiket |
| POST | `/api/login` | Login admin |
| GET | `/api/tickets` | Semua tiket (admin) |
| POST | `/api/checkin/:id` | Check-in tiket |

---

## Alur Sistem

1. **Peserta** buka `/` → isi form → dapat tiket digital
2. **Tiket** punya QR code yang mengarah ke `/validate?id=XXX`
3. **Peserta scan** → tampil info tiket saja (read-only)
4. **Panitia scan** via dashboard → tampil info + tombol check-in
5. **Dashboard admin** → statistik real-time + list semua tiket
