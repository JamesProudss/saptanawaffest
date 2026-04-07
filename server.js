const express = require('express');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'tickets.json');

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function readTickets() {
  if (!fs.existsSync(DATA_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  } catch {
    return [];
  }
}

function writeTickets(tickets) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tickets, null, 2));
}

function generateTicketId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let id = 'SNF-';
  for (let i = 0; i < 8; i++) {
    id += chars[Math.floor(Math.random() * chars.length)];
  }
  return id;
}

// ─── AUTH ─────────────────────────────────────────────────────────────────────

const ADMINS = [
  { username: 'panitia', password: 'snf2026', name: 'Panitia SNF' },
  { username: 'ardhya', password: 'iniardhya', name: 'Admin Utama' },
];

// ─── API ROUTES ───────────────────────────────────────────────────────────────

// POST /api/order — pesan tiket baru
app.post('/api/order', (req, res) => {
  const { name, email, phone, type } = req.body;

  if (!name || !email || !phone || !type) {
    return res.status(400).json({ success: false, message: 'Semua field wajib diisi.' });
  }

  if (!['Regular', 'VIP'].includes(type)) {
    return res.status(400).json({ success: false, message: 'Tipe tiket tidak valid.' });
  }

  const tickets = readTickets();
  const ticket = {
    id: generateTicketId(),
    name,
    email,
    phone,
    type,
    orderedAt: new Date().toISOString(),
    checkedIn: false,
    checkedInAt: null,
  };

  tickets.push(ticket);
  writeTickets(tickets);

  res.json({ success: true, ticketId: ticket.id });
});

// GET /api/ticket/:id — ambil data tiket
app.get('/api/ticket/:id', (req, res) => {
  const tickets = readTickets();
  const ticket = tickets.find(t => t.id === req.params.id);
  if (!ticket) return res.status(404).json({ success: false, message: 'Tiket tidak ditemukan.' });
  res.json({ success: true, ticket });
});

// POST /api/login — login admin
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const admin = ADMINS.find(a => a.username === username && a.password === password);
  if (!admin) return res.status(401).json({ success: false, message: 'Username atau password salah.' });
  res.json({ success: true, name: admin.name, username: admin.username });
});

// GET /api/tickets — semua tiket (admin only, pakai query key)
app.get('/api/tickets', (req, res) => {
  const { username, password } = req.query;
  const admin = ADMINS.find(a => a.username === username && a.password === password);
  if (!admin) return res.status(401).json({ success: false, message: 'Unauthorized.' });
  const tickets = readTickets();
  res.json({ success: true, tickets });
});

// POST /api/checkin/:id — check-in tiket (admin only)
app.post('/api/checkin/:id', (req, res) => {
  const { username, password } = req.body;
  const admin = ADMINS.find(a => a.username === username && a.password === password);
  if (!admin) return res.status(401).json({ success: false, message: 'Unauthorized.' });

  const tickets = readTickets();
  const idx = tickets.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Tiket tidak ditemukan.' });
  if (tickets[idx].checkedIn) {
    return res.status(400).json({ success: false, message: 'Tiket sudah check-in sebelumnya.' });
  }

  tickets[idx].checkedIn = true;
  tickets[idx].checkedInAt = new Date().toISOString();
  writeTickets(tickets);

  res.json({ success: true, ticket: tickets[idx] });
});

// ─── SPA FALLBACK ─────────────────────────────────────────────────────────────
// Semua route selain /api → serve index.html (SPA routing)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ─── START ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🎪 SAPTANAWAFEST Server running!`);
  console.log(`   Local:   http://localhost:${PORT}`);
  console.log(`   Buka browser dan akses URL di atas.\n`);
});
