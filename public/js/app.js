/* ═══════════════════════════════════════════════════════════════════════════════
   SAPTANAWAFEST 2026 — app.js
   SPA Router + Page Controllers
   ═══════════════════════════════════════════════════════════════════════════════ */

const State = {
  admin: null,          // { username, name } jika sudah login
  selectedTicket: '',   // 'Regular' | 'VIP'
};

const routes = {
  '/': renderHome,
  '/ticket': renderTicket,
  '/validate': renderValidate,
  '/admin': renderAdmin,
};

function navigate(path) {
  window.history.pushState({}, '', path);
  render();
}

function render() {
  const path = window.location.pathname;
  const handler = routes[path] || render404;
  const app = document.getElementById('app');
  app.innerHTML = '';
  handler(app);
}

window.addEventListener('popstate', render);
document.addEventListener('DOMContentLoaded', render);

async function api(method, url, body) {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json' },
  };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(url, opts);
  return res.json();
}

function buildNav() {
  const nav = document.createElement('nav');
  nav.className = 'nav';
  nav.innerHTML = `
    <div class="nav-logo" data-link="/" style="display:flex;align-items:center;gap:0.5rem">
      <img src="/img/logo.png" alt="Logo" height="32" onerror="this.style.display='none'">
      SAPTANAWAFEST
    </div>
    <ul class="nav-links">
      <li><a data-link="/#tiket">Tiket</a></li>
      <li><a data-link="/#pesan">Pesan</a></li>
      <li><a data-link="/#merch">Merchandise</a></li>
    </ul>
    <button class="nav-admin" data-link="/admin">Panitia Login</button>
  `;
  nav.querySelectorAll('[data-link]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      const href = el.dataset.link;
      if (href.includes('#')) {
        const [path, hash] = href.split('#');
        if (window.location.pathname !== path) {
          navigate(path || '/');
          setTimeout(() => scrollToId(hash), 100);
        } else {
          scrollToId(hash);
        }
      } else {
        navigate(href);
      }
    });
  });
  return nav;
}

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function buildFooter() {
  const f = document.createElement('footer');

  f.style.flexDirection = 'column';
  f.style.gap = '1.5rem';
  f.style.textAlign = 'center';
  f.style.paddingTop = '4rem';

  f.innerHTML = `
    <div class="support-section" style="margin-bottom: 1rem; display: flex; flex-direction: column; align-items: center; gap: 0.8rem; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 3rem; width: 100%; max-width: 600px; margin: 0 auto;">
      <div style="font-family:'Syne', sans-serif; font-weight:700; font-size:1.2rem; color:#fff;">Punya Pertanyaan atau Kendala?</div>
      <p style="color:#aaa; font-size:0.9rem; margin:0">Tim support kami siap membantu kendala pembelian tiket atau merchandise.</p>
      <a href="https://wa.me/6282127711194?text=Halo%20Admin%20Saptanawafest,%20saya%20butuh%20bantuan%20terkait..." target="_blank" class="btn" style="display:flex; align-items:center; gap:0.5rem; background:#25D366; color:#fff; text-decoration:none; padding:12px 24px; border-radius:50px; font-weight:700; margin-top:0.5rem; filter: drop-shadow(0 4px 10px rgba(37,211,102,0.3)); border:none;">
        <span style="font-size:1.2rem">💬</span> Hubungi Support WhatsApp
      </a>
    </div>
    
    <div>
      <div class="footer-logo">SAPTANAWAFEST</div>
      <div class="footer-text">Bandung · 15 April 2026 · © 2026 Saptanawafest. All rights reserved.</div>
    </div>
  `;
  return f;
}

function buildLoading() {
  const d = document.createElement('div');
  d.className = 'loading';
  d.innerHTML = `<div class="spinner"></div><span>Memuat...</span>`;
  return d;
}

