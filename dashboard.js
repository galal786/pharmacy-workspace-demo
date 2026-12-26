/* ============================================================================
   El Ezaby Pharmacies — Frontend Application v2
   Zero external dependencies. Live SQLite API + Interactive SVG Charts + POS.
   ============================================================================ */

const ICON_PATHS = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  boxes: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 5v9l9 5 9-5V8M12 13v9"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 20a2 2 0 0 0 4 0"/>',
  truck: '<path d="M2 5h13v12H2zM15 9h4l3 4v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
  spark: '<path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z"/>',
  history: '<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7M12 7v5l4 2"/>',
  refresh: '<path d="M20 7v5h-5M4 17v-5h5M5 9a8 8 0 0 1 14-2l1 5M4 12l1 5a8 8 0 0 0 14-2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  chart: '<path d="M4 3v17h17M8 15v-4m5 4V7m5 8V4"/>',
  trend: '<path d="M3 17l6-6 4 4 8-8M14 7h7v7"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  send: '<path d="m22 2-7 20-4-9-9-4 20-7ZM11 13 22 2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  alert: '<path d="M12 3 2 21h20L12 3Zm0 6v5m0 3v1"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  pulse: '<path d="M2 12h5l3-8 4 16 3-8h5"/>',
  network: '<rect x="8" y="2" width="8" height="7" rx="2"/><rect x="2" y="15" width="8" height="7" rx="2"/><rect x="14" y="15" width="8" height="7" rx="2"/><path d="M12 9v3H6v3m6-3h6v3"/>',
  receipt: '<path d="M5 3h14v19l-3-2-4 2-4-2-3 2zM8 8h8m-8 4h8m-8 4h5"/>',
  cash: '<rect x="2" y="5" width="20" height="14" rx="3"/><circle cx="12" cy="12" r="3"/><path d="M5 9h1m12 6h1"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>',
  barcode: '<path d="M3 5v14m3-14v14m4-14v14m2-14v14m4-14v14m3-14v14m2-14v14"/>',
  camera: '<path d="M4 7h3l2-2h6l2 2h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="3.5"/>',
  download: '<path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  swap: '<path d="M7 16V4m0 0L3 8m4-4 4 4M17 8v12m0 0 4-4m-4 4-4-4"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  volume: '<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/>',
  building: '<path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 11h4v10M2 21h20M8 7h4m-4 4h4m-4 4h4"/>',
  bot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9 17h6"/>',
  edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  wallet: '<path d="M3 7a2 2 0 0 1 2-2h14v4h-3a3 3 0 0 0 0 6h3v4H5a2 2 0 0 1-2-2V7Z"/><circle cx="16.5" cy="12" r="1"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/>',
  pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7ZM8.5 8.5l7 7"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>'
};

const CATEGORY_LABELS = {
  general: 'عام',
  pain: 'مسكنات',
  vitamins: 'فيتامينات',
  antibiotics: 'مضادات حيوية',
  chronic: 'أمراض مزمنة',
  respiratory: 'جهاز تنفسي',
  digestive: 'جهاز هضمي',
  skincare: 'عناية وبشرة',
  supplies: 'مستلزمات طبية'
};

function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (ICON_PATHS[name] || ICON_PATHS.grid) + '</svg>';
}

function hydrateIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach(el => {
    el.innerHTML = icon(el.dataset.icon);
  });
}
hydrateIcons();

const el = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isEn = () => document.documentElement.lang === 'en';
const locale = () => isEn() ? 'en-GB' : 'ar-EG';
const num = n => Number(n || 0).toLocaleString(locale());
const money = v => Number(v || 0).toLocaleString(locale(), { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ج.م';
const dateLabel = s => {
  if (!s) return '—';
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? String(s) : d.toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: 'numeric' });
};
const daysUntil = s => {
  if (!s) return 9999;
  return Math.floor((Date.parse(String(s).slice(0, 10)) - Date.parse(new Date().toISOString().slice(0, 10))) / 86400000);
};
const catLabel = c => CATEGORY_LABELS[c] || CATEGORY_LABELS.general;
const today = () => new Date().toISOString().slice(0, 10);

el('today').textContent = new Date().toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' });

// ============================================================================
// App State
// ============================================================================
const pageIds = [
  'command', 'pos', 'overview', 'network', 'inventory', 'alerts', 'decisions',
  'supplies', 'agentsPanel', 'sales', 'shifts', 'customers', 'suppliers',
  'reports', 'history', 'planning', 'shortageReports', 'invoiceImport'
];

let state = {};
let branch = '';
let posBranch = '1';
let posCategory = '';
let invCategory = '';
let alertMode = 'low';
let proposalFilter = 'pending';
let salesView = 'receipts';
let action = '';
let selected = null;
let cart = new Map();
let heldCarts = [];
let paymentMethod = 'cash';
let manualTender = false;
let lastReceipt = null;
let checkingOut = false;
let currentPlan = null;
let commandBusy = false;
let insightData = null;
let insightRequest = 0;
let planningMode = 'forecast';
let previousMedicalQuestion = '';
let audioEnabled = true;

try { audioEnabled = localStorage.getItem('elezaby-audio') !== 'off'; } catch {}
try { heldCarts = JSON.parse(localStorage.getItem('elezaby-held') || '[]'); } catch { heldCarts = []; }

// ============================================================================
// Toast, Confirm Dialog & Audio Feedback
// ============================================================================
function toast(text, type = 'success') {
  el('message').textContent = text;
  const stack = el('toastStack');
  const node = document.createElement('div');
  node.className = 'toast ' + type;
  const ic = type === 'error' ? 'alert' : type === 'warning' ? 'alert' : 'check';
  node.innerHTML = icon(ic) + '<span>' + esc(text) + '</span>';
  stack.append(node);
  setTimeout(() => {
    node.style.opacity = '0';
    node.style.transform = 'translateY(6px)';
    node.style.transition = 'opacity .2s, transform .2s';
    setTimeout(() => node.remove(), 220);
  }, type === 'error' ? 4500 : 3000);
}
function msg(text, type) {
  const inferred = type || (/تعذر|خطأ|غير |أقل|أكبر|فشل/.test(String(text)) ? 'error' : 'success');
  toast(text, inferred);
}

let confirmResolver = null;
function askConfirm(text, title = 'تأكيد العملية') {
  return new Promise(resolve => {
    confirmResolver = resolve;
    el('confirmTitle').textContent = title;
    el('confirmText').textContent = text;
    el('confirmModal').showModal();
  });
}
function resolveConfirm(ok) {
  const fn = confirmResolver;
  confirmResolver = null;
  if (el('confirmModal').open) el('confirmModal').close();
  if (fn) fn(ok);
}
el('confirmModal').addEventListener('cancel', e => {
  e.preventDefault();
  resolveConfirm(false);
});

let audioCtx = null;
function playBeep(freq = 880, dur = 0.06) {
  if (!audioEnabled) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.value = freq;
    osc.type = 'sine';
    gain.gain.value = 0.05;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch {}
}
function toggleAudio() {
  audioEnabled = !audioEnabled;
  try { localStorage.setItem('elezaby-audio', audioEnabled ? 'on' : 'off'); } catch {}
  el('beepLabel').textContent = audioEnabled ? 'الصوت مفعل' : 'الصوت مكتوم';
  if (audioEnabled) playBeep(720, 0.05);
}
el('beepLabel').textContent = audioEnabled ? 'الصوت مفعل' : 'الصوت مكتوم';

// ============================================================================
// Theme & Dark Mode
// ============================================================================
(() => {
  const select = el('themeSelect');
  const themes = ['ocean', 'mint', 'violet', 'rose', 'amber', 'slate'];
  function applyTheme(v) {
    const t = themes.includes(v) ? v : 'ocean';
    document.documentElement.dataset.theme = t;
    select.value = t;
    try { localStorage.setItem('elezaby-theme', t); } catch {}
  }
  let savedTheme = 'ocean';
  try { savedTheme = localStorage.getItem('elezaby-theme') || 'ocean'; } catch {}
  applyTheme(savedTheme);
  select.addEventListener('change', () => applyTheme(select.value));

  let savedMode = 'light';
  try { savedMode = localStorage.getItem('elezaby-mode') || 'light'; } catch {}
  applyColorMode(savedMode);
})();

function applyColorMode(mode) {
  const m = mode === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.mode = m;
  el('modeToggle').innerHTML = icon(m === 'dark' ? 'sun' : 'moon');
  try { localStorage.setItem('elezaby-mode', m); } catch {}
}
function toggleColorMode() {
  applyColorMode(document.documentElement.dataset.mode === 'dark' ? 'light' : 'dark');
}

// ============================================================================
// Navigation & Sidebar Drawer
// ============================================================================
document.querySelectorAll('.nav').forEach(a => {
  a.dataset.label = a.querySelector('span')?.textContent.trim() || a.textContent.trim();
  a.addEventListener('click', e => {
    e.preventDefault();
    goPage(a.dataset.target);
  });
});

