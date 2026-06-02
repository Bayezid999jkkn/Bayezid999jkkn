const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const navItems = [
  ['🏪', 'Store', 'store'], ['💬', 'Messenger', 'messenger'], ['📝', 'Feed', 'feed'],
  ['🎬', 'Reels', 'reels'], ['👤', 'Profile', 'profile'], ['⚙️', 'Settings', 'settings'],
  ['👑', 'Admin', 'admin'], ['🔐', 'Login', 'login']
];

const translations = {
  bn: { eyebrow: 'প্লে স্টোর + সোশ্যাল সুপার অ্যাপ', heroTitle: 'Welcome to ApexHub Pro', heroSubtitle: 'প্রিমিয়াম অ্যাপ, গেমিং টুলস, ডায়মন্ড রিওয়ার্ড ভল্ট ও সোশ্যাল এক্সপেরিয়েন্স আবিষ্কার করুন।' },
  en: { eyebrow: 'Play Store + Social Super App', heroTitle: 'Welcome to ApexHub Pro', heroSubtitle: 'Discover premium apps, gaming tools, reward vaults and social experiences.' },
  hi: { eyebrow: 'प्ले स्टोर + सोशल सुपर ऐप', heroTitle: 'ApexHub Pro में आपका स्वागत है', heroSubtitle: 'प्रीमियम ऐप्स, गेमिंग टूल्स, रिवॉर्ड वॉल्ट और सोशल अनुभव खोजें।' },
  ar: { eyebrow: 'متجر تطبيقات + تطبيق اجتماعي فائق', heroTitle: 'مرحباً بك في ApexHub Pro', heroSubtitle: 'اكتشف التطبيقات المميزة وأدوات الألعاب وخزائن المكافآت والتجارب الاجتماعية.' }
};

const apps = [
  { name: 'Diamond Arena Max', dev: 'Apex Labs', icon: '🔥', category: 'Games', rating: '4.9', downloads: '1.2M', art: 'linear-gradient(135deg,#7C3AED,#F59E0B)' },
  { name: 'PUBG Tactics Pro', dev: 'Nova Works', icon: '🎯', category: 'Games', rating: '4.8', downloads: '820K', art: 'linear-gradient(135deg,#0f766e,#111827)' },
  { name: 'FF Sensitivity Vault', dev: 'Elite Studio', icon: '💎', category: 'Tools', rating: '4.7', downloads: '640K', art: 'linear-gradient(135deg,#2563eb,#A78BFA)' },
  { name: 'Creator Neon Kit', dev: 'PixelBay', icon: '🎨', category: 'Productivity', rating: '4.8', downloads: '310K', art: 'linear-gradient(135deg,#db2777,#7C3AED)' },
  { name: 'Scholar Galaxy', dev: 'EduForge', icon: '📚', category: 'Education', rating: '4.6', downloads: '220K', art: 'linear-gradient(135deg,#16a34a,#0ea5e9)' },
  { name: 'Music Pulse AI', dev: 'SoundArc', icon: '🎵', category: 'Music', rating: '4.5', downloads: '185K', art: 'linear-gradient(135deg,#9333ea,#ef4444)' },
  { name: 'Cinematic Reels FX', dev: 'ReelCraft', icon: '🎬', category: 'Entertainment', rating: '4.8', downloads: '430K', art: 'linear-gradient(135deg,#111827,#F59E0B)' },
  { name: 'Photo Prism HD', dev: 'Lensly', icon: '📸', category: 'Photography', rating: '4.7', downloads: '390K', art: 'linear-gradient(135deg,#0891b2,#5B21B6)' }
];

const categories = [['🎮', 'Games'], ['👥', 'Social'], ['🛠️', 'Tools'], ['📚', 'Education'], ['🎬', 'Entertainment'], ['⚡', 'Productivity'], ['🎵', 'Music'], ['📸', 'Photography']];
const chats = [['R', 'Rafi Pro', 'Diamond vault ready?', '2m', '3'], ['N', 'Nova Gamer', 'PUBG tactics uploaded.', '14m', ''], ['S', 'Support', 'Payment confirmed.', '1h', '1'], ['A', 'Apex Admin', 'Feature toggle is live.', '3h', '']];
const posts = [
  { user: 'Apex Creator', time: '2h ago', text: 'নতুন Diamond Arena Max লঞ্চ হলো — ultra neon design, secure APK scan এবং reward mission সহ।', icon: '💎', art: 'linear-gradient(135deg,#7C3AED,#F59E0B)' },
  { user: 'Nova Gamer', time: '4h ago', text: 'Free Fire sensitivity practice room আজ অসাধারণ কাজ করেছে। Premium vibe!', icon: '🎮', art: 'linear-gradient(135deg,#111827,#2563eb)' }
];
const reels = [
  { title: 'Diamond drop cinematic', icon: '◆', art: 'linear-gradient(160deg,#000,#7C3AED 45%,#F59E0B)' },
  { title: 'PUBG elite loadout', icon: '🎯', art: 'linear-gradient(160deg,#000,#0f766e 50%,#111827)' },
  { title: 'Creator FX reveal', icon: '✨', art: 'linear-gradient(160deg,#000,#db2777 45%,#7C3AED)' }
];
const settings = [
  ['Account', ['Name', 'Email', 'Phone']], ['Security', ['Change Password', '2FA Ready']],
  ['Language', ['বাংলা / English / हिन्दी / العربية']], ['Appearance', ['Dark Mode', 'Premium Glow']],
  ['Notifications', ['Message', 'Post', 'Friend Request']], ['Privacy', ['Everyone', 'Friends Only', 'Private']],
  ['Danger Zone', ['Delete Account']]
];
const adminLinks = ['📊 Dashboard', '👥 Users', '💰 Payments', '🏪 App Store', '💬 Messages', '📝 Posts & Reels', '🏆 VIP Management', '🔗 Referrals', '🛠️ Settings'];
let soundOn = true;
let audioContext;

