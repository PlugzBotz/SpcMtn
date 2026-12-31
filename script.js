'use strict';

// Espace de configuration de SPACE MOUNTAINS FARMZ
// Les dates sont incluses et suivent l'heure de Paris.
const noel = {
  enabled: true,
  debut: '2026-12-21',
  fin: '2027-01-01',
  image: 'Noel.jpg',
  titre: 'Offre de Noël',
  cadeaux: ['Weed', 'Jaune mousseux'],
};

// WhatsApp reçoit les commandes. Numéro international sans le + ni espaces.
const whatsApp = '33756854458';
// Les six autres liens proviennent de la capture.
const contactLinks = [
  { id: 'whatsapp', name: 'WhatsApp · Commandes', url: 'https://wa.me/' + whatsApp },
  {
    id: 'signal',
    name: 'Signal',
    url: 'https://signal.me/#eu/oYl3sIJdqZG2q3nSqXESAnEsXSnugdnXn-0X11V5lkvdleL_qy1FK7QvZCgOgEM_',
  },
  { id: 'potato', name: 'Potato', url: 'https://tato.im/joinchat/SvLFP_JgA_fsliwTVZZfgQ' },
  { id: 'telegram', name: 'Telegram', url: 'https://t.me/+Ye7ywMJbvSkwM2I0' },
  { id: 'snapchat', name: 'Snapchat', url: 'https://snapchat.com/t/ISIVsSQv' },
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com/spacemountains_farmz?avpt=MXdwNTI4YmU5eXpzaw%3D%3D&utm_source=qr',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    url: 'https://www.tiktok.com/@space.montains.fa?_r=1&_t=ZS-9Bcdde2aijh',
  },
];

// Codes de réduction facultatifs, indépendants du cadeau de Noël.
const validPromoCodes = {}; // Aucun ancien code actif dans cette nouvelle boutique.

// Une ligne par format. price = livraison, meetupPrice = meet-up, en euros.
// null masque ce format dans le mode correspondant. Une ligne sans meetupPrice reprend price.
// Les anciennes fiches gardent leur tarif initial et restent masquées.
// active: false garde une fiche en réserve. Supprimer la ligne pour la rendre visible.
// promoEligible: true active l'offre sur la fiche. Un tarif peut l'exclure en mettant
// promoEligible: false à côté de weight et price. Chaque id de produit doit être unique.
// Les noms de médias d'origine restent utilisables. Facultatif si les fichiers manquent.