function renderHome(app) {
  app.appendChild(buildNav());

  const hero = document.createElement('section');
  hero.className = 'hero page';
  hero.innerHTML = `
    <div class="hero-bg"></div>
    <div class="hero-date">15 April 2026</div>
    <h1 class="hero-title">
      SAPTANAWA<span class="gold">FEST</span>
    </h1>
    <p class="hero-sub">Bandung · West Java · Indonesia</p>
    <div class="hero-info">
      <div class="info-item">
        <div class="info-label">Tanggal</div>
        <div class="info-value">15 April 2026</div>
      </div>
      <div class="info-item">
        <div class="info-label">Lokasi</div>
        <div class="info-value">Bandung, Jawa Barat</div>
      </div>
      <div class="info-item">
        <div class="info-label">Kategori</div>
        <div class="info-value">Regular & VIP</div>
      </div>
    </div>
    <div class="scroll-hint">Scroll</div>
  `;
  app.appendChild(hero);

  const section = document.createElement('section');
  section.className = 'section';
  section.id = 'tiket';
  section.innerHTML = `
    <div class="section-label">Pilih Tiketmu</div>
    <h2 class="section-title">KATEGORI<br>TIKET</h2>
    <p class="section-desc">Pilih kategori tiket yang sesuai lalu isi form pemesanan di bawah.</p>

    <div class="ticket-cards">
      <div class="ticket-card regular" id="card-Regular">
        <div class="type-badge">Regular</div>
        <div class="card-name">REGULAR<br>PASS</div>
        <ul class="card-perks">
          <li>Akses area festival</li>
          <li>General standing area</li>
          <li>Festival merchandise bag</li>
          <li>Food & beverage access</li>
        </ul>
        <div class="card-price">Rp 150.000 <span>/ orang</span></div>
      </div>
      <div class="ticket-card vip" id="card-VIP">
        <div class="type-badge">VIP</div>
        <div class="card-name">VIP<br>EXPERIENCE</div>
        <ul class="card-perks">
          <li>Priority entrance</li>
          <li>VIP lounge access</li>
          <li>Exclusive merchandise set</li>
          <li>Meet &amp; greet session</li>
          <li>Premium F&amp;B package</li>
        </ul>
        <div class="card-price">Rp 350.000 <span>/ orang</span></div>
      </div>
    </div>

    <div class="order-form" id="pesan">
      <div class="form-grid">
        <div class="form-group">
          <label>Nama Lengkap</label>
          <input type="text" id="inputName" placeholder="Masukkan nama lengkap" />
        </div>
        <div class="form-group">
          <label>Email</label>
          <input type="email" id="inputEmail" placeholder="email@kamu.com" />
        </div>
        <div class="form-group">
          <label>No. WhatsApp</label>
          <input type="tel" id="inputPhone" placeholder="08xxxxxxxxxx" />
        </div>
        <div class="form-group">
          <label>Tipe Tiket</label>
          <div class="selected-display" id="selectedDisplay">— Pilih tiket di atas —</div>
        </div>
      </div>
      <button class="btn btn-primary btn-full" id="btnOrder">DAPATKAN TIKET SEKARANG</button>
    </div>
  `;
  app.appendChild(section);

  const merchSection = document.createElement('div');
  merchSection.className = 'container';
  merchSection.id = 'merch';
  merchSection.style.maxWidth = '1100px';
  merchSection.style.margin = '0 auto';
  merchSection.style.padding = '6rem 2rem 4rem';
  merchSection.innerHTML = `
    <div class="section-title" style="text-align:center; font-family:'Bebas Neue', sans-serif; font-size:clamp(2.5rem, 5vw, 4rem); letter-spacing:2px; margin-bottom:0.5rem; line-height:1.2; color:#fff;">OFFICIAL MERCHANDISE</div>
    <div class="section-subtitle" style="text-align:center; color:#aaa; margin-bottom:3rem; font-family:'DM Sans', sans-serif; font-size:1rem;">Bawa pulang memori Saptanawafest dengan merchandise eksklusif kami!</div>
    
    <div class="merch-grid">
      <div class="merch-card">
        <div class="merch-img-wrap"><img src="/img/merch-lanyard.png" alt="Lanyard Saptanawa" onerror="this.src='/img/ticket-bg.png'"></div>
        <div class="merch-info">
          <h3>Exclusive Lanyard</h3>
          <div class="merch-price">Rp 45.000</div>
          <button class="btn btn-primary" style="width:100%; margin-top:1rem; border-radius:6px; padding:0.6rem">Tambah ke Keranjang</button>
        </div>
      </div>
      
      <div class="merch-card">
        <div class="merch-img-wrap"><img src="/img/merch-totebag.png" alt="Totebag Saptanawa" onerror="this.src='/img/ticket-bg.png'"></div>
        <div class="merch-info">
          <h3>Canvas Totebag</h3>
          <div class="merch-price">Rp 120.000</div>
          <button class="btn btn-primary" style="width:100%; margin-top:1rem; border-radius:6px; padding:0.6rem">Tambah ke Keranjang</button>
        </div>
      </div>
      
      <div class="merch-card">
        <div class="merch-img-wrap"><img src="/img/merch-keychain.png" alt="Gantungan Kunci Saptanawa" onerror="this.src='/img/ticket-bg.png'"></div>
        <div class="merch-info">
          <h3>Character Keychain</h3>
          <div class="merch-price">Rp 30.000</div>
          <button class="btn btn-primary" style="width:100%; margin-top:1rem; border-radius:6px; padding:0.6rem">Tambah ke Keranjang</button>
        </div>
      </div>
      
      <div class="merch-card">
        <div class="merch-img-wrap"><img src="/img/merch-notebook.png" alt="Notebook Saptanawa" onerror="this.src='/img/ticket-bg.png'"></div>
        <div class="merch-info">
          <h3>Premium Notebook</h3>
          <div class="merch-price">Rp 65.000</div>
          <button class="btn btn-primary" style="width:100%; margin-top:1rem; border-radius:6px; padding:0.6rem">Tambah ke Keranjang</button>
        </div>
      </div>
    </div>
  `;
  app.appendChild(merchSection);

  merchSection.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      alert("Fitur Keranjang Merchandise akan tersedia segera!");
    });
  });

  app.appendChild(Object.assign(document.createElement('div'), { className: 'divider' }));
  app.appendChild(buildFooter());

  const modal = buildModal();
  app.appendChild(modal.el);

  ['Regular', 'VIP'].forEach(type => {
    document.getElementById('card-' + type).addEventListener('click', () => selectTicket(type));
  });

  document.getElementById('btnOrder').addEventListener('click', submitOrder);

  if (State.selectedTicket) selectTicket(State.selectedTicket);

  function selectTicket(type) {
    State.selectedTicket = type;
    document.querySelectorAll('.ticket-card').forEach(c => c.classList.remove('selected'));
    document.getElementById('card-' + type).classList.add('selected');
    const disp = document.getElementById('selectedDisplay');
    disp.textContent = type + ' Pass';
    disp.style.color = type === 'VIP' ? 'var(--gold)' : 'var(--cyan)';
    disp.style.fontStyle = 'normal';
    document.getElementById('pesan').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  async function submitOrder() {
    const name = document.getElementById('inputName').value.trim();
    const email = document.getElementById('inputEmail').value.trim();
    const phone = document.getElementById('inputPhone').value.trim();
    const type = State.selectedTicket;

    if (!name) return alert('Nama wajib diisi!');
    if (!email || !email.includes('@')) return alert('Email tidak valid!');
    if (!phone) return alert('No. WhatsApp wajib diisi!');
    if (!type) return alert('Pilih tipe tiket terlebih dahulu!');

    const btn = document.getElementById('btnOrder');
    btn.disabled = true;
    btn.textContent = 'Memproses...';

    try {
      const data = await api('POST', '/api/order', { name, email, phone, type });
      if (!data.success) throw new Error(data.message);

      modal.open(
        '🎫',
        'TIKET BERHASIL!',
        `Hei ${name}! Tiket ${type} kamu sudah siap. ID: ${data.ticketId}`,
        data.ticketId
      );
    } catch (err) {
      alert('Gagal memesan tiket: ' + err.message);
    }

    btn.disabled = false;
    btn.textContent = 'DAPATKAN TIKET SEKARANG';
  }

  function buildModal() {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal">
        <span class="modal-icon" id="mIcon">🎫</span>
        <div class="modal-title" id="mTitle"></div>
        <div class="modal-desc"  id="mDesc"></div>
        <div class="modal-actions">
          <button class="btn btn-primary" id="mTicketBtn">LIHAT TIKET SAYA</button>
          <button class="btn btn-outline" id="mClose">Nanti Saja</button>
        </div>
      </div>
    `;

    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
    overlay.querySelector('#mClose').addEventListener('click', close);

    function open(icon, title, desc, ticketId) {
      overlay.querySelector('#mIcon').textContent = icon;
      overlay.querySelector('#mTitle').textContent = title;
      overlay.querySelector('#mDesc').textContent = desc;
      overlay.querySelector('#mTicketBtn').onclick = () => navigate('/ticket?id=' + ticketId);
      overlay.classList.add('open');
    }
    function close() { overlay.classList.remove('open'); }

    return { el: overlay, open, close };
  }
}

function renderTicket(app) {
  const params = new URLSearchParams(window.location.search);
  const ticketId = params.get('id');

  app.appendChild(buildNav());

  const page = document.createElement('div');
  page.className = 'ticket-page page';
  page.appendChild(buildLoading());
  app.appendChild(page);

  if (!ticketId) {
    page.innerHTML = notFoundHTML('Tiket tidak ditemukan', 'URL tidak mengandung ID tiket yang valid.');
    return;
  }

  fetch('/api/ticket/' + ticketId)
    .then(r => r.json())
    .then(data => {
      if (!data.success) {
        page.innerHTML = notFoundHTML('Tiket tidak ditemukan', 'ID tiket tidak valid atau tidak ada dalam sistem.');
        return;
      }
      buildTicketPage(page, data.ticket);
    })
    .catch(() => {
      page.innerHTML = notFoundHTML('Gagal memuat', 'Tidak bisa terhubung ke server.');
    });

  function buildTicketPage(container, ticket) {
    const isVIP = ticket.type === 'VIP';
    const orderDate = new Date(ticket.orderedAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    const validateUrl = window.location.origin + '/validate?id=' + ticket.id;

    container.innerHTML = `
      <div class="page-header">
        <button class="page-back" id="backBtn">← Kembali</button>
        <div class="page-title">TIKET DIGITALMU</div>
      </div>

      <div id="ticketEl" class="ticket-wrap">
        <!-- Template kosongan dari user -->
        <img src="/img/ticket-bg2.png" alt="Ticket Template" class="ticket-template" onerror="this.src='/img/ticket-bg.png'" />
        
        <div class="ticket-content">
          <div class="tt-top-date">RABU, 15 APRIL 2026</div>
          <div class="tt-top-venue">BANDUNG, JAWA BARAT</div>

          <div class="tt-qr" id="qrcode"></div>
          <div class="tt-type">${ticket.type.toUpperCase()}</div>
          <div class="tt-id">TICKET ${ticket.id.toUpperCase()}</div>
          <div class="tt-date"><span class="lbl">DATE</span> RABU, 15 APRIL 2026</div>
          <div class="tt-time"><span class="lbl">TIME</span> 03 00 PM</div>
          <div class="tt-venue"><span class="lbl">VENUE</span> BANDUNG, JAWA BARAT</div>
          // <div class="tt-name-holder"><span class="lbl">HOLDER</span> ${ticket.name.toUpperCase()}</div>
        </div>
      </div>

      <div class="ticket-actions">
        <button class="btn btn-primary" id="btnDownload">⬇ Download Tiket</button>
        <button class="btn btn-outline" id="btnPrint">🖨 Print</button>
        <button class="btn btn-outline" id="btnHome">← Pesan Lagi</button>
      </div>

      <p class="ticket-note">
        Simpan tiket ini. Tunjukkan QR code kepada panitia saat memasuki venue.<br>
        Download atau screenshot tiket sebagai bukti pembelian.
      </p>
    `;

    container.querySelector('#backBtn').addEventListener('click', () => navigate('/'));
    container.querySelector('#btnHome').addEventListener('click', () => navigate('/'));
    container.querySelector('#btnPrint').addEventListener('click', () => window.print());
    container.querySelector('#btnDownload').addEventListener('click', downloadTicket);

    setTimeout(() => {
      new QRCode(document.getElementById('qrcode'), {
        text: validateUrl,
        width: 112,
        height: 112,
        colorDark: '#000000',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H,
      });
    }, 100);

    async function downloadTicket() {
      const btn = container.querySelector('#btnDownload');
      btn.disabled = true;
      btn.textContent = 'Memproses...';
      try {
        const canvas = await html2canvas(document.getElementById('ticketEl'), {
          scale: 3,
          backgroundColor: '#ffffff',
          useCORS: true,
          logging: false,
        });
        const link = document.createElement('a');
        link.download = `tiket-saptanawafest-${ticket.id}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      } catch {
        alert('Gagal download. Coba screenshot manual ya!');
      }
      btn.disabled = false;
      btn.textContent = '⬇ Download Tiket';
    }
  }

  function notFoundHTML(title, desc) {
    return `
      <div style="text-align:center;padding:4rem 1rem;color:var(--muted)">
        <div style="font-family:'Bebas Neue',sans-serif;font-size:3rem;margin-bottom:1rem">${title}</div>
        <p style="margin-bottom:2rem;font-size:0.88rem">${desc}</p>
        <button class="btn btn-primary" onclick="navigate('/')">← Kembali ke Beranda</button>
      </div>
    `;
  }
}