function toggleSidebar(open) {
  el('sidebar').classList.toggle('open', open);
  el('sidebarBackdrop').hidden = !open;
}
function goPage(id) {
  if (!pageIds.includes(id)) id = 'command';
  toggleSidebar(false);
  if (location.hash.slice(1) === id) showPage(id);
  else location.hash = id;
}
function showPage(id) {
  if (window.pharmacySession?.user?.role === 'cashier') id = 'pos';
  if (!pageIds.includes(id)) id = 'command';
  pageIds.forEach(p => { const node = el(p); if (node) node.hidden = p !== id; });
  document.querySelectorAll('.nav').forEach(a => {
    const active = a.dataset.target === id;
    a.classList.toggle('active', active);
    if (active) el('crumbName').textContent = a.dataset.label;
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (id === 'pos') setTimeout(() => el('scanInput').focus(), 40);
  if (id === 'invoiceImport') fillInvoiceBranches();
  queueMicrotask(() => refreshInsights());
}
window.addEventListener('hashchange', () => {
  showPage(location.hash.slice(1));
  if (voiceActive && location.hash !== '#agentsPanel') stopVoice();
});
showPage(location.hash.slice(1) || 'command');

// ============================================================================
// API & State Loading
// ============================================================================
async function api(route, data) {
  const r = await fetch('/api/' + route, data === undefined ? {} : {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!r.headers.get('content-type')?.includes('application/json')) throw Error('الخادم غير متاح أو جلسة GitHub منتهية. أعد فتح الرابط وسجّل الدخول.'); const j = await r.json();
  if (!r.ok) throw Error(j.error || 'خطأ في الاتصال');
  return j;
}

async function load() {
  if (!window.pharmacySession?.user) return;
  try {
    state = await api('state' + (branch ? '?branch=' + encodeURIComponent(branch) : ''));
    if (window.pharmacySession.user.role === 'cashier') {
      branch = String(window.pharmacySession.user.branch_id); posBranch = branch;
      el('branchSelect').innerHTML = '';
      renderPOS();
    } else render();
  } catch (e) {
    msg('تعذر تحديث البيانات · ' + e.message, 'error');
  }
}

function updateExportLinks() {
  const q = branch ? '&branch=' + encodeURIComponent(branch) : '';
  const map = [
    ['exportInventoryBtn', 'inventory'],
    ['exportSalesBtn', 'sales'],
    ['exportInvoicesBtn', 'invoices'],
    ['exportReportsSalesBtn', 'sales'],
    ['exportReportsInvBtn', 'inventory'],
    ['exportMovesBtn', 'movements']
  ];
  for (const [id, type] of map) {
    const node = el(id);
    if (node) node.href = '/api/export?type=' + type + q;
  }
}

async function selectBranch(value) {
  const next = String(value || '');
  const nextPos = next || posBranch;
  if (nextPos !== posBranch && cart.size) {
    const ok = await askConfirm('تغيير الفرع سيمسح سلة البيع الحالية. متابعة؟', 'تغيير الفرع');
    if (!ok) {
      el('branchSelect').value = branch;
      el('posBranch').value = posBranch;
      return;
    }
  }
  if (nextPos !== posBranch) {
    cart.clear();
    manualTender = false;
    posBranch = nextPos;
  }
  branch = next;
  el('branchSelect').value = branch;
  load();
}
function changePosBranch(v) { selectBranch(v); }

// ============================================================================
// Master Render
// ============================================================================
function render() {
  updateExportLinks();
  el('branchSelect').innerHTML = '<option value="">كل الأفرع</option>' +
    (state.branches || []).map(b => '<option value="' + b.id + '">' + esc(b.name) + '</option>').join('');
  el('branchSelect').value = branch;

  const r = state.report || {};
  const low = (r.low || []).length;
  const exp = (r.expiry || []).length;
  const pending = (state.proposals || []).filter(p => p.status === 'pending');

  el('navCount').textContent = num(low + exp);
  el('proposalCount').textContent = num(pending.length);
  el('reviewed').textContent = 'آخر مراجعة · ' + (state.reviewed ? new Date(state.reviewed).toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' }) : '—');

  renderCommand();
  renderOverview();
  renderAlerts();
  renderCategoryChips();
  renderTable();
  renderBranches();
  renderDecisions();
  renderOrders();
  renderSales();
  renderSuppliers();
  renderShifts();
  renderCustomers();
  renderReports();
  renderMoves();
  renderAssistant();
  renderPOS();
  refreshInsights();
}

// ============================================================================
// SVG Chart Helpers (Interactive, zero-dependency)
// ============================================================================
function renderRevenueBarChart(containerId, days) {
  const box = el(containerId);
  if (!box) return;
  if (!days || !days.length) {
    box.innerHTML = '<p class="empty">لا توجد بيانات مبيعات.</p>';
    return;
  }
  const W = 680, H = 225, padL = 48, padR = 14, padT = 18, padB = 34;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const maxVal = Math.max(100, ...days.map(d => d.revenue));
  const step = plotW / days.length;
  const barW = Math.max(10, step * 0.62);

  let grid = '';
  for (let i = 0; i <= 4; i++) {
    const val = Math.round((maxVal * i) / 4);
    const y = padT + plotH - (plotH * i) / 4;
    grid += '<line x1="' + padL + '" y1="' + y + '" x2="' + (W - padR) + '" y2="' + y + '" stroke="var(--line)" stroke-dasharray="3 3"/>' +
      '<text x="' + (padL - 7) + '" y="' + (y + 4) + '" text-anchor="end" fill="var(--muted)" font-size="10.5">' + num(val) + '</text>';
  }

  let bars = '';
  let profitPts = [];
  days.forEach((d, idx) => {
    const x = padL + idx * step + (step - barW) / 2;
    const h = (d.revenue / maxVal) * plotH;
    const y = padT + plotH - h;
    const cx = x + barW / 2;
    const py = padT + plotH - (Math.max(0, d.profit) / maxVal) * plotH;
    profitPts.push(cx.toFixed(1) + ',' + py.toFixed(1));
    const lbl = d.day.slice(5);
    bars += '<g class="bar-hit" data-idx="' + idx + '" style="cursor:pointer">' +
      '<rect x="' + (padL + idx * step) + '" y="' + padT + '" width="' + step + '" height="' + plotH + '" fill="transparent"/>' +
      '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + Math.max(2, h).toFixed(1) + '" rx="5" fill="var(--accent)" opacity="0.86"/>' +
      (idx % 2 === 0 || days.length <= 7 ? '<text x="' + cx.toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" fill="var(--muted)" font-size="10">' + lbl + '</text>' : '') +
      '</g>';
  });

  const hasProfit = days.some(d => d.profit > 0);
  const profitLine = hasProfit
    ? '<polyline fill="none" stroke="var(--good)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="' + profitPts.join(' ') + '"/>'
    : '';

  box.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Revenue chart">' + grid + bars + profitLine + '</svg><div class="chart-tooltip" hidden></div>';
  const tip = box.querySelector('.chart-tooltip');
  const svg = box.querySelector('svg');
  box.querySelectorAll('.bar-hit').forEach(g => {
    g.addEventListener('pointerenter', () => {
      const d = days[Number(g.dataset.idx)];
      tip.innerHTML = esc(dateLabel(d.day)) + '<br>' + money(d.revenue) + ' · ' + num(d.transactions) + ' عملية' + (d.profit > 0 ? '<br>ربح تقديري: ' + money(d.profit) : '');
      tip.hidden = false;
      const rect = g.querySelector('rect:nth-child(2)').getBoundingClientRect();
      const boxRect = box.getBoundingClientRect();
      tip.style.left = (rect.left - boxRect.left + rect.width / 2) + 'px';
      tip.style.top = (rect.top - boxRect.top) + 'px';
    });
    g.addEventListener('pointerleave', () => { tip.hidden = true; });
  });
  if (svg) svg.addEventListener('pointerleave', () => { tip.hidden = true; });
}

function renderDonut(containerId, segments, centerTitle, centerSub) {
  const box = el(containerId);
  if (!box) return;
  const total = segments.reduce((s, x) => s + Math.max(0, x.value), 0);
  if (!total) {
    box.innerHTML = '<p class="empty">لا توجد بيانات كافية للعرض.</p>';
    return;
  }
  const R = 56, C = 2 * Math.PI * R;
  let offset = 0;
  const arcs = segments.filter(s => s.value > 0).map(s => {
    const frac = s.value / total;
    const len = frac * C;
    const arc = '<circle cx="72" cy="72" r="' + R + '" fill="none" stroke="' + s.color + '" stroke-width="18" stroke-dasharray="' + len.toFixed(2) + ' ' + C.toFixed(2) + '" stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 72 72)"/>';
    offset += len;
    return arc;
  }).join('');

  const legend = segments.map(s => {
    const pct = total ? Math.round((s.value / total) * 100) : 0;
    return '<div class="legend-item"><span class="legend-dot" style="background:' + s.color + '"></span><span>' + esc(s.label) + '</span><b style="margin-inline-start:auto">' + num(s.value) + ' (' + pct + '%)</b></div>';
  }).join('');

  box.innerHTML =
    '<svg viewBox="0 0 144 144" style="width:144px;height:144px;flex-shrink:0">' +
      '<circle cx="72" cy="72" r="' + R + '" fill="none" stroke="var(--line)" stroke-width="18"/>' + arcs +
      '<text x="72" y="69" text-anchor="middle" fill="var(--ink)" font-size="18" font-weight="800">' + esc(centerTitle) + '</text>' +
      '<text x="72" y="86" text-anchor="middle" fill="var(--muted)" font-size="10.5">' + esc(centerSub) + '</text>' +
    '</svg>' +
    '<div class="donut-legend">' + legend + '</div>';
}

function renderTopProductsList(containerId) {
  const box = el(containerId);
  if (!box) return;
  const list = state.topProducts || [];
  if (!list.length) { box.innerHTML = '<p class="empty">لا توجد مبيعات في آخر ٣٠ يومًا.</p>'; return; }
  const max = Math.max(1, ...list.map(x => x.revenue));
  box.innerHTML = list.slice(0, 6).map(p =>
    '<div class="dist-row">' +
      '<div class="dist-label"><span>' + esc(p.name) + ' <small>(' + num(p.units) + ' وحدة)</small></span><b>' + money(p.revenue) + '</b></div>' +
      '<div class="track"><span style="--bar:var(--accent);width:' + Math.max(4, (p.revenue / max) * 100) + '%"></span></div>' +
    '</div>'
  ).join('');
}

// ============================================================================
// Command Center
// ============================================================================
function renderCommand() {
  const r = state.report || {};
  const k = state.kpis || {};
  const pending = (state.proposals || []).filter(p => p.status === 'pending');

  el('agentMode').textContent = state.modelEnabled
    ? 'التشغيل المحلي · نموذج لغوي Ollama متصل'
    : 'التشغيل المحلي · قواعد تشغيلية وبحث بدائل موثّق';

  const metrics = [
    ['مبيعات اليوم', money(k.todayRevenue || 0), 'cash', num(k.todayTransactions || 0) + ' عملية بيع مسجلة', 'sales', 'mint'],
    ['قيمة المخزون', money(k.inventoryValue || r.value || 0), 'boxes', num(r.units || 0) + ' وحدة في ' + num(r.total || 0) + ' سجل', 'inventory', 'blue'],
    ['نواقص تحتاج متابعة', num((r.low || []).length), 'alert', 'أقل من الحد الأدنى · ' + num(k.openOrders || 0) + ' طلب وارد', 'alerts', 'amber'],
    ['قرارات معلقة', num(pending.length), 'spark', num(k.overdueInvoices || 0) + ' فاتورة متأخرة للموردين', 'decisions', pending.length ? 'rose' : '']
  ];
  el('commandMetrics').innerHTML = metrics.map(([label, value, ic, note, page, cls]) =>
    '<button type="button" class="kpi-card ' + cls + '" onclick="goPage(\'' + page + '\')">' +
      '<span class="kpi-label">' + label + '</span>' +
      '<span class="kpi-value">' + value + '</span>' +
      '<span class="kpi-icon">' + icon(ic) + '</span>' +
      '<span class="kpi-note">' + note + '</span>' +
    '</button>'
  ).join('');

  const lowRows = (r.low || []).slice().sort((a, b) => (a.available ?? a.quantity) - (b.available ?? b.quantity)).slice(0, 5);
  el('commandLowStock').innerHTML = lowRows.map(p =>
    '<div class="stock-watch-row">' +
      '<span class="stock-watch-icon">' + icon('boxes') + '</span>' +
      '<div><b>' + esc(p.name) + '</b><small>' + esc(p.branch_name) + '</small></div>' +
      '<span class="stock-watch-qty">' + num(p.available ?? p.quantity) + ' / ' + num(p.minimum) + '</span>' +
    '</div>'
  ).join('') || '<div class="watch-empty">' + icon('check') + ' لا توجد نواقص مسجلة حاليًا.</div>';

  el('commandDecisions').innerHTML = pending.slice(0, 4).map(p =>
    '<div class="decision-row">' +
      '<div><b>' + esc(p.name) + ' · #' + num(p.id) + '</b>' +
      '<small>' + esc(p.branch_name) + ' · ' + (p.kind === 'transfer' ? 'تحويل من ' + esc(p.source_name) : 'شراء') + ' · ' + num(p.quantity) + ' وحدة</small></div>' +
      '<div class="actions">' +
        '<button class="mini" type="button" onclick="decide(' + p.id + ',\'approve\')">اعتماد</button>' +
        '<button class="mini danger-ghost" type="button" onclick="decide(' + p.id + ',\'reject\')">رفض</button>' +
      '</div>' +
    '</div>'
  ).join('') || '<div class="command-empty">لا توجد قرارات معلقة حاليًا.</div>';

  const agents = state.agentStatus || [];
  el('agentRoster').innerHTML = agents.map(a =>
    '<div class="roster-row">' +
      '<span class="roster-icon">' + icon(a.icon) + '</span>' +
      '<div><b>' + esc(a.name) + '</b><small>' + esc(a.description) + '</small></div>' +
      '<span class="agent-count">' + num(a.count) + ' ' + esc(a.unit) + '</span>' +
    '</div>'
  ).join('');
}

function quickCommand(q) {
  el('commandInput').value = q;
  runCommand();
}
async function runCommand() {
  const question = el('commandInput').value.trim();
  if (!question || commandBusy) return;
  commandBusy = true;
  currentPlan = null;
  const box = el('commandResult');
  box.hidden = false;
  box.textContent = 'جارٍ تحليل الطلب…';
  try {
    const p = await api('plan', { question, branch_id: branch || null });
    currentPlan = { question, preview: p, branch_id: branch || null };
    const executable = ['review', 'order', 'count', 'decision'].includes(p.kind);
    const title = executable ? 'مراجعة قبل التنفيذ' : p.kind === 'info' ? 'نتيجة الوكلاء' : ['navigate', 'form', 'workflow'].includes(p.kind) ? 'فتح مساحة العمل' : 'مساعدة الوكلاء';
    box.innerHTML =
      '<div class="result-top"><span class="panel-icon">' + icon('spark') + '</span><b>' + title + '</b></div>' +
      '<p class="result-text">' + esc(p.message) + '</p>' +
      '<div class="result-actions">' +
        (executable ? '<button class="primary" type="button" onclick="executeCommand()">تأكيد التنفيذ</button>' : '') +
        (['form', 'workflow'].includes(p.kind) ? '<button class="primary" type="button" onclick="openCommandForm()">متابعة</button>' : '') +
        (p.page ? '<button class="secondary" type="button" onclick="goPage(\'' + p.page + '\')">فتح القسم</button>' : '') +
        '<button class="mini" type="button" onclick="dismissCommand()">إغلاق</button>' +
      '</div>';
  } catch (e) {
    box.textContent = 'تعذر تحليل الطلب · ' + e.message;
  } finally {
    commandBusy = false;
  }
}
function dismissCommand() { currentPlan = null; el('commandResult').hidden = true; }
async function executeCommand() {
  if (!currentPlan || commandBusy) return;
  const req = currentPlan;
  commandBusy = true;
  el('commandResult').textContent = 'جارٍ التنفيذ…';
  try {
    await api('execute', req);
    currentPlan = null;
    await load();
    el('commandResult').innerHTML = '<div class="result-top"><span class="panel-icon">' + icon('check') + '</span><b>اكتمل التنفيذ</b></div><p class="result-text">تم تسجيل العملية وتحديث البيانات بنجاح.</p><button class="mini" type="button" onclick="dismissCommand()">إغلاق</button>';
    toast('تم تنفيذ الأمر بنجاح');
  } catch (e) {
    currentPlan = null;
    el('commandResult').innerHTML = '<p class="bad-text">' + esc(e.message) + '</p><button class="mini" type="button" onclick="dismissCommand()">إغلاق</button>';
  } finally {
    commandBusy = false;
  }
}
el('commandForm').onsubmit = e => { e.preventDefault(); runCommand(); };
function openCommandForm() {
  const p = currentPlan?.preview;
  if (p?.kind === 'workflow') {
    const fn = { receive, return: returnSale, settle: openSettle }[p.form];
    if (fn) fn(p.id);
    return;
  }
  const fn = { product: openProduct, branch: openBranch, supplier: openSupplier, invoice: openInvoice }[p?.form];
  if (fn) fn();
}

// 3D Carton tilt
const packageScene = document.querySelector('.package-scene');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (packageScene) {
  packageScene.addEventListener('pointermove', e => {
    if (reducedMotion.matches || e.pointerType === 'touch') return;
    const r = packageScene.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
    const y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    packageScene.style.setProperty('--tilt-x', (-18 - y * 7) + 'deg');
    packageScene.style.setProperty('--tilt-y', (-28 + x * 11) + 'deg');
  });
  packageScene.addEventListener('pointerleave', () => {
    packageScene.style.removeProperty('--tilt-x');
    packageScene.style.removeProperty('--tilt-y');
  });
}

// ============================================================================
// Overview Page
// ============================================================================
function renderOverview() {
  const r = state.report || {};
  const k = state.kpis || {};
  const total = r.total || 0;
  const low = (r.low || []).length;
  const exp = (r.expiry || []).length;

  const cards = [
    ['إجمالي المبيعات', money(k.totalRevenue || 0), 'trend', 'هامش محتمل بالمخزون: ' + money(k.potentialMargin || 0), 'reports', 'mint'],
    ['قيمة المخزون', money(k.inventoryValue || r.value || 0), 'boxes', 'التكلفة المسجلة: ' + money(k.costValue || 0), 'inventory', 'blue'],
    ['مديونية الموردين', money(k.outstandingDebt || 0), 'wallet', num(k.overdueInvoices || 0) + ' فاتورة مستحقة متأخرة', 'suppliers', k.overdueInvoices ? 'rose' : ''],
    ['تنبيهات الصلاحية', num(exp), 'clock', num(k.expiring30 || 0) + ' تشغيلة خلال ٣٠ يوم · ' + num(k.expiredUnits || 0) + ' منتهية', 'alerts', 'amber']
  ];
  el('stats').innerHTML = cards.map(([label, value, ic, note, page, cls]) =>
    '<button type="button" class="kpi-card ' + cls + '" onclick="goPage(\'' + page + '\')">' +
      '<span class="kpi-label">' + label + '</span>' +
      '<span class="kpi-value">' + value + '</span>' +
      '<span class="kpi-icon">' + icon(ic) + '</span>' +
      '<span class="kpi-note">' + note + '</span>' +
    '</button>'
  ).join('');

  const rev14 = (state.dailySales || []).reduce((s, d) => s + d.revenue, 0);
  el('chartRevenueTotal').textContent = money(rev14);
  renderRevenueBarChart('overviewRevenueChart', state.dailySales || []);

  const normal = Math.max(0, total - low);
  renderDonut('overviewDonut', [
    { label: 'ضمن الحد الآمن', value: normal, color: 'var(--good)' },
    { label: 'أقل من الحد الأدنى', value: low, color: 'var(--warn)' },
    { label: 'قرب انتهاء الصلاحية', value: exp, color: 'var(--bad)' }
  ], num(total), 'سجل مخزون');

  renderTopProductsList('overviewTopProducts');

  el('distribution').innerHTML = [
    ['ضمن حد المخزون', normal, 'var(--good)'],
    ['نقص مخزون', low, 'var(--warn)'],
    ['قرب انتهاء (٩٠ يوم)', exp, 'var(--info)'],
    ['تشغيلات خلال ٣٠ يوم', k.expiring30 || 0, 'var(--bad)']
  ].map(([label, n, color]) =>
    '<div class="dist-row"><div class="dist-label"><span>' + label + '</span><b>' + num(n) + '</b></div>' +
    '<div class="track"><span style="--bar:' + color + ';width:' + (total ? Math.min(100, (n / total) * 100) : 0) + '%"></span></div></div>'
  ).join('') + '<small>النسب محسوبة من إجمالي سجلات المخزون في النطاق المختار.</small>';
}

// ============================================================================
// Alerts
// ============================================================================
function renderAlerts() {
  const low = state.report?.low || [];
  const exp = state.report?.expiry || [];
  const td = today();
  const expired = (state.batches || []).filter(b => b.quantity > 0 && b.expiry <= td);
  el('lowTabCount').textContent = num(low.length);
  el('expiryTabCount').textContent = num(exp.length);
  el('expiredTabCount').textContent = num(expired.length);
  showAlerts(alertMode);
}
function showAlerts(mode) {
  alertMode = mode;
  ['low', 'expiry', 'expired'].forEach(m => el(m + 'Tab').classList.toggle('active', m === mode));
  const td = today();
  let rows = [];
  if (mode === 'expired') {
    const expired = (state.batches || []).filter(b => b.quantity > 0 && b.expiry <= td);
    el('alertList').innerHTML = expired.map(b => {
      const p = (state.products || []).find(x => x.id === b.product_id && x.branch_id === b.branch_id);
      return '<div class="alert-item">' +
        '<div><b>' + esc(p?.name || ('#' + b.product_id)) + ' · ' + esc(b.lot) + '</b><small>' + esc(p?.branch_name || '') + ' · انتهت في ' + esc(dateLabel(b.expiry)) + '</small></div>' +
        '<div class="actions"><span class="badge bad">' + num(b.quantity) + ' وحدة منتهية</span>' +
        (p ? '<button class="mini" type="button" onclick="viewBatches(' + p.id + ',' + p.branch_id + ')">مراجعة</button>' : '') + '</div>' +
      '</div>';
    }).join('') || '<p class="empty">ممتاز! لا توجد تشغيلات منتهية الصلاحية.</p>';
    return;
  }
  rows = state.report?.[mode] || [];
  el('alertList').innerHTML = rows.map(p => {
    const days = daysUntil(p.expiry);
    return '<div class="alert-item">' +
      '<div><b>' + esc(p.name) + '</b><small>' + esc(p.branch_name) + (mode === 'expiry' ? ' · متبقٍ ' + num(days) + ' يوم' : '') + '</small></div>' +
      '<div class="actions">' +
        '<span class="badge ' + (mode === 'expiry' && days <= 30 ? 'bad' : 'warn') + '">' +
        (mode === 'low' ? num(p.available ?? p.quantity) + ' / ' + num(p.minimum) : esc(dateLabel(p.expiry))) + '</span>' +
        (mode === 'low' ? '<button class="mini" type="button" onclick="openOrder(' + p.id + ',' + p.branch_id + ')">طلب توريد</button>' : '<button class="mini" type="button" onclick="viewBatches(' + p.id + ',' + p.branch_id + ')">التشغيلات</button>') +
      '</div>' +
    '</div>';
  }).join('') || '<p class="empty">لا توجد تنبيهات حاليًا.</p>';
}

// ============================================================================
// Category Chips & Inventory Table
// ============================================================================
function renderCategoryChips() {
  const cats = state.categories || Object.keys(CATEGORY_LABELS);
  const html = (active, fnName) =>
    '<button type="button" class="chip ' + (active === '' ? 'active' : '') + '" onclick="' + fnName + '(\'\')">الكل</button>' +
    cats.map(c => '<button type="button" class="chip ' + (active === c ? 'active' : '') + '" onclick="' + fnName + '(\'' + c + '\')">' + esc(catLabel(c)) + '</button>').join('');
  el('posCategories').innerHTML = html(posCategory, 'setPosCategory');
  el('inventoryCategories').innerHTML = html(invCategory, 'setInvCategory');
}
function setPosCategory(c) { posCategory = c; renderCategoryChips(); renderCatalog(); }
function setInvCategory(c) { invCategory = c; renderCategoryChips(); renderTable(); }

function expiryBadge(expiry) {
  const d = daysUntil(expiry);
  if (d <= 0) return '<span class="badge bad">منتهي</span>';
  if (d <= 30) return '<span class="badge bad">' + num(d) + ' يوم</span>';
  if (d <= 90) return '<span class="badge warn">' + num(d) + ' يوم</span>';
  return '<span class="badge good">' + esc(dateLabel(expiry)) + '</span>';
}

function renderTable() {
  const q = el('search').value.trim().toLowerCase();
  const statusF = el('inventoryStatusFilter').value;
  const rows = (state.products || []).filter(p => {
    if (invCategory && p.category !== invCategory) return false;
    if (q && ![p.name, p.name_ar, p.name_en, p.sku, p.barcode, p.branch_name].some(v => String(v || '').toLowerCase().includes(q))) return false;
    const isLow = (p.available ?? p.quantity) < p.minimum;
    const isExp = daysUntil(p.expiry) <= 90;
    if (statusF === 'low' && !isLow) return false;
    if (statusF === 'expiry' && !isExp) return false;
    if (statusF === 'verified' && !p.verified) return false;
    if (statusF === 'ok' && (isLow || isExp)) return false;
    return true;
  });

  el('rows').innerHTML = rows.map(p => {
    const isLow = (p.available ?? p.quantity) < p.minimum;
    const avail = p.available ?? p.quantity;
    return '<tr>' +
      '<td><div class="product-name"><span class="product-icon">' + icon('boxes') + '</span><div>' + esc(p.name) +
      (p.verified ? ' <span class="badge info" title="بيانات دواء موثقة">موثّق</span>' : '') +
      '<small class="branch-sub">' + esc(p.branch_name) + '</small></div></div></td>' +
      '<td><span class="badge cat">' + esc(catLabel(p.category)) + '</span></td>' +
      '<td><div class="cell-stack"><span class="sku">' + esc(p.sku) + '</span><small class="sku">' + esc(p.barcode || p.sku) + '</small></div></td>' +
      '<td><div class="cell-stack"><b>' + num(avail) + ' صالح</b>' + (avail !== p.quantity ? '<small class="bad-text">فعلي: ' + num(p.quantity) + '</small>' : '<small>فعلي: ' + num(p.quantity) + '</small>') + '</div></td>' +
      '<td>' + num(p.minimum) + '</td>' +
      '<td><div class="cell-stack"><b>' + money(p.price) + '</b><small>' + (p.unit_cost !== null ? 'تكلفة: ' + money(p.unit_cost) : 'بلا تكلفة') + '</small></div></td>' +
      '<td>' + expiryBadge(p.expiry) + '</td>' +
      '<td><span class="badge ' + (isLow ? 'warn' : 'good') + '">' + (isLow ? 'نقص مخزون' : 'ضمن الحد') + '</span></td>' +
      '<td><div class="actions">' +
        '<button class="mini" type="button" onclick="openEditProduct(' + p.id + ',' + p.branch_id + ')">تعديل</button>' +
        '<button class="mini" type="button" onclick="viewBatches(' + p.id + ',' + p.branch_id + ')">تشغيلات</button>' +
        '<button class="mini" type="button" onclick="openMedication(' + p.id + ')">دواء</button>' +
        '<button class="mini" type="button" onclick="openOrder(' + p.id + ',' + p.branch_id + ')">طلب</button>' +
        '<button class="mini" type="button" onclick="openSale(' + p.id + ',' + p.branch_id + ')">بيع</button>' +
      '</div></td>' +
    '</tr>';
  }).join('') || '<tr><td colspan="9" class="empty">لا توجد أصناف مطابقة لمعايير البحث.</td></tr>';
}

// ============================================================================
// Branches, Decisions, Orders, Sales, Suppliers, Reports, History
// ============================================================================
function renderBranches() {
  el('branchCards').innerHTML = (state.branches || []).map(b => {
    const s = (state.branchSummary || []).find(x => x.id === b.id) || { items: 0, units: 0, low: 0, value: 0 };
    return '<div class="branch-card">' +
      '<div class="branch-card-head"><span class="panel-icon">' + icon('network') + '</span><span class="badge ' + (s.low ? 'warn' : 'good') + '">' + (s.low ? num(s.low) + ' نواقص' : 'متوازن') + '</span></div>' +
      '<h3>' + esc(b.name) + '</h3>' +
      '<small>' + num(s.items) + ' صنف · ' + num(s.units) + ' وحدة</small>' +
      '<b>' + money(s.value || 0) + '</b>' +
      '<div class="branch-foot">' +
        '<button class="mini" type="button" onclick="openEditBranch(' + b.id + ')">تعديل الاسم</button>' +
        '<button class="mini" type="button" onclick="selectBranch(' + b.id + ');goPage(\'overview\')">عرض الفرع</button>' +
      '</div>' +
    '</div>';
  }).join('');
}

function setProposalFilter(f) {
  proposalFilter = f;
  el('propPendingTab').classList.toggle('active', f === 'pending');
  el('propAllTab').classList.toggle('active', f === 'all');
  renderDecisions();
}
function renderDecisions() {
  const rows = (state.proposals || []).filter(p => proposalFilter === 'all' || p.status === 'pending');
  el('proposals').innerHTML = rows.map(p =>
    '<div class="decision-row">' +
      '<div><b>' + esc(p.name) + ' <span class="badge cat">' + (p.kind === 'transfer' ? 'تحويل' : 'شراء') + '</span></b>' +
      '<small>' + esc(p.branch_name) + (p.source_name ? ' ← ' + esc(p.source_name) : '') + ' · ' + num(p.quantity) + ' وحدة · #' + num(p.id) + '</small>' +
      '<small>' + esc(p.reason) + '</small></div>' +
      '<div class="actions">' + (p.status === 'pending'
        ? '<button class="primary" type="button" onclick="decide(' + p.id + ',\'approve\')">اعتماد</button><button class="mini danger-ghost" type="button" onclick="decide(' + p.id + ',\'reject\')">رفض</button>'
        : '<span class="badge ' + (p.status === 'approved' ? 'good' : 'warn') + '">' + (p.status === 'approved' ? 'معتمد' : 'مرفوض') + '</span>') +
      '</div>' +
    '</div>'
  ).join('') || '<p class="empty">لا توجد اقتراحات في هذا العرض.</p>';
}

function renderOrders() {
  el('orders').innerHTML = (state.orders || []).map(p =>
    '<div class="list-item">' +
      '<div><b>' + esc(p.name) + ' · #' + num(p.id) + '</b><small>' + esc(p.branch_name) + ' · ' + num(p.quantity) + ' وحدة · ' + esc(dateLabel(p.created)) + '</small></div>' +
      (p.status === 'received' ? '<span class="badge good">تم الاستلام</span>' : '<button class="primary" type="button" onclick="receive(' + p.id + ')">تسجيل الاستلام</button>') +
    '</div>'
  ).join('') || '<p class="empty">لا توجد طلبات توريد مسجلة.</p>';
}

function setSalesView(view) {
  salesView = view;
  el('salesReceiptsTab').classList.toggle('active', view === 'receipts');
  el('salesLinesTab').classList.toggle('active', view === 'lines');
  renderSales();
}
function renderSales() {
  if (salesView === 'receipts') {
    el('saleList').innerHTML = (state.receipts || []).map(r => {
      const fullyReturned = r.line_count > 0 && r.returned_count === r.line_count;
      return '<div class="list-item">' +
        '<div><b>فاتورة #' + num(r.id) + ' · ' + esc(r.branch_name) + (r.customer_name ? ' · ' + esc(r.customer_name) : '') + '</b>' +
        '<small>' + (r.method === 'cash' ? 'كاش' : 'فيزا') + ' · ' + num(r.line_count) + ' بند' + (r.discount > 0 ? ' · خصم ' + money(r.discount) : '') + ' · ' + esc(dateLabel(r.created)) + '</small></div>' +
        '<div class="actions">' +
          '<b>' + money(r.total) + '</b>' +
          (fullyReturned ? '<span class="badge warn">مرتجع</span>' : '') +
          '<button class="mini" type="button" onclick="reprintReceipt(' + r.id + ')">عرض / طباعة</button>' +
        '</div>' +
      '</div>';
    }).join('') || '<p class="empty">لا توجد فواتير مسجلة في النطاق المختار.</p>';
    return;
  }
  el('saleList').innerHTML = (state.sales || []).map(p =>
    '<div class="list-item">' +
      '<div><b>' + esc(p.name) + '</b><small>' + esc(p.branch_name) + ' · ' + num(p.quantity) + ' وحدة · ' + money(p.total) + ' · ' + (p.method === 'cash' ? 'كاش' : p.method === 'visa' ? 'فيزا' : 'سابق') + ' · ' + esc(dateLabel(p.created)) + '</small></div>' +
      (p.returned ? '<span class="badge warn">مرتجع</span>' : '<button class="mini danger-ghost" type="button" onclick="returnSale(' + p.id + ')">إرجاع كامل</button>') +
    '</div>'
  ).join('') || '<p class="empty">سجّل بيعًا من نقطة البيع لتظهر العمليات هنا.</p>';
}

function renderSuppliers() {
  const invoices = state.invoices || [];
  const suppliers = state.suppliers || [];
  const td = today();
  const totalAmt = invoices.reduce((n, i) => n + i.amount, 0);
  const totalPaid = invoices.reduce((n, i) => n + i.paid, 0);
  const balance = Math.max(0, totalAmt - totalPaid);
  const overdue = invoices.filter(i => i.amount - i.paid > 0.001 && i.due < td).length;

  el('supplierSummary').innerHTML =
    '<span>الموردون<b>' + num(suppliers.length) + '</b></span>' +
    '<span>إجمالي الفواتير<b>' + money(totalAmt) + '</b></span>' +
    '<span>المدفوع<b>' + money(totalPaid) + '</b></span>' +
    '<span>المتبقي المستحق<b>' + money(balance) + '</b></span>' +
    '<span>فواتير متأخرة<b>' + num(overdue) + '</b></span>';

  el('supplierCards').innerHTML = suppliers.map(s => {
    const mine = invoices.filter(i => i.supplier_id === s.id);
    const rem = mine.reduce((n, i) => n + Math.max(0, i.amount - i.paid), 0);
    return '<div class="supplier-card">' +
      '<div class="branch-card-head"><span class="panel-icon">' + icon('building') + '</span><span class="badge ' + (rem > 0 ? 'warn' : 'good') + '">' + (rem > 0 ? money(rem) : 'مسدد') + '</span></div>' +
      '<h3>' + esc(s.name) + '</h3>' +
      '<small>' + esc(s.contact || 'لا توجد بيانات تواصل') + '</small>' +
      '<div class="branch-foot"><span>' + num(mine.length) + ' فواتير</span><button class="mini" type="button" onclick="openEditSupplier(' + s.id + ')">تعديل</button></div>' +
    '</div>';
  }).join('') || '<p class="empty">لا يوجد موردون مسجلون.</p>';

  el('invoiceList').innerHTML = invoices.map(i => {
    const rem = Math.max(0, i.amount - i.paid);
    const isOver = rem > 0.001 && i.due < td;
    const pct = i.amount > 0 ? Math.min(100, Math.round((i.paid / i.amount) * 100)) : 100;
    return '<div class="list-item">' +
      '<div style="flex:1"><b>' + esc(i.supplier_name) + ' · <span class="sku">' + esc(i.reference) + '</span></b>' +
      '<small>' + esc(i.branch_name) + ' · استحقاق ' + esc(dateLabel(i.due)) + ' · مسدد ' + money(i.paid) + ' من ' + money(i.amount) + ' (' + pct + '%)</small>' +
      '<div class="track" style="margin-top:5px;max-width:280px"><span style="--bar:' + (isOver ? 'var(--bad)' : rem > 0 ? 'var(--warn)' : 'var(--good)') + ';width:' + pct + '%"></span></div></div>' +
      '<div class="actions">' +
        (isOver ? '<span class="badge bad">متأخرة</span>' : '') +
        '<span class="badge ' + (rem > 0.001 ? 'warn' : 'good') + '">' + (rem > 0.001 ? money(rem) : 'مسددة') + '</span>' +
        (rem > 0.001 ? '<button class="mini" type="button" onclick="openSettle(' + i.id + ')">تسجيل تسوية</button>' : '') +
      '</div>' +
    '</div>';
  }).join('') || '<p class="empty">لا توجد فواتير مسجلة في النطاق المختار.</p>';

  el('settlementHistory').innerHTML = (state.settlements || []).slice(0, 12).map(s =>
    '<div class="list-item">' +
      '<div><b>' + esc(s.supplier_name) + ' · ' + esc(s.reference) + '</b><small>' + esc(dateLabel(s.created)) + '</small></div>' +
      '<span class="badge good">' + money(s.amount) + '</span>' +
    '</div>'
  ).join('') || '<p class="empty">لا توجد تسويات مسجلة بعد.</p>';
}

function renderReports() {
  renderRevenueBarChart('reportsRevenueChart', state.dailySales || []);
  const payRows = state.paymentSummary || [];
  const labelMap = { cash: 'كاش', visa: 'فيزا / بطاقة', legacy: 'سابق بلا طريقة' };
  const colorMap = { cash: 'var(--good)', visa: 'var(--accent)', legacy: 'var(--muted)' };
  const payTotal = payRows.reduce((s, x) => s + x.revenue, 0);
  renderDonut('paymentDonut', payRows.map(r => ({
    label: labelMap[r.method] || 'أخرى',
    value: Math.round(r.revenue),
    color: colorMap[r.method] || 'var(--warn)'
  })), num(Math.round(payTotal)), 'ج.م');

  el('paymentReport').innerHTML = payRows.map(r =>
    '<div><small>' + (labelMap[r.method] || 'أخرى') + '</small><b>' + money(r.revenue) + '</b></div>'
  ).join('') || '<p class="empty">لا توجد مدفوعات مسجلة.</p>';

  const summary = state.salesSummary || [];
  const max = Math.max(1, ...summary.map(s => s.revenue));
  el('salesReport').innerHTML = summary.map(s =>
    '<div class="dist-row"><div class="dist-label"><span>' + esc(s.branch_name) + ' · ' + num(s.units) + ' وحدة (' + num(s.transactions) + ' عملية)</span><b>' + money(s.revenue) + '</b></div>' +
    '<div class="track"><span style="--bar:var(--good);width:' + (s.revenue / max) * 100 + '%"></span></div></div>'
  ).join('') || '<p class="empty">لا توجد مبيعات مسجلة في النطاق المختار.</p>';

  renderTopProductsList('reportsTopProducts');
  renderHeatmap();
  renderSimulator();
}

function renderMoves() {
  const f = el('moveFilter').value;
  const rows = (state.moves || []).filter(p => !f || p.kind.includes(f));
  el('moves').innerHTML = rows.map(p =>
    '<div class="list-item">' +
      '<div><b>' + esc(p.name) + '</b><small>' + esc(p.branch_name) + ' · ' + esc(p.kind) + ' · ' + esc(dateLabel(p.created)) + '</small></div>' +
      '<span class="badge ' + (p.amount < 0 ? 'warn' : 'good') + '">' + (p.amount > 0 ? '+' : '') + num(p.amount) + '</span>' +
    '</div>'
  ).join('') || '<p class="empty">لا توجد حركات مطابقة.</p>';
}

function renderAssistant() {
  const agents = state.agentStatus || [
    { name: 'وكيل المخزون', description: 'يراجع الأرصدة والنواقص', icon: 'boxes' },
    { name: 'وكيل الصلاحية', description: 'يرصد تواريخ الانتهاء', icon: 'clock' },
    { name: 'وكيل التوريد', description: 'يقترح كميات الطلب', icon: 'truck' },
    { name: 'وكيل التقارير', description: 'يلخص المبيعات والمدفوعات', icon: 'chart' }
  ];
  el('agents').innerHTML = agents.map(a =>
    '<div class="agent-card"><b><span class="dot"></span>' + esc(a.name) + '</b><small>' + esc(a.description) + '</small></div>'
  ).join('');
  el('auditLog').innerHTML = (state.audits || []).slice(0, 6).map(a =>
    '<div class="list-item"><span>' + esc(dateLabel(a.created)) + ' · ' + num(a.total) + ' سجل مخزون</span><small>' + num(a.low) + ' نقص · ' + num(a.expiry) + ' صلاحية</small></div>'
  ).join('') || '<p class="empty">لا توجد مراجعات.</p>';
}

// ============================================================================
// Forms & Modals
// ============================================================================
function field(label, name, type = 'text', value = '', extra = '') {
  return '<label>' + label + '<input ' + (extra.includes('data-opt') ? '' : 'required') + ' name="' + name + '" type="' + type + '" value="' + esc(value) + '" ' +
    (type === 'number' ? 'min="0" step="' + (['price', 'amount', 'unit_cost'].includes(name) ? '0.01' : '1') + '"' : '') + ' ' + extra + '></label>';
}
function categorySelect(value = 'general') {
  return '<label>التصنيف<select name="category">' +
    Object.entries(CATEGORY_LABELS).map(([k, lbl]) => '<option value="' + k + '" ' + (k === value ? 'selected' : '') + '>' + lbl + '</option>').join('') +
    '</select></label>';
}
function branchField(name = 'branch_id', label = 'الفرع', defaultVal = branch) {
  return '<label>' + label + '<select name="' + name + '" required>' +
    (state.branches || []).map(b => '<option value="' + b.id + '" ' + (String(b.id) === String(defaultVal) ? 'selected' : '') + '>' + esc(b.name) + '</option>').join('') +
    '</select></label>';
}

function openProduct() {
  action = 'product';
  el('modalTitle').textContent = 'إضافة صنف جديد للفرع';
  el('fields').innerHTML =
    '<div class="field-row-2">' + branchField() + categorySelect('general') + '</div>' +
    '<div class="field-row-2">' + field('الاسم بالعربية', 'name') + field('الاسم بالإنجليزية', 'name_en') + '</div>' +
    '<div class="field-row-2">' + field('الكود الداخلي (SKU)', 'sku') + field('الباركود', 'barcode') + '</div>' +
    '<div class="field-row-2">' + field('الكمية الافتتاحية', 'quantity', 'number', 0) + field('الحد الأدنى', 'minimum', 'number', 10) + '</div>' +
    '<div class="field-row-2">' + field('سعر البيع', 'price', 'number', 0) + field('تكلفة الوحدة (اختياري)', 'unit_cost', 'number', '', 'data-opt') + '</div>' +
    field('تاريخ الصلاحية', 'expiry', 'date');
  el('modal').showModal();
}

function openEditProduct(id, branchId) {
  const p = (state.products || []).find(x => x.id === id && x.branch_id === branchId);
  if (!p) return;
  selected = { id, branch_id: branchId };
  action = 'product-update';
  el('modalTitle').textContent = 'تعديل بيانات الصنف · ' + p.sku;
  el('fields').innerHTML =
    '<div class="field-row-2">' + field('الاسم بالعربية', 'name', 'text', p.name_ar) + field('الاسم بالإنجليزية', 'name_en', 'text', p.name_en || '') + '</div>' +
    '<div class="field-row-2">' + categorySelect(p.category) + field('الباركود', 'barcode', 'text', p.barcode || p.sku) + '</div>' +
    '<div class="field-row-2">' + field('سعر البيع', 'price', 'number', p.price) + field('تكلفة الوحدة', 'unit_cost', 'number', p.unit_cost ?? '', 'data-opt') + '</div>' +
    field('الحد الأدنى في ' + p.branch_name, 'minimum', 'number', p.minimum);
  el('modal').showModal();
}

function openTransfer() {
  const unique = [...new Map((state.products || []).map(p => [p.id, p])).values()];
  if (!unique.length || (state.branches || []).length < 2) {
    msg('تحتاج إلى فرعين على الأقل وصنف واحد للتحويل.', 'warning');
    return;
  }
  action = 'transfer';
  el('modalTitle').textContent = 'تحويل مخزون بين الأفرع (FEFO)';
  const firstB = state.branches[0]?.id;
  const secondB = state.branches[1]?.id;
  el('fields').innerHTML =
    '<label>الصنف<select name="product_id" required>' + unique.map(p => '<option value="' + p.id + '">' + esc(p.sku + ' · ' + p.name) + '</option>').join('') + '</select></label>' +
    '<div class="field-row-2">' + branchField('source_id', 'من فرع', branch || firstB) + branchField('target_id', 'إلى فرع', secondB) + '</div>' +
    field('الكمية المحولة', 'quantity', 'number', 1, 'min="1"');
  el('modal').showModal();
}

function openAddBatch(id, branchId) {
  const p = (state.products || []).find(x => x.id === id && x.branch_id === branchId);
  if (!p) return;
  el('batchModal').close();
  selected = { product_id: id, branch_id: branchId };
  action = 'batch';
  el('modalTitle').textContent = 'إضافة تشغيلة · ' + p.name;
  el('fields').innerHTML =
    field('رقم التشغيلة', 'lot') +
    field('تاريخ الصلاحية', 'expiry', 'date', p.expiry) +
    field('الكمية', 'quantity', 'number', 1, 'min="1"');
  el('modal').showModal();
}

function openBranch() {
  action = 'branch';
  el('modalTitle').textContent = 'إضافة فرع جديد';
  el('fields').innerHTML = field('اسم الفرع', 'name');
  el('modal').showModal();
}
function openEditBranch(id) {
  const b = (state.branches || []).find(x => x.id === id);
  if (!b) return;
  selected = id;
  action = 'branch-update';
  el('modalTitle').textContent = 'تعديل اسم الفرع';
  el('fields').innerHTML = field('اسم الفرع', 'name', 'text', b.name);
  el('modal').showModal();
}
function openSupplier() {
  action = 'supplier';
  el('modalTitle').textContent = 'إضافة مورد جديد';
  el('fields').innerHTML = field('اسم المورد', 'name') + field('بيانات التواصل', 'contact', 'text', '', 'data-opt');
  el('modal').showModal();
}
function openEditSupplier(id) {
  const s = (state.suppliers || []).find(x => x.id === id);
  if (!s) return;
  selected = id;
  action = 'supplier-update';
  el('modalTitle').textContent = 'تعديل بيانات المورد';
  el('fields').innerHTML = field('اسم المورد', 'name', 'text', s.name) + field('بيانات التواصل', 'contact', 'text', s.contact || '', 'data-opt');
  el('modal').showModal();
}
function openInvoice() {
  if (!(state.suppliers || []).length) { msg('أضف موردًا أولًا.', 'warning'); return; }
  action = 'invoice';
  el('modalTitle').textContent = 'تسجيل فاتورة مورد';
  el('fields').innerHTML =
    '<label>المورد<select name="supplier_id">' + state.suppliers.map(s => '<option value="' + s.id + '">' + esc(s.name) + '</option>').join('') + '</select></label>' +
    branchField() +
    field('رقم الفاتورة', 'reference') +
    '<div class="field-row-2">' + field('القيمة بالجنيه', 'amount', 'number', 0) + field('تاريخ الاستحقاق', 'due', 'date') + '</div>';
  el('modal').showModal();
}
function openSettle(id) {
  const i = (state.invoices || []).find(x => x.id === id);
  if (!i) return;
  selected = id;
  action = 'settle';
  el('modalTitle').textContent = 'تسجيل تسوية · ' + i.reference;
  el('fields').innerHTML = field('القيمة المسددة بالجنيه', 'amount', 'number', Math.round((i.amount - i.paid) * 100) / 100);
  el('modal').showModal();
}
function openOrder(id, b) {
  const p = (state.products || []).find(x => x.id === id && x.branch_id === b);
  if (!p) return;
  selected = { id, branch_id: b };
  action = 'order';
  el('modalTitle').textContent = 'طلب توريد · ' + p.name;
  el('fields').innerHTML = field('الكمية المطلوبة', 'quantity', 'number', Math.max(1, p.minimum - p.available), 'min="1"');
  el('modal').showModal();
}
function openMedication(id) {
  const p = (state.products || []).find(x => x.id === id);
  if (!p) return;
  selected = id;
  action = 'medication';
  el('modalTitle').textContent = 'بيانات الدواء · ' + p.name;
  const choices = (label, key, opts) => '<label>' + label + '<select required name="' + key + '"><option value="">اختر</option>' +
    opts.map(([v, t]) => '<option value="' + v + '" ' + (p[key] === v ? 'selected' : '') + '>' + t + '</option>').join('') + '</select></label>';
  el('fields').innerHTML =
    '<small>انقل البيانات من النشرة المعتمدة. توحيد صيغة المادة والتركيز يمكّن اقتراح البدائل الموثقة.</small>' +
    '<div class="field-row-2">' + field('المادة الفعالة', 'ingredient', 'text', p.ingredient || '') + field('التركيز والوحدة', 'strength', 'text', p.strength || '') + '</div>' +
    '<div class="field-row-2">' +
    choices('الشكل الدوائي', 'form', [['tablet','أقراص'],['capsule','كبسولات'],['syrup','شراب'],['solution','محلول'],['cream','كريم'],['ointment','مرهم'],['injection','حقن'],['inhaler','بخاخ'],['drops','نقط'],['suppository','لبوس'],['other','أخرى']]) +
    choices('طريق الاستعمال', 'route', [['oral','فموي'],['topical','موضعي'],['intravenous','وريدي'],['intramuscular','عضلي'],['inhalation','استنشاق'],['ophthalmic','عيني'],['otic','أذني'],['rectal','شرجي'],['other','أخرى']]) +
    '</div>' +
    choices('نوع التحرر', 'release_type', [['immediate','فوري'],['modified','معدل'],['delayed','متأخر'],['not_applicable','لا ينطبق']]) +
    '<div class="field-row-2">' +
    '<label>مصدر المراجعة<input name="source" maxlength="500" value="' + esc(p.source || '') + '"></label>' +
    '<label>تاريخ المراجعة<input type="date" name="reviewed_on" value="' + esc(p.reviewed_on || '') + '"></label>' +
    '</div>' +
    '<label class="check-label"><input type="checkbox" name="verified" ' + (p.verified ? 'checked' : '') + '> راجع الصيدلي البيانات مع النشرة المعتمدة</label>';
  el('modal').showModal();
}

function viewBatches(id, b) {
  const p = (state.products || []).find(x => x.id === id && x.branch_id === b);
  if (!p) return;
  el('batchTitle').textContent = 'التشغيلات · ' + p.name + ' · ' + p.branch_name;
  el('batchActions').innerHTML = '<button class="primary" type="button" onclick="openAddBatch(' + id + ',' + b + ')">' + icon('plus') + ' إضافة تشغيلة</button>';
  el('batchList').innerHTML = (state.batches || []).filter(x => x.product_id === id && x.branch_id === b).map(x =>
    '<div class="list-item">' +
      '<div><b>' + esc(x.lot) + '</b><small>' + num(x.quantity) + ' وحدة · صلاحية ' + esc(dateLabel(x.expiry)) + '</small></div>' +
      '<div class="actions">' + expiryBadge(x.expiry) +
      '<button class="mini" type="button" onclick="countBatch(' + id + ',' + b + ',' + x.id + ')">جرد</button></div>' +
    '</div>'
  ).join('') || '<p class="empty">لا توجد تشغيلات مسجلة.</p>';
  el('batchModal').showModal();
}

function countBatch(id, b, batchId) {
  const p = (state.products || []).find(x => x.id === id && x.branch_id === b);
  const lot = (state.batches || []).find(x => x.id === batchId);
  if (!p || !lot) return;
  selected = { id, branch_id: b, batch_id: batchId };
  action = 'count';
  el('batchModal').close();
  el('modalTitle').textContent = 'جرد التشغيلة · ' + lot.lot;
  el('fields').innerHTML = field('العدد الموجود فعليًا', 'quantity', 'number', lot.quantity);
  const camBtn = document.createElement('button');
  camBtn.type = 'button';
  camBtn.className = 'secondary';
  camBtn.textContent = 'عد العبوات بالكاميرا';
  camBtn.onclick = () => openCamera('count', p);
  el('fields').append(camBtn);
  el('modal').showModal();
}

function receive(id) {
  const order = (state.orders || []).find(o => o.id === id);
  const p = (state.products || []).find(x => x.id === order?.product_id && x.branch_id === order?.branch_id);
  selected = id;
  action = 'receive';
  el('modalTitle').textContent = 'استلام طلب توريد · ' + (order?.name || ('#' + id));
  el('fields').innerHTML =
    field('رقم التشغيلة', 'lot', 'text', 'RECEIPT-' + id) +
    field('تاريخ صلاحية التشغيلة', 'expiry', 'date', p?.expiry || '');
  el('modal').showModal();
}

function openShortageReport(b) {
  action = 'shortage-report';
  el('modalTitle').textContent = 'تسجيل بلاغ نقص';
  const branches = (state.branches || []).map(x => '<option value="' + x.id + '" ' + (String(x.id) === String(b || branch) ? 'selected' : '') + '>' + esc(x.name) + '</option>').join('');
  const unique = [...new Map((state.products || []).map(p => [p.id, p])).values()].map(p => '<option value="' + p.id + '">' + esc(p.name) + '</option>').join('');
  el('fields').innerHTML =
    '<label>الفرع<select required name="branch_id">' + branches + '</select></label>' +
    '<label>الصنف<select name="product_id"><option value="">صنف غير مسجل</option>' + unique + '</select></label>' +
    '<label>تفاصيل البلاغ<input required maxlength="500" name="note" placeholder="مثال: طلب متكرر من المرضى"></label>';
  el('modal').showModal();
}

el('form').onsubmit = async e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  if (['count', 'order', 'product-update', 'batch'].includes(action) && selected) Object.assign(d, selected);
  if (['receive', 'settle', 'barcode', 'names', 'medication', 'cost', 'branch-update', 'supplier-update', 'shift-close', 'customer-update'].includes(action)) d.id = selected;
  try {
    await api(action, d);
    el('modal').close();
    await load();
    msg('تم الحفظ بنجاح.', 'success');
  } catch (err) {
    msg(err.message, 'error');
  }
};

async function review() {
  try {
    await api('review', {});
    await load();
    msg('اكتملت مراجعة المخزون وتحديث الاقتراحات.');
  } catch (e) {
    msg(e.message, 'error');
  }
}
async function perform(route, data, question, title) {
  if (!(await askConfirm(question, title))) return;
  try {
    await api(route, data);
    await load();
    msg('تم تنفيذ العملية بنجاح.');
  } catch (e) {
    msg(e.message, 'error');
  }
}
function decide(id, decision) {
  return perform('decision', { id, decision },
    decision === 'approve' ? 'اعتماد الاقتراح؟ التحويل ينقل الرصيد بين الفرعين والشراء ينشئ طلب توريد.' : 'رفض هذا الاقتراح؟',
    decision === 'approve' ? 'اعتماد القرار' : 'رفض القرار');
}
function returnSale(id) {
  return perform('return', { id }, 'تأكيد إرجاع عملية البيع كاملة وإعادة الكمية إلى التشغيلات الأصلية؟', 'إرجاع بيع');
}
function openSale(id, b) {
  if (String(b) !== posBranch) {
    changePosBranch(String(b));
    if (posBranch !== String(b)) return;
  }
  goPage('pos');
  addCart(id);
}

// ============================================================================
// Point of Sale (POS)
// ============================================================================
function posProducts() { return (state.products || []).filter(p => String(p.branch_id) === posBranch); }
function cartSubtotalCents() { return [...cart.values()].reduce((n, l) => n + Math.round(l.price * 100) * l.quantity, 0); }
function manualDiscountCents() {
  const value = Math.max(0, Number(el('cartDiscount').value || 0));
  if (!Number.isFinite(value)) return 0;
  return el('discountMode').value === 'percent'
    ? percentDiscountCents(cartSubtotalCents(), Math.min(100, Math.round(value * 100) / 100))
    : Math.round(value * 100);
}
function updateDiscountMode() {
  const percent = el('discountMode').value === 'percent';
  el('discountInputLabel').textContent = percent ? 'قيمة الخصم (%)' : 'قيمة الخصم (ج.م)';
  el('cartDiscount').placeholder = percent ? '5' : '0.00';
  if (percent) el('cartDiscount').max = '100';
  else el('cartDiscount').removeAttribute('max');
}
function cartDiscountCents() {
  const sub = cartSubtotalCents();
  const manual = manualDiscountCents();
  const redeemPts = getSelectedRedeemPoints();
  return Math.min(sub, manual + redeemPts * 50);
}
function getSelectedCustomer() {
  const cid = el('cartCustomerSelect')?.value;
  return cid ? (state.customers || []).find(c => String(c.id) === String(cid)) : null;
}
function getSelectedRedeemPoints() {
  const c = getSelectedCustomer();
  if (!c) return 0;
  const raw = Math.floor(Math.max(0, Number(el('cartRedeemPoints')?.value || 0)));
  return Math.min(raw, c.points || 0);
}
function onSelectCartCustomer(val) {
  const c = getSelectedCustomer();
  const redeemInput = el('cartRedeemPoints');
  const maxBtn = el('useMaxPointsBtn');
  const meta = el('cartCustomerMeta');
  if (c) {
    el('cartCustomer').value = c.name;
    redeemInput.disabled = !(c.points > 0);
    if (maxBtn) maxBtn.disabled = !(c.points > 0);
    redeemInput.max = String(c.points || 0);
    meta.hidden = false;
    meta.innerHTML =
      '<span class="badge good">' + num(c.points) + ' نقطة (' + money((c.points || 0) * 0.5) + ')</span>' +
      (c.allergies ? '<span class="badge bad">حساسية: ' + esc(c.allergies) + '</span>' : '<span class="badge info">لا توجد حساسية مسجلة</span>');
  } else {
    redeemInput.value = '';
    redeemInput.disabled = true;
    if (maxBtn) maxBtn.disabled = true;
    meta.hidden = true;
    meta.innerHTML = '';
  }
  renderCart();
}
function useMaxRedeemPoints() {
  const c = getSelectedCustomer();
  if (!c || !(c.points > 0)) return;
  const sub = cartSubtotalCents();
  const manual = manualDiscountCents();
  const remaining = Math.max(0, sub - manual);
  const maxForBill = remaining > 0 ? Math.floor(remaining / 50) : c.points;
  el('cartRedeemPoints').value = String(Math.min(c.points, maxForBill));
  renderCart();
}
function updatePointsDiscountHint() {
  const hint = el('pointsDiscountHint');
  if (!hint) return;
  const c = getSelectedCustomer();
  const rawInput = el('cartRedeemPoints')?.value || '';
  const typedPts = Math.floor(Math.max(0, Number(rawInput || 0)));
  if (!c || (!typedPts && rawInput === '')) {
    hint.hidden = true;
    return;
  }
  const appliedPts = Math.min(typedPts, c.points || 0);
  const rawDiscCents = appliedPts * 50;
  const sub = cartSubtotalCents();
  const manualCents = Math.round(Math.max(0, Number(el('cartDiscount').value || 0)) * 100);
  const maxUsableCents = Math.max(0, sub - manualCents);
  const effectiveCents = sub > 0 ? Math.min(rawDiscCents, maxUsableCents) : rawDiscCents;
  const overBalance = typedPts > (c.points || 0);
  const overBill = sub > 0 && rawDiscCents > maxUsableCents;

  hint.hidden = false;
  hint.className = 'points-hint' + (overBalance || overBill ? ' warn' : '');
  let text = '<span>' + num(appliedPts) + ' نقطة = خصم <b>' + money(rawDiscCents / 100) + '</b></span>';
  if (overBalance) {
    text += '<small>المتاح ' + num(c.points) + ' نقطة فقط</small>';
  } else if (overBill) {
    text += '<small>المطبّق على الفاتورة: ' + money(effectiveCents / 100) + '</small>';
  } else if (typedPts > 0) {
    text += '<small>المتبقي بعد الخصم: ' + num(Math.max(0, (c.points || 0) - appliedPts)) + ' نقطة</small>';
  }
  hint.innerHTML = text;
}
function populateCartCustomers() {
  const sel = el('cartCustomerSelect');
  if (!sel) return;
  const old = sel.value;
  sel.innerHTML = '<option value="">عميل نقدي عادي</option>' +
    (state.customers || []).map(c =>
      '<option value="' + c.id + '">' + esc(c.name) + ' · ' + esc(c.phone) + ' (' + num(c.points) + ' ن)</option>'
    ).join('');
  sel.value = old;
}
let safetySeq = 0;
async function refreshSafetyCheck() {
  const banner = el('safetyBanner');
  if (!banner) return;
  const ids = [...cart.keys()];
  if (!ids.length) { banner.hidden = true; return; }
  const c = getSelectedCustomer();
  const seq = ++safetySeq;
  try {
    const res = await api('safety-check', {
      product_ids: ids,
      branch_id: Number(posBranch),
      customer_id: c?.id || null
    });
    if (seq !== safetySeq) return;
    banner.hidden = false;
    banner.className = 'safety-banner ' + res.level;
    const headIcon = icon(res.level === 'high' ? 'alert' : res.level === 'moderate' ? 'alert' : 'shield');
    const headTitle = res.level === 'high' ? 'تحذير سريري هام داخل السلة!' : res.level === 'moderate' ? 'تنبيه تداخل دوائي محتمل' : 'فحص الأمان الدوائي: لا توجد تعارضات ظاهرة';
    banner.innerHTML =
      '<div class="safety-head">' + headIcon + '<span>' + headTitle + '</span></div>' +
      (res.alerts || []).map(a =>
        '<div class="safety-item"><b>' + esc(isEn() ? a.titleEn : a.titleAr) + '</b><div>' + esc(isEn() ? a.detailEn : a.detailAr) + '</div></div>'
      ).join('') +
      '<div class="safety-disc">' + esc(isEn() ? res.disclaimerEn : res.disclaimerAr) + '</div>';
  } catch { banner.hidden = true; }
}
function cartTotal() { return (cartSubtotalCents() - cartDiscountCents()) / 100; }

function renderPOS() {
  if (!state.branches?.length) return;
  if (branch && branch !== posBranch) { posBranch = branch; cart.clear(); manualTender = false; }
  if (!state.branches.some(b => String(b.id) === posBranch)) posBranch = String(state.branches[0].id);
  el('posBranch').innerHTML = state.branches.map(b => '<option value="' + b.id + '">' + esc(b.name) + '</option>').join('');
  el('posBranch').value = posBranch;
  populateCartCustomers();
  renderHeldCarts();
  renderCatalog();
  renderCart();
}

function renderCatalog() {
  const q = el('scanInput').value.trim().toLowerCase();
  const rows = posProducts().filter(p => {
    if (posCategory && p.category !== posCategory) return false;
    if (!q) return true;
    const lots = (state.batches || []).filter(b => b.product_id === p.id && String(b.branch_id) === posBranch).map(b => b.lot);
    return [p.name, p.name_ar, p.name_en, p.sku, p.barcode, ...lots].some(v => String(v || '').toLowerCase().includes(q));
  });
  el('posResultsCount').textContent = num(rows.length) + ' صنف';
  el('posResults').innerHTML = rows.map(p => {
    const ratio = p.minimum > 0 ? Math.min(100, Math.round((p.available / (p.minimum * 2)) * 100)) : 100;
    const barCls = p.available <= 0 ? 'out' : p.available < p.minimum ? 'low' : '';
    return '<div class="product-tile ' + (p.available <= 0 ? 'out' : '') + '" onclick="' + (p.available > 0 ? 'addCart(' + p.id + ')' : '') + '">' +
      '<div class="tile-top">' +
        '<div class="tile-info"><b>' + esc(p.name) + '</b><small>' + esc(catLabel(p.category)) + ' · ' + esc(p.barcode || p.sku) + '</small></div>' +
        '<span class="badge ' + (p.available <= 0 ? 'bad' : p.available < p.minimum ? 'warn' : 'good') + '">' + num(p.available) + '</span>' +
      '</div>' +
      '<div class="stock-bar ' + barCls + '"><span style="width:' + Math.max(p.available > 0 ? 6 : 0, ratio) + '%"></span></div>' +
      '<div class="tile-foot"><span class="tile-price">' + money(p.price) + '</span><span class="tile-add" aria-hidden="true">+</span></div>' +
    '</div>';
  }).join('') || '<p class="empty">لا توجد أصناف مطابقة في هذا الفرع.</p>';
}

function addCart(id) {
  const p = posProducts().find(x => x.id === id);
  if (!p) return;
  const old = cart.get(id);
  const q = (old?.quantity || 0) + 1;
  if (q > p.available) { msg('الرصيد الصالح غير كافٍ.', 'warning'); playBeep(260, 0.12); return; }
  cart.set(id, { id, name: p.name, price: p.price, quantity: q });
  playBeep(880, 0.05);
  renderCart();
}
function adjustCart(id, delta) {
  const l = cart.get(id);
  if (!l) return;
  if (delta > 0) { addCart(id); return; }
  l.quantity += delta;
  if (l.quantity <= 0) cart.delete(id);
  renderCart();
}
function removeCart(id) { cart.delete(id); renderCart(); }
async function clearCart() {
  if (cart.size && !(await askConfirm('تفريغ جميع الأصناف من سلة البيع؟', 'تفريغ السلة'))) return;
  cart.clear();
  el('cartDiscount').value = '';
  el('cartCustomer').value = '';
  el('cartNote').value = '';
  manualTender = false;
  renderCart();
}

function saveHeld() {
  if (window.pharmacySession?.enabled) return;
  try { localStorage.setItem('elezaby-held', JSON.stringify(heldCarts)); } catch {}
}
function holdCurrentCart() {
  if (!cart.size) { msg('السلة فارغة.', 'warning'); return; }
  heldCarts.push({
    id: Date.now(),
    branch: posBranch,
    customer: el('cartCustomer').value.trim(),
    note: el('cartNote').value.trim(),
    discount: el('cartDiscount').value,
    discountMode: el('discountMode').value,
    items: [...cart.values()],
    time: new Date().toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' })
  });
  saveHeld();
  cart.clear();
  el('cartDiscount').value = '';
  el('cartCustomer').value = '';
  el('cartNote').value = '';
  manualTender = false;
  renderHeldCarts();
  renderCart();
  msg('تم تعليق الفاتورة بنجاح.');
}
function recallCart(idx) {
  const h = heldCarts[idx];
  if (!h) return;
  heldCarts.splice(idx, 1);
  saveHeld();
  cart = new Map(h.items.map(i => [i.id, i]));
  el('cartCustomer').value = h.customer || '';
  el('cartNote').value = h.note || '';
  el('discountMode').value = h.discountMode || 'amount';
  updateDiscountMode();
  el('cartDiscount').value = h.discount || '';
  manualTender = false;
  renderHeldCarts();
  renderCart();
}
function renderHeldCarts() {
  const bar = el('heldCartsBar');
  if (!heldCarts.length) { bar.hidden = true; bar.innerHTML = ''; return; }
  bar.hidden = false;
  bar.innerHTML = '<b>معلّقة:</b> ' + heldCarts.map((h, i) =>
    '<button type="button" class="held-chip" onclick="recallCart(' + i + ')">' +
    esc(h.customer || ('فاتورة ' + h.time)) + ' (' + num(h.items.length) + ')</button>'
  ).join('');
}

function renderCart() {
  const items = [...cart.values()];
  el('cartItemCount').textContent = num(items.reduce((s, l) => s + l.quantity, 0));
  el('cartLines').innerHTML = items.map(l =>
    '<div class="cart-line">' +
      '<div class="cart-line-head"><b>' + esc(l.name) + '</b><button class="remove-line" type="button" onclick="removeCart(' + l.id + ')">حذف</button></div>' +
      '<div class="cart-line-foot">' +
        '<div class="qty-control">' +
          '<button type="button" aria-label="زيادة" onclick="adjustCart(' + l.id + ',1)">+</button>' +
          '<span>' + num(l.quantity) + '</span>' +
          '<button type="button" aria-label="تقليل" onclick="adjustCart(' + l.id + ',-1)">−</button>' +
        '</div>' +
        '<b>' + money((Math.round(l.price * 100) * l.quantity) / 100) + '</b>' +
      '</div>' +
    '</div>'
  ).join('') || '<div class="cart-empty">السلة فارغة<br><small>امسح الباركود أو اضغط على أي صنف لإضافته.</small></div>';

  const sub = cartSubtotalCents() / 100;
  const disc = cartDiscountCents() / 100;
  const total = cartTotal();
  el('cartSubtotal').textContent = money(sub);
  el('discountRow').hidden = disc <= 0;
  el('cartDiscountDisplay').textContent = '−' + money(disc);
  el('cartTotal').textContent = money(total);
  if (!manualTender) el('tender').value = total ? total.toFixed(2) : '';
  el('checkoutBtn').disabled = !cart.size || checkingOut;
  updatePointsDiscountHint();
  updateChange();
  refreshSafetyCheck();
  if (el('customerDisplayModal')?.open) renderCustomerDisplay();
}

function setPayment(method) {
  paymentMethod = method;
  el('cashBtn').classList.toggle('active', method === 'cash');
  el('visaBtn').classList.toggle('active', method === 'visa');
  el('tenderWrap').hidden = method !== 'cash';
  updateChange();
}
function setQuickTender(val) {
  manualTender = val !== 'exact';
  const total = cartTotal();
  el('tender').value = (val === 'exact' ? total : Number(val)).toFixed(2);
  updateChange();
}
function updateChange() {
  const banner = el('changeLabel');
  if (paymentMethod !== 'cash' || !cart.size) { banner.hidden = true; return; }
  const diff = Number(el('tender').value || 0) - cartTotal();
  banner.hidden = false;
  banner.textContent = diff >= -0.001
    ? 'الباقي للعميل: ' + money(Math.max(0, diff))
    : 'المبلغ المستلم أقل بـ ' + money(Math.abs(diff));
  banner.style.background = diff >= -0.001 ? 'var(--good-bg)' : 'var(--bad-bg)';
  banner.style.color = diff >= -0.001 ? 'var(--good)' : 'var(--bad)';
  banner.style.borderColor = diff >= -0.001 ? 'var(--good-line)' : 'var(--bad-line)';
}

el('tender').addEventListener('input', () => { manualTender = true; updateChange(); });
el('cartDiscount').addEventListener('input', renderCart);
el('discountMode').addEventListener('change', () => { el('cartDiscount').value = ''; updateDiscountMode(); renderCart(); });
el('cartRedeemPoints').addEventListener('input', renderCart);
el('scanInput').addEventListener('input', renderCatalog);
el('scanForm').onsubmit = e => {
  e.preventDefault();
  const q = el('scanInput').value.trim().toLowerCase();
  if (!q) return;
  const rows = posProducts();
  const exact = rows.filter(p => [p.sku, p.barcode].some(v => String(v || '').toLowerCase() === q));
  const lotIds = new Set((state.batches || []).filter(b => String(b.branch_id) === posBranch && b.lot.toLowerCase() === q).map(b => b.product_id));
  const matches = exact.length ? exact : rows.filter(p => lotIds.has(p.id) || p.name.toLowerCase().includes(q));
  if (matches.length !== 1) {
    msg(matches.length ? 'اختر الصنف من النتائج.' : 'لم يتم العثور على الصنف.', 'warning');
    return;
  }
  addCart(matches[0].id);
  el('scanInput').value = '';
  renderCatalog();
  el('scanInput').focus();
};

async function checkout() {
  if (!cart.size || checkingOut) return;
  if (!el('cartDiscount').checkValidity()) { el('cartDiscount').reportValidity(); return; }
  const tendered = Number(el('tender').value);
  const total = cartTotal();
  if (paymentMethod === 'cash' && (!Number.isFinite(tendered) || Math.round(tendered * 100) < Math.round(total * 100))) {
    msg('المبلغ المستلم أقل من الإجمالي.', 'error');
    return;
  }
  checkingOut = true;
  renderCart();
  try {
    const cust = getSelectedCustomer();
    const redeemPts = getSelectedRedeemPoints();
    const r = await api('checkout', {
      branch_id: Number(posBranch),
      method: paymentMethod,
      tendered,
      discount: el('discountMode').value === 'amount' ? Math.max(0, Number(el('cartDiscount').value || 0)) : 0,
      discount_percent: el('discountMode').value === 'percent' && el('cartDiscount').value !== '' ? Number(el('cartDiscount').value) : null,
      customer_id: cust?.id || null,
      redeem_points: redeemPts,
      customer_name: el('cartCustomer').value.trim(),
      note: el('cartNote').value.trim(),
      items: [...cart.values()].map(l => ({ id: l.id, quantity: l.quantity }))
    });
    lastReceipt = r.result;
    cart.clear();
    el('cartDiscount').value = '';
    el('cartRedeemPoints').value = '';
    el('cartRedeemPoints').disabled = true;
    if (el('useMaxPointsBtn')) el('useMaxPointsBtn').disabled = true;
    if (el('pointsDiscountHint')) el('pointsDiscountHint').hidden = true;
    el('cartCustomerSelect').value = '';
    el('cartCustomerMeta').hidden = true;
    el('cartCustomer').value = '';
    el('cartNote').value = '';
    manualTender = false;
    playBeep(1100, 0.08);
    showReceipt(lastReceipt);
    await load();
    msg('تم تسجيل الفاتورة #' + lastReceipt.receipt_id + ' وخصم المخزون.');
  } catch (e) {
    msg(e.message, 'error');
  } finally {
    checkingOut = false;
    renderCart();
    el('scanInput').focus();
  }
}

function showReceipt(r) {
  const panel = el('receiptPanel');
  panel.hidden = false;
  const branchName = r.branch_name || state.branches?.find(b => b.id === r.branch_id)?.name || '';
  const sub = r.subtotal ?? r.total;
  const disc = r.discount || 0;
  panel.innerHTML =
    '<div class="receipt-header">' +
      '<img class="receipt-logo" src="./elezaby-logo.png" alt="El Ezaby Pharmacy">' +
      '<b>صيدليات العزبي</b>' +
      '<div class="receipt-meta">' +
        '<span>فاتورة رقم #' + num(r.receipt_id ?? r.id) + '</span>' +
        '<span>' + esc(branchName) + ' · ' + (r.method === 'cash' ? 'كاش' : 'فيزا / بطاقة') + '</span>' +
        '<span>' + esc(dateLabel(r.created || new Date().toISOString())) + '</span>' +
        (r.customer_name ? '<span>العميل: ' + esc(r.customer_name) + '</span>' : '') +
        (r.note ? '<span>ملاحظة: ' + esc(r.note) + '</span>' : '') +
      '</div>' +
    '</div>' +
    (r.lines || []).map(l =>
      '<div class="list-item"><span>' + esc(l.name) + ' × ' + num(l.quantity) + '</span><b>' + money((Math.round(l.price * 100) * l.quantity) / 100) + '</b></div>'
    ).join('') +
    '<div class="cart-summary">' +
      (disc > 0 ? '<div class="summary-line"><span>الإجمالي الفرعي</span><span>' + money(sub) + '</span></div><div class="summary-line"><span>الخصم</span><span>−' + money(disc) + '</span></div>' : '') +
      '<div class="cart-total"><span>الإجمالي</span><strong>' + money(r.total) + '</strong></div>' +
      (r.method === 'cash' ? '<div class="summary-line"><span>المستلم</span><span>' + money(r.tendered) + '</span></div><div class="summary-line"><span>الباقي</span><span>' + money(r.change ?? r.change_amount ?? 0) + '</span></div>' : '') +
    '</div>' +
    '<p style="text-align:center;font-size:11.5px;margin-top:6px">نتمنى لكم دوام الصحة والعافية</p>' +
    '<div class="receipt-actions">' +
      '<button class="primary" type="button" onclick="window.print()">طباعة الإيصال</button>' +
      '<button class="secondary" type="button" onclick="closeReceipt()">إغلاق</button>' +
    '</div>';
  panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function closeReceipt() { el('receiptPanel').hidden = true; }
async function reprintReceipt(id) {
  try {
    const r = await api('receipt?id=' + encodeURIComponent(id));
    goPage('pos');
    showReceipt(r);
  } catch (e) {
    msg(e.message, 'error');
  }
}

// ============================================================================
// Insights, Planning, Shortage Reports, OCR Invoice Import
// ============================================================================
async function refreshInsights() {
  if (!window.pharmacySession?.user || window.pharmacySession.user.role === 'cashier') return;
  const page = location.hash.slice(1) || 'command';
  if (!['planning', 'shortageReports', 'reports', 'simulator'].includes(page)) return;
  const req = ++insightRequest;
  try {
    const data = await api('insights' + (branch ? '?branch=' + encodeURIComponent(branch) : ''));
    if (req !== insightRequest) return;
    insightData = data;
    if (page === 'planning') showPlanning(planningMode);
    if (page === 'shortageReports') renderShortageReports();
    if (page === 'reports') { renderBranchInsights(); renderSimulator(); }
  } catch (e) {
    msg(e.message, 'error');
  }
}

function showPlanning(mode) {
  planningMode = mode;
  el('forecastTab').classList.toggle('active', mode === 'forecast');
  el('riskTab').classList.toggle('active', mode === 'risk');
  if (!insightData) return;
  const rows = insightData.forecasts || [];
  if (mode === 'risk') {
    const risks = rows.flatMap(p => p.risks.map(r => ({ ...r, name: p.name, branch_name: p.branch_name })));
    el('planningContent').innerHTML = risks.map(r =>
      '<div class="list-item"><div><b>' + esc(r.name) + '</b><small>' + esc(r.branch_name) + ' · ' + esc(r.lot) + ' · ' + esc(dateLabel(r.expiry)) + ' (' + num(r.days) + ' يوم)</small></div>' +
      '<span class="badge warn">' + (r.atRisk === null ? 'بيانات مبيعات غير كافية' : num(r.atRisk) + ' وحدة معرضة للركود') + '</span></div>'
    ).join('') || '<p class="empty">لا توجد تشغيلات معرضة للركود خلال ٩٠ يومًا وفق التقدير.</p>';
    return;
  }
  const items = rows.filter(p => p.suggested > 0 || (p.daysLeft !== null && p.daysLeft <= 7)).sort((a, b) => b.suggested - a.suggested);
  el('planningContent').innerHTML = items.map(p =>
    '<div class="list-item">' +
      '<div><b>' + esc(p.name) + '</b><small>' + esc(p.branch_name) + ' · متاح ' + num(p.available) + ' · وارد ' + num(p.incoming) + ' · ' +
      (p.daily === null ? 'حسب الحد الأدنى' : 'متوسط يومي ' + num(p.daily) + ' · يكفي ~' + num(p.daysLeft) + ' يوم') + '</small></div>' +
      '<div class="actions"><span class="badge warn">مقترح ' + num(p.suggested) + '</span>' +
      (p.suggested && !p.pending ? '<button class="primary" type="button" onclick="proposeForecast(' + p.id + ',' + p.branch_id + ')">تجهيز اقتراح</button>' : p.pending ? '<span class="badge info">معلّق</span>' : '') + '</div>' +
    '</div>'
  ).join('') || '<p class="empty">لا توجد احتياجات توريد ظاهرة حاليًا.</p>';
}
async function proposeForecast(id, branch_id) {
  try {
    await api('forecast-proposal', { id, branch_id });
    await load();
    msg('تم تجهيز الاقتراح في مركز القرارات.');
  } catch (e) {
    msg(e.message, 'error');
  }
}
function renderShortageReports() {
  el('shortageReportList').innerHTML = (insightData?.reports || []).map(r =>
    '<div class="list-item">' +
      '<div><b>' + esc(r.product_name || 'صنف غير مسجل') + '</b><small>' + esc(r.branch_name) + ' · ' + esc(r.note) + ' · ' + esc(dateLabel(r.created)) + '</small></div>' +
      (r.status === 'open' ? '<button class="mini" type="button" onclick="resolveShortage(' + r.id + ')">تمت المتابعة</button>' : '<span class="badge good">مغلق</span>') +
    '</div>'
  ).join('') || '<p class="empty">لا توجد بلاغات نواقص مسجلة.</p>';
}
async function resolveShortage(id) {
  try { await api('resolve-report', { id }); await refreshInsights(); msg('تم إغلاق البلاغ.'); }
  catch (e) { msg(e.message, 'error'); }
}
function renderBranchInsights() {
  el('branchInsights').innerHTML = (insightData?.branches || []).map(b => {
    const delta = b.revenue - b.previousRevenue;
    return '<div class="branch-insight">' +
      '<div class="branch-card-head"><b>' + esc(b.name) + '</b><strong>' + money(b.revenue) + '</strong></div>' +
      '<p>التغير عن الأسبوع السابق: <b class="' + (delta >= 0 ? '' : 'bad-text') + '">' + (delta >= 0 ? '+' : '') + money(delta) + '</b></p>' +
      '<p>هامش تقديري: <b>' + money(b.knownProfit) + '</b> (' + num(b.costed) + '/' + num(b.sales) + ' بند بتكلفة مسجلة)</p>' +
      '<small>' + b.contributions.map(c => esc(c.name) + ' (' + (c.delta >= 0 ? '+' : '') + money(c.delta) + ')').join(' · ') + '</small>' +
    '</div>';
  }).join('') || '<p class="empty">لا توجد بيانات.</p>';
}

function openInvoiceImport() {
  fillInvoiceBranches();
  goPage('invoiceImport');
}
function fillInvoiceBranches() {
  const select = el('invoiceBranch');
  const old = select.value || branch || String(state.branches?.[0]?.id || '');
  select.innerHTML = (state.branches || []).map(b => '<option value="' + b.id + '">' + esc(b.name) + '</option>').join('');
  select.value = old;
}
async function readInvoiceImage() {
  const f = el('invoiceImage').files[0];
  if (!f) { msg('اختر صورة أولًا.', 'warning'); return; }
  if (!['image/png', 'image/jpeg'].includes(f.type) || f.size > 8 * 1024 * 1024) {
    msg('اختر صورة PNG أو JPEG حتى 8 ميجابايت.', 'error');
    return;
  }
  try {
    if ('TextDetector' in window && 'createImageBitmap' in window) {
      const bitmap = await createImageBitmap(f);
      try {
        const blocks = await new TextDetector().detect(bitmap);
        if (blocks.length) { el('invoiceText').value = blocks.map(b => b.rawValue).join('\n'); msg('راجع النص المستخرج قبل متابعة البنود.'); return; }
      } finally { bitmap.close(); }
    }
    const image = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(f);
    });
    msg('جارٍ قراءة الصورة محليًا…', 'warning');
    const result = await api('invoice-ocr', { image });
    el('invoiceText').value = (result.lines || []).join('\n') || result.text || '';
    msg('راجع النص المستخرج قبل متابعة البنود.');
  } catch (e) {
    msg(e.message, 'error');
  }
}
async function parseInvoice() {
  try {
    const branch_id = Number(el('invoiceBranch').value);
    const text = el('invoiceText').value.trim();
    if (!branch_id || !text) { msg('اختر الفرع وأدخل نص الفاتورة.', 'warning'); return; }
    const r = await api('invoice-draft', { text, branch_id });
    el('invoiceDraft').innerHTML = '<h3>مراجعة البنود</h3><div id="draftRows"></div><div class="actions" style="margin-top:10px"><button class="secondary" type="button" onclick="addDraftRow()">إضافة بند</button><button class="primary" type="button" onclick="saveDraftOrders()">إنشاء اقتراحات للمراجعة</button></div>';
    for (const l of r.lines) addDraftRow(l);
  } catch (e) {
    msg(e.message, 'error');
  }
}
function addDraftRow(line = {}) {
  const row = document.createElement('div');
  row.className = 'draft-row';
  const branchId = Number(el('invoiceBranch').value);
  const products = (state.products || []).filter(p => p.branch_id === branchId);
  row.innerHTML = '<small>' + esc(line.line || 'بند جديد') + '</small>' +
    '<label>الصنف<select class="draft-product"><option value="">اختر الصنف</option>' +
    products.map(p => '<option value="' + p.id + '" ' + (p.id === line.id ? 'selected' : '') + '>' + esc(p.sku + ' · ' + p.name) + '</option>').join('') + '</select></label>' +
    '<label>الكمية<input class="draft-quantity" type="number" min="1" step="1" value="' + esc(line.quantity || '') + '"></label>' +
    '<button class="mini danger-ghost" type="button">حذف</button>';
  row.querySelector('button').onclick = () => row.remove();
  el('draftRows').append(row);
}
async function saveDraftOrders() {
  const items = [...document.querySelectorAll('.draft-row')].map(r => ({
    id: Number(r.querySelector('select').value),
    quantity: Number(r.querySelector('input').value)
  }));
  if (!items.length || items.some(x => !x.id || !Number.isSafeInteger(x.quantity) || x.quantity < 1)) {
    msg('اختر صنفًا وكمية صحيحة لكل بند.', 'warning');
    return;
  }
  if (!(await askConfirm('إنشاء اقتراحات شراء بهذه الكميات للمراجعة؟', 'تأكيد المسودة'))) return;
  try {
    await api('invoice-orders', { branch_id: Number(el('invoiceBranch').value), items });
    el('invoiceDraft').innerHTML = '';
    await load();
    goPage('decisions');
    msg('تم إنشاء اقتراحات الشراء للمراجعة.');
  } catch (e) {
    msg(e.message, 'error');
  }
}

// ============================================================================
// Pharmacy Assistant & Voice Conversation
// ============================================================================
function addMedicalMessage(text, kind) {
  const box = el('medicalChat');
  const bubble = document.createElement('div');
  bubble.className = 'medical-message ' + kind;
  bubble.textContent = text;
  box.append(bubble);
  box.scrollTop = box.scrollHeight;
}
function askSample(q) {
  el('question').value = q;
  el('askForm').requestSubmit();
}
el('askForm').onsubmit = async e => {
  e.preventDefault();
  const question = el('question').value.trim();
  if (!question) return;
  const submit = el('askForm').querySelector('button');
  if (submit.disabled) return;
  const voiceTurn = voiceActive && voicePhase === 'thinking' ? voiceGeneration : null;
  submit.disabled = true;
  try {
    const a = await api('ask', { question, previous: previousMedicalQuestion, branch_id: branch || null });
    addMedicalMessage(question, 'from-user');
    if (a.reply) {
      addMedicalMessage((a.agent ? a.agent + '\n' : '') + a.reply, 'from-agent');
      previousMedicalQuestion = a.topic || (a.agent === 'Medical education agent' ? question : '');
    } else {
      addMedicalMessage('هذا السؤال خارج نطاق تشغيل الصيدلية أو التثقيف الطبي العام.', 'from-agent');
    }
    el('question').value = '';
    if (voiceTurn !== null && voiceActive && voiceTurn === voiceGeneration) voiceRespond(a.reply || '');
  } catch (err) {
    msg(err.message, 'error');
    if (voiceActive) stopVoice('تعذرت المحادثة الصوتية. حاول مرة أخرى.');
  } finally {
    submit.disabled = false;
    if (!voiceActive) el('question').focus();
  }
};

let voiceActive = false, voicePhase = 'idle', voiceGeneration = 0, voiceRecognition = null, voiceTimer = null;
const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
function voiceStatus(text) { el('voiceStatus').textContent = text; }
function stopVoice(status = '') {
  voiceActive = false; voicePhase = 'idle'; voiceGeneration++;
  clearTimeout(voiceTimer); voiceTimer = null;
  const r = voiceRecognition; voiceRecognition = null;
  if (r) { r.onend = null; r.onerror = null; r.onresult = null; try { r.abort(); } catch {} }
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  el('voiceToggle').textContent = 'بدء المحادثة الصوتية';
  el('voiceToggle').setAttribute('aria-pressed', 'false');
  voiceStatus(status);
}
function listenVoice() {
  if (!voiceActive) return;
  const gen = voiceGeneration;
  const rec = new SpeechRecognitionAPI();
  voiceRecognition = rec; voicePhase = 'listening';
  rec.lang = isEn() ? 'en-GB' : 'ar-EG';
  rec.continuous = false; rec.interimResults = false;
  voiceStatus('أستمع الآن…');
  rec.onresult = e => {
    if (!voiceActive || gen !== voiceGeneration || voiceRecognition !== rec || voicePhase !== 'listening') return;
    const res = e.results[e.resultIndex];
    if (!res?.isFinal) return;
    const text = res[0].transcript.trim().slice(0, 500);
    if (!text) return;
    voicePhase = 'thinking'; voiceStatus('جارٍ تجهيز الرد…');
    try { rec.stop(); } catch {}
    el('question').value = text;
    el('askForm').requestSubmit();
  };
  rec.onerror = e => {
    if (!voiceActive || gen !== voiceGeneration || e.error === 'no-speech') return;
    stopVoice(e.error === 'not-allowed' || e.error === 'audio-capture'
      ? 'تعذر استخدام الميكروفون. راجع إذن المتصفح.'
      : 'تعذرت المحادثة الصوتية. حاول مرة أخرى.');
  };
  rec.onend = () => {
    if (voiceRecognition === rec) voiceRecognition = null;
    if (voiceActive && gen === voiceGeneration && voicePhase === 'listening') {
      voiceTimer = setTimeout(() => { if (voiceActive && gen === voiceGeneration && voicePhase === 'listening') listenVoice(); }, 500);
    }
  };
  try { rec.start(); } catch { stopVoice('تعذر استخدام الميكروفون. راجع إذن المتصفح.'); }
}
function voiceRespond(reply) {
  if (!voiceActive) return;
  const gen = voiceGeneration;
  const resume = () => { if (voiceActive && gen === voiceGeneration) voiceTimer = setTimeout(listenVoice, 500); };
  if (!reply) { voicePhase = 'waiting'; resume(); return; }
  voicePhase = 'speaking'; voiceStatus('المساعد يتحدث…');
  const u = new SpeechSynthesisUtterance(reply);
  u.lang = /[\u0600-\u06ff]/.test(reply) ? 'ar-EG' : 'en-GB';
  u.onend = resume;
  u.onerror = () => { if (voiceActive && gen === voiceGeneration) stopVoice('تعذرت المحادثة الصوتية. حاول مرة أخرى.'); };
  window.speechSynthesis.speak(u);
}
el('voiceToggle').addEventListener('click', () => {
  if (voiceActive) { stopVoice(); return; }
  if (!SpeechRecognitionAPI || !('speechSynthesis' in window)) {
    voiceStatus('الصوت غير مدعوم في هذا المتصفح.'); return;
  }
  voiceActive = true; voiceGeneration++;
  el('voiceToggle').textContent = 'إيقاف المحادثة الصوتية';
  el('voiceToggle').setAttribute('aria-pressed', 'true');
  listenVoice();
});
document.addEventListener('visibilitychange', () => { if (document.hidden && voiceActive) stopVoice(); });

// ============================================================================
// Camera Barcode Scanner
// ============================================================================
let cameraStream = null, cameraCount = 0, cameraRun = 0;
async function openCamera(mode, product = null) {
  if (!('BarcodeDetector' in window) || !navigator.mediaDevices?.getUserMedia) {
    msg('ماسح الكاميرا غير مدعوم في هذا المتصفح. استخدم قارئ الباركود أو البحث.', 'warning');
    return;
  }
  cameraCount = 0;
  const run = ++cameraRun;
  el('useCount').hidden = mode !== 'count';
  el('cameraStatus').textContent = 'جارٍ تشغيل الكاميرا…';
  el('cameraDialog').showModal();
  try {
    const detector = new BarcodeDetector();
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
    if (run !== cameraRun) { stream.getTracks().forEach(t => t.stop()); return; }
    cameraStream = stream;
    const video = el('cameraVideo');
    video.srcObject = stream;
    await video.play();
    let last = '', lastSeen = 0;
    const frame = async () => {
      if (run !== cameraRun) return;
      try {
        const codes = await detector.detect(video);
        const code = codes[0]?.rawValue, now = Date.now();
        if (code) {
          const fresh = code !== last || now - lastSeen > 1400;
          last = code; lastSeen = now;
          if (fresh && mode === 'pos') { closeCamera(); el('scanInput').value = code; el('scanForm').requestSubmit(); return; }
          if (fresh && mode === 'count' && product) {
            if ([product.barcode, product.sku].includes(code)) { cameraCount++; el('cameraStatus').textContent = 'العدد المقروء: ' + num(cameraCount); playBeep(); }
            else el('cameraStatus').textContent = 'الباركود لا يطابق الصنف المحدد.';
          }
        } else if (now - lastSeen > 1400) last = '';
      } catch { closeCamera(); msg('تعذرت قراءة الباركود.', 'error'); return; }
      if (run === cameraRun) requestAnimationFrame(frame);
    };
    el('cameraStatus').textContent = mode === 'count' ? 'العدد المقروء: 0' : 'وجّه الكاميرا نحو الباركود.';
    requestAnimationFrame(frame);
  } catch { closeCamera(); msg('تعذر تشغيل الكاميرا. راجع إذن المتصفح.', 'error'); }
}
function closeCamera() {
  cameraRun++;
  cameraStream?.getTracks().forEach(t => t.stop());
  cameraStream = null;
  el('cameraVideo').srcObject = null;
  if (el('cameraDialog').open) el('cameraDialog').close();
}
function useCameraCount() {
  if (!cameraCount) { msg('لم يتم عد أي عبوة.', 'warning'); return; }
  const input = el('fields').querySelector('[name="quantity"]');
  if (input) input.value = cameraCount;
  closeCamera();
  msg('راجع العدد ثم احفظ الجرد.');
}
el('cameraDialog').addEventListener('cancel', e => { e.preventDefault(); closeCamera(); });
window.addEventListener('pagehide', closeCamera);

// ============================================================================
// Command Palette (Ctrl+K) & Keyboard Shortcuts
// ============================================================================
function paletteItems(q) {
  const query = q.trim().toLowerCase();
  const pages = [...document.querySelectorAll('.nav')].map(a => ({
    label: a.dataset.label,
    sub: 'صفحة',
    ic: a.querySelector('[data-icon]')?.dataset.icon || 'grid',
    run: () => goPage(a.dataset.target)
  }));
  const actions = [
    { label: 'إضافة صنف جديد', sub: 'إجراء', ic: 'plus', run: openProduct },
    { label: 'تحويل مخزون بين أفرع', sub: 'إجراء', ic: 'swap', run: openTransfer },
    { label: 'تسجيل بلاغ نقص', sub: 'إجراء', ic: 'alert', run: () => openShortageReport() },
    { label: 'مراجعة شاملة للمخزون', sub: 'إجراء', ic: 'refresh', run: review },
    { label: 'تبديل الوضع الليلي / النهاري', sub: 'إعداد', ic: 'moon', run: toggleColorMode },
    { label: 'قراءة فاتورة مورد (OCR)', sub: 'إجراء', ic: 'camera', run: openInvoiceImport }
  ];
  const products = [...new Map((state.products || []).map(p => [p.id, p])).values()].map(p => ({
    label: p.name,
    sub: p.sku + ' · ' + money(p.price),
    ic: 'boxes',
    run: () => openSale(p.id, p.branch_id)
  }));
  const all = [...pages, ...actions, ...products];
  return (query ? all.filter(i => (i.label + ' ' + i.sub).toLowerCase().includes(query)) : [...pages.slice(0, 6), ...actions]).slice(0, 12);
}
function renderPalette() {
  const items = paletteItems(el('paletteInput').value);
  el('paletteResults').innerHTML = items.map((i, idx) =>
    '<button type="button" class="palette-item" data-pidx="' + idx + '">' +
      icon(i.ic) + '<span>' + esc(i.label) + '</span><small>' + esc(i.sub) + '</small>' +
    '</button>'
  ).join('') || '<p class="empty">لا توجد نتائج.</p>';
  el('paletteResults').querySelectorAll('.palette-item').forEach(btn => {
    btn.onclick = () => {
      el('paletteModal').close();
      items[Number(btn.dataset.pidx)].run();
    };
  });
}
function openPalette() {
  el('paletteInput').value = '';
  renderPalette();
  el('paletteModal').showModal();
  setTimeout(() => el('paletteInput').focus(), 20);
}
el('paletteInput').addEventListener('input', renderPalette);
el('paletteModal').addEventListener('click', e => { if (e.target === el('paletteModal')) el('paletteModal').close(); });

document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openPalette();
    return;
  }
  const activePage = location.hash.slice(1) || 'command';
  if (activePage === 'pos' && !document.querySelector('dialog[open]')) {
    if (e.key === 'F2') { e.preventDefault(); el('scanInput').focus(); }
    if (e.key === 'F4') { e.preventDefault(); setPayment(paymentMethod === 'cash' ? 'visa' : 'cash'); }
    if (e.key === 'F9' && cart.size) { e.preventDefault(); checkout(); }
  }
});