const appData = [
  {
    id: 'HASH',
    name: '🍫 HASH',
    type: 'Hash',
    quality: '🍫 Hashish',
    image: 'CategHash.png',
    products: [
      {
        id: 'KING HASSAN 👑',
        flag: '',
        name: 'KING HASSAN 👑',
        farm: '🏅 SPACE MOUNTAINS FARMZ 🏅',
        promoEligible: true,
        type: 'Mousse',
        image: 'ProductKH.png',
        video: 'VideoKH.mp4',
        videos: ['VideoKH1.mp4'],
        description: '🏅 SPACE MOUNTAINS FARMZ 🏅\n\n✨ MOUSSE 2026/2027 ✨',
        tarifs: [
          { weight: '10g', price: 60, meetupPrice: 50 },
          { weight: '25g', price: 100, meetupPrice: 90 },
          { weight: '50g', price: 160, meetupPrice: 140 },
          { weight: '100g', price: 290, meetupPrice: 270 },
        ],
      },
      {
        id: 'New Cali Mousse',
        flag: '🇺🇸',
        name: 'New Cali Mousse 🧽',
        farm: '👹 MONSTER CALIMOUSS 🐉',
        promoEligible: true,
        type: 'Cali Mousse',
        image: 'ProductCM1.png',
        video: 'VideoCM1.mp4',
        description: '🏅 SPACE MOUNTAINS FARMZ 🏅\n\n✨ STRAIN 2026/2027 ✨\n\n⛽️🇺🇸New Cali Mousse 🇺🇸 ⛽️',
        variantTitle: 'Choisis ta variété',
        jars: [
          { name: 'Kritical +', emoji: '👑' },
          { name: 'Céréal Milk', emoji: '🌾🍼' },
          { name: 'Blueberry', emoji: '🫐' },
          { name: 'Banana Punch', emoji: '🍌' },
          { name: 'Og kush', emoji: '🍦' },
          { name: 'Papaya', emoji: '🥭' },
          { name: 'ICC', emoji: '🍰' },
        ],
        tarifs: [
          { weight: '10g', price: 50, meetupPrice: 50 },
          { weight: '25g', price: 100, meetupPrice: 90 },
          { weight: '50g', price: 160, meetupPrice: 140 },
          { weight: '100g', price: 290, meetupPrice: 270 },
          { weight: '1kg', price: null, meetupPrice: 1950 },
        ],
      },
    ],
  },
  {
    id: 'CALI WEED 🍀🇺🇸',
    name: 'CALI WEED 🍀🇺🇸',
    type: 'CALI WEED 🍀🇺🇸',
    quality: 'CALI WEED 🍀🇺🇸',
    image: 'CategCaliW.png',
    products: [
      {
        id: '🍬Bubble Gum🍭',
        flag: '🇺🇸',
        name: '🍬Bubble Gum🍭',
        farm: '🏅 SPACE MOUNTAINS FARMZ 🏅',
        promoEligible: true,
        type: 'Cali Weed',
        image: 'ProductBG.png',
        video: 'VideoBG.mp4',
        description: '🏅 SPACE MOUNTAINS FARMZ 🏅\n\n✨ STRAIN 2026/2027 ✨\n\n⛽️🇺🇸Cali us 🇺🇸 ⛽️\n',
        tarifs: [
          { weight: '5g', price: 60, meetupPrice: 50 },
          { weight: '10g', price: 120, meetupPrice: 100 },
          { weight: '25g', price: 230, meetupPrice: 200 },
          { weight: '50g', price: 380, meetupPrice: 350 },
          { weight: '100g', price: 650, meetupPrice: 600 },
        ],
      },
      {
        id: '🍄‍🟫 TRUFLLEZ',
        flag: '🇺🇸',
        name: '🍄‍🟫 TRUFLLEZ',
        farm: '🏅 SPACE MOUNTAINS FARMZ 🏅',
        promoEligible: true,
        type: 'Cali Weed',
        image: 'ProductT.png',
        video: 'VideoT.mp4',
        description: '🏅 SPACE MOUNTAINS FARMZ 🏅\n\n✨ STRAIN 2026/2027 ✨\n\n⛽️🇺🇸Cali us 🇺🇸 ⛽️\n',
        tarifs: [
          { weight: '5g', price: 60, meetupPrice: 50 },
          { weight: '10g', price: 120, meetupPrice: 100 },
          { weight: '25g', price: 230, meetupPrice: 200 },
          { weight: '50g', price: 380, meetupPrice: 350 },
          { weight: '100g', price: 650, meetupPrice: 600 },
        ],
      },
      {
        id: '🍋Lemon Cherry 🍒',
        flag: '🇺🇸',
        name: '🍋Lemon Cherry 🍒',
        farm: '🏅 SPACE MOUNTAINS FARMZ 🏅',
        promoEligible: true,
        type: 'Cali Weed',
        image: 'ProductLC.png',
        video: 'VideoLC.mp4',
        description: '🏅 SPACE MOUNTAINS FARMZ 🏅\n\n✨ STRAIN 2026/2027 ✨\n\n⛽️🇺🇸Cali us 🇺🇸 ⛽️\n',
        tarifs: [
          { weight: '5g', price: 60, meetupPrice: 50 },
          { weight: '10g', price: 120, meetupPrice: 100 },
          { weight: '25g', price: 230, meetupPrice: 200 },
          { weight: '50g', price: 380, meetupPrice: 350 },
          { weight: '100g', price: 650, meetupPrice: 600 },
        ],
      },
      {
        id: '🍬Blueberry caviar 🫐',
        flag: '🇺🇸',
        name: '🍬Blueberry caviar 🫐',
        farm: '🏅 SPACE MOUNTAINS FARMZ 🏅',
        promoEligible: true,
        type: 'Cali Weed',
        image: 'ProductBC.png',
        video: 'VideoBC.mp4',
        description: '🏅 SPACE MOUNTAINS FARMZ 🏅\n\n✨ STRAIN 2026/2027 ✨\n\n⛽️🇺🇸Cali us 🇺🇸 ⛽️\n',
        tarifs: [
          { weight: '5g', price: 60, meetupPrice: 50 },
          { weight: '10g', price: 120, meetupPrice: 100 },
          { weight: '25g', price: 230, meetupPrice: 200 },
          { weight: '50g', price: 380, meetupPrice: 350 },
          { weight: '100g', price: 650, meetupPrice: 600 },
        ],
      },

    /*   {
        active: false,
        id: 'JellyLemon🍋‍🟩',
        flag: '🇺🇸',
        name: 'JellyLemon🍋‍🟩',
        farm: 'TOP SHLEF⚡️',
        promoEligible: true,
        type: 'Cali Weed',
        image: 'ProductJL.png',
        video: 'VideoJL.mp4',
        description:
          'Full Full Gaz⛽️ Full Full Terps👅 \n\n De la Cali TopTopShelf comme on en trouve plus sur le marché profitez en choisi par nos soins en Californie🫡',
        tarifs: [
          { weight: '5g', price: 60.0 },
          { weight: '10g', price: 100.0 },
          { weight: '25g', price: 200.0 },
          { weight: '50g', price: 350.0 },
          { weight: '100g', price: 600.0 },
        ],
      }, */
    ],
  },
  {
    id: '🇪🇸 DRY/FILTRE 🇲🇦',
    name: '🇪🇸 DRY/FILTRE 🇲🇦',
    type: '🇪🇸 DRY/FILTRE 🇲🇦',
    quality: '🇪🇸 DRY/FILTRE 🇲🇦',
    image: 'CategDry.png',
    products: [
      {
        id: 'Dry-Sift 73u Premium🥇',
        flag: '',
        name: 'GTA🗽',
        farm: '🥇 SPACE MOUNTAINS FARMZ 🥇',
        promoEligible: true,
        type: 'Dry-Sift 73u',
        image: 'ProductGT.png',
        video: 'VideoGT.mp4',
        description:
          '🥇 SPACE MOUNTAINS FARMZ 🥇\n\GTA🗽\n\nDry-Sift 73u Premium🥇\n\nNew récolte top 73/220u vrai vrai dry les gars avec du goût et de la maxi défonce encore une fois profitez en',
        variantTitle: 'Choisis ta variété',
        jars: [
          { name: 'ToadVenom', emoji: '🦠' },
          { name: 'BruceBanner', emoji: '👊🍌' },
          { name: 'Moobow#112', emoji: '🍉🍭' },
        ],
        tarifs: [
          { weight: '10g', price: 70, meetupPrice: 60 },
          { weight: '25g', price: 150, meetupPrice: 140 },
          { weight: '50g', price: 260, meetupPrice: 250 },
          { weight: '100g', price: 450, meetupPrice: 440 },
        ],
      },
      {
        id: 'Wario · Dry-Sift 120u Premium🥇',
        flag: '',
        name: 'Wario 🥇',
        farm: '🥇 SPACE MOUNTAINS FARMZ 🥇',
        promoEligible: true,
        type: 'Dry-Sift 120u',
        image: 'ProductW.png',
        video: 'VideoW.mp4',
        description:
          '🥇 SPACE MOUNTAINS FARMZ 🥇\n\nWario\n\nDry-Sift 120u Premium🥇\n\nNew récolte top 120U profitez en . Un DryPremium De qualité 🍭',
        variantTitle: 'Choisis ta variété',
        jars: [
          { name: 'SuperBoof', emoji: '⚡️🍔' },
          { name: 'Jealousy', emoji: '🫦' },
        ],
        tarifs: [
          { weight: '10g', price: 90, meetupPrice: 80 },
          { weight: '25g', price: 170, meetupPrice: 160 },
          { weight: '50g', price: 280, meetupPrice: 270 },
          { weight: '100g', price: 520, meetupPrice: 500 },
        ],
      },
    ],
  },
  {
    id: '🧊 FROZEN 🇺🇸',
    name: '🧊 FROZEN 🇺🇸',
    type: '🧊 FROZEN 🇺🇸',
    quality: '🧊 FROZEN 🇺🇸',
    image: 'CategFrozen.png',
    products: [
      {
        id: 'VVS💎 2k27 · Frozen Premium 🧊',
        flag: '',
        name: 'Frozen Premium 🧊',
        farm: 'VVS💎 2k27',
        promoEligible: true,
        type: 'Frozen Premium',
        image: 'ProductVVS.png',
        video: 'VideoVVS.mp4',
        description:
          '🥇 SPACE MOUNTAINS FARMZ 🥇\n\nVVS💎 2k27\n\nNew Drop New Récolte by VVS💎 un Frozen Premium qui pue le gaz⛽️ foncé la vidéo parle d’elle-même 🫡',
        variantTitle: 'Choisis ta variété',
        jars: [
          { name: 'Tangieberto', emoji: '🍹🥭' },
          { name: 'MelonGuava × PeachSplash', emoji: '🍈🍑' },
          { name: 'FF x DirtyBurger', emoji: '🍉🍔' },
          { name: 'FF x PeachSplash', emoji: '🍉🍑🌊' },
          { name: 'Dirty Girl', emoji: '💃🫦' },
        ],
        tarifs: [
          { weight: '5g', price: 70, meetupPrice: 60 },
          { weight: '10g', price: 130, meetupPrice: 120 },
          { weight: '20g', price: 230, meetupPrice: 220 },
          { weight: '50g', price: 450, meetupPrice: 430 },
          { weight: '100g', price: 850, meetupPrice: 830 },
        ],
      },
    ],
  },
  {
    id: 'STATIC 🧤⚡️',
    name: 'STATIC 🧤⚡️',
    type: 'STATIC 🧤⚡️',
    quality: 'STATIC 🧤⚡️',
    image: 'CategSta.png',
    products: [
       {
        id: 'No Farm · Static Sift 🧊',
        flag: '',
        name: 'Static Sift 🧊',
        farm: '🥇 SPACE MOUNTAINS 🥇',
        promoEligible: true,
        type: 'Static Sift',
        image: 'ProductNF1.png',
        video: 'VideoNF1.mp4',
        description:
          '🥇 SPACE MOUNTAINS 🥇\n\nNo Farm\n\nNew Drop New Récolte Static qui pue le gaz⛽️ 🍋foncé la vidéo parle d’elle-même 🫡\n\n 🍇🍓 Un goût fruité irrésistible, des arômes intenses et une douceur qui fait toute la différence… 😍 Un vrai plaisir pour les amateurs de saveurs fruitées ! 🔥\n Laissez-vous tenter, vous allez adorer ! 💎',
        variantTitle: 'Choisis ta variété',
        jars: [
          { name: 'Raimbow x Spritzer', emoji: '' },
          { name: 'MelonGuava', emoji: '🍈' },
          { name: 'Sour diesel', emoji: '⛽️' },
        ],
        tarifs: [
          { weight: '5g', price: 70, meetupPrice: 60 },
          { weight: '10g', price: 130, meetupPrice: 120 },
          { weight: '20g', price: 240, meetupPrice: 230 },
          { weight: '50g', price: 450, meetupPrice: 440 },
          { weight: '100g', price: 850, meetupPrice: 820 },
        ],
      },
      {
        id: 'Olive double static 🫒',
        flag: '',
        name: 'Olive double static 🫒',
        farm: '🏅 SPACE MOUNTAINS FARMZ 🏅',
        promoEligible: true,
        type: 'Double Static',
        image: 'ProductODS.png',
        video: 'VideoODS.mp4',
        videos: ['VideoODS1.mp4'],
        description:
          '🏅 SPACE MOUNTAINS FARMZ 🏅\n\n✨ STRAIN 2026/2027 ✨\n\n⛽️ 🫒Olive double static 🫒 ⛽️',
        variantTitle: 'Choisis ta variété',
        jars: [
          { name: 'Sherbet', emoji: '' },
          { name: 'Cookies', emoji: '' },
        ],
        tarifs: [
          { weight: '10g', price: 150, meetupPrice: 150 },
          { weight: '50g', price: 500, meetupPrice: 480 },
          { weight: '100g', price: 850, meetupPrice: 820 },
        ],
      },
    ],
  },
  {
    id: 'ICE ÔLATOR🍯🇺🇸',
    name: 'ICE ÔLATOR🍯🇺🇸',
    type: 'ICE ÔLATOR🍯🇺🇸',
    quality: 'ICE ÔLATOR🍯🇺🇸',
    image: 'CategIce.png',
    products: [],
  },
  {
    id: 'FLEURS',
    name: '🌿 FLEURS',
    type: '🌿 FLEURS',
    quality: '🌿 FLEURS',
    image: 'CategWeed.png',
    products: [],
  },
];