function renderValidate(app) {
  const params = new URLSearchParams(window.location.search);
  const ticketId = params.get('id');
  const isAdmin = params.get('admin') === '1';

  const page = document.createElement('div');
  page.className = 'validate-page page';
  page.appendChild(buildLoading());
  app.appendChild(page);

  if (!ticketId) {
    showError('ID tiket tidak ditemukan di URL.');
    return;
  }

  fetch('/api/ticket/' + ticketId)
    .then(r => r.json())
    .then(data => {
      if (!data.success) {
        showInvalid();
        return;
      }
      buildValidatePage(data.ticket);
    })
    .catch(() => showError('Tidak bisa terhubung ke server.'));

  function buildValidatePage(ticket) {
    const isCheckedIn = ticket.checkedIn;
    const isVIP = ticket.type === 'VIP';
    const orderDate = new Date(ticket.orderedAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

    let statusClass, statusIcon, statusTitle, statusDesc;
    if (isCheckedIn) {
      statusClass = 'used';
      statusIcon = '✅';
      statusTitle = 'SUDAH CHECK-IN';
      statusDesc = 'Tiket ini sudah digunakan untuk masuk ke venue.';
    } else {
      statusClass = 'valid';
      statusIcon = '🎫';
      statusTitle = 'TIKET VALID';
      statusDesc = 'Tiket ini sah dan belum digunakan.';
    }

    let checkinTimeHTML = '';
    if (isCheckedIn && ticket.checkedInAt) {
      const t = new Date(ticket.checkedInAt).toLocaleString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
      checkinTimeHTML = `
        <div class="checkin-time">
          <div class="checkin-time-label">Waktu Check-In</div>
          <div class="checkin-time-val">${t}</div>
        </div>
      `;
    }

    let panelHTML;
    if (isAdmin) {
      if (isCheckedIn) {
        panelHTML = `
          <div class="admin-panel">
            <div class="ap-title">Status Check-In</div>
            <div class="ap-desc">Peserta ini sudah check-in sebelumnya.</div>
            <div class="already-msg">✓ SUDAH CHECK-IN — TIDAK BISA DIGUNAKAN LAGI</div>
          </div>
          <button class="btn btn-outline btn-full" id="btnBackAdmin">← Kembali ke Dashboard</button>
        `;
      } else {
        panelHTML = `
          <div class="admin-panel">
            <div class="ap-title">Konfirmasi Kehadiran</div>
            <div class="ap-desc">Klik tombol di bawah untuk menandai peserta ini sebagai hadir. Tindakan ini tidak bisa dibatalkan.</div>
            <button class="btn btn-green btn-full" id="btnCheckin">✓ TANDAI CHECK-IN</button>
          </div>
          <button class="btn btn-outline btn-full" id="btnBackAdmin" style="margin-top:0.6rem">← Kembali ke Dashboard</button>
        `;
      }
    } else {
      panelHTML = `
        <div class="visitor-note">
          <strong>👀 Kamu melihat tiket ini sebagai tamu</strong>
          Hanya panitia yang bisa melakukan check-in saat event berlangsung.
        </div>
      `;
    }

    page.innerHTML = `
      <div class="v-container">
        <div class="v-brand">
          <div class="v-brand-name">SAPTANAWAFEST</div>
          <div class="v-brand-sub">Bandung · 15 April 2026 · Verifikasi Tiket</div>
        </div>

        <div class="status-banner ${statusClass}">
          <span class="status-icon">${statusIcon}</span>
          <div class="status-title">${statusTitle}</div>
          <div class="status-desc">${statusDesc}</div>
        </div>

        <div class="info-card">
          <div class="info-card-header">
            <div class="info-card-label">Detail Tiket</div>
            <div class="type-pill ${isVIP ? 'pill-vip' : 'pill-regular'}">${ticket.type} PASS</div>
          </div>
          <div class="info-rows">
            <div class="info-row"><div class="ir-label">Nama</div><div class="ir-val">${ticket.name}</div></div>
            <div class="info-row"><div class="ir-label">Email</div><div class="ir-val" style="font-size:0.76rem">${ticket.email}</div></div>
            <div class="info-row"><div class="ir-label">Event</div><div class="ir-val">SAPTANAWAFEST 2026</div></div>
            <div class="info-row"><div class="ir-label">Tanggal</div><div class="ir-val">15 April 2026</div></div>
            <div class="info-row"><div class="ir-label">Dipesan</div><div class="ir-val">${orderDate}</div></div>
            <div class="info-row"><div class="ir-label">ID Tiket</div><div class="ir-val mono">${ticket.id}</div></div>
          </div>
        </div>

        ${checkinTimeHTML}
        ${panelHTML}

        <div class="v-footer">
          <button id="btnHome">← Kembali ke Beranda</button>
        </div>
      </div>
    `;

    page.querySelector('#btnHome').addEventListener('click', () => navigate('/'));

    if (isAdmin) {
      page.querySelector('#btnBackAdmin').addEventListener('click', () => navigate('/admin'));
      if (!isCheckedIn) {
        page.querySelector('#btnCheckin').addEventListener('click', doCheckIn);
      }
    }

    async function doCheckIn() {
      const btn = page.querySelector('#btnCheckin');
      btn.disabled = true;
      btn.textContent = 'Memproses...';

      if (!State.admin) {
        alert('Session admin tidak ditemukan. Silakan login ulang.');
        navigate('/admin');
        return;
      }

      try {
        const data = await api('POST', '/api/checkin/' + ticketId, {
          username: State.admin.username,
          password: State.admin.password,
        });

        if (!data.success) throw new Error(data.message);

        buildValidatePage(data.ticket);
      } catch (err) {
        alert('Gagal check-in: ' + err.message);
        btn.disabled = false;
        btn.textContent = '✓ TANDAI CHECK-IN';
      }
    }
  }

  function showInvalid() {
    page.innerHTML = `
      <div class="v-container">
        <div class="v-brand">
          <div class="v-brand-name">SAPTANAWAFEST</div>
          <div class="v-brand-sub">Verifikasi Tiket</div>
        </div>
        <div class="status-banner invalid">
          <span class="status-icon">❌</span>
          <div class="status-title">TIKET TIDAK VALID</div>
          <div class="status-desc">ID tiket tidak ditemukan dalam sistem.<br>QR code mungkin rusak atau tiket tidak sah.</div>
        </div>
        <div class="v-footer"><button id="btnHome">← Kembali ke Beranda</button></div>
      </div>
    `;
    page.querySelector('#btnHome').addEventListener('click', () => navigate('/'));
  }

  function showError(msg) {
    page.innerHTML = `
      <div class="v-container">
        <div class="v-brand"><div class="v-brand-name">SAPTANAWAFEST</div></div>
        <div class="status-banner invalid">
          <span class="status-icon">⚠️</span>
          <div class="status-title">ERROR</div>
          <div class="status-desc">${msg}</div>
        </div>
        <div class="v-footer"><button id="btnHome">← Kembali</button></div>
      </div>
    `;
    page.querySelector('#btnHome').addEventListener('click', () => navigate('/'));
  }
}

function renderAdmin(app) {
  if (State.admin) {
    renderDashboard(app);
  } else {
    renderLogin(app);
  }
}

function renderLogin(app) {
  const page = document.createElement('div');
  page.className = 'login-screen page';
  page.innerHTML = `
    <div class="login-box">
      <div class="login-brand">
        <div class="login-brand-name">SAPTANAWAFEST</div>
        <div class="login-brand-sub">Admin Panel · Panitia Only</div>
      </div>
      <div class="login-card">
        <div class="login-title">MASUK SEBAGAI PANITIA</div>
        <div class="login-desc">Akses dashboard hanya untuk panitia resmi SAPTANAWAFEST 2026.</div>
        <div class="form-group" style="margin-bottom:1rem">
          <label>Username</label>
          <input type="text" id="loginUser" placeholder="Username panitia" autocomplete="off" />
        </div>
        <div class="form-group" style="margin-bottom:1.2rem">
          <label>Password</label>
          <input type="password" id="loginPass" placeholder="Password" />
        </div>
        <button class="btn btn-primary btn-full" id="btnLogin">MASUK →</button>
        <div class="login-error" id="loginErr">Username atau password salah!</div>
      </div>
      <div class="login-back">
        <button id="btnLoginBack">← Kembali ke Beranda</button>
      </div>
    </div>
  `;
  app.appendChild(page);

  page.querySelector('#btnLoginBack').addEventListener('click', () => navigate('/'));
  page.querySelector('#btnLogin').addEventListener('click', doLogin);
  page.querySelectorAll('input').forEach(inp => {
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });
  });

  async function doLogin() {
    const username = page.querySelector('#loginUser').value.trim();
    const password = page.querySelector('#loginPass').value;
    const errEl = page.querySelector('#loginErr');
    const btn = page.querySelector('#btnLogin');

    btn.disabled = true;
    btn.textContent = 'Memverifikasi...';
    errEl.style.display = 'none';

    try {
      const data = await api('POST', '/api/login', { username, password });
      if (!data.success) throw new Error(data.message);

      State.admin = { username, password, name: data.name };
      app.innerHTML = '';
      renderDashboard(app);
    } catch {
      errEl.style.display = 'block';
    }

    btn.disabled = false;
    btn.textContent = 'MASUK →';
  }
}