// Initial load + background refresh
load();
setInterval(load, 30000);

// ============================================================================
// v3 Standout Modules: Live Clock, Shifts & Z-Report, Loyalty CRM,
// Customer Facing Display, Rx Dosage Sticker, Heatmap, Demand Simulator
// ============================================================================

function updateLiveClock() {
  const node = el('liveClock');
  if (!node) return;
  node.textContent = new Date().toLocaleTimeString('en-GB', { hour12: false });
}
updateLiveClock();
setInterval(updateLiveClock, 1000);

// --- Shifts & Z-Report ---
function renderShifts() {
  const shifts = state.shifts || [];
  const open = shifts.find(s => s.status === 'open');
  const badge = el('shiftBadge');
  if (badge) {
    badge.textContent = open ? 'مفتوحة' : 'مغلقة';
    badge.className = 'nav-pill ' + (open ? 'pos-tag' : '');
  }
  const activePanel = el('activeShiftPanel');
  if (activePanel) {
    if (open) {
      const expected = Math.round((open.opening_cash + open.cash_sales - open.returns_total) * 100) / 100;
      activePanel.innerHTML =
        '<div class="panel-head">' +
          '<div><div class="kicker">الوردية النشطة #' + num(open.id) + '</div><h2>' + esc(open.cashier) + ' · ' + esc(open.branch_name) + '</h2><small>فُتحت في ' + esc(dateLabel(open.opened_at)) + '</small></div>' +
          '<div class="actions"><span class="live-pill"><span class="dot"></span> قيد العمل</span><button class="primary" type="button" onclick="openCloseShiftModal(' + open.id + ',' + expected + ')">إغلاق الوردية (Z-Report)</button></div>' +
        '</div>' +
        '<div class="shift-hero-card">' +
          '<div class="shift-stat"><small>رصيد العهدة الافتتاحي</small><b>' + money(open.opening_cash) + '</b></div>' +
          '<div class="shift-stat"><small>مبيعات الكاش</small><b>' + money(open.cash_sales) + '</b></div>' +
          '<div class="shift-stat"><small>مبيعات الفيزا</small><b>' + money(open.visa_sales) + '</b></div>' +
          '<div class="shift-stat"><small>المرتجعات والخصومات</small><b>' + money(open.returns_total + open.discounts_total) + '</b></div>' +
          '<div class="shift-stat highlight"><small>المتوقع بالدرج الآن</small><b>' + money(expected) + '</b></div>' +
        '</div>';
    } else {
      activePanel.innerHTML =
        '<div class="panel-head"><div><div class="kicker">لا توجد وردية مفتوحة</div><h2>ابدأ وردية جديدة للفرع</h2></div>' +
        '<button class="primary" type="button" onclick="openShiftModal()">' + icon('plus') + ' فتح وردية</button></div>' +
        '<p class="empty">افتح وردية لتتبع مبيعات الكاش والفيزا وحساب عجز أو زيادة الدرج بدقة.</p>';
    }
  }
  const hist = el('shiftHistory');
  if (hist) {
    hist.innerHTML = shifts.filter(s => s.status === 'closed').map(s => {
      const v = Number(s.variance || 0);
      const cls = Math.abs(v) < 0.01 ? 'good' : v > 0 ? 'info' : 'bad';
      const vText = Math.abs(v) < 0.01 ? 'مطابق تمامًا' : (v > 0 ? 'زيادة ' : 'عجز ') + money(Math.abs(v));
      return '<div class="list-item">' +
        '<div><b>وردية #' + num(s.id) + ' · ' + esc(s.cashier) + ' (' + esc(s.branch_name) + ')</b>' +
        '<small>كاش: ' + money(s.cash_sales) + ' · فيزا: ' + money(s.visa_sales) + ' · المتوقع: ' + money(s.expected_cash) + ' · المعدود: ' + money(s.counted_cash) + '</small></div>' +
        '<span class="badge ' + cls + '">' + vText + '</span>' +
      '</div>';
    }).join('') || '<p class="empty">لا توجد ورديات مغلقة بعد.</p>';
  }
}
function openShiftModal() {
  action = 'shift-open';
  el('modalTitle').textContent = 'فتح وردية كاشير جديدة';
  el('fields').innerHTML =
    branchField() +
    field('اسم الكاشير / الصيدلي', 'cashier') +
    field('رصيد العهدة الافتتاحي (ج.م)', 'opening_cash', 'number', 1000) +
    '<label>ملاحظة (اختياري)<input name="note" maxlength="250"></label>';
  el('modal').showModal();
}
function openCloseShiftModal(id, expected) {
  selected = id;
  action = 'shift-close';
  el('modalTitle').textContent = 'إغلاق الوردية · المتوقع ' + money(expected);
  el('fields').innerHTML =
    '<small>عد النقدية الفعلية بالدرج وسجّلها لحساب العجز أو الزيادة تلقائيًا.</small>' +
    field('المبلغ المعدود فعليًا (ج.م)', 'counted_cash', 'number', expected.toFixed(2)) +
    '<label>ملاحظة الإغلاق<input name="note" maxlength="250" placeholder="مثال: تسليم مطابق"></label>';
  el('modal').showModal();
}