// Interface et navigation
const $ = (id) => document.getElementById(id);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const esc = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#icon-${name}"/></svg>`;
const eur = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});
const money = (amount) => eur.format(amount / 100);
const cents = (value) => Math.round(Number(value) * 100);
const paris = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Paris',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});
const shortDate = (iso) => iso.slice(8, 10) + '/' + iso.slice(5, 7);
const offerIsLive = (date = new Date()) => {
  const today = paris.format(date);
  return noel.enabled && today >= noel.debut && today <= noel.fin && noel.cadeaux.length > 0;
};
const state = {
  page: 'home',
  category: null,
  product: null,
  farm: null,
  variant: 0,
  mode: 'delivery',
  cart: [],
  gifts: [],
  payment: 'Espèces',
  coupon: null,
  previous: 'home',
  open: false,
  season: offerIsLive(),
  noticeShown: false,
};
let tg = null,
  toastTimer;
const safeCall = (callback) => {
  try {
    return callback();
  } catch (_) {
    return undefined;
  }
};

function connectTelegram() {
  const init = () => {
    tg = window.Telegram?.WebApp || null;
    if (!tg) return;
    safeCall(() => tg.ready());
    safeCall(() => tg.expand());
    safeCall(() => tg.setHeaderColor('#060f24'));
    safeCall(() => tg.setBackgroundColor('#060f24'));
    safeCall(() => tg.setBottomBarColor('#060f24'));
    safeCall(() => tg.BackButton.onClick(goBack));
    syncBack();
  };
  if (window.Telegram?.WebApp) return init();
  // La prévisualisation hors de Telegram fonctionne même sans réseau.
  if (
    !/tgWebApp/i.test(location.hash + location.search) &&
    !window.TelegramWebviewProxy &&
    window.parent === window
  )
    return;
  const sdk = document.createElement('script');
  sdk.src = 'https://telegram.org/js/telegram-web-app.js';
  sdk.async = true;
  sdk.addEventListener('load', init, { once: true });
  document.head.appendChild(sdk);
}

