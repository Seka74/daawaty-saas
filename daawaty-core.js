/**
 * Daawaty Core Engine v2.0 — Luxury Smart Wedding & VIP Event QR SaaS
 * - Real Full-Page Google OAuth 2.0 Account Chooser + Email/Phone Login
 * - 6 Distinct Luxury Invitation Themes + Single-Use Anti-Duplicate QR Check-In
 * - Completely separated Guest Invitation (invite.html), Host & Gate Scanner (host.html), Super Admin HQ (hq.html)
 */
(function (global) {
  const STATE_KEY = 'daawaty_enterprise_state_v2';
  const SESSION_KEY = 'daawaty_session_v2';
  const THEME_KEY = 'daawaty_ui_theme_v2';
  const GOOGLE_CLIENT_ID = '876345675638-3m731o5b6852qvib8u6k2mv13893dfin.apps.googleusercontent.com';

  const ICO = {
    spark: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>',
    qr: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/></svg>',
    users: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    palette: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
    heart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    map: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    calendar: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>',
    gift: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/></svg>',
    chart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/></svg>',
    moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    google: '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 5.04c1.94 0 3.51.68 4.75 1.81l3.48-3.48C18.14 1.38 15.35 0 12 0 7.31 0 3.25 2.69 1.28 6.6l4.06 3.15C6.31 6.86 8.92 5.04 12 5.04z"/><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.72 2.89c2.18-2.01 3.7-4.97 3.7-8.71z"/><path fill="#FBBC05" d="M5.34 14.25A7.2 7.2 0 0 1 4.96 12c0-.78.14-1.54.38-2.25L1.28 6.6A11.97 11.97 0 0 0 0 12c0 1.94.46 3.77 1.28 5.4l4.06-3.15z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.72-2.89c-1.08.72-2.45 1.16-4.21 1.16-3.08 0-5.69-1.82-6.66-4.71L1.28 17.4C3.25 21.31 7.31 24 12 24z"/></svg>'
  };

  const INVITE_THEMES = [
    { id: 'royal-gold', name: 'ذهبي ملكي', bg: 'linear-gradient(155deg,#0b0910,#1a1410)', accent: '#d4af37', cardBg: 'rgba(22,18,14,0.9)', text: '#faf5eb' },
    { id: 'emerald-velvet', name: 'زمردي مخملي', bg: 'linear-gradient(155deg,#051410,#0c2920)', accent: '#34d399', cardBg: 'rgba(7,26,20,0.9)', text: '#ecfdf5' },
    { id: 'pearl-ivory', name: 'لؤلؤي كلاسيكي', bg: 'linear-gradient(155deg,#fbf8f2,#eee6d8)', accent: '#9a6f14', cardBg: 'rgba(255,255,255,0.94)', text: '#1c1917' },
    { id: 'midnight-gala', name: 'ليلة فاخرة', bg: 'linear-gradient(155deg,#050b18,#0f1f3d)', accent: '#60a5fa', cardBg: 'rgba(12,24,48,0.9)', text: '#f0f9ff' },
    { id: 'rose-garden', name: 'وردي ناعم', bg: 'linear-gradient(155deg,#1b0b12,#2d121e)', accent: '#fb7185', cardBg: 'rgba(34,14,23,0.9)', text: '#fff1f2' },
    { id: 'modern-noir', name: 'أسود عصري', bg: 'linear-gradient(155deg,#070709,#141418)', accent: '#e5e7eb', cardBg: 'rgba(18,18,22,0.94)', text: '#ffffff' }
  ];

  function futureDateIso(days = 24) {
    const d = new Date(); d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }

  function defaultState() {
    return {
      event: {
        id: 'EVT-2026-01',
        title: 'حفل زفاف يوسف & سلمى',
        couple: 'يوسف & سلمى',
        type: 'حفل زفاف',
        date: futureDateIso(24),
        time: '20:00',
        venueName: 'قاعة رويال جاردن — فندق دوسيت التجمع الخامس',
        venueAddress: 'التجمع الخامس — شارع التسعين الجنوبي، القاهرة الجديدة',
        mapsUrl: 'https://maps.google.com/?q=Dusit+Thani+LakeView+Cairo',
        dressCode: 'ملابس رسمية (Formal / Evening Wear)',
        kidsPolicy: 'نرجو المعذرة — الدعوة للكبار فقط حرصاً على راحتكم',
        theme: 'royal-gold',
        instapayHandle: 'youssef.salma@instapay',
        schedule: [
          { time: '08:00 م', title: 'استقبال الضيوف والتصوير التذكاري' },
          { time: '09:00 م', title: 'دخول العروسين (الزفة الملكية)' },
          { time: '10:30 م', title: 'بوفيه العشاء الفاخر' },
          { time: '11:30 م', title: 'تقطيع التورتة والفقرة الغنائية' }
        ]
      },
      guests: [
        { code: 'DW-1001', name: 'م. كريم عبد الرحمن', phone: '01011223344', group: 'VIP', table: 'طاولة 1 (VIP)', companions: 2, rsvp: 'confirmed', checkedIn: false, checkedInAt: null, notes: '' },
        { code: 'DW-1002', name: 'د. ندى محمود', phone: '01122334455', group: 'أهل العروسة', table: 'طاولة 2', companions: 1, rsvp: 'confirmed', checkedIn: true, checkedInAt: '20:14', notes: '' },
        { code: 'DW-1003', name: 'أ. طارق السعيد', phone: '01233445566', group: 'أصدقاء العريس', table: 'طاولة 4', companions: 2, rsvp: 'pending', checkedIn: false, checkedInAt: null, notes: '' },
        { code: 'DW-1004', name: 'أ. منة الله شريف', phone: '01099887766', group: 'VIP', table: 'طاولة 1 (VIP)', companions: 1, rsvp: 'confirmed', checkedIn: false, checkedInAt: null, notes: '' },
      ],
      wishes: [
        { id: 'W1', name: 'م. كريم عبد الرحمن', msg: 'ألف مبروك يا أحلى عروسين! ربنا يبارك لكما ويجمع بينكما في خير دائماً.', approved: true, at: 'منذ ساعتين' },
        { id: 'W2', name: 'د. ندى محمود', msg: 'فرحتنا بيكم متتوصفش، مستنيين أجمل ليلة في السنة!', approved: true, at: 'منذ 5 ساعات' },
      ],
      halls: [
        { id: 'H-01', name: 'قاعات رويال جاردن — التجمع', owner: 'أ. وائل منصور', phone: '01012345678', plan: 'hall-monthly', price: 800, status: 'active', eventsCount: 18 },
        { id: 'H-02', name: 'إيليت ويدينج بلانر — زايد', owner: 'أ. سارة هشام', phone: '01198765432', plan: 'hall-monthly', price: 800, status: 'active', eventsCount: 12 },
        { id: 'H-03', name: 'حفل زفاف يوسف وسلمى', owner: 'يوسف عادل', phone: '01234567890', plan: 'single-event', price: 500, status: 'active', eventsCount: 1 },
      ]
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (!raw) { const s = defaultState(); save(s); return s; }
      return JSON.parse(raw);
    } catch { const s = defaultState(); save(s); return s; }
  }
  function save(s) { localStorage.setItem(STATE_KEY, JSON.stringify(s)); }
  function getSession() { try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch { return null; } }
  function setSession(u) { if (u) localStorage.setItem(SESSION_KEY, JSON.stringify(u)); else localStorage.removeItem(SESSION_KEY); }
  function initTheme() { const t = localStorage.getItem(THEME_KEY) || 'dark'; document.documentElement.setAttribute('data-theme', t); return t; }
  function toggleTheme() { const n = (document.documentElement.getAttribute('data-theme') || 'dark') === 'dark' ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', n); localStorage.setItem(THEME_KEY, n); return n; }
  function toast(msg) {
    let el = document.getElementById('dw-toast');
    if (!el) { el = document.createElement('div'); el.id = 'dw-toast'; el.className = 'dw-toast'; document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('show');
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 3200);
  }
  function startGoogleOAuth(role = 'host') {
    const redirectUri = location.origin + location.pathname;
    const state = encodeURIComponent(JSON.stringify({ role, app: 'daawaty' }));
    location.href = 'https://accounts.google.com/o/oauth2/v2/auth'
      + '?client_id=' + encodeURIComponent(GOOGLE_CLIENT_ID)
      + '&redirect_uri=' + encodeURIComponent(redirectUri)
      + '&response_type=token'
      + '&scope=' + encodeURIComponent('openid email profile')
      + '&prompt=select_account'
      + '&state=' + state;
  }
  async function handleGoogleReturn() {
    if (!location.hash || !location.hash.includes('access_token=')) return null;
    const hp = new URLSearchParams(location.hash.slice(1));
    const token = hp.get('access_token');
    history.replaceState(null, '', location.pathname + location.search);
    try {
      const r = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: 'Bearer ' + token } });
      const info = await r.json();
      const user = { name: info.name || 'مستخدم جوجل', email: info.email || '', provider: 'google', loginAt: new Date().toISOString() };
      setSession(user);
      return user;
    } catch { return null; }
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
  initTheme();
  global.DAAWATY = { load, save, getSession, setSession, initTheme, toggleTheme, toast, esc, startGoogleOAuth, handleGoogleReturn, ICO, INVITE_THEMES };
})(window);