// --- Customers & Loyalty CRM ---
function renderCustomers() {
  const cards = el('customerCards');
  const sum = el('customerSummary');
  if (!cards || !sum) return;
  const all = state.customers || [];
  const q = (el('customerSearch')?.value || '').trim().toLowerCase();
  const rows = all.filter(c => !q || [c.name, c.phone, c.allergies, c.chronic_notes].some(v => String(v || '').toLowerCase().includes(q)));
  const totalPts = all.reduce((s, c) => s + (c.points || 0), 0);
  const withAllergy = all.filter(c => c.allergies).length;
  sum.innerHTML =
    '<span>إجمالي العملاء<b>' + num(all.length) + '</b></span>' +
    '<span>إجمالي نقاط الولاء<b>' + num(totalPts) + ' نقطة</b></span>' +
    '<span>قيمة النقاط<b>' + money(totalPts * 0.5) + '</b></span>' +
    '<span>ملفات بحساسية مسجلة<b>' + num(withAllergy) + '</b></span>';

  cards.innerHTML = rows.map(c =>
    '<div class="supplier-card">' +
      '<div class="branch-card-head"><span class="panel-icon">' + icon('users') + '</span><span class="badge good">' + num(c.points) + ' نقطة</span></div>' +
      '<h3>' + esc(c.name) + '</h3>' +
      '<small class="sku">' + esc(c.phone) + '</small>' +
      (c.allergies ? '<span class="badge bad">حساسية: ' + esc(c.allergies) + '</span>' : '<span class="badge info">لا توجد حساسية مسجلة</span>') +
      (c.chronic_notes ? '<small>' + esc(c.chronic_notes) + '</small>' : '') +
      '<div class="branch-foot"><span>' + num(c.visits) + ' زيارة · ' + money(c.total_spent) + '</span><button class="mini" type="button" onclick="openEditCustomerModal(' + c.id + ')">تعديل</button></div>' +
    '</div>'
  ).join('') || '<p class="empty">لا يوجد عملاء مطابقون.</p>';
}
function openCustomerModal() {
  action = 'customer';
  el('modalTitle').textContent = 'إضافة ملف عميل / مريض جديد';
  el('fields').innerHTML =
    '<div class="field-row-2">' + field('اسم العميل', 'name') + field('رقم الهاتف', 'phone') + '</div>' +
    '<label>حساسية دوائية (اختياري)<input name="allergies" maxlength="250" placeholder="مثال: بنسلين، NSAIDs"></label>' +
    '<label>أمراض مزمنة / ملاحظات<input name="chronic_notes" maxlength="250" placeholder="مثال: ضغط دم، سكري"></label>';
  el('modal').showModal();
}
function openEditCustomerModal(id) {
  const c = (state.customers || []).find(x => x.id === id);
  if (!c) return;
  selected = id;
  action = 'customer-update';
  el('modalTitle').textContent = 'تعديل ملف العميل · ' + c.name;
  el('fields').innerHTML =
    '<div class="field-row-2">' + field('اسم العميل', 'name', 'text', c.name) + field('رقم الهاتف', 'phone', 'text', c.phone) + '</div>' +
    '<label>حساسية دوائية<input name="allergies" maxlength="250" value="' + esc(c.allergies || '') + '"></label>' +
    '<label>أمراض مزمنة / ملاحظات<input name="chronic_notes" maxlength="250" value="' + esc(c.chronic_notes || '') + '"></label>';
  el('modal').showModal();
}