function showNotification(message) {
  const el = $('notification-toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
}
function modalOpen(d) {
  if (d.open) return;
  if (d.showModal) d.showModal();
  else d.setAttribute('open', '');
  document.body.classList.add('modal-open');
  syncBack();
}
function modalClose(d) {
  if (!d.open) return;
  if (d.close) d.close();
  else d.removeAttribute('open');
  modalStatus();
}
function modalStatus() {
  document.body.classList.toggle('modal-open', !!document.querySelector('dialog[open]'));
  syncBack();
}
function openImage(src) {
  const zoom = $('image-modal').querySelector('.zoom-area');
  zoom.classList.remove('large');
  $('img-in-modal').src = src;
  modalOpen($('image-modal'));
  zoom.scrollTo(0, 0);
}
function syncBack() {
  const canGoBack = state.page !== 'home' || !!state.category;
  $('nav-back').hidden = !canGoBack;
  $('brand-symbol').hidden = canGoBack;
  if (canGoBack || document.querySelector('dialog[open]')) safeCall(() => tg?.BackButton.show());
  else safeCall(() => tg?.BackButton.hide());
}
function showPage(name) {
  all('video').forEach((media) => media.pause());
  $('notification-toast').classList.remove('show');
  state.page = name;
  updateLayout();
  if (name === 'product') renderRates();
  all('main .page').forEach((page) => (page.hidden = page.id !== 'page-' + name));
  all('.nav-item').forEach((btn) => {
    if (btn.dataset.page === name || (name === 'product' && btn.dataset.page === 'home'))
      btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });
  $('home-cart-button').disabled = ['cart', 'confirmation'].includes(name);
  if (name === 'cart') renderCart();
  if (name === 'confirmation') renderConfirmation();
  syncBack();
  window.scrollTo(0, 0);
}
function goHome(resetFilter = true) {
  state.category = null;
  state.farm = null;
  state.product = null;
  if (resetFilter) $('quality-filter').value = 'all';
  renderHomePage();
  showPage('home');
}
function goBack() {
  for (const id of ['new-order', 'image-modal', 'welcome-notice']) {
    if ($(id).open) return modalClose($(id));
  }
  if (state.page === 'confirmation') return showPage('cart');
  if (state.page === 'cart') return showPage(state.previous);
  if (state.page === 'product') return showPage('home');
  if (state.page === 'home' && state.farm) return openCategory(state.category);
  goHome(false);
}

// L'accueil utilise le même bouton et le même compteur que les fiches.
function updateLayout() {
  const landing = state.page === 'home' && !state.category;
  const classic = landing || state.page === 'info' || state.page === 'contact';
  $('app').classList.toggle('classic-pages', classic);
  document.querySelector('.topbar').hidden = classic;
  const cart = $('home-cart-button');
  const container = document.querySelector(landing ? '.home-header' : '.bar-inner');
  if (cart.parentElement !== container) container.append(cart);
}

function renderContactPage() {
  const labels = {
    whatsapp: 'WHATSAPP 📞',
    signal: 'SIGNAL 🛰️',
    potato: '🔗 CANAL POTATO 🥔',
    telegram: 'TELEGRAM ✈️',
    snapchat: 'SNAPCHAT 👻',
    instagram: 'INSTAGRAM 📸',
    tiktok: 'TIKTOK 🎵',
  };
  const makeLink = (link, info) => {
    const id = esc(link.id);
    const text = info ? esc(link.name) : esc(labels[link.id] || link.name);
    const style = info ? '' : `class="contact-link ${id}"`;
    return `<a ${style} data-external="${id}" href="${esc(link.url)}" target="_blank" rel="noopener noreferrer"><span>${text}</span></a>`;
  };
  $('contact-links-container').innerHTML = contactLinks.map((link) => makeLink(link, false)).join('');
  $('info-links').innerHTML = contactLinks
    .filter((link) => ['whatsapp', 'signal', 'potato', 'telegram'].includes(link.id))
    .map((link) => makeLink(link, true))
    .join('');
}

function initInfo() {
  const sections = all('#page-info .accordion-item');
  sections.forEach((section) => {
    const button = section.querySelector('.accordion-header');
    const img = button.querySelector('img');
    img.onload = () => {
      img.hidden = false;
    };
    img.src = img.dataset.src;
    const reveal = () => {
      if (state.page === 'info' && section.classList.contains('active'))
        section.scrollIntoView({ block: 'nearest' });
    };
    section.querySelector('.accordion-content').addEventListener('transitionend', (event) => {
      if (event.propertyName === 'max-height') reveal();
    });
    button.addEventListener('click', () => {
      const willExpand = !section.classList.contains('active');
      sections.forEach((item) => {
        const open = willExpand && section === item;
        item.classList.toggle('active', open);
        item.querySelector('.accordion-header').setAttribute('aria-expanded', String(open));
        item.querySelector('.accordion-content').toggleAttribute('inert', !open);
      });
      if (willExpand && matchMedia('(prefers-reduced-motion: reduce)').matches)
        requestAnimationFrame(reveal);
    });
  });
}
function externalClick(e, link) {
  if (!tg || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const isTg = link.dataset.external === 'telegram' && typeof tg.openTelegramLink === 'function';
  const open = isTg ? 'openTelegramLink' : 'openLink';
  if (typeof tg[open] !== 'function') return;
  try {
    tg[open](link.href);
    e.preventDefault();
  } catch (_) {
    /* Le lien HTML assure le relais sur les anciens clients. */
  }
}

function showWelcomeNotice() {
  if (!state.open || !offerIsLive() || $('welcome-notice').open) return;
  $('welcome-notice-image').src = noel.image;
  $('show-poster').dataset.zoom = noel.image;
  $('offer-dates').textContent =
    `${noel.titre} · Du ${shortDate(noel.debut)} au ${shortDate(noel.fin)} inclus`;
  $('welcome-notice-text').innerHTML =
    `Pour chaque paire de pochettes éligibles, choisis <strong>${noel.cadeaux.map(esc).join('</strong> ou <strong>')}</strong> dans ton panier.`;
  state.noticeShown = true;
  modalOpen($('welcome-notice'));
}
function updateSeason() {
  const live = offerIsLive();
  all('[data-offer]').forEach((btn) => (btn.hidden = !live));
  if (live === state.season) return;
  state.season = live;
  if (!live) {
    if ($('welcome-notice').open) {
      modalClose($('image-modal'));
      modalClose($('welcome-notice'));
    }
    state.gifts = [];
  }
  updateCartCount();
  if (state.product && (state.page === 'product' || state.previous === 'product')) {
    const frontPage = state.page;
    renderProductPage(state.product, true, frontPage === 'product');
  }
  if (state.page === 'home') renderHomePage();
  if (state.page === 'cart') renderCart();
  if (state.page === 'confirmation') {
    showPage('cart');
    showNotification('L’offre a changé. Vérifie ton panier.');
  }
  if (live && state.open && !state.noticeShown) showWelcomeNotice();
}
function unlockApp() {
  $('entry-captcha').hidden = true;
  document.body.classList.remove('locked');
  $('app').hidden = false;
  state.open = true;
  updateSeason();
  if (!state.noticeShown) showWelcomeNotice();
}
// La vérification visuelle est locale à cette session du navigateur.
function initEntryCaptcha() {
  const sessionKey = 'smf_compass_v1';
  if (safeCall(() => sessionStorage.getItem(sessionKey)) === 'ok') return unlockApp();
  const slider = $('captcha-slider'),
    button = $('captcha-validate'),
    output = $('captcha-result');
  const angles = [35, 65, 115, 145, 195, 230, 265, 300];
  let start,
    failures = 0;
  function orient() {
    const angle = (start + Number(slider.value)) % 360;
    $('captcha-arrow').style.transform = `rotate(${angle}deg)`;
    slider.style.setProperty('--pos', (Number(slider.value) / 360) * 100 + '%');
    slider.setAttribute('aria-valuetext', `${angle} degrés depuis le haut`);
    return Math.min(angle, 360 - angle);
  }
  function next() {
    start = angles[Math.floor(Math.random() * angles.length)];
    slider.value = 0;
    orient();
  }
  $('entry-captcha').hidden = false;
  next();
  slider.addEventListener('input', () => {
    orient();
    output.textContent = '';
  });
  slider.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') button.click();
  });
  button.addEventListener('click', () => {
    if (orient() <= 10) {
      safeCall(() => sessionStorage.setItem(sessionKey, 'ok'));
      return unlockApp();
    }
    failures += 1;
    next();
    if (failures < 3) {
      output.textContent =
        failures === 1 ? 'Mauvaise direction. Il reste 2 essais.' : 'Mauvaise direction. Dernier essai.';
      return;
    }
    button.disabled = slider.disabled = true;
    failures = 0;
    const until = Date.now() + 30000;
    function tick() {
      const remaining = Math.ceil((until - Date.now()) / 1000);
      if (remaining > 0) {
        output.textContent = 'Trois erreurs. Réessaie dans ' + remaining + ' s.';
        return setTimeout(tick, 500);
      }
      button.disabled = slider.disabled = false;
      output.textContent = '';
    }
    tick();
  });
}