function tone(type = 'shine') {
  if (!soundOn) return;
  audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
  const now = audioContext.currentTime;
  const tones = { coin: [660, 880], success: [523, 784], shine: [880, 1320] }[type] || [440, 660];
  tones.forEach((freq, index) => {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + index * 0.07);
    gain.gain.setValueAtTime(0.0001, now + index * 0.07);
    gain.gain.exponentialRampToValueAtTime(0.08, now + index * 0.07 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.07 + 0.18);
    osc.connect(gain).connect(audioContext.destination);
    osc.start(now + index * 0.07);
    osc.stop(now + index * 0.07 + 0.2);
  });
}

function renderNav() {
  const link = ([icon, label, id]) => `<a class="nav-link" href="#${id}" data-route="${id}" data-sound="shine"><span>${icon}</span>${label}</a>`;
  $('#navList').innerHTML = navItems.map(link).join('');
  $('#bottomNav').innerHTML = navItems.slice(0, 5).map(([icon, label, id]) => `<a href="#${id}" data-route="${id}"><div>${icon}</div>${label}</a>`).join('');
}

function appCard(app, trend = false) {
  return `<article class="${trend ? 'trend-card' : 'app-card'}" data-app-name="${app.name.toLowerCase()}">
    <div class="app-art" style="--art:${app.art}">${app.icon}</div>
    <div class="card-pad"><h3>${app.name}</h3><p class="muted small">${app.dev}</p><span class="badge">${app.category}</span><p class="rating">★ ${app.rating} <span class="muted">• ${app.downloads} downloads</span></p><a class="btn primary" href="#app-details" data-sound="success">Download</a></div>
  </article>`;
}

function renderContent() {
  $('#trendingApps').innerHTML = apps.slice(0, 5).map(app => appCard(app, true)).join('');
  $('#allApps').innerHTML = apps.map(app => appCard(app)).join('');
  $('#categories').innerHTML = categories.map(([icon, name]) => `<button class="category-card" data-sound="shine"><span>${icon}</span>${name}</button>`).join('');
  $('#screenshots').innerHTML = apps.slice(0, 5).map((app, index) => `<div class="shot" style="--shot:${app.art}">${index + 1} ${app.icon}</div>`).join('');
  $('#chatItems').innerHTML = chats.map(([avatar, name, last, time, unread], i) => `<div class="chat-item ${i === 0 ? 'active' : ''}"><span class="avatar">${avatar}</span><div><strong>${name}</strong><p class="muted small">${last}</p></div><div class="muted small">${time}<br>${unread ? `<span class="badge">${unread}</span>` : ''}</div></div>`).join('');
  $('#posts').innerHTML = posts.map(post => `<article class="post-card"><header class="post-head"><span class="avatar">${post.user[0]}</span><div><strong>${post.user}</strong><br><small>${post.time}</small></div><button class="icon-btn" style="margin-left:auto">⋯</button></header><div class="post-body">${post.text}<div class="post-image" style="--art:${post.art}">${post.icon}</div></div><div class="post-actions"><button>❤️ Like</button><button>💬 Comment</button><button>↗️ Share</button></div></article>`).join('');
  $('#reelsStack').innerHTML = reels.map(reel => `<section class="reel" style="--art:${reel.art}"><div class="reel-content"><span class="avatar">A</span><h2>${reel.icon} ${reel.title}</h2><p>Premium short video experience with snap scrolling, glow overlay and creator follow actions.</p></div><div class="reel-actions"><button>❤️</button><button>💬</button><button>↗️</button><button>＋</button></div></section>`).join('');
  $('#settingsGroups').innerHTML = settings.map(([group, rows]) => `<section class="setting-card"><h3>${group}</h3>${rows.map(row => `<div class="setting-row"><span>${row}</span><button class="toggle" aria-label="Toggle ${row}"></button></div>`).join('')}</section>`).join('');
  $('#adminMenu').innerHTML = adminLinks.map(label => `<a href="#admin">${label}</a>`).join('');
}

function route() {
  const id = location.hash.replace('#', '') || 'store';
  const target = $(`#${CSS.escape(id)}`) || $('#store');
  $$('.page').forEach(page => page.classList.toggle('active', page === target));
  $$('[data-route]').forEach(link => link.classList.toggle('active', link.dataset.route === target.id));
  $('#pageTitle').textContent = target.dataset.title || 'ApexHub Pro';
  $('.sidebar').classList.remove('open');
}

function setLanguage(lang) {
  const dictionary = translations[lang] || translations.bn;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.dir = document.documentElement.dir;
  $$('[data-i18n]').forEach(node => { node.textContent = dictionary[node.dataset.i18n] || node.textContent; });
}

function filterApps(query) {
  const needle = query.trim().toLowerCase();
  $$('[data-app-name]').forEach(card => {
    card.style.display = card.dataset.appName.includes(needle) ? '' : 'none';
  });
}

renderNav();
renderContent();
route();
setLanguage($('#languageSelect').value);
window.addEventListener('hashchange', route);
$('#languageSelect').addEventListener('change', event => setLanguage(event.target.value));
$('#globalSearch').addEventListener('input', event => filterApps(event.target.value));
$('#mobileMenu').addEventListener('click', () => $('.sidebar').classList.toggle('open'));
$('#soundToggle').addEventListener('click', () => { soundOn = !soundOn; $('#soundToggle').textContent = soundOn ? '🔊' : '🔇'; });
document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-sound], button, a');
  if (trigger) tone(trigger.dataset.sound || 'shine');
});