// --- Customer Facing Display ---
function renderCustomerDisplay() {
  const body = el('cfdBody');
  const br = (state.branches || []).find(b => String(b.id) === String(posBranch));
  if (el('cfdBranch')) el('cfdBranch').textContent = br?.name || 'صيدليات العزبي';
  const items = [...cart.values()];
  if (!items.length) {
    body.innerHTML = '<div class="cfd-welcome"><h2>مرحبًا بكم في صيدليات العزبي</h2><p>يسعدنا خدمتكم — نتمنى لكم دوام الصحة والعافية</p></div>';
    return;
  }
  const disc = cartDiscountCents() / 100;
  const total = cartTotal();
  const cust = getSelectedCustomer();
  const earned = cust ? Math.floor(total / 10) : 0;
  body.innerHTML =
    '<div>' + items.map(l =>
      '<div class="cfd-line"><span>' + esc(l.name) + ' × ' + num(l.quantity) + '</span><b>' + money((Math.round(l.price * 100) * l.quantity) / 100) + '</b></div>'
    ).join('') + '</div>' +
    (disc > 0 ? '<div class="cfd-line" style="color:#fbbf24"><span>خصم</span><b>−' + money(disc) + '</b></div>' : '') +
    '<div class="cfd-total-box"><span>الإجمالي المستحق</span><strong>' + money(total) + '</strong></div>' +
    (cust ? '<p style="text-align:center;color:#93c5fd">أهلاً ' + esc(cust.name) + ' · ستكسب ' + num(earned) + ' نقطة ولاء من هذه الفاتورة</p>' : '');
}
function openCustomerDisplay() {
  renderCustomerDisplay();
  el('customerDisplayModal').showModal();
}