// Accueil, filtres et fiches du catalogue
function activeProducts(group) {
  return (group?.products || []).filter((p) => p.active !== false);
}
function productsIn(category) {
  return [...activeProducts(category), ...(category?.farms || []).flatMap(activeProducts)];
}
const categoryName = (category) => category.name.replace(/[^\p{L}\d /'’-]/gu, '').trim() || category.name;
const yOffsets = [0, 20, 37, 66, 79, 93, 49];
function cover(category) {
  const pos = yOffsets[appData.indexOf(category) % yOffsets.length];
  const art = `<span class="scenery" style="--y:${pos}%" aria-hidden="true"></span>`;
  return art + `<span class="label">${esc(categoryName(category))}</span>`;
}
// Les visuels optionnels s'affichent uniquement une fois chargés.
// Si une image manque, le paysage et le nom de la catégorie restent visibles.
const missing = new Set();
function loadCover(el, src) {
  if (!src || missing.has(src)) return;
  const image = new Image();
  image.alt = '';
  image.className = 'custom-media';
  image.decoding = 'async';
  image.onload = () => {
    if (!el.isConnected) return;
    el.prepend(image);
    el.closest('button')?.classList.add('with-media');
  };
  image.onerror = () => missing.add(src);
  image.src = src;
}
function populateFilters() {
  const select = $('quality-filter');
  select.replaceChildren(new Option('SÉLECTION DU CHEF', 'all'));
  appData.forEach((c, i) => select.add(new Option(c.quality || c.name, String(i))));
}
function renderCategoryList() {
  const list = $('product-list');
  const filter = $('quality-filter').value;
  list.replaceChildren();
  appData.forEach((category, index) => {
    if (filter !== 'all' && String(index) !== filter) return;
    const count = productsIn(category).length;
    const card = document.createElement('button');
    card.className = 'category-card';
    card.dataset.categoryId = category.id;
    card.style.setProperty('--i', list.childElementCount);
    card.disabled = !count;
    card.setAttribute('aria-label', category.name + (count ? '' : ' — À venir'));
    card.innerHTML = cover(category) + (count ? '' : '<span class="unavailable">À venir</span>');
    card.addEventListener('click', () => openCategory(category));
    list.append(card);
    loadCover(card, category.image);
  });
}
function openCategory(category, farm = null) {
  state.category = category;
  state.product = null;
  state.farm = farm;
  $('search-filter').value = '';
  const names = [
    ...new Set(
      activeProducts(farm || category)
        .map((p) => p.farm)
        .filter(Boolean),
    ),
  ];
  $('farm-filter').replaceChildren(
    new Option('Toutes les farms', 'all'),
    ...names.map((n) => new Option(n, n)),
  );
  renderHomePage();
  showPage('home');
}
function renderHomePage() {
  const category = state.category,
    group = state.farm || category;
  $('intro').hidden = $('overview').hidden = !!group;
  $('list-controls').hidden = !group;
  if (!group) return renderCategoryList();
  $('category-name').textContent = group.name;
  const list = $('product-list');
  list.replaceChildren();
  const subgroups = group.farms || [];
  $('search-filter').closest('.filters').hidden = !!subgroups.length && !activeProducts(group).length;
  subgroups.forEach((farm) => {
    const row = document.createElement('button');
    row.className = 'secondary';
    row.disabled = farm.clickable === false || !activeProducts(farm).length;
    row.textContent = farm.name;
    row.onclick = () => openCategory(category, farm);
    list.append(row);
  });
  const term = $('search-filter').value.trim().toLocaleLowerCase('fr');
  const farm = $('farm-filter').value;
  activeProducts(group)
    .filter(
      (p) =>
        (farm === 'all' || p.farm === farm) &&
        (p.name + ' ' + (p.farm || '')).toLocaleLowerCase('fr').includes(term),
    )
    .forEach((p) => {
      const card = document.createElement('button');
      card.className = 'product-item-card';
      card.dataset.productId = p.id;
      card.style.setProperty('--i', list.childElementCount);
      card.disabled = p.clickable === false || !p.tarifs?.length;
      const deliveryPrices =
        p.tarifs?.map((t) => ratePrice(t, 'delivery')).filter((value) => value !== null) || [];
      const price = card.disabled
        ? 'Indisponible'
        : deliveryPrices.length
          ? `<small>Livraison dès</small>${money(Math.min(...deliveryPrices))}`
          : 'Meet-up';
      card.innerHTML = `<span class="tile-cover">${cover(category)}</span>
      <span class="row info"><span><span class="name">${esc(p.name)} ${esc(p.flag)}</span>
      <span class="farm">${esc(p.farm)}</span></span><span class="price">${price}</span></span>`;
      card.addEventListener('click', () => renderProductPage(p));
      list.append(card);
      loadCover(card.firstElementChild, p.image || p.images?.[0]);
    });
  if (!list.childElementCount) list.innerHTML = '<p class="empty no-results">Aucun produit trouvé.</p>';
}

function buildGallery(p) {
  const gallery = document.createElement('div');
  gallery.className = 'gallery';
  const images = p.images?.length ? p.images : [p.image];
  const videos = p.videos?.length ? p.videos : [p.video];
  for (const src of images.filter(Boolean)) {
    if (missing.has(src)) continue;
    const btn = document.createElement('button');
    const image = new Image();
    btn.dataset.zoom = src;
    btn.hidden = true;
    image.alt = p.name;
    image.onload = () => {
      btn.hidden = false;
    };
    image.onerror = () => {
      missing.add(src);
      btn.remove();
    };
    btn.append(image);
    gallery.append(btn);
    image.src = src;
  }
  for (const src of videos.filter(Boolean)) {
    if (missing.has(src)) continue;
    const video = document.createElement('video');
    video.hidden = true;
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.onloadedmetadata = () => {
      video.hidden = false;
    };
    video.onerror = () => {
      missing.add(src);
      video.remove();
    };
    video.onplay = () =>
      all('video')
        .filter((v) => v !== video)
        .forEach((v) => v.pause());
    video.src = src;
    gallery.append(video);
  }
  return gallery;
}
function variants(p) {
  if (p.jars?.length) return p.jars.map((j) => [j.name, j.emoji].filter(Boolean).join(' '));
  return p.options || [];
}
function eligible(p, t) {
  return t.promoEligible ?? p.promoEligible === true;
}
// Les tarifs de chaque fiche sont exprimés en euros. Les lignes du panier restent en centimes.
const modes = { delivery: 'Livraison', meetup: 'Meet-up' };
function cartMode() {
  const mode = state.cart[0]?.mode;
  return modes[mode] && state.cart.every((line) => line.mode === mode) ? mode : null;
}
function ratePrice(t, mode) {
  // Les anciennes fiches ne comportant que price gardent le même prix dans les deux modes.
  const value = mode === 'meetup' && t.meetupPrice !== undefined ? t.meetupPrice : t.price;
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? cents(value) : null;
}
function renderRates() {
  const p = state.product;
  if (!p || !$('rate-list')) return;
  const mode = state.mode;
  const otherMode = state.cart.length > 0 && cartMode() !== mode;
  const group = $('fulfilment');
  group.dataset.mode = mode;
  all('input', group).forEach((input) => (input.checked = input.value === mode));
  const warning = $('mode-warning');
  warning.hidden = !otherMode;
  if (otherMode) {
    warning.innerHTML = `Panier en cours en <strong>${modes[cartMode()]}</strong>. Fais deux commandes séparées pour la livraison et le meet-up. <button data-cart>Voir mon panier</button>`;
  } else warning.replaceChildren();
  $('rate-list').innerHTML = p.tarifs
    .map((rate, i) => {
      const price = ratePrice(rate, mode);
      const oldPrice = mode === 'meetup' ? rate.oldMeetupPrice : rate.oldPrice;
      if (price === null) return '';
      const old = oldPrice ? `<del>${money(cents(oldPrice))}</del>` : '';
      const gift = offerIsLive() && eligible(p, rate) ? icon('gift') : '';
      const label = money(price);
      const disabled = otherMode;
      return `<button type="button" class="tarif-item add-to-cart-btn" data-rate="${i}" ${disabled ? 'disabled' : ''}
        aria-label="${modes[mode]} · ${esc(rate.weight)} · ${label}${gift ? ', éligible à l’offre de Noël' : ''}">
        <span class="tarif-weight">${esc(rate.weight)}</span>${gift}
        <span class="tarif-price">${old} ${label}</span>${disabled ? '' : `<span class="add-dot">${icon('plus')}</span>`}
      </button>`;
    })
    .join('');
}
function bindModeSwitch() {
  const group = $('fulfilment');
  const select = (mode) => {
    if (!modes[mode] || mode === state.mode) return;
    state.mode = mode;
    renderRates();
    safeCall(() => tg?.HapticFeedback.selectionChanged());
  };
  group.addEventListener('change', (e) => select(e.target.value));
  // Deux boutons radio pour le clavier et le toucher, avec un geste horizontal facultatif.
  let start = null,
    dragged = false;
  group.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    dragged = false;
    start = { x: e.clientX, y: e.clientY, id: e.pointerId, option: e.target.closest('label') };
  });
  group.addEventListener('pointermove', (e) => {
    if (
      start?.id === e.pointerId &&
      Math.abs(e.clientX - start.x) > 9 &&
      !group.hasPointerCapture(e.pointerId)
    ) {
      group.setPointerCapture(e.pointerId);
    }
  });
  group.addEventListener('pointercancel', () => (start = null));
  group.addEventListener('pointerup', (e) => {
    if (!start || e.pointerId !== start.id) return;
    const dx = e.clientX - start.x,
      dy = e.clientY - start.y,
      option = start.option;
    start = null;
    if (Math.abs(dx) >= 24 && Math.abs(dx) > Math.abs(dy)) {
      dragged = true;
      select(dx > 0 ? 'meetup' : 'delivery');
    } else if (e.pointerType === 'touch' && option && Math.hypot(dx, dy) < 10) {
      // Certaines vues mobiles ignorent le clic qui suit un balayage.
      select(option.querySelector('input').value);
    }
  });
  group.addEventListener(
    'click',
    (e) => {
      if (e.detail && dragged) e.preventDefault();
    },
    true,
  );
}
function displayCartMode(elementId) {
  const element = $(elementId);
  const mode = cartMode();
  element.hidden = !mode;
  element.innerHTML = mode ? icon(mode === 'delivery' ? 'truck' : 'pin') + ' ' + modes[mode] : '';
}
function deliveryData() {
  if (cartMode() !== 'delivery') return null;
  return {
    address: $('delivery-address').value.trim(),
    time: $('delivery-time').value.trim(),
    notes: $('delivery-notes').value.trim(),
  };
}
function validateDelivery() {
  if (cartMode() !== 'delivery') return true;
  for (const field of all('#delivery-details [required]')) {
    field.setCustomValidity(field.value.trim() ? '' : field.dataset.message);
    if (!field.checkValidity()) {
      field.focus();
      field.reportValidity();
      return false;
    }
  }
  return true;
}
function clearOrderDetails() {
  state.coupon = null;
  state.gifts = [];
  state.payment = 'Espèces';
  $('delivery-details').reset();
  all('#delivery-details [required]').forEach((field) => field.setCustomValidity(''));
  $('manual-copy').value = '';
  $('confirm-order-button').removeAttribute('href');
}