function renderDashboard(app) {
  let currentFilter = 'all';
  let allTickets = [];

  const topbar = document.createElement('div');
  topbar.className = 'topbar';
  topbar.innerHTML = `
    <div style="display:flex;align-items:center">
      <div class="topbar-brand">SAPTANAWAFEST</div>
      <div class="topbar-badge">Admin Panel</div>
    </div>
    <div class="topbar-right">
      <div class="admin-name">${State.admin.name}</div>
      <button class="btn-logout" id="btnLogout">Keluar</button>
    </div>
  `;
  app.appendChild(topbar);

  const statsBar = document.createElement('div');
  statsBar.className = 'stats-bar';
  statsBar.innerHTML = `
    <div class="stat-card stat-total">
      <div class="stat-label">Total Tiket</div>
      <div class="stat-value" id="statTotal">—</div>
    </div>
    <div class="stat-card stat-regular">
      <div class="stat-label">Regular</div>
      <div class="stat-value" id="statRegular">—</div>
    </div>
    <div class="stat-card stat-vip">
      <div class="stat-label">VIP</div>
      <div class="stat-value" id="statVIP">—</div>
    </div>
    <div class="stat-card stat-checkin">
      <div class="stat-label">Check-In</div>
      <div class="stat-value" id="statCheckin">—</div>
    </div>
  `;
  app.appendChild(statsBar);

  const main = document.createElement('div');
  main.className = 'main-content dashboard';
  main.innerHTML = `
    <div class="content-header" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem">
      <div class="content-title" style="margin:0">DAFTAR TIKET</div>
      <button class="btn btn-primary" id="btnScanQR" style="padding: 0.5rem 1rem; border-radius: 6px; font-weight: 700;">📸 SCAN TIKET</button>
    </div>
    <div style="margin-bottom:1rem" class="search-filter">
      <input type="text" class="search-input" id="searchInput" placeholder="Cari nama / ID..." />
      <button class="filter-btn active" data-filter="all">Semua</button>
      <button class="filter-btn" data-filter="Regular">Regular</button>
      <button class="filter-btn" data-filter="VIP">VIP</button>
      <button class="filter-btn" data-filter="checkin">Check-In</button>
    </div>
    
    <!-- Modal Scanner -->
    <div id="scanModal" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); z-index:9999; align-items:center; justify-content:center; flex-direction:column;">
      <div style="background:#16181e; padding: 2rem; border-radius: 12px; width: 90%; max-width: 500px; text-align:center; position:relative;">
        <button id="btnCloseScan" style="position:absolute; top: 1rem; right: 1rem; background:none; border:none; color:#fff; font-size:1.5rem; cursor:pointer;">&times;</button>
        <h3 style="margin-top:0; font-family:'Bebas Neue', sans-serif; letter-spacing:2px; font-size:2rem; color:#fff;">SCAN TIKET DIGITAL</h3>
        <p style="color:#aaa; font-size:0.9rem; margin-bottom:1rem;">Arahkan kamera ke QR Code Tiket Penonton</p>
        <div id="reader" style="width:100%; margin: 0 auto;"></div>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Nama</th>
            <th>Email</th>
            <th>Tipe</th>
            <th>ID Tiket</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody id="ticketTable"></tbody>
      </table>
    </div>
  `;
  app.appendChild(main);

  let html5QrCode = null;
  const scanModal = main.querySelector('#scanModal');
  const btnScanQR = main.querySelector('#btnScanQR');
  const btnCloseScan = main.querySelector('#btnCloseScan');

  btnScanQR.addEventListener('click', () => {
    scanModal.style.display = 'flex';

    if (!html5QrCode) {
      html5QrCode = new Html5Qrcode("reader");
      html5QrCode.start(
        { facingMode: "environment" }, // Prioritas kamera belakang
        { fps: 10 }, // Menghilangkan qrbox agar bisa scan di seluruh area layer kamera
        onScanSuccess,
        onScanFailure
      ).catch(err => {
        console.error("Gagal memulai kamera", err);
        alert("Gagal mengakses kamera! Pastikan ada kamera yang terhubung & diizinkan.");
      });
    }
  });

  btnCloseScan.addEventListener('click', () => {
    scanModal.style.display = 'none';
    if (html5QrCode) {
      html5QrCode.stop().then(() => {
        html5QrCode.clear();
        html5QrCode = null;
      }).catch(err => {
        console.log("Failed to stop scanner", err);
      });
    }
  });

  function onScanSuccess(decodedText, decodedResult) {
    console.log("Terbaca QR:", decodedText);
    if (decodedText.includes('/validate?id=')) {
      try {
        const url = new URL(decodedText);
        const ticketId = url.searchParams.get('id');
        if (ticketId) {
          scanModal.style.display = 'none';
          if (html5QrCode) {
            html5QrCode.stop().then(() => {
              html5QrCode.clear();
              html5QrCode = null;
              navigate('/validate?id=' + ticketId + '&admin=1');
            }).catch(e => {
              navigate('/validate?id=' + ticketId + '&admin=1');
            });
          } else {
            navigate('/validate?id=' + ticketId + '&admin=1');
          }
        }
      } catch (e) {
        console.error("Invalid URL format from QR", e);
        alert("Gagal membaca link tiket. Coba lagi.");
      }
    } else {
      alert("QR Code ini bukan QR Tiket Saptanawafest yang sah!\nIsi QR: " + decodedText);
    }
  }

  function onScanFailure(error) { }

  topbar.querySelector('#btnLogout').addEventListener('click', () => {
    State.admin = null;
    app.innerHTML = '';
    renderLogin(app);
  });

  main.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      main.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderTable();
    });
  });

  main.querySelector('#searchInput').addEventListener('input', renderTable);

  loadTickets();
  const interval = setInterval(loadTickets, 15000);

  window.addEventListener('popstate', () => clearInterval(interval), { once: true });

  async function loadTickets() {
    try {
      const data = await fetch(`/api/tickets?username=${State.admin.username}&password=${State.admin.password}`).then(r => r.json());
      if (!data.success) return;
      allTickets = data.tickets;
      updateStats();
      renderTable();
    } catch { /* silent */ }
  }

  function updateStats() {
    document.getElementById('statTotal').textContent = allTickets.length;
    document.getElementById('statRegular').textContent = allTickets.filter(t => t.type === 'Regular').length;
    document.getElementById('statVIP').textContent = allTickets.filter(t => t.type === 'VIP').length;
    document.getElementById('statCheckin').textContent = allTickets.filter(t => t.checkedIn).length;
  }

  function renderTable() {
    const search = main.querySelector('#searchInput').value.toLowerCase();
    let filtered = allTickets.filter(t => {
      const matchSearch = !search || t.name.toLowerCase().includes(search) || t.id.toLowerCase().includes(search) || t.email.toLowerCase().includes(search);
      const matchFilter = currentFilter === 'all' || (currentFilter === 'checkin' ? t.checkedIn : t.type === currentFilter);
      return matchSearch && matchFilter;
    });

    filtered.sort((a, b) => new Date(b.orderedAt) - new Date(a.orderedAt));

    const tbody = document.getElementById('ticketTable');
    if (!tbody) return;

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" class="empty-state">Tidak ada tiket ditemukan</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(t => `
      <tr>
        <td style="font-weight:500">${t.name}</td>
        <td class="td-email">${t.email}</td>
        <td class="td-type"><span class="${t.type === 'VIP' ? 'type-vip' : 'type-regular'}">${t.type}</span></td>
        <td class="td-id">${t.id}</td>
        <td class="td-status">
          <span class="${t.checkedIn ? 's-in' : 's-out'}">${t.checkedIn ? '✓ Check-In' : '— Belum'}</span>
        </td>
        <td>
          <button class="btn-detail" data-id="${t.id}">DETAIL →</button>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('.btn-detail').forEach(btn => {
      btn.addEventListener('click', () => {
        navigate('/validate?id=' + btn.dataset.id + '&admin=1');
      });
    });
  }
}

function render404(app) {
  app.appendChild(buildNav());
  const d = document.createElement('div');
  d.style.cssText = 'text-align:center;padding:10rem 1rem;position:relative;z-index:1';
  d.innerHTML = `
    <div style="font-family:'Bebas Neue',sans-serif;font-size:6rem;color:var(--muted);line-height:1">404</div>
    <p style="color:var(--muted);margin:1rem 0 2rem;font-size:0.9rem">Halaman tidak ditemukan.</p>
    <button class="btn btn-primary" onclick="navigate('/')">← Kembali ke Beranda</button>
  `;
  app.appendChild(d);
}