// --- Rx Dosage Label Sticker ---
function openRxLabel() {
  const unique = [...new Map((state.products || []).map(p => [p.id, p])).values()];
  el('rxProduct').innerHTML = unique.map(p => '<option value="' + p.id + '">' + esc(p.name) + '</option>').join('');
  const cust = getSelectedCustomer();
  if (cust && !el('rxPatient').value) el('rxPatient').value = cust.name;
  updateRxPreview();
  el('rxLabelModal').showModal();
}
function updateRxPreview() {
  const pid = Number(el('rxProduct').value);
  const p = (state.products || []).find(x => x.id === pid);
  const patient = el('rxPatient').value.trim() || '—';
  const dose = el('rxDose').value.trim() || '—';
  const timing = el('rxTiming').value.trim() || '—';
  const warning = el('rxWarning').value.trim();
  el('rxLabelPreview').innerHTML =
    '<div class="rx-sticker-head"><img src="./elezaby-logo.png" alt=""><small>' + esc(dateLabel(new Date().toISOString())) + '</small></div>' +
    '<div><small>المريض: <b>' + esc(patient) + '</b></small><h3>' + esc(p?.name || 'الدواء') + '</h3></div>' +
    '<div class="rx-sticker-dose">' + esc(dose) + ' · ' + esc(timing) + '</div>' +
    '<small>⚠ ' + esc(warning) + '</small>';
}
function printRxLabel() {
  document.body.classList.add('printing-rx');
  window.print();
  setTimeout(() => document.body.classList.remove('printing-rx'), 400);
}