function bindOrderDetails() {
  $('delivery-details').onsubmit = (e) => e.preventDefault();
  const edit = (e) => {
    e.target.setCustomValidity('');
    resetCopy();
  };
  $('delivery-details').oninput = edit;
  $('delivery-details').onchange = edit;
  all('[data-new-order]').forEach((button) => (button.onclick = () => modalOpen($('new-order'))));
  $('cancel-new-order').onclick = () => modalClose($('new-order'));
  $('confirm-new-order').onclick = () => {
    modalClose($('new-order'));
    state.cart = [];
    clearOrderDetails();
    updateCartCount();
    goHome();
  };
}

function renderProductPage(p, keepVariant = false, navigate = true) {
  if (!p) return;
  state.product = p;
  if (!keepVariant) {
    state.variant = 0;
    state.mode = 'delivery';
  }
  const root = $('product-details-content');
  const choices = variants(p);
  const options = choices.length
    ? `<h2>${esc((p.variantTitle || 'Choisis ta variété').replace(/\s*:\s*$/, ''))}</h2>
      <div class="variant-grid">${choices.map((name, i) => `<button class="variant-btn" data-variant="${i}" aria-pressed="${i === state.variant}">${esc(name)}${icon('check')}</button>`).join('')}</div>`
    : '';
  const promo = offerIsLive() && p.tarifs.some((t) => eligible(p, t));
  // La marque est déjà affichée sous le nom du produit.
  const text = (p.description || '').trim();
  const description = p.farm && text.startsWith(p.farm) ? text.slice(p.farm.length).trim() : text;
  root.innerHTML = `<article class="product-copy">
    <p class="eyebrow">${esc(p.type || categoryName(state.category))}</p>
    <h1>${esc(p.name)} ${esc(p.flag)}</h1><p class="farm">${esc(p.farm)}</p>
    ${description ? `<p class="product-description">${esc(description)}</p>` : ''}</article>
    ${options}
    <div class="fulfilment" id="fulfilment" role="radiogroup" aria-label="Mode de commande">
      <label><input type="radio" name="fulfilment" value="delivery"><span>${icon('truck')} Livraison</span></label>
      <label><input type="radio" name="fulfilment" value="meetup"><span>${icon('pin')} Meet-up</span></label>
    </div>
    <div role="status" id="mode-warning" hidden></div>
    <h2>Choisis ton format</h2>
    ${promo ? `<p class="gift-note">${icon('gift')} 1 cadeau pour 2 pochettes éligibles</p>` : ''}
    <div id="rate-list" class="tarifs-grid-container" aria-live="polite"></div>
    <button class="secondary product-foot" data-cart>${icon('cart')} Voir mon panier</button>`;
  root.prepend(buildGallery(p));
  bindModeSwitch();
  if (navigate) showPage('product');
  else renderRates();
}

// Panier — seules les pochettes payantes entrent dans le calcul des cadeaux.
// Quantités, cadeaux et montant sont recalculés à partir des mêmes lignes sur tous les écrans.
function summary() {
  const count = state.cart.reduce((n, line) => n + line.quantity, 0);
  const subtotal = state.cart.reduce((n, line) => n + line.quantity * line.price, 0);
  const qualifying = state.cart.filter((line) => line.eligible);
  const units = qualifying.reduce((n, line) => n + line.quantity, 0);
  const giftCount = offerIsLive() ? Math.floor(units / 2) : 0;
  // Conserver les choix déjà faits, supprimer seulement les cadeaux devenus excédentaires.
  if (state.gifts.length > giftCount) state.gifts.length = giftCount;
  while (state.gifts.length < giftCount) state.gifts.push(null);
  const chosen = state.gifts.filter((g) => noel.cadeaux.includes(g));
  const allChosen = chosen.length === giftCount;
  const giftLines = noel.cadeaux
    .map((name) => ({ name, quantity: chosen.filter((g) => g === name).length }))
    .filter((g) => g.quantity);
  const code = state.coupon && validPromoCodes[state.coupon];
  const base =
    code?.appliesTo === 'eligible' ? qualifying.reduce((n, l) => n + l.price * l.quantity, 0) : subtotal;
  let discount = 0;
  if (code && base > 0) {
    discount = code.type === 'percent' ? Math.round((base * code.value) / 100) : cents(code.value);
    discount = Math.min(base, Math.max(0, discount));
  }
  return {
    count,
    units,
    giftCount,
    allChosen,
    giftLines,
    subtotal,
    discount,
    total: subtotal - discount,
  };
}
function updateCartCount() {
  const { count, giftCount } = summary();
  const badge = $('home-cart-button').querySelector('.cart-count');
  badge.hidden = count === 0;
  badge.textContent = String(count + giftCount);
  $('home-cart-button').setAttribute(
    'aria-label',
    `Panier, ${count} article(s) et ${giftCount} cadeau(x)`,
  );
}
function addToCart(index) {
  const p = state.product;
  const t = p?.tarifs?.[index];
  if (!t) return;
  const mode = state.mode;
  const price = ratePrice(t, mode);
  if (!modes[mode] || price === null) return;
  if (state.cart.length && cartMode() !== mode) {
    showNotification('Livraison et meet-up demandent deux commandes séparées.');
    return;
  }
  const before = summary().giftCount;
  const variant = variants(p)[state.variant] || '';
  const key = JSON.stringify([mode, state.category.id, state.farm?.id, p.id, t.weight, index, variant]);
  const existing = state.cart.find((line) => line.key === key);
  if (existing) existing.quantity += 1;
  else
    state.cart.push({
      key,
      quantity: 1,
      name: p.name,
      type: p.type || categoryName(state.category),
      variant,
      weight: t.weight,
      price,
      mode,
      eligible: eligible(p, t),
    });
  updateCartCount();
  const s = summary();
  safeCall(() => tg?.HapticFeedback.notificationOccurred('success'));
  showNotification(
    s.giftCount > before ? 'Cadeau débloqué ! Choisis-le dans ton panier.' : 'Pochette ajoutée au panier',
  );
}
function updateQuantity(index, delta) {
  const item = state.cart[index];
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) state.cart.splice(index, 1);
  if (!state.cart.length) clearOrderDetails();
  renderCart();
}
function renderGifts(s) {
  const block = $('cart-gifts');
  if (!offerIsLive() || !s.units) {
    block.replaceChildren();
    return;
  }
  const title =
    s.giftCount === 0
      ? 'Offre de Noël'
      : s.giftCount === 1
        ? 'Ta pochette offerte'
        : `Tes ${s.giftCount} pochettes offertes`;
  const fields = state.gifts
    .map(
      (choice, i) => `<fieldset>
      <legend>${s.giftCount > 1 ? 'Cadeau ' + (i + 1) : 'Choisis ton cadeau'} · 0 €</legend>
      <div class="options">${noel.cadeaux
        .map(
          (name, j) =>
            `<button type="button" class="gift-choice" data-slot="${i}" data-gift="${j}" aria-pressed="${choice === name}">${esc(name)}</button>`,
        )
        .join('')}</div>
    </fieldset>`,
    )
    .join('');
  const hint =
    s.units % 2
      ? `<p class="extra">Encore une pochette éligible pour ${s.giftCount ? 'un autre' : 'un'} cadeau.</p>`
      : '';
  block.innerHTML = `<div class="promo-box"><h2 class="row">${icon('gift')} ${title}</h2>${fields}${hint}</div>`;
}
function renderCart() {
  updateCartCount();
  const s = summary();
  displayCartMode('cart-mode');
  $('clear-cart').hidden = !s.count;
  $('cart-actions').hidden = !s.count;
  $('cart-items-container').innerHTML =
    state.cart
      .map(
        (line, i) =>
          `<article class="item"><div class="name">${esc(line.name)}</div>
       ${line.variant ? `<p class="variant">${esc(line.variant)}</p>` : ''}
       <small>${esc(line.weight)} · ${money(line.price)} l’unité</small>
       <div class="row spread"><span class="price">${money(line.quantity * line.price)}</span>
         <div class="quantity-selector">
           <button class="quantity-btn" data-index="${i}" data-action="decrease" aria-label="Retirer une pochette de ${esc(line.name)}">${icon('minus')}</button>
           <span>${line.quantity}</span>
           <button class="quantity-btn" data-index="${i}" data-action="increase" aria-label="Ajouter une pochette de ${esc(line.name)}">${icon('plus')}</button>
         </div>
       </div>
     </article>`,
      )
      .join('') || '<p class="empty">Ton panier est vide.</p>';
  renderGifts(s);
  $('cart-total-price').textContent = money(s.total);
  $('checkout-button').disabled = !s.count || !s.allChosen || !cartMode();
  $('checkout-button').innerHTML = s.allChosen
    ? `Voir le récapitulatif ${icon('next')}`
    : s.giftCount === 1
      ? 'Choisis ton cadeau pour continuer'
      : 'Choisis tes cadeaux pour continuer';
}
function chooseGift(button) {
  const s = summary();
  const index = Number(button.dataset.slot);
  const value = noel.cadeaux[Number(button.dataset.gift)];
  if (index >= s.giftCount || !value) return renderCart();
  state.gifts[index] = value;
  renderCart();
  const next = all('.gift-choice').find(
    (btn) => Number(btn.dataset.slot) === index && btn.getAttribute('aria-pressed') === 'true',
  );
  next?.focus({ preventScroll: true });
  safeCall(() => tg?.HapticFeedback.selectionChanged());
}
function openCart() {
  if (!['cart', 'confirmation'].includes(state.page)) state.previous = state.page;
  showPage('cart');
}
function resetCopy() {
  $('manual-copy').hidden = true;
  $('manual-copy').value = '';
  $('copy-order-btn').querySelector('span').textContent = 'Copier la commande';
  $('confirm-order-button').href = whatsAppOrderUrl() || '#delivery-address';
}
function renderConfirmation() {
  const s = summary();
  if (!s.count || !s.allChosen || !cartMode()) return showPage('cart');
  displayCartMode('confirmation-mode');
  $('delivery-details').hidden = cartMode() !== 'delivery';
  resetCopy();
  $('confirmation-items-count').textContent =
    `${s.count} article${s.count > 1 ? 's' : ''}${s.giftCount ? ' + ' + s.giftCount + (s.giftCount > 1 ? ' cadeaux' : ' cadeau') : ''}`;
  const paid = state.cart
    .map(
      (line) =>
        `<div class="row spread"><div class="summary-name">${esc(line.name)}${line.variant ? `<small>${esc(line.variant)}</small>` : ''}
       <span>${line.quantity} × ${esc(line.weight)} · ${money(line.price)} l’unité</span></div>
       <b>${money(line.price * line.quantity)}</b></div>`,
    )
    .join('');
  const gifts = s.giftLines
    .map(
      (g) =>
        `<div class="row spread gift-line"><div class="summary-name">${g.quantity} × ${esc(g.name)}<span>Cadeau de Noël</span></div><b>0 €</b></div>`,
    )
    .join('');
  $('confirmation-items-list').innerHTML = paid + gifts;
  $('promo-input-container').hidden = !Object.keys(validPromoCodes).length;
  $('promo-code-input').value = state.coupon || '';
  $('remove-promo-btn').hidden = !state.coupon;
  all('.payment-btn').forEach((button) =>
    button.setAttribute('aria-pressed', String(button.dataset.method === state.payment)),
  );
  const reduction = s.discount
    ? `<div class="row spread discount"><span>Code ${esc(state.coupon)}</span><b>−${money(s.discount)}</b></div>`
    : '';
  $('confirmation-summary').innerHTML =
    reduction +
    `<div class="row spread total"><strong>Total à payer</strong><strong id="confirmation-total-price">${money(s.total)}</strong></div>`;
}
function formatOrderMessage() {
  const s = summary();
  const mode = cartMode();
  if (!s.allChosen || !s.count || !mode) return '';
  const delivery = deliveryData();
  if (delivery && (!delivery.address || !delivery.time)) return '';
  const out = ['SPACE MOUNTAINS FARMZ', 'Bonjour, voici ma commande', 'Mode · ' + modes[mode], ''];
  state.cart.forEach((line, i) => {
    out.push(`${i + 1}. ${line.type} — ${line.name}`);
    if (line.variant) out.push('Variété · ' + line.variant);
    out.push(
      `${line.quantity} × ${line.weight} à ${money(line.price)} = ${money(line.quantity * line.price)}`,
      '',
    );
  });
  if (s.giftCount) {
    out.push('🎁 Cadeaux de Noël');
    for (const gift of s.giftLines) out.push(`${gift.quantity} × ${gift.name} · offert · 0 €`);
    out.push('');
  }
  if (s.discount) out.push(`Code ${state.coupon} · −${money(s.discount)}`);
  out.push('Total à payer · ' + money(s.total), 'Paiement · ' + state.payment);
  if (delivery) {
    out.push('', 'Adresse · ' + delivery.address, 'Horaire souhaité · ' + delivery.time);
    if (delivery.notes) out.push('Précisions · ' + delivery.notes);
  }
  return out.join('\n');
}
function whatsAppOrderUrl() {
  const message = formatOrderMessage();
  return message ? 'https://wa.me/' + whatsApp + '?text=' + encodeURIComponent(message) : '';
}
async function copyOrder() {
  if (!validateDelivery()) return;
  const message = formatOrderMessage();
  if (!message) return showPage('cart');
  let done = false;
  try {
    await navigator.clipboard.writeText(message);
    done = true;
  } catch (_) {
    const input = $('manual-copy');
    input.value = message;
    input.hidden = false;
    input.focus();
    input.select();
    done = safeCall(() => document.execCommand('copy')) === true;
    input.hidden = done;
  }
  if (state.page !== 'confirmation' || message !== formatOrderMessage()) return;
  if (done) {
    $('copy-order-btn').querySelector('span').textContent = 'Copié ! Copier à nouveau';
    showNotification('Commande copiée. Colle-la dans la conversation.');
  } else showNotification('Sélectionne le texte pour le copier manuellement.');
}