// --- Interactive Sales Heatmap ---
function renderHeatmap() {
  const box = el('salesHeatmap');
  if (!box) return;
  const rows = state.heatmap || [];
  const days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const hours = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
  const map = new Map();
  let maxRev = 1;
  for (const r of rows) {
    const key = r.dow + ':' + r.hr;
    map.set(key, r);
    if (r.rev > maxRev) maxRev = r.rev;
  }
  const cw = 32, ch = 22, gap = 4, padL = 54, padT = 22;
  const W = padL + hours.length * (cw + gap) + 10;
  const H = padT + days.length * (ch + gap) + 8;
  let cells = '';
  hours.forEach((hr, hi) => {
    cells += '<text x="' + (padL + hi * (cw + gap) + cw / 2) + '" y="14" text-anchor="middle" fill="var(--muted)" font-size="9.5">' + hr + '</text>';
  });
  days.forEach((dn, di) => {
    cells += '<text x="' + (padL - 7) + '" y="' + (padT + di * (ch + gap) + 15) + '" text-anchor="end" fill="var(--muted)" font-size="10.5">' + dn + '</text>';
    hours.forEach((hr, hi) => {
      const hit = map.get(di + ':' + hr);
      const intensity = hit ? Math.max(0.22, hit.rev / maxRev) : 0.06;
      const fill = hit ? 'hsl(var(--theme-h) 74% ' + Math.round(78 - intensity * 42) + '%)' : 'var(--surface-2)';
      const title = dn + ' ' + hr + ':00 — ' + (hit ? money(hit.rev) + ' (' + hit.cnt + ' بيع)' : 'لا مبيعات');
      cells += '<rect class="heatmap-cell" x="' + (padL + hi * (cw + gap)) + '" y="' + (padT + di * (ch + gap)) + '" width="' + cw + '" height="' + ch + '" fill="' + fill + '" stroke="var(--line)" stroke-width="0.6"><title>' + esc(title) + '</title></rect>';
    });
  });
  box.innerHTML = '<div class="heatmap-grid"><svg viewBox="0 0 ' + W + ' ' + H + '">' + cells + '</svg></div>';
}