// Événements de l'application
function bindEvents() {
  bindOrderDetails();
  $('nav-back').onclick = goBack;
  $('home-cart-button').onclick = openCart;
  $('quality-filter').onchange = renderHomePage;
  $('search-filter').oninput = renderHomePage;
  $('farm-filter').onchange = renderHomePage;
  $('checkout-button').onclick = () => showPage('confirmation');
  $('confirmation-modify-order').onclick = openCart;
  $('copy-order-btn').onclick = copyOrder;
  $('promo-input-container').onsubmit = (e) => {
    e.preventDefault();
    const key = $('promo-code-input').value.trim().toUpperCase();
    state.coupon = Object.prototype.hasOwnProperty.call(validPromoCodes, key) ? key : null;
    renderConfirmation();
    showNotification(state.coupon ? 'Code appliqué' : 'Code invalide');
  };
  $('remove-promo-btn').onclick = () => {
    state.coupon = null;
    renderConfirmation();
  };
  $('welcome-notice-close').onclick = $('welcome-notice-continue').onclick = () =>
    modalClose($('welcome-notice'));
  $('welcome-notice-image').onerror = () => {
    $('show-poster').hidden = true;
  };
  $('image-modal').querySelector('.close').onclick = () => modalClose($('image-modal'));
  $('img-in-modal').onclick = () => {
    $('image-modal').querySelector('.zoom-area').classList.toggle('large');
  };
  all('dialog').forEach((d) => {
    d.addEventListener('close', modalStatus);
    d.addEventListener('click', (e) => {
      if (e.target.classList.contains('zoom-area')) return modalClose(d);
      if (e.target !== d) return;
      const rect = d.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      )
        modalClose(d);
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.querySelector('dialog[open]') && state.open) goBack();
  });
  document.addEventListener('click', (e) => {
    const button = e.target.closest('button,a');
    if (!button || button.disabled) return;
    if (button.id === 'confirm-order-button') {
      if (!validateDelivery()) {
        e.preventDefault();
        return;
      }
      const currentUrl = whatsAppOrderUrl();
      if (!currentUrl || offerIsLive() !== state.season) {
        e.preventDefault();
        updateSeason();
        showPage('cart');
        return showNotification('Le panier a changé. Vérifie le récapitulatif.');
      }
      button.href = currentUrl;
    }
    if (button.matches('[data-external]')) return externalClick(e, button);
    if (button.matches('[data-zoom]')) return openImage(button.dataset.zoom);
    if (button.matches('[data-offer]')) return showWelcomeNotice();
    if (button.matches('[data-home],#nav-menu')) return goHome();
    if (button.matches('[data-networks]')) return showPage('contact');
    if (button.matches('.nav-item')) return showPage(button.dataset.page);
    if (button.matches('[data-cart]')) return openCart();
    if (button.matches('.variant-btn')) {
      state.variant = Number(button.dataset.variant);
      all('.variant-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      safeCall(() => tg?.HapticFeedback.selectionChanged());
    }
    if (button.matches('[data-rate]')) addToCart(Number(button.dataset.rate));
    if (button.matches('.quantity-btn'))
      updateQuantity(Number(button.dataset.index), button.dataset.action === 'increase' ? 1 : -1);
    if (button.matches('.gift-choice')) chooseGift(button);
    if (button.matches('.payment-btn')) {
      state.payment = button.dataset.method;
      renderConfirmation();
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateSeason();
  });
  window.addEventListener('focus', updateSeason);
  setInterval(updateSeason, 15000);
}

function init() {
  connectTelegram();
  populateFilters();
  renderContactPage();
  initInfo();
  updateLayout();
  renderHomePage();
  updateCartCount();
  bindEvents();
  updateSeason();
  const speed = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1;
  // La notification ne s’ouvre qu’après le fondu du chargement et la vérification.
  const loader = $('page-loader');
  setTimeout(() => {
    loader.classList.add('out');
    setTimeout(() => {
      loader.hidden = true;
      initEntryCaptcha();
    }, 290 * speed);
  }, 1680 * speed);
}
init();