// --- Demand Growth & Stockout Simulator ---
function renderSimulator() {
  const slider = el('simSlider');
  const box = el('simulatorResults');
  if (!slider || !box) return;
  const pct = Number(slider.value || 0);
  const label = (pct >= 0 ? '+' : '') + pct + '%';
  el('simBadge').textContent = label;
  el('simPercentLabel').textContent = label;
  const factor = 1 + pct / 100;
  const products = (state.products || []).map(p => {
    const forecast = insightData?.forecasts?.find(f => f.id === p.id && f.branch_id === p.branch_id);
    const estDaily = Math.max(0.01, (forecast?.daily ?? p.minimum / 10) * factor);
    const daysLeft = p.available / estDaily;
    return { p, daysLeft, projectedNeed: Math.max(0, Math.ceil(estDaily * 14 - p.available - (forecast?.incoming || 0))) };
  }).sort((a, b) => a.daysLeft - b.daysLeft).slice(0, 5);
  box.innerHTML = products.map(({ p, daysLeft, projectedNeed }) =>
    '<div class="list-item">' +
      '<div><b>' + esc(p.name) + '</b><small>' + esc(p.branch_name) + ' · متاح ' + num(p.available) + '</small></div>' +
      '<span class="badge ' + (daysLeft <= 5 ? 'bad' : daysLeft <= 10 ? 'warn' : 'good') + '">' +
        (daysLeft <= 0 ? 'نفد الآن' : 'يكفي ~' + num(Math.round(daysLeft)) + ' يوم') +
        (projectedNeed > 0 ? ' · اطلب ' + num(projectedNeed) : '') +
      '</span>' +
    '</div>'
  ).join('') || '<p class="empty">لا توجد أصناف للمحاكاة.</p>';
}

