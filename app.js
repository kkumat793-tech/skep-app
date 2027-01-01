(() => {
  'use strict';

  /* ============================================================
     Helpers
     ============================================================ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (value = '') => String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const INK_FORMAT = new Intl.NumberFormat('en-IN');

  const ICONS = {
    menu: '<path d="M4 7h16M4 12h11M4 17h16"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    chat: '<path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.3H8l-5 3 1.4-4.7A8.3 8.3 0 0 1 3 11.5 8.4 8.4 0 0 1 11.5 3h1A8.4 8.4 0 0 1 21 11.5z"/>',
    send: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 17v4M8 21h8"/>',
    bag: '<path d="M6 7h12l1.2 13H4.8L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    'arrow-up': '<path d="M12 19V5"/><path d="m6 11 6-6 6 6"/>',
    'chevron-right': '<path d="m9 6 6 6-6 6"/>',
    'chevron-left': '<path d="m15 6-6 6 6 6"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4.2 1.8c-.9.7-1.7 1.2-1.7 2.4"/><path d="M12 17h.01"/>',
    sparkles: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2z"/>',
    bookmark: '<path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4-7 4V5a1 1 0 0 1 1-1z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    shield: '<path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    moon: '<path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.5 6.5 0 0 0 9.8 9.8z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    'map-pin': '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><path d="M9 9.5h.01M15 9.5h.01"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    more: '<path d="M12 5.2v.01M12 12v.01M12 18.8v.01"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/>',
    volume: '<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.6"/><path d="m21 15-5-5L5 21"/>',
    video: '<rect x="2" y="6" width="14" height="12" rx="3"/><path d="m16 10 6-3v10l-6-3z"/>'
  };

  function ico(name, cls = '') {
    return `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  // Exact SKEP logo mark (bee made of hexagons). Source: official Skep logo file.
  function mark(size = 26) {
    return `<img class="mark" src="assets/skep-logo.png" alt="" draggable="false" style="height:${Math.round(size * 0.92)}px;width:auto">`;
  }

  const verified = () => `<svg class="verified" viewBox="0 0 24 24" role="img" aria-label="Verified student"><path d="M12 1.8l2.4 2 3.1-.3 1 3 2.8 1.5-1 3 1 3-2.8 1.5-1 3-3.1-.3-2.4 2-2.4-2-3.1.3-1-3L3.7 17l1-3-1-3 2.8-1.5 1-3 3.1.3z"/><path d="M8.4 12.2l2.4 2.4 4.8-4.8" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  function avatar(initials, grad = 'rose', size = 'md', opts = {}) {
    return `<span class="avatar av-${grad} av-${size}" aria-hidden="true">${esc(initials)}${opts.online ? '<span class="online-dot"></span>' : ''}</span>`;
  }

  /* Cute pet companions: dogs, cats, bunnies, birds, hamsters and foxes. */
  const PET_TYPES = [
    { key: 'dog', label: 'Dog' },
    { key: 'cat', label: 'Cat' },
    { key: 'bunny', label: 'Bunny' },
    { key: 'bird', label: 'Bird' },
    { key: 'hamster', label: 'Hamster' },
    { key: 'fox', label: 'Fox' }
  ];
  const petLabel = (pet) => (PET_TYPES.find((p) => p.key === pet) || PET_TYPES[0]).label;
  /* HER PETS: typing motions. The chosen motion is saved on the pet. */
  const PET_MOTIONS = [
    { key: 'walk', label: 'Slow walk', hint: 'Slow steps, side to side' },
    { key: 'bounce', label: 'Gentle bounce', hint: 'Soft little hops' },
    { key: 'float', label: 'Float', hint: 'Drifts up and down' },
    { key: 'dance', label: 'Subtle dance', hint: 'A small happy sway' },
    { key: 'sway', label: 'Tail sway', hint: 'A calm, quiet wiggle' }
  ];
  const petMotionOf = (pet) => (PET_MOTIONS.find((m) => m.key === (pet && pet.motion)) || PET_MOTIONS[0]).key;
  const petMotionLabel = (pet) => (PET_MOTIONS.find((m) => m.key === (pet && pet.motion)) || PET_MOTIONS[0]).label;
  const PET_MOTION_LINES = {
    walk: 'taking slow steps',
    bounce: 'bouncing gently',
    float: 'floating softly',
    dance: 'doing a subtle dance',
    sway: 'swaying side to side'
  };
  const PET_CROSS_LINES = {
    walk: 'walks in',
    bounce: 'hops in',
    float: 'floats in',
    dance: 'dances in',
    sway: 'sways in'
  };
  const MOTION_FRAMES = {
    walk: [
      { transform: 'translateX(-5px) translateY(0) rotate(-1.5deg)' },
      { transform: 'translateX(-1px) translateY(-3px) rotate(1.5deg)' },
      { transform: 'translateX(5px) translateY(0) rotate(1.5deg)' },
      { transform: 'translateX(1px) translateY(-3px) rotate(-1.5deg)' },
      { transform: 'translateX(-5px) translateY(0) rotate(-1.5deg)' }
    ],
    bounce: [
      { transform: 'translateY(0) scale(1, 1)' },
      { transform: 'translateY(-9px) scale(.97, 1.04)' },
      { transform: 'translateY(-1px) scale(1.02, .97)' },
      { transform: 'translateY(0) scale(1, 1)' }
    ],
    float: [
      { transform: 'translateY(1px) rotate(-1.5deg)' },
      { transform: 'translateY(-7px) rotate(1.5deg)' },
      { transform: 'translateY(1px) rotate(-1.5deg)' }
    ],
    dance: [
      { transform: 'rotate(-6deg) translateY(0)' },
      { transform: 'rotate(0deg) translateY(-4px)' },
      { transform: 'rotate(6deg) translateY(0)' },
      { transform: 'rotate(0deg) translateY(-4px)' },
      { transform: 'rotate(-6deg) translateY(0)' }
    ],
    sway: [
      { transform: 'rotate(-5deg)' },
      { transform: 'rotate(5deg)' },
      { transform: 'rotate(-5deg)' }
    ]
  };
  const MOTION_MS = { walk: 2600, bounce: 1500, float: 2800, dance: 2000, sway: 1500 };
  const petEyes = (lx, rx, y, r = 5.2) => `<circle class="pet-eye" cx="${lx}" cy="${y}" r="${r}" fill="#24303a"/><circle class="pet-glint" cx="${lx - 1.7}" cy="${y - 1.9}" r="${(r * 0.36).toFixed(2)}" fill="#fff"/><circle class="pet-eye" cx="${rx}" cy="${y}" r="${r}" fill="#24303a"/><circle class="pet-glint" cx="${rx - 1.7}" cy="${y - 1.9}" r="${(r * 0.36).toFixed(2)}" fill="#fff"/>`;
  const petCheeks = (lx, rx, y) => `<ellipse cx="${lx}" cy="${y}" rx="6.5" ry="4.2" fill="#ff9db0" opacity=".55"/><ellipse cx="${rx}" cy="${y}" rx="6.5" ry="4.2" fill="#ff9db0" opacity=".55"/>`;
  const PET_ART = {
    dog: `<ellipse cx="24" cy="60" rx="15" ry="31" fill="var(--blob-c)" transform="rotate(16 24 60)"/><ellipse cx="96" cy="60" rx="15" ry="31" fill="var(--blob-c)" transform="rotate(-16 96 60)"/><ellipse cx="60" cy="64" rx="35" ry="32" fill="var(--blob-b)"/><ellipse cx="50" cy="44" rx="19" ry="10" fill="var(--blob-a)" opacity=".5"/><circle cx="45" cy="55" r="11" fill="var(--blob-c)" opacity=".5"/>${petEyes(46, 74, 56)}<ellipse cx="60" cy="78" rx="19" ry="14" fill="var(--blob-a)"/><ellipse cx="60" cy="72" rx="7" ry="5.4" fill="#24303a"/><path d="M60 77v4M60 81c-3 5-10 4-11 0M60 81c3 5 10 4 11 0" fill="none" stroke="#24303a" stroke-width="2.6" stroke-linecap="round"/><path d="M56.5 88q3.5 8 7 0z" fill="#ff8fa6"/>${petCheeks(32, 88, 71)}`,
    cat: `<path d="M27 50 33 15l25 18z" fill="var(--blob-b)"/><path d="M93 50 87 15 62 33z" fill="var(--blob-b)"/><path d="M33 44 36 26l13 10z" fill="#ffb3c4"/><path d="M87 44 84 26 71 36z" fill="#ffb3c4"/><ellipse cx="60" cy="68" rx="36" ry="30" fill="var(--blob-b)"/><path d="M53 41v10M60 39v12M67 41v10" fill="none" stroke="var(--blob-c)" stroke-width="3.4" stroke-linecap="round"/>${petEyes(45, 75, 62)}<path d="M55.5 71h9L60 77z" fill="#ff8fa6"/><path d="M60 77c0 5-6 5-8 1M60 77c0 5 6 5 8 1" fill="none" stroke="#24303a" stroke-width="2.4" stroke-linecap="round"/><path d="M22 64l12 3M22 75l12-1M98 64l-12 3M98 75l-12-1" fill="none" stroke="#24303a" stroke-width="2" stroke-linecap="round" opacity=".45"/>${petCheeks(34, 86, 74)}`,
    bunny: `<ellipse cx="44" cy="27" rx="10" ry="25" fill="var(--blob-b)" transform="rotate(-8 44 27)"/><ellipse cx="76" cy="27" rx="10" ry="25" fill="var(--blob-b)" transform="rotate(8 76 27)"/><ellipse cx="44" cy="29" rx="5" ry="16" fill="#ffc2d0" transform="rotate(-8 44 29)"/><ellipse cx="76" cy="29" rx="5" ry="16" fill="#ffc2d0" transform="rotate(8 76 29)"/><ellipse cx="60" cy="74" rx="34" ry="30" fill="var(--blob-b)"/><ellipse cx="60" cy="88" rx="16" ry="11" fill="var(--blob-a)"/>${petEyes(46, 74, 68)}<path d="M56 80h8l-4 5z" fill="#ff8fa6"/><path d="M60 85v3M52 88h16" fill="none" stroke="#24303a" stroke-width="2.4" stroke-linecap="round"/><rect x="55.5" y="89" width="9" height="8" rx="2.4" fill="#fff" stroke="#24303a" stroke-width="1.6"/><path d="M60 89v8" stroke="#24303a" stroke-width="1.6"/>${petCheeks(33, 87, 80)}`,
    bird: `<ellipse cx="60" cy="66" rx="35" ry="34" fill="var(--blob-b)"/><ellipse cx="32" cy="70" rx="10" ry="18" fill="var(--blob-c)" transform="rotate(18 32 70)"/><ellipse cx="88" cy="70" rx="10" ry="18" fill="var(--blob-c)" transform="rotate(-18 88 70)"/><ellipse cx="60" cy="80" rx="22" ry="17" fill="var(--blob-a)"/><path d="M52 34q8-16 16 0" fill="var(--blob-c)"/>${petEyes(45, 75, 58)}<path d="M60 64l16 8-16 8z" fill="#ffb347"/><path d="M60 68l9 4-9 4z" fill="#f0922d"/>${petCheeks(33, 87, 70)}`,
    hamster: `<circle cx="34" cy="40" r="12" fill="var(--blob-b)"/><circle cx="86" cy="40" r="12" fill="var(--blob-b)"/><circle cx="34" cy="40" r="6.5" fill="#ffc2d0"/><circle cx="86" cy="40" r="6.5" fill="#ffc2d0"/><ellipse cx="60" cy="68" rx="37" ry="31" fill="var(--blob-b)"/><ellipse cx="60" cy="56" rx="22" ry="10" fill="var(--blob-a)" opacity=".45"/><ellipse cx="60" cy="80" rx="23" ry="15" fill="var(--blob-a)"/>${petEyes(45, 75, 64, 5.6)}<ellipse cx="60" cy="74" rx="4.6" ry="3.6" fill="#24303a"/><path d="M60 78v3M56 81h8" fill="none" stroke="#24303a" stroke-width="2.2" stroke-linecap="round"/><rect x="56" y="82" width="8" height="8" rx="2" fill="#fff" stroke="#24303a" stroke-width="1.5"/><path d="M60 82v8" stroke="#24303a" stroke-width="1.5"/><ellipse cx="30" cy="74" rx="7" ry="4.5" fill="#ff9db0" opacity=".5"/><ellipse cx="90" cy="74" rx="7" ry="4.5" fill="#ff9db0" opacity=".5"/>`,
    fox: `<path d="M26 50 31 12l27 22z" fill="var(--blob-b)"/><path d="M94 50 89 12 62 34z" fill="var(--blob-b)"/><path d="M31 12l4 15-6 4z" fill="#24303a" opacity=".8"/><path d="M89 12l-4 15 6 4z" fill="#24303a" opacity=".8"/><path d="M32 42 34 24l13 10z" fill="#ffc2d0"/><path d="M88 42 86 24 73 34z" fill="#ffc2d0"/><ellipse cx="60" cy="68" rx="35" ry="31" fill="var(--blob-b)"/><path d="M25 72q8 24 35 24 27 0 35-24-13 7-35 7-22 0-35-7z" fill="var(--blob-a)"/>${petEyes(46, 74, 60)}<ellipse cx="60" cy="74" rx="6.5" ry="5" fill="#24303a"/><path d="M60 79v3M60 82c-3 4-8 3-9 0M60 82c3 4 8 3 9 0" fill="none" stroke="#24303a" stroke-width="2.4" stroke-linecap="round"/>${petCheeks(32, 88, 74)}`
  };
  function petHTML(pet = 'dog', palette = 'mint', size = 'md', cls = '') {
    const p = COMPANION_PALETTES[palette] || COMPANION_PALETTES.mint;
    const art = PET_ART[pet] || PET_ART.dog;
    return `<span class="pet pet-${size} ${cls}" style="--blob-a:${p.a};--blob-b:${p.b};--blob-c:${p.c};--blob-glow:${p.glow}" aria-hidden="true"><span class="pet-move"><span class="pet-idle"><svg viewBox="0 0 120 120">${art}</svg></span></span></span>`;
  }

  const brandLockup = () => `<a class="brand-center" href="#/home" data-route="#/home" aria-label="Skep home">${mark(25)}<span class="wordmark sm">Skep</span></a>`;

  const baseUrl = () => location.href.split('#')[0];
  const nowTime = () => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false });

  /* ============================================================
     Data
     ============================================================ */
  const SUGGESTIONS = [
    { icon: 'users', text: 'Find classmates with similar interests.', prompt: 'Find classmates with similar interests' },
    { icon: 'help', text: 'Get help from people at your college.', prompt: 'I need help with my ECON notes' }
  ];

  const CIRCLES = [
    {
      id: 'mh', name: 'Miranda House', initials: 'MH', grad: 'rose', tag: 'College',
      members: 128, online: 34, joined: true, live: true, liveTitle: 'Night study circle',
      cover: 'assets/notes.jpg', viewers: '1.2k', mins: 18,
      desc: 'The circle for Miranda House girls. Share notes, ask for help and plan meetups on campus.',
      posts: [
        { author: 'Ananya', initials: 'AN', grad: 'rose', time: '12m', text: 'Library is full today. Anyone studying in the canteen after 4?', likes: 14 },
        { author: 'Meher', initials: 'ME', grad: 'sand', time: '1h', text: 'ECON 105 notes are uploaded in the circle chat. Say hi if you need a copy.', likes: 22 }
      ]
    },
    {
      id: 'pg', name: 'North Campus PG', initials: 'NP', grad: 'wine', tag: 'Housing',
      members: 96, online: 21, joined: true, live: true, liveTitle: 'PG hunt live',
      cover: 'assets/dorm.jpg', viewers: '864', mins: 6,
      desc: 'Girls-only PG and roommate leads near North Campus. Everyone here is a verified student.',
      posts: [
        { author: 'Tara', initials: 'TA', grad: 'rose', time: '8m', text: 'One room is free in Vijay Nagar. Rent is split between two. DM me for photos.', likes: 9 },
        { author: 'Sanya', initials: 'SA', grad: 'plum', time: '40m', text: 'Is the Kamla Nagar PG safe for late library nights? Asking for a friend.', likes: 6 }
      ]
    },
    {
      id: 'lsr', name: 'LSR Diaries', initials: 'LD', grad: 'plum', tag: 'College',
      members: 154, online: 42, joined: false, live: true, liveTitle: 'Fest prep squad',
      cover: 'assets/fest.jpg', viewers: '640', mins: 24,
      desc: 'Fest plans, class tips and everyday life at Lady Shri Ram College.',
      posts: [
        { author: 'Ishita', initials: 'IS', grad: 'val', time: '20m', text: 'Fest volunteers, meet at the amphitheatre at 5. We need help with the lights.', likes: 18 },
        { author: 'Riya', initials: 'RI', grad: 'wine', time: '2h', text: 'Best coffee near college after a late class? Drop your picks.', likes: 11 }
      ]
    },
    {
      id: 'jmc', name: 'JMC Creatives', initials: 'JC', grad: 'sand', tag: 'Creative',
      members: 72, online: 12, joined: true, live: false, liveTitle: '',
      cover: 'assets/cafe.jpg', viewers: '320', mins: 0,
      desc: 'For girls at Jesus & Mary who love art, music, writing and campus fun.',
      posts: [
        { author: 'Meher', initials: 'ME', grad: 'sand', time: '3h', text: 'Open mic at the cafe this Friday. Come read something you wrote!', likes: 27 }
      ]
    },
    {
      id: 'notes', name: 'Notes Exchange', initials: 'NE', grad: 'val', tag: 'Study',
      members: 143, online: 29, joined: true, live: true, liveTitle: 'Exam notes hour',
      cover: 'assets/notes.jpg', viewers: '1.4k', mins: 11,
      desc: 'Share reading lists, print tips and last-minute test notes across DU.',
      posts: [
        { author: 'Riya', initials: 'RI', grad: 'wine', time: '15m', text: 'Pradeep Photostat is open till 9 pm. They print notes in 10 minutes.', likes: 31 }
      ]
    },
    {
      id: 'food', name: 'Campus Foodies', initials: 'CF', grad: 'sand', tag: 'Food',
      members: 88, online: 16, joined: false, live: false, liveTitle: '',
      cover: 'assets/hamper.jpg', viewers: '410', mins: 0,
      desc: 'Momos, chai and cheap eats near every DU women’s college.',
      posts: [
        { author: 'Ananya', initials: 'AN', grad: 'rose', time: '1h', text: 'The new momo stall outside Miranda House is so good. Try the paneer ones.', likes: 19 }
      ]
    },
    {
      id: 'thrift', name: 'Thrift & Finds', initials: 'TF', grad: 'rose', tag: 'Thrift',
      members: 64, online: 9, joined: false, live: false, liveTitle: '',
      cover: 'assets/watch.jpg', viewers: '260', mins: 0,
      desc: 'Buy, sell and swap pre-loved clothes, books and accessories on campus.',
      posts: [
        { author: 'Sanya', initials: 'SA', grad: 'plum', time: '4h', text: 'Selling a silver mesh watch in good condition. Pickup from Gargi gate.', likes: 8 }
      ]
    }
  ];

  const CATS = [
    { key: 'all', label: 'All' },
    { key: 'ask', label: 'Asks' },
    { key: 'ride', label: 'Rides' },
    { key: 'sale', label: 'For sale' },
    { key: 'event', label: 'Events' },
    { key: 'room', label: 'Rooms' },
    { key: 'moment', label: 'Moments' }
  ];
  const CAT_LABEL = { ask: 'Asks', ride: 'Rides', sale: 'For sale', event: 'Events', room: 'Rooms', moment: 'Moments' };
  const CAT_TAG = { ask: 'Ask', ride: 'Ride', sale: 'For sale', event: 'Event', room: 'Room', moment: 'Moment' };

  const POSTS = [
    { id: 'p1', author: 'Ananya', initials: 'AN', grad: 'rose', college: 'Miranda House', handle: 'ananya.mh', cat: 'sale', time: '2h', dist: '0.4 km away', text: 'Selling my silver mesh watch — wore it twice and kept it back in the box. Pickup from Miranda House gate.', price: 1199, img: 'assets/watch.jpg', alt: 'Silver watch with a pale strap', likes: 24, shares: 9, views: 105, tags: ['#thrift', '#campusfinds'] },
    { id: 'p2', author: 'Riya', initials: 'RI', grad: 'wine', college: 'Daulat Ram College', handle: 'riya.drc', cat: 'ask', time: '3h', dist: '1.1 km away', text: 'Best place to print last-minute notes near North Campus? Need it before tomorrow’s test.', img: 'assets/notes.jpg', alt: 'Notebook and pen on a desk', likes: 12, shares: 5, views: 86, tags: ['#notes', '#northcampus'] },
    { id: 'p4', author: 'Sanya', initials: 'SA', grad: 'plum', college: 'Gargi College', handle: 'sanya.gargi', cat: 'ride', time: '5h', dist: '2.6 km away', text: 'Sharing an auto to Kamla Nagar around 6 pm. Two seats free — split the fare?', img: 'assets/cafe.jpg', alt: 'Cosy campus cafe table', likes: 9, shares: 3, views: 54, tags: ['#carpool', '#kamlanagar'] },
    { id: 'p5', author: 'Meher', initials: 'ME', grad: 'sand', college: 'Jesus & Mary College', handle: 'meher.jmc', cat: 'event', time: '6h', dist: '3.4 km away', text: 'Mirage ’26 is this weekend at Gargi! Coming with me? The food stalls are supposed to be so good.', img: 'assets/fest.jpg', alt: 'Festival lights and confetti over a crowd', likes: 58, shares: 18, views: 241, tags: ['#mirage26', '#campuslife'] },
    { id: 'p6', author: 'Tara', initials: 'TA', grad: 'rose', college: 'IP College', handle: 'tara.ipc', cat: 'room', time: '8h', dist: '4.2 km away', text: 'Looking for a roommate for a girls-only PG near North Campus. DM if you’re also looking for a calm, tidy space.', img: 'assets/dorm.jpg', alt: 'Bright student room with plants', likes: 19, shares: 7, views: 122, tags: ['#roommate', '#pg'] },
    { id: 'p7', author: 'Aarohi', initials: 'AA', grad: 'wine', college: 'Miranda House', handle: 'aarohi.mh', cat: 'ask', time: '1d', dist: '', text: 'Does anyone have the ECON 105 reading list? I’ll trade my macro notes for it.', img: 'assets/notes.jpg', alt: 'Notebook and pen on a desk', likes: 15, shares: 2, views: 98, tags: ['#econ105', '#notes'], mine: true },
    { id: 'p8', author: 'Aarohi', initials: 'AA', grad: 'wine', college: 'Miranda House', handle: 'aarohi.mh', cat: 'room', time: '2d', dist: '', text: 'Looking for one more girl to share a PG in Vijay Nagar. Quiet building, metro is a 5-minute walk.', img: 'assets/dorm.jpg', alt: 'Bright student room with plants', likes: 11, shares: 1, views: 87, tags: ['#pg', '#vijaynagar'], mine: true },
    { id: 'p9', author: 'Aarohi', initials: 'AA', grad: 'wine', college: 'Miranda House', handle: 'aarohi.mh', cat: 'event', time: '3d', dist: '', text: 'Chai and long talks at the cafe after class. The best kind of evening.', img: 'assets/cafe.jpg', alt: 'Cosy campus cafe table', likes: 21, shares: 4, views: 140, tags: ['#campuslife', '#chai'], mine: true },
    { id: 'p10', author: 'Aarohi', initials: 'AA', grad: 'wine', college: 'Miranda House', handle: 'aarohi.mh', cat: 'sale', time: '4d', dist: '', text: 'My thrift find of the week. Keeping this one!', img: 'assets/watch.jpg', alt: 'Silver watch with a pale strap', likes: 17, shares: 3, views: 118, tags: ['#thrift', '#finds'], mine: true },
  ];

  const PROFILE_SEED = { name: '', bio: 'Finding the best momos near campus · here for hostel tips and honest notes.' };

  const COMPANION_PALETTES = {
    mint: { label: 'Mint', a: '#d6fff0', b: '#72d8b4', c: '#3aa98a', glow: 'rgba(92, 211, 174, .55)' },
    electric: { label: 'Sky', a: '#cfe0ff', b: '#6f8ef8', c: '#4c5fd9', glow: 'rgba(96, 125, 245, .55)' },
    sunset: { label: 'Sunset', a: '#ffe1ba', b: '#f59b76', c: '#e06a72', glow: 'rgba(240, 140, 105, .55)' },
    violet: { label: 'Grape', a: '#efd9ff', b: '#b47bf0', c: '#8d52d6', glow: 'rgba(177, 118, 235, .55)' },
    rose: { label: 'Rose', a: '#ffd9e3', b: '#ef8fa8', c: '#cc5a80', glow: 'rgba(233, 128, 158, .55)' }
  };
  /* Companions are cute pets, not AI. They only make pet sounds and small actions. */
  const PET_SOUNDS = {
    dog: ['Woof! 🐾', 'Arf arf!', 'Tail wag! I like that.'],
    cat: ['Meow.', 'Purr… purr…', 'Mrrp!'],
    bunny: ['Squeak!', 'Nose twitch.', 'Hop hop!'],
    bird: ['Tweet tweet!', 'Chirp!', 'Peep peep!'],
    hamster: ['Squeak squeak!', 'Wiggle wiggle.', 'Nom nom.'],
    fox: ['Yip yip!', 'Yip!', 'Tail swish.']
  };
  const PET_DOINGS = {
    feed: { label: 'Feed', verb: 'munches a treat', act: 'munch' },
    play: { label: 'Play', verb: 'chases the ball', act: 'hop' },
    walk: { label: 'Walk', verb: 'goes for a walk', act: 'walk' },
    cuddle: { label: 'Cuddle', verb: 'wags the tail', act: 'wag' }
  };
  const PET_ACTION_ORDER = ['feed', 'play', 'walk', 'cuddle'];
  const PET_OWNER_CHAT = { Ananya: 'c1', Riya: 'c6', Ishita: 'c4' };
  const COMPANION_SEED = [
    {
      id: 'pet-mochi', name: 'Mochi', pet: 'dog', palette: 'sunset', motion: 'walk', visible: true, owner: 'me', added: 'today', replyIndex: 0,
      bio: 'A hungry little dog who loves campus walks and biscuits.',
      messages: [
        { me: false, text: 'Woof! 🐾', action: 'hop', time: '9:30 AM' },
        { me: false, text: 'Mochi is happy to see you.', action: 'wag', time: '9:30 AM' }
      ]
    },
    {
      id: 'pet-simba', name: 'Simba', pet: 'dog', palette: 'electric', motion: 'walk', visible: true, owner: 'Ananya', ownerChat: 'c1', added: '2h ago', replyIndex: 0,
      bio: 'Ananya’s dog. He walks in with every message and loves the library lawn.',
      messages: [
        { me: false, text: 'Woof! 🐾', action: 'hop', time: '10:14 AM' },
        { me: false, text: 'Simba walks over to say hi.', action: 'walk', time: '10:14 AM' }
      ]
    },
    {
      id: 'pet-biscuit', name: 'Biscuit', pet: 'cat', palette: 'violet', motion: 'bounce', visible: true, owner: 'Riya', ownerChat: 'c6', added: '1d ago', replyIndex: 0,
      bio: 'Riya’s cat. An expert at sitting on notebooks.',
      messages: [{ me: false, text: 'Meow.', action: 'hop', time: '7:20 PM' }]
    },
    {
      id: 'pet-clover', name: 'Clover', pet: 'bunny', palette: 'rose', motion: 'float', visible: true, owner: 'Ishita', ownerChat: 'c4', added: '1d ago', replyIndex: 0,
      bio: 'Ishita’s bunny. Hops for carrots and good notes.',
      messages: [{ me: false, text: 'Squeak!', action: 'hop', time: '12:05 PM' }]
    }
  ];

  function loadStored(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) { return fallback; }
  }
  function saveStored(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (err) { /* storage can be blocked */ }
  }

  const COMMENT_SEED = {
    p1: [
      { name: 'Meher', initials: 'ME', grad: 'sand', text: 'Is the price negotiable?', time: '1h' },
      { name: 'Ananya', initials: 'AN', grad: 'rose', text: 'A little, if you can pick it up today :)', time: '45m' }
    ],
    p2: [
      { name: 'Ishita', initials: 'IS', grad: 'val', text: 'Pradeep Photostat opposite Daulat Ram — open till 9 pm.', time: '2h' },
      { name: 'Tara', initials: 'TA', grad: 'rose', text: 'Campus Print Hub on Patel Chest Road is quick too.', time: '1h' }
    ],
    p4: [
      { name: 'Riya', initials: 'RI', grad: 'wine', text: 'Is one seat still free?', time: '3h' },
      { name: 'Sanya', initials: 'SA', grad: 'plum', text: 'Yes, it’s yours! DM me.', time: '2h' }
    ],
    p5: [
      { name: 'Ananya', initials: 'AN', grad: 'rose', text: 'I’m in! Let’s go together.', time: '4h' },
      { name: 'Tara', initials: 'TA', grad: 'rose', text: 'The food stalls were so good last year.', time: '3h' }
    ],
    p6: [{ name: 'Riya', initials: 'RI', grad: 'wine', text: 'Sending you a DM!', time: '5h' }],
    p7: [
      { name: 'Riya', initials: 'RI', grad: 'wine', text: 'I have it! Sending photos in chat.', time: '20h' },
      { name: 'Ishita', initials: 'IS', grad: 'val', text: 'Following — need it too.', time: '18h' }
    ],
    p8: [],
  };


  const CHAT_FILTERS = [
    { key: 'all', label: 'All' },
    { key: 'unread', label: 'Unread' },
    { key: 'private', label: 'Private' },
    { key: 'groups', label: 'Groups' }
  ];

  const CHAT_SEED = [
    {
      id: 'c1', name: 'Ananya', initials: 'AN', grad: 'rose', kind: 'private', verified: true, online: true,
      sub: 'Miranda House · verified', time: '2m', unread: 2,
      messages: [
        { me: false, text: 'Hey! Is the silver watch still available?', time: '10:12' },
        { me: true, text: 'Yes! It’s barely used. I can hand it over near college.', time: '10:14' },
        { me: false, text: 'Perfect. Would today evening work?', time: '10:15' }
      ]
    },
    {
      id: 'c2', name: 'North Campus Roommates', initials: 'NC', grad: 'wine', kind: 'group', verified: false, online: false,
      sub: '8 members · girls only', time: '18m', unread: 3,
      replyAs: { sender: 'Tara', initials: 'TA', grad: 'rose' },
      messages: [
        { me: false, sender: 'Tara', initials: 'TA', grad: 'rose', text: 'Anyone found a good PG in Vijay Nagar?', time: '09:40' },
        { me: false, sender: 'Riya', initials: 'RI', grad: 'wine', text: 'Yes! One room is left in our building.', time: '09:44' },
        { me: false, sender: 'Sanya', initials: 'SA', grad: 'plum', text: 'Can you send the rent details?', time: '09:50' }
      ]
    },
    {
      id: 'c4', name: 'Ishita', initials: 'IS', grad: 'val', kind: 'private', verified: true, online: true,
      sub: 'LSR · verified', time: '2h', unread: 0,
      messages: [
        { me: true, text: 'Hey! Do you have the ECON 105 reading list?', time: '12:02' },
        { me: false, text: 'I do! Sending it over in a minute.', time: '12:05' }
      ]
    },
    {
      id: 'c5', name: 'Lost & Found — DU', initials: 'LF', grad: 'sand', kind: 'group', verified: false, online: false,
      sub: '42 members · verified', time: '5h', unread: 0,
      replyAs: { sender: 'Meher', initials: 'ME', grad: 'sand' },
      messages: [
        { me: false, sender: 'Riya', initials: 'RI', grad: 'wine', text: 'Found a blue water bottle near the library steps.', time: '08:15' },
        { me: false, sender: 'Meher', initials: 'ME', grad: 'sand', text: 'Is it the one with a bee sticker?', time: '08:22' },
        { me: true, text: 'That might be Tara’s! I’ll tag her.', time: '08:30' }
      ]
    },
    {
      id: 'c6', name: 'Riya', initials: 'RI', grad: 'wine', kind: 'private', verified: true, online: false,
      sub: 'Daulat Ram · verified', time: '1d', unread: 0,
      messages: [
        { me: false, text: 'Pradeep Photostat is open till 9 pm — got my notes printed there.', time: '19:10' },
        { me: true, text: 'Thank you! That saves me tonight.', time: '19:12' }
      ]
    }
  ];

  const REPLIES = {
    c1: ['Perfect! See you near the Miranda House gate at 6.', 'That works. I’ll send you the exact spot in a bit 💌'],
    c2: ['Count me in! What time are we meeting?', 'One of the PG girls has a spare mattress too — anyone need it?'],
    c4: ['Received! Sending the reading list now.', 'Let me know if any page is missing.'],
    c5: ['I saw a blue water bottle near the library steps today. Could be yours?', 'Dropping it at the notice desk by 4 pm.'],
    c6: ['Pradeep Photostat stays open till 9 pm — I got mine printed there.', 'Tell them Riya sent you, they print notes in 10 minutes.']
  };

  const ALERT_GROUPS = [
    {
      label: 'Today',
      items: [
        { id: 'n1', icon: 'heart', tone: '', title: 'Ananya liked your ask', body: '“Does anyone have the ECON 105 reading list?”', time: '12m', route: '#/profile' },
        { id: 'n3', icon: 'chat', tone: '', title: 'Ishita sent you a message', body: '“I have the reading list — sending it now!”', time: '1h', route: '#/chat/c4' }
      ]
    },
    {
      label: 'Earlier',
      items: [
        { id: 'n4', icon: 'help', tone: 'sand', title: 'Riya answered your question', body: '“Pradeep Photostat stays open till 9 pm.”', time: '2d', route: '#/profile' },
        { id: 'n5', icon: 'users', tone: 'green', title: '16 girls viewed your post', body: 'Your roommate hunt in Vijay Nagar is getting noticed.', time: '3d', route: '#/profile' },
        { id: 'n6', icon: 'shield', tone: 'green', title: 'Your college email is verified', body: 'Welcome to Skep. Your campus circle is ready.', time: '5d', route: '#/profile' }
      ]
    }
  ];


  /* ============================================================
     State
     ============================================================ */
  let theme = 'light';
  try { theme = localStorage.getItem('skep:theme') || 'light'; } catch (err) { /* storage can be blocked */ }

  const state = {
    profileTab: 'all',
    profile: Object.assign({}, PROFILE_SEED, loadStored('skep:profile', {})),
    companions: loadStored('skep:companions', null) || JSON.parse(JSON.stringify(COMPANION_SEED)),
    companionDraft: { id: '', name: '', pet: 'dog', palette: 'mint', motion: 'walk', visible: true },
    myPet: '',
    newPost: { media: '', kind: '', caption: '', cat: 'moment' },
    posts: [],
    chatFilter: 'all',
    chatQuery: '',
    ideaIndex: 0,
    liked: new Set(),
    alertsRead: new Set(['n4', 'n5', 'n6']),
    comments: JSON.parse(JSON.stringify(COMMENT_SEED)),
    chats: JSON.parse(JSON.stringify(CHAT_SEED)),
    circles: JSON.parse(JSON.stringify(CIRCLES)),
    askMessages: [],
    sheet: null
  };
  if (!Array.isArray(state.companions) || !state.companions.length || !state.companions[0].pet) {
    state.companions = JSON.parse(JSON.stringify(COMPANION_SEED));
  }
  state.companions.forEach((c) => {
    if (!Array.isArray(c.messages)) c.messages = [];
    if (!PET_TYPES.some((p) => p.key === c.pet)) c.pet = 'dog';
    if (!PET_MOTIONS.some((m) => m.key === c.motion)) c.motion = 'walk';
    if (typeof c.visible !== 'boolean') c.visible = true;
    if (!c.owner) c.owner = 'me';
    if (c.owner !== 'me' && !c.ownerChat) c.ownerChat = PET_OWNER_CHAT[c.owner] || '';
  });
  // HER PETS Phase 1: one personal pet per member. Keep the saved pet and drop extra "mine" copies.
  state.myPet = loadStored('skep:mypet', '') || '';
  const mineBefore = state.companions.filter((c) => c.owner === 'me');
  const keepMine = mineBefore.find((c) => c.id === state.myPet) || mineBefore[0] || null;
  if (mineBefore.length > 1) state.companions = state.companions.filter((c) => c.owner !== 'me' || c === keepMine);
  state.myPet = keepMine ? keepMine.id : '';
  const storedPosts = loadStored('skep:myposts', []);
  state.posts = JSON.parse(JSON.stringify(POSTS)).concat(Array.isArray(storedPosts) ? storedPosts : []);
  const aliveCompanion = (id) => state.companions.find((c) => c.id === id);
  const myPet = () => state.companions.find((c) => c.owner === 'me') || null;
  const petForChat = (chat) => state.companions.find((c) => c.ownerChat === chat.id) || state.companions.find((c) => c.owner === chat.name) || null;
  const petOwnerText = (c) => (c.owner === 'me' ? `Your ${petLabel(c.pet).toLowerCase()}` : `${c.owner}’s ${petLabel(c.pet).toLowerCase()}`);
  const petStyle = (palette) => {
    const p = COMPANION_PALETTES[palette] || COMPANION_PALETTES.mint;
    return `--blob-a:${p.a};--blob-b:${p.b};--blob-c:${p.c};--blob-glow:${p.glow};--comp-a:${p.a};--comp-b:${p.b};--comp-c:${p.c};--comp-glow:${p.glow}`;
  };
  const now12 = () => new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

  /* ============================================================
     Theme
     ============================================================ */
  function applyTheme(next) {
    theme = next;
    document.documentElement.dataset.theme = next;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#1b1416' : '#6a0b23');
    try { localStorage.setItem('skep:theme', next); } catch (err) { /* ignore */ }
  }

  /* ============================================================
     Derived values
     ============================================================ */
  const unreadAlerts = () => ALERT_GROUPS.reduce((n, group) => n + group.items.filter((a) => !state.alertsRead.has(a.id)).length, 0);
  const unreadChats = () => state.chats.reduce((n, chat) => n + (chat.unread || 0), 0);
  const commentCount = (id) => (state.comments[id] || []).length;
  function filteredChats() {
    const q = state.chatQuery.trim().toLowerCase();
    return state.chats.filter((chat) => {
      if (state.chatFilter === 'unread' && !chat.unread) return false;
      if (state.chatFilter === 'private' && chat.kind !== 'private') return false;
      if (state.chatFilter === 'groups' && chat.kind !== 'group') return false;
      if (q && !`${chat.name} ${chat.sub}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }

  /* ============================================================
     Topbar + Tabs + Avatar stack
     ============================================================ */
  function avatarButton() {
    return `<button class="icon-btn" type="button" data-action="open-drawer" aria-label="Open profile menu">${avatar(initialsOf(displayName()), 'wine', 'sm')}</button>`;
  }

  function mainTopbar(right = avatarButton()) {
    return `<header class="topbar">
      <button class="icon-btn plain" type="button" data-action="open-drawer" aria-label="Open menu">${ico('menu')}</button>
      ${brandLockup()}
      <div class="topbar-right">${right}</div>
    </header>`;
  }

  function setDockPreview(target) {
    $$('.dock-tab', $('#tabbar')).forEach((tab) => {
      const on = tab === target;
      tab.classList.toggle('active', on);
      tab.setAttribute('aria-current', on ? 'page' : 'false');
    });
  }

  function renderTabbar(route) {
    const bar = $('#tabbar');
    const view = $('#view');
    const activeKey = ['companions', 'companion', 'create-companion'].includes(route.name) ? 'chats' : route.name;
    const tabs = [
      { key: 'home', route: '#/home', label: 'Home', icon: 'home' },
      { key: 'circles', route: '#/circles', label: 'Circles', icon: 'users' },
      { key: 'chats', route: '#/chats', label: 'Her Chat', icon: 'chat' },
      { key: 'alerts', route: '#/alerts', label: 'Alerts', icon: 'bell' },
      { key: 'profile', route: '#/profile', label: 'Profile', icon: 'user' }
    ];
    if (!tabs.some((tab) => tab.key === activeKey)) {
      bar.hidden = true;
      bar.innerHTML = '';
      view.classList.remove('has-dock');
      return;
    }
    bar.hidden = false;
    view.classList.add('has-dock');
    const html = tabs.map((tab) => {
      const active = tab.key === activeKey;
      let badge = '';
      if (tab.key === 'chats' && unreadChats() > 0) badge = `<span class="badge-num">${unreadChats()}</span>`;
      if (tab.key === 'alerts' && unreadAlerts() > 0) badge = `<span class="badge-num">${unreadAlerts()}</span>`;
      const face = tab.key === 'profile'
        ? avatar(initialsOf(displayName()), 'wine', 'xs')
        : ico(tab.icon);
      return `<button class="dock-tab ${active ? 'active' : ''}" type="button" data-action="tab" data-route="${tab.route}" aria-label="${tab.label}" aria-current="${active ? 'page' : 'false'}">
        <span class="dock-ico">${face}${badge}</span>
        <span class="dock-label">${tab.label}</span>
      </button>`;
    });
    const postBtn = `<button class="dock-post" type="button" data-action="new-post" aria-label="New post" title="New post">${ico('plus')}</button>`;
    bar.innerHTML = `${html.slice(0, 2).join('')}${postBtn}${html.slice(2).join('')}`;
  }

  /* ============================================================
     Circles
     ============================================================ */
  function circleTileHTML(circle, i) {
    return `<button class="circ-tile" type="button" data-action="open-circle" data-id="${circle.id}" style="--i:${i}">
      <span class="circ-tile-pic" style="background-image:linear-gradient(160deg, rgba(42,10,21,.02), rgba(42,10,21,.42)), url('${circle.cover}')">${circle.online ? '<span class="online-dot"></span>' : ''}</span>
      <span class="circ-tile-name">${esc(circle.name)}</span>
    </button>`;
  }

  function circleLiveHTML(circle, i) {
    return `<button class="circ-live-card" type="button" data-action="open-circle" data-id="${circle.id}" style="--i:${i}">
      <img src="${circle.cover}" alt="" loading="lazy">
      <span class="circ-live-shade" aria-hidden="true"></span>
      <span class="circ-live-top">
        ${avatar(circle.initials, circle.grad, 'sm')}
        <span class="circ-live-who"><strong>${esc(circle.name)}</strong><span>${circle.members} members</span></span>
        <span class="circ-join-sm ${circle.joined ? 'joined' : ''}" data-action="toggle-circle" data-id="${circle.id}">${circle.joined ? 'Joined' : 'Join'}</span>
      </span>
      <span class="circ-live-title">${esc(circle.liveTitle)}</span>
      <span class="circ-live-meta">
        <span class="circ-live-badge"><i></i>LIVE</span>
        <span class="circ-live-dot">${circle.mins}m</span>
        <span class="circ-live-dot">${ico('eye')}${esc(circle.viewers)}</span>
        <span class="circ-live-faces">${avatar('AN', 'rose', 'xs')}${avatar('RI', 'wine', 'xs')}</span>
      </span>
    </button>`;
  }

  function circlePopularHTML(circle, i) {
    return `<button class="circ-pop-card" type="button" data-action="open-circle" data-id="${circle.id}" style="--i:${i}">
      <span class="circ-pop-pic"><img src="${circle.cover}" alt="" loading="lazy"><span class="circ-pop-tag">${esc(circle.tag)}</span></span>
      <span class="circ-pop-name">${esc(circle.name)}${circle.live ? '<i class="circ-live-mark" aria-label="Live now"></i>' : ''}</span>
      <span class="circ-pop-meta">${circle.members} members · ${circle.online} online</span>
    </button>`;
  }

  function circlesHTML() {
    const circles = state.circles;
    const mine = circles.filter((c) => c.joined);
    const live = circles.filter((c) => c.live);
    const popular = circles.slice().sort((a, b) => b.members - a.members).slice(0, 6);
    const unread = unreadAlerts();
    return `<section class="screen circles-page">
      ${mainTopbar(`<button class="icon-btn" type="button" data-route="#/alerts" aria-label="Open alerts">${ico('bell')}${unread ? `<span class="badge-num">${unread}</span>` : ''}</button>`)}
      <div class="page-head">
        <div><p class="eyebrow">Your campus, closer</p><h1 class="page-title">Circles</h1></div>
        <span class="live-chip">${live.length ? `<i></i>${live.length} live now` : `${ico('check')} All quiet`}</span>
      </div>
      <p class="page-sub screen-pad" style="margin-top:-6px;padding-bottom:2px">Join circles for your college, courses and campus life.</p>
      <div class="circ-sec-head"><h2 class="circ-sec-title">Your circles</h2><span class="circ-sec-count">${mine.length} joined</span></div>
      <div class="circ-row circ-tiles">
        ${mine.length ? mine.map(circleTileHTML).join('') : '<p class="circ-empty-note">Join a circle below to see it here.</p>'}
      </div>
      <div class="circ-sec-head"><h2 class="circ-sec-title">Circles on live</h2><span class="circ-sec-count">${live.length} live</span></div>
      <div class="circ-row circ-live-row">${live.map(circleLiveHTML).join('')}</div>
      <div class="circ-sec-head"><h2 class="circ-sec-title">Popular circles</h2></div>
      <div class="circ-row circ-pop-row">${popular.map(circlePopularHTML).join('')}</div>
    </section>`;
  }

  function circleDetailHTML(id) {
    const circle = state.circles.find((c) => c.id === id);
    if (!circle) {
      return `<section class="screen">
        <header class="topbar"><button class="icon-btn plain" type="button" data-action="back" data-fallback="#/circles" aria-label="Go back">${ico('chevron-left')}</button>${brandLockup()}<span></span></header>
        <div class="empty"><div class="empty-ico">${ico('users')}</div><h3>Circle not found</h3><p>This circle may have moved.</p><button class="btn btn-primary btn-sm" type="button" data-route="#/circles">Back to circles</button></div>
      </section>`;
    }
    const faces = [['AN', 'rose'], ['RI', 'wine'], ['IS', 'val'], ['TA', 'rose'], ['ME', 'sand']];
    const extra = Math.max(0, circle.members - faces.length);
    return `<section class="screen circle-page">
      <div class="circ-cover">
        <img src="${circle.cover}" alt="">
        <span class="circ-cover-shade" aria-hidden="true"></span>
        <div class="circ-cover-top">
          <button class="icon-btn" type="button" data-action="back" data-fallback="#/circles" aria-label="Back to circles">${ico('chevron-left')}</button>
          <button class="icon-btn" type="button" data-action="share-circle" data-id="${circle.id}" aria-label="Share circle">${ico('share')}</button>
        </div>
        ${circle.live ? `<span class="circ-live-badge cover"><i></i>LIVE · ${circle.mins}m</span>` : ''}
      </div>
      <div class="circ-detail-body">
        <div class="circ-detail-top">
          <span class="circ-detail-ava av-${circle.grad}">${esc(circle.initials)}</span>
          <button class="btn btn-sm circ-join-btn ${circle.joined ? 'btn-soft' : 'btn-primary'}" type="button" data-action="toggle-circle" data-id="${circle.id}">${circle.joined ? `${ico('check')} Joined` : `${ico('plus')} Join circle`}</button>
        </div>
        <h1 class="circ-detail-name">${esc(circle.name)} ${verified()}</h1>
        <p class="circ-detail-meta">${circle.members} members · ${circle.online} online · ${esc(circle.tag)}</p>
        <p class="circ-detail-desc">${esc(circle.desc)}</p>
        <div class="stat-grid">
          <div class="stat-card">${ico('users')}<strong>${circle.members}</strong><span>Members</span></div>
          <div class="stat-card">${ico('eye')}<strong>${circle.online}</strong><span>Online now</span></div>
          <div class="stat-card">${ico('sparkles')}<strong>${circle.posts.length}</strong><span>New posts</span></div>
        </div>
        <div class="circ-members">
          <span class="circ-members-label">Members here</span>
          <div class="circ-members-row">${faces.map(([initials, grad]) => avatar(initials, grad, 'md')).join('')}<span class="circ-members-more">+${extra}</span></div>
        </div>
      </div>
      <div class="circ-feed-head"><h2 class="circ-sec-title">Recent in this circle</h2></div>
      <div class="feed">
        ${circle.posts.map((post, i) => `<article class="circ-post" style="--i:${i}">
          <header class="post-head">
            ${avatar(post.initials, post.grad, 'md')}
            <div class="post-who">
              <div class="name-row"><strong>${esc(post.author)}</strong>${verified()}<span class="sep">·</span><span class="college">${esc(circle.name)}</span></div>
              <div class="meta-row">${ico('clock')}<span>${esc(post.time)} ago</span></div>
            </div>
          </header>
          <p class="post-text">${esc(post.text)}</p>
          <footer class="post-actions">
            <span class="act static">${ico('heart')}<span>${post.likes}</span></span>
            <span class="circ-post-tag">${esc(circle.tag)}</span>
          </footer>
        </article>`).join('')}
      </div>
    </section>`;
  }

  /* ============================================================
     Home
     ============================================================ */
  function storyHTML(circle, i, showLive) {
    return `<button class="story ${showLive ? 'live' : ''}" type="button" data-action="open-circle" data-id="${circle.id}" style="--i:${i}" aria-label="${esc(circle.name)}${showLive ? ', live now' : ''}">
      <span class="story-ring">
        <span class="story-pic" style="background-image:url('${circle.cover}')"></span>
        ${showLive ? '<span class="story-live">Live</span>' : ''}
      </span>
      <span class="story-name">${esc(circle.name.split(' ')[0])}</span>
    </button>`;
  }

  function postSrc(post) { return post.media || post.img || ''; }
  function feedMediaHTML(post) {
    if (post.kind === 'video') {
      return `<video src="${post.media}" muted loop playsinline autoplay preload="metadata"></video><span class="feed-kind">${ico('video')}Video</span>`;
    }
    return `<img src="${postSrc(post)}" alt="${esc(post.alt || 'Post photo')}" draggable="false">`;
  }

  function feedCardHTML(post, i) {
    const liked = state.liked.has(post.id);
    const cc = commentCount(post.id);
    const tags = (post.tags || []).map((tag) => `<span>${esc(tag)}</span>`).join(' ');
    return `<article class="feed-card" data-id="${post.id}" style="--i:${i}">
      <div class="feed-media">
        ${feedMediaHTML(post)}
        <span class="feed-shade" aria-hidden="true"></span>
        <header class="feed-top">
          <span class="feed-chip">
            ${avatar(post.initials, post.grad, 'sm')}
            <span class="feed-who">
              <span class="feed-name">${esc(post.author)} ${verified()}</span>
              <span class="feed-handle">@${esc(post.handle || post.author.toLowerCase())}</span>
            </span>
          </span>
          <button class="feed-more" type="button" data-action="open-post-menu" data-id="${post.id}" aria-label="Post options">${ico('more')}</button>
        </header>
        <div class="feed-overlay">
          <div class="feed-actions">
            <button class="feed-act ${liked ? 'liked' : ''}" type="button" data-action="like" data-id="${post.id}" aria-pressed="${liked}" aria-label="Like post">${ico('heart')}<span>${post.likes + (liked ? 1 : 0)}</span></button>
            <button class="feed-act" type="button" data-action="comments" data-id="${post.id}" aria-label="Open comments">${ico('chat')}<span>${cc}</span></button>
            <button class="feed-act" type="button" data-action="share" data-id="${post.id}" aria-label="Share post">${ico('send')}<span>${post.shares || 0}</span></button>
            <span class="feed-place">${ico('map-pin')}${esc(post.college)}</span>
          </div>
          <p class="feed-caption">${esc(post.text)}${tags ? ` ${tags}` : ''}</p>
        </div>
      </div>
    </article>`;
  }

  function homeHTML() {
    const unread = unreadAlerts();
    const stories = state.circles.filter((circle) => circle.joined || circle.live);
    const feed = state.posts.filter((post) => post.media || post.img);
    let liveShown = false;
    const storiesHTML = stories.map((circle, i) => {
      const showLive = circle.live && !liveShown;
      if (showLive) liveShown = true;
      return storyHTML(circle, i, showLive);
    }).join('');
    return `<section class="screen feed-home">
      ${mainTopbar(`<button class="icon-btn" type="button" data-action="open-ask" aria-label="Ask Skep">${ico('sparkles')}</button><button class="icon-btn" type="button" data-route="#/alerts" aria-label="Open alerts">${ico('bell')}${unread ? `<span class="badge-num">${unread}</span>` : ''}</button>`)}
      <div class="stories" aria-label="Your circles">${storiesHTML}</div>
      <div class="home-feed">${feed.map(feedCardHTML).join('')}</div>
    </section>`;
  }

  /* ============================================================
     Posts
     ============================================================ */
  function postHTML(post, i = 0) {
    const liked = state.liked.has(post.id);
    const cc = commentCount(post.id);
    const tag = CAT_TAG[post.cat] || 'Post';
    let media = '';
    if (post.media || post.img) {
      let badge = '';
      if (post.cat === 'sale' && post.price) badge = `<span class="media-tag">₹${INK_FORMAT.format(post.price)}</span>`;
      const inner = post.kind === 'video'
        ? `<video src="${post.media}" controls playsinline preload="metadata"></video>`
        : `<img src="${postSrc(post)}" alt="${esc(post.alt || 'Post image')}">`;
      media = `<div class="post-media">${inner}${badge}</div>`;
    }
    return `<article class="post-card" style="--i:${i}">
      <header class="post-head">
        ${avatar(post.initials, post.grad, 'md')}
        <div class="post-who">
          <div class="name-row"><strong>${esc(post.author)}</strong>${verified()}<span class="sep">·</span><span class="college">${esc(post.college)}</span></div>
          <div class="meta-row">${ico('clock')}<span>${esc(post.time)} ago</span>${post.dist ? `<span>·</span>${ico('map-pin')}<span>${esc(post.dist)}</span>` : ''}</div>
        </div>
        <span class="cat-tag ${post.cat}">${tag}</span>
      </header>
      <p class="post-text">${esc(post.text)}</p>
      ${media}
      <footer class="post-actions">
        <button class="act ${liked ? 'liked' : ''}" type="button" data-action="like" data-id="${post.id}" aria-pressed="${liked}" aria-label="Like post">${ico('heart')}<span>${post.likes + (liked ? 1 : 0)}</span></button>
        <button class="act" type="button" data-action="comments" data-id="${post.id}" aria-label="Open comments">${ico('chat')}<span>${cc}</span></button>
        <button class="act" type="button" data-action="share" data-id="${post.id}" aria-label="Share post">${ico('send')}<span>Share</span></button>
        <span class="views-pill">${ico('eye')}${post.views}</span>
      </footer>
    </article>`;
  }

  /* ============================================================
     Alerts
     ============================================================ */
  function alertsHTML() {
    const unread = unreadAlerts();
    return `<section class="screen">
      ${mainTopbar()}
      <div class="page-head">
        <div><p class="eyebrow">Never miss a thing</p><h1 class="page-title">Alerts</h1></div>
        <button class="text-btn" type="button" data-action="mark-all-read" ${unread ? '' : 'disabled'}>${unread ? 'Mark all read' : 'All caught up'}</button>
      </div>
      <p class="page-sub screen-pad" style="margin-top:-6px;padding-bottom:13px">Likes, replies and campus news.</p>
      <div class="alerts-wrap">
        ${ALERT_GROUPS.map((group) => `<div>
          <p class="group-label">${group.label}</p>
          <div class="alert-list">
            ${group.items.map((a, i) => {
              const read = state.alertsRead.has(a.id);
              return `<button class="alert-item ${read ? '' : 'unread'}" type="button" data-action="read-alert" data-id="${a.id}" data-route="${a.route}" style="--i:${i}">
                <span class="alert-ico ${a.tone ? `tone-${a.tone}` : ''}">${ico(a.icon)}</span>
                <span class="alert-copy">
                  <span class="alert-title">${esc(a.title)}${read ? '' : '<span class="unread-dot" aria-label="Unread"></span>'}</span>
                  <span class="alert-body">${esc(a.body)}</span>
                </span>
                <span class="alert-time">${esc(a.time)}</span>
              </button>`;
            }).join('')}
          </div>
        </div>`).join('')}
        <div class="caught-up">${ico('check')} You’re all caught up</div>
      </div>
    </section>`;
  }

  function markAllRead() {
    ALERT_GROUPS.forEach((group) => group.items.forEach((a) => state.alertsRead.add(a.id)));
    render(true);
    showToast('All caught up', 'check');
  }

  /* ============================================================
     Chats
     ============================================================ */
  function chatAvatar(chat, size = 'lg', opts = {}) {
    const pet = petForChat(chat);
    if (pet) {
      return `<span class="chat-pet">${petHTML(pet.pet, pet.palette, size === 'lg' ? 'md' : 'sm')}${opts.online ? '<span class="online-dot"></span>' : ''}</span>`;
    }
    return avatar(chat.initials, chat.grad, size, opts);
  }

  function chatRowHTML(chat, i) {
    const last = chat.messages[chat.messages.length - 1];
    const pet = petForChat(chat);
    const preview = `${last.me ? 'You: ' : ''}${last.text}`;
    return `<button class="chat-row" type="button" data-action="open-chat" data-id="${chat.id}" style="--i:${i}">
      <span class="chat-ava">${chatAvatar(chat, 'lg', { online: chat.online })}</span>
      <span class="chat-copy">
        <span class="chat-name">${esc(chat.name)}${chat.verified ? verified() : ''}${pet ? `<span class="chat-pet-chip">${ico('smile')}${esc(pet.name)}</span>` : ''}</span>
        <span class="chat-preview">${esc(preview)}</span>
      </span>
      <span class="chat-side">
        <span class="chat-time">${esc(chat.time)}</span>
        ${chat.unread ? `<span class="unread-badge">${chat.unread}</span>` : '<span class="chat-cat-dot"></span>'}
      </span>
    </button>`;
  }

  function chatListHTML() {
    const list = filteredChats();
    if (!list.length) {
      return `<div class="empty">
        <div class="empty-ico">${ico('chat')}</div>
        <h3>No chats found</h3>
        <p>Try another filter or a different search.</p>
        <button class="btn btn-soft btn-sm" type="button" data-action="reset-chats">Show all chats</button>
      </div>`;
    }
    return list.map((chat, i) => chatRowHTML(chat, i)).join('');
  }

  function chatsHTML() {
    const unread = unreadChats();
    return `<section class="screen">
      ${mainTopbar()}
      <div class="page-head">
        <div><p class="eyebrow">Talk to your campus</p><h1 class="page-title">Her Chat</h1></div>
        <span class="live-chip">${unread ? `<i></i>${unread} unread` : `${ico('check')} All read`}</span>
      </div>
      <p class="page-sub screen-pad" style="margin-top:-6px;padding-bottom:12px">Private chats, your pet and campus rooms.</p>
      ${herPetBannerHTML()}
      ${companionsStripHTML()}
      <p class="group-label" style="padding:14px 20px 6px">Campus messages</p>
      <div class="search-box">
        ${ico('search')}
        <input id="chatSearch" type="text" role="searchbox" placeholder="Search chats" value="${esc(state.chatQuery)}" autocomplete="off" aria-label="Search chats">
      </div>
      <div class="chips" id="chatChips">
        ${CHAT_FILTERS.map((f) => `<button class="chip ${state.chatFilter === f.key ? 'active' : ''}" type="button" data-action="chat-chip" data-cat="${f.key}">${f.label}</button>`).join('')}
      </div>
      <div class="chat-list" id="chatList">${chatListHTML()}</div>
    </section>`;
  }

  function refreshChatList() {
    const list = $('#chatList');
    if (!list) return;
    list.innerHTML = chatListHTML();
  }

  function bubbleHTML(chat, msg, showSender = false) {
    const isMe = !!msg.me;
    const friendPet = chat.kind === 'group' ? null : petForChat(chat);
    const mine = myPet();
    let ava = '';
    if (isMe) {
      if (mine) ava = `<span class="bubble-pet">${petHTML(mine.pet, mine.palette, 'xs', msg.fresh ? 'pet-walk-once' : '')}</span>`;
    } else if (chat.kind === 'group') {
      ava = avatar(msg.initials || chat.initials, msg.grad || chat.grad, 'xs');
    } else if (friendPet) {
      ava = `<span class="bubble-pet">${petHTML(friendPet.pet, friendPet.palette, 'xs', msg.fresh ? 'pet-hop-once' : '')}</span>`;
    } else {
      ava = avatar(msg.initials || chat.initials, msg.grad || chat.grad, 'xs');
    }
    return `<div class="bubble-row ${isMe ? 'me' : ''}">
      ${ava}
      <div class="bubble-wrap">
        ${showSender ? `<span class="bubble-sender">${esc(msg.sender || chat.name)}</span>` : ''}
        <div class="bubble">${esc(msg.text)}</div>
        <span class="bubble-meta">${esc(msg.time)}</span>
      </div>
    </div>`;
  }

  function typingHTML(chat) {
    const pet = chat.kind === 'group' ? null : petForChat(chat);
    const ava = pet
      ? `<span class="bubble-pet">${petHTML(pet.pet, pet.palette, 'xs', `pm-${petMotionOf(pet)}`)}</span>`
      : avatar(chat.initials, chat.grad, 'xs');
    const note = pet ? `<span class="typing-pet-note">${esc(chat.name)} is typing…</span>` : '';
    return `<div class="bubble-row" id="typingRow">${ava}<div class="bubble-wrap">${note}<div class="bubble typing-bubble"><i></i><i></i><i></i></div></div></div>`;
  }

  function dmWalkHTML(pet, label) {
    return `<div class="dm-walk" id="dmWalk" aria-hidden="true">
      <span class="dm-walk-label">${esc(label)}</span>
      <span class="dm-walk-track"><span class="dm-walk-pet">${petHTML(pet.pet, pet.palette, 'md', `pm-${petMotionOf(pet)}`)}</span></span>
    </div>`;
  }

  /* HER PETS: my pet sits on a small shelf above the message box.
     It idles, then moves with its saved typing motion while I type. */
  let chatTypingTimer = null;
  let chatMotionAnim = null;
  let chatBackAnim = null;
  let chatTypingOn = false;
  let herPreviewAnim = null;

  function petShelfHTML(chat) {
    const mine = myPet();
    if (!mine || chat.kind === 'group') return '';
    return `<div class="pet-shelf" id="petShelf" style="${petStyle(mine.palette)}">
      <span class="pet-shelf-track" aria-hidden="true"></span>
      <span class="pet-shelf-pet" id="petShelfPet" data-motion="${petMotionOf(mine)}">${petHTML(mine.pet, mine.palette, 'md')}</span>
      <span class="pet-shelf-copy">
        <span class="pet-shelf-line"><strong>${esc(mine.name)}</strong><span class="pet-shelf-tag">Her Pet</span></span>
        <span class="pet-shelf-status" id="petShelfStatus">sitting with you</span>
      </span>
    </div>`;
  }

  function setChatPetTyping(on) {
    if (on === chatTypingOn) return;
    const shelf = $('#petShelf');
    const pet = $('#petShelfPet');
    if (!shelf || !pet) { chatTypingOn = false; return; }
    chatTypingOn = on;
    shelf.classList.toggle('is-typing', on);
    const motion = petMotionOf({ motion: pet.dataset.motion });
    const status = $('#petShelfStatus');
    if (status) status.textContent = on ? `${PET_MOTION_LINES[motion] || PET_MOTION_LINES.walk}…` : 'sitting with you';
    const move = pet.querySelector('.pet-move');
    if (!move || reduceMotion) return;
    const current = chatMotionAnim ? getComputedStyle(move).transform : 'none';
    if (chatMotionAnim) { chatMotionAnim.cancel(); chatMotionAnim = null; }
    if (on) {
      if (chatBackAnim) { chatBackAnim.cancel(); chatBackAnim = null; }
      chatMotionAnim = move.animate(MOTION_FRAMES[motion] || MOTION_FRAMES.walk, { duration: MOTION_MS[motion] || 2200, iterations: Infinity, easing: 'ease-in-out' });
    } else if (current && current !== 'none') {
      // Ease from the current pose back to rest, then stay idle. No sudden jump.
      chatBackAnim = move.animate([{ transform: current }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22,.9,.3,1)' });
      const back = chatBackAnim;
      back.onfinish = () => { if (chatBackAnim === back) chatBackAnim = null; if (!chatTypingOn && move.isConnected) move.style.transform = ''; };
    }
  }

  function stopChatPetTyping() {
    clearTimeout(chatTypingTimer);
    chatTypingTimer = null;
    setChatPetTyping(false);
  }

  function handleChatTyping(input) {
    if (input.value.trim()) {
      setChatPetTyping(true);
      clearTimeout(chatTypingTimer);
      chatTypingTimer = setTimeout(() => { setChatPetTyping(false); }, 1600);
    } else {
      stopChatPetTyping();
    }
  }

  function chatHTML(id) {
    const chat = state.chats.find((c) => c.id === id);
    if (!chat) {
      return `<section class="screen">
        <header class="topbar"><button class="icon-btn plain" type="button" data-action="back" data-fallback="#/chats" aria-label="Go back">${ico('chevron-left')}</button>${brandLockup()}<span></span></header>
        <div class="empty"><div class="empty-ico">${ico('chat')}</div><h3>Chat not found</h3><p>This conversation may have moved.</p><button class="btn btn-primary btn-sm" type="button" data-route="#/chats">Back to chats</button></div>
      </section>`;
    }
    chat.unread = 0;
    const bubbles = chat.messages.map((msg, idx) => {
      const prev = chat.messages[idx - 1];
      const showSender = chat.kind === 'group' && !msg.me && (!prev || prev.me || prev.sender !== msg.sender);
      return bubbleHTML(chat, msg, showSender);
    }).join('');
    return `<section class="screen chat-screen">
      <header class="chat-head">
        <button class="icon-btn plain" type="button" data-action="back" data-fallback="#/chats" aria-label="Go back">${ico('chevron-left')}</button>
        ${chatAvatar(chat, 'md', { online: chat.online })}
        <div class="topbar-title"><div><strong>${esc(chat.name)}${chat.verified ? verified() : ''}</strong><span>${esc(chat.sub)}</span></div></div>
        <span class="chat-lock" title="Verified students only" aria-label="Verified students only">${ico('lock')}</span>
      </header>
      <div class="chat-thread" id="chatThread">
        <span class="chat-day">Today</span>
        ${bubbles}
      </div>
      <div class="chat-footer">
        ${petShelfHTML(chat)}
        <form class="chat-composer" id="chatForm" data-chat="${chat.id}" autocomplete="off">
          <button class="emoji-btn" type="button" data-action="quick-emoji" aria-label="Add a smile">${ico('smile')}</button>
          <div class="composer">
            <input id="chatInput" type="text" placeholder="Message ${esc(chat.name.split(' ')[0])}..." autocomplete="off" aria-label="Message">
            <button class="composer-btn primary" type="submit" aria-label="Send message">${ico('arrow-up')}</button>
          </div>
        </form>
      </div>
    </section>`;
  }

  function sendChat(form) {
    const chat = state.chats.find((c) => c.id === form.dataset.chat);
    const input = $('#chatInput', form);
    if (!chat || !input) return;
    const text = input.value.trim();
    if (!text) return;
    const msg = { me: true, text, time: nowTime(), fresh: true };
    chat.messages.push(msg);
    chat.time = 'now';
    input.value = '';
    stopChatPetTyping();
    const thread = $('#chatThread');
    if (thread) {
      thread.insertAdjacentHTML('beforeend', bubbleHTML(chat, msg, false));
      thread.insertAdjacentHTML('beforeend', typingHTML(chat));
      scrollToBottom(true);
    }
    input.focus({ preventScroll: true });
    const chatId = chat.id;
    const friendPet = chat.kind === 'group' ? null : petForChat(chat);
    setTimeout(() => {
      const current = state.chats.find((c) => c.id === chatId);
      if (!current) return;
      const list = REPLIES[chatId] || ['Sounds good!'];
      const idx = (current.replyIndex || 0) % list.length;
      current.replyIndex = (current.replyIndex || 0) + 1;
      const typing = $('#typingRow');
      if (typing) typing.remove();
      const onThisChat = getRoute().name === 'chat' && getRoute().id === chatId;
      const deliver = () => {
        const reply = { me: false, text: list[idx], time: nowTime(), fresh: true };
        if (current.kind === 'group') {
          const as = current.replyAs || { sender: current.name, initials: current.initials, grad: current.grad };
          reply.sender = as.sender;
          reply.initials = as.initials;
          reply.grad = as.grad;
        } else {
          reply.initials = current.initials;
          reply.grad = current.grad;
        }
        current.messages.push(reply);
        current.time = 'now';
        if (onThisChat) {
          const walk = $('#dmWalk');
          if (walk) walk.remove();
          const t = $('#chatThread');
          if (t) {
            t.insertAdjacentHTML('beforeend', bubbleHTML(current, reply, current.kind === 'group'));
            scrollToBottom(true);
          }
        } else {
          current.unread = (current.unread || 0) + 1;
        }
      };
      if (friendPet && onThisChat) {
        const cross = PET_CROSS_LINES[petMotionOf(friendPet)] || 'walks in';
        const t = $('#chatThread');
        if (t) {
          t.insertAdjacentHTML('beforeend', dmWalkHTML(friendPet, `${current.name} sent a message · ${friendPet.name} ${cross}`));
          scrollToBottom(true);
        }
        setTimeout(deliver, 1150);
      } else {
        deliver();
      }
    }, 1150);
  }

  /* ============================================================
     Profile
     ============================================================ */
  function profilePetCardHTML() {
    const mine = myPet();
    if (!mine) {
      return `<div class="prof-pet prof-pet-empty">
        <span class="prof-pet-empty-ico">${ico('sparkles')}</span>
        <span class="prof-pet-copy"><strong>No pet yet</strong><span>Create a small companion that lives in your chats and on your profile.</span></span>
        <button class="prof-pet-btn" type="button" data-action="open-create-companion">${ico('plus')} Create</button>
      </div>`;
    }
    const hidden = mine.visible === false;
    return `<div class="prof-pet ${hidden ? 'is-hidden' : ''}" style="${petStyle(mine.palette)}">
      <div class="prof-pet-top">
        <span class="prof-pet-ava">${petHTML(mine.pet, mine.palette, 'md')}</span>
        <span class="prof-pet-copy">
          <span class="prof-pet-name">${esc(mine.name)}<span class="prof-pet-tag">Her Pet</span></span>
          <span class="prof-pet-sub">${esc(petLabel(mine.pet))} · ${esc(petMotionLabel(mine))} in chat</span>
        </span>
        <button class="prof-pet-edit" type="button" data-action="open-edit-companion" aria-label="Edit ${esc(mine.name)}">${ico('edit')}</button>
      </div>
      <button class="prof-pet-vis" type="button" data-action="toggle-pet-visible" aria-pressed="${!hidden}">
        <span>${hidden ? 'Pet is hidden from visitors' : 'Pet is shown on your profile'}</span>
        <span class="switch ${hidden ? '' : 'on'}" aria-hidden="true"></span>
      </button>
    </div>`;
  }

  function profileHTML() {
    const name = displayName();
    const mine = state.posts.filter((post) => post.mine && (post.media || post.img));
    const bio = state.profile.bio || PROFILE_SEED.bio;
    return `<section class="screen prof-screen">
      <div class="prof-hero">
        <img class="prof-cover-img" src="assets/profile-cover.jpg" alt="" draggable="false">
        <span class="prof-hero-shade" aria-hidden="true"></span>
        <div class="prof-top">
          <button class="prof-round" type="button" data-action="back" data-fallback="#/home" aria-label="Close profile">${ico('x')}</button>
          <button class="prof-round" type="button" data-action="open-profile-menu" aria-label="Profile options">${ico('more')}</button>
        </div>
        <div class="prof-hero-body">
          <h1 class="prof-name">${esc(name)}</h1>
          <p class="prof-handle">${esc(handleOf())} ${verified()}</p>
          <div class="prof-actions">
            <button class="prof-follow" type="button" data-action="open-edit-profile">Edit profile</button>
            <button class="prof-round prof-msg" type="button" data-route="#/companions" aria-label="Your companions">${ico('users')}</button>
          </div>
          <div class="prof-stats">
            <button type="button" data-action="profile-toast" data-text="Following list is private on Skep"><strong>252</strong><span>Following</span></button>
            <button type="button" data-action="profile-toast" data-text="24K students follow ${esc(name)}"><strong>24K</strong><span>Followers</span></button>
            <button type="button" data-action="profile-toast" data-text="${mine.length} creations on your profile"><strong>732</strong><span>Creations</span></button>
          </div>
          <p class="prof-bio-card">${esc(bio)}</p>
        </div>
      </div>

      <div class="prof-section-head">
        <h2 class="circ-sec-title">Her Pet</h2>
        <span class="circ-sec-count">${myPet() && myPet().visible === false ? 'Hidden' : 'On profile'}</span>
      </div>
      ${profilePetCardHTML()}

      <div class="prof-verified-card">
        <span class="prof-verified-ico">${ico('shield')}</span>
        <div><strong>Verified student · Miranda House</strong><span>Economics ’27 · Trust score 166</span></div>
        ${verified()}
      </div>

      <div class="prof-grid-head">
        <h2 class="circ-sec-title">Creations</h2>
        <span class="circ-sec-count">${mine.length} posts</span>
      </div>
      <div class="prof-grid">
        ${mine.map((post, i) => `<button class="prof-tile" type="button" data-action="comments" data-id="${post.id}" style="--i:${i}" aria-label="Open post by ${esc(post.author)}">
          ${post.kind === 'video'
            ? `<video src="${post.media}" muted playsinline preload="metadata"></video><span class="prof-tile-play">${ico('play')}</span>`
            : `<img src="${postSrc(post)}" alt="${esc(post.alt || 'Creation')}" loading="lazy">`}
          <span class="prof-tile-like">${ico('heart')}${post.likes + (state.liked.has(post.id) ? 1 : 0)}</span>
        </button>`).join('')}
      </div>
    </section>`;
  }

  /* ============================================================
     Companions
     ============================================================ */
  function herPetBannerHTML() {
    const mine = myPet();
    if (!mine) {
      return `<button class="herpet-banner herpet-banner-empty" type="button" data-action="open-create-companion">
        <span class="herpet-banner-plus">${ico('plus')}</span>
        <span class="herpet-banner-copy"><span class="herpet-eyebrow">Her Pets</span><strong>Create your pet</strong><span>Pick a character, name it and choose how it moves while you type.</span></span>
        ${ico('chevron-right')}
      </button>`;
    }
    const hidden = mine.visible === false;
    return `<div class="herpet-banner" style="${petStyle(mine.palette)}">
      <button class="herpet-banner-main" type="button" data-route="#/companions" aria-label="Open Her Pets">
        <span class="herpet-banner-pet">${petHTML(mine.pet, mine.palette, 'md')}</span>
        <span class="herpet-banner-copy">
          <span class="herpet-eyebrow">Her Pets</span>
          <strong>${esc(mine.name)} <i>·</i> ${esc(petLabel(mine.pet))}</strong>
          <span>${hidden ? 'Hidden on your profile' : 'On your profile'} · ${esc(petMotionLabel(mine))} while you type</span>
        </span>
      </button>
      <button class="herpet-edit" type="button" data-action="open-edit-companion" aria-label="Edit ${esc(mine.name)}">${ico('edit')}</button>
    </div>`;
  }

  function companionsStripHTML() {
    const friends = state.companions.filter((c) => c.owner !== 'me');
    return `<div class="dm-comp-head"><h2 class="circ-sec-title">Pets on campus</h2><button class="text-btn" type="button" data-route="#/companions">Her Pets</button></div>
      <div class="dm-comp-row">
        ${friends.map((c, i) => `<button class="dm-comp" type="button" data-action="pet-open" data-id="${c.id}" style="--i:${i};${petStyle(c.palette)}">
          <span class="dm-comp-blob">${petHTML(c.pet, c.palette, 'md')}</span>
          <span class="dm-comp-name">${esc(c.name)}</span>
          <span class="dm-comp-role">With ${esc(c.owner)}</span>
        </button>`).join('')}
      </div>`;
  }

  function companionCardHTML(companion, i) {
    const p = COMPANION_PALETTES[companion.palette] || COMPANION_PALETTES.mint;
    const mine = companion.owner === 'me';
    return `<article class="comp-card" style="--i:${i};--comp-a:${p.a};--comp-b:${p.b};--comp-c:${p.c};--comp-glow:${p.glow}">
      <div class="comp-card-top">
        <span class="comp-added">${esc(companion.added || 'new')}</span>
        <button class="comp-more" type="button" data-action="open-companion-menu" data-id="${companion.id}" aria-label="Options for ${esc(companion.name)}">${ico('more')}</button>
      </div>
      <button class="comp-card-main" type="button" data-action="pet-open" data-id="${companion.id}" aria-label="${mine ? 'Play with' : 'Open chat with'} ${esc(companion.name)}">
        <span class="comp-card-blob">${petHTML(companion.pet, companion.palette, 'lg')}</span>
        <span class="comp-role-pill">${petLabel(companion.pet)}${mine ? '' : ` · ${esc(companion.owner)}’s`}</span>
        <span class="comp-name">${esc(companion.name)}</span>
      </button>
    </article>`;
  }

  function companionsHTML() {
    const mine = myPet();
    const friends = state.companions.filter((c) => c.owner !== 'me');
    const p = mine ? (COMPANION_PALETTES[mine.palette] || COMPANION_PALETTES.mint) : null;
    return `<section class="screen comp-page herpet-page">
      <header class="comp-top">
        <button class="icon-btn plain" type="button" data-action="back" data-fallback="#/chats" aria-label="Go back">${ico('chevron-left')}</button>
        <div class="comp-top-title"><h1>Her Pets</h1><span>One personal pet · not AI · lives in Her Chat</span></div>
        ${mine
          ? `<button class="comp-add-mini" type="button" data-action="open-edit-companion">${ico('edit')}<span>Edit pet</span></button>`
          : `<button class="comp-add-mini" type="button" data-action="open-create-companion">${ico('plus')}<span>Create pet</span></button>`}
      </header>
      ${mine ? `<div class="herpet-spotlight" style="${petStyle(mine.palette)}">
        <span class="herpet-spot-glow" aria-hidden="true"></span>
        <span class="herpet-role">Her Pet · ${esc(petLabel(mine.pet))} · ${esc(p.label)}</span>
        <span class="herpet-big">${petHTML(mine.pet, mine.palette, 'xl')}</span>
        <h2 class="herpet-name">${esc(mine.name)}</h2>
        <div class="herpet-facts">
          <span>${ico('sparkles')}${esc(petMotionLabel(mine))} while you type</span>
          <span>${mine.visible === false ? 'Hidden on your profile' : 'Shown on your profile'}</span>
        </div>
        <p class="herpet-hint">${esc(mine.name)} sits in Her Chat and moves while you type. You can change the pet, name, colour or motion at any time.</p>
        <div class="herpet-actions">
          <button class="herpet-btn primary" type="button" data-action="open-edit-companion">${ico('edit')} Edit my pet</button>
          <button class="herpet-btn" type="button" data-action="companion-open" data-id="${mine.id}">${ico('play')} Play</button>
        </div>
        <button class="herpet-vis ${mine.visible === false ? '' : 'on'}" type="button" data-action="toggle-pet-visible" aria-pressed="${mine.visible !== false}">
          <span><strong>Show on my profile</strong><span>${mine.visible === false ? 'Visitors cannot see your pet now.' : 'Your pet sits near your profile intro.'}</span></span>
          <span class="switch ${mine.visible === false ? '' : 'on'}" aria-hidden="true"></span>
        </button>
      </div>` : `<button class="herpet-create" type="button" data-action="open-create-companion">
        <span class="herpet-create-ico">${ico('plus')}</span>
        <strong>Create your pet</strong>
        <span>Pick a character, give it a name and colour, and choose how it moves while you type.</span>
      </button>`}
      <div class="comp-sec-head"><h2 class="circ-sec-title">Friends’ pets</h2><span class="circ-sec-count">${friends.length} on campus</span></div>
      <div class="comp-grid">
        ${friends.map(companionCardHTML).join('')}
      </div>
    </section>`;
  }

  function openHerPetEditor() {
    const mine = myPet();
    state.companionDraft = mine
      ? { id: mine.id, name: mine.name, pet: mine.pet, palette: mine.palette, motion: petMotionOf(mine), visible: mine.visible !== false }
      : { id: '', name: '', pet: 'dog', palette: 'mint', motion: 'walk', visible: true };
    go('#/create-companion');
  }

  function previewHerPetMotion() {
    const stage = $('#herPetPreview');
    if (!stage) return;
    if (herPreviewAnim) { try { herPreviewAnim.cancel(); } catch (err) { /* already gone */ } herPreviewAnim = null; }
    if (reduceMotion) return;
    const motion = petMotionOf({ motion: state.companionDraft.motion });
    const move = stage.querySelector('.pet-move');
    if (!move) return;
    herPreviewAnim = move.animate(MOTION_FRAMES[motion] || MOTION_FRAMES.walk, { duration: MOTION_MS[motion] || 2200, iterations: Infinity, easing: 'ease-in-out' });
  }

  function createCompanionHTML() {
    const d = state.companionDraft;
    const p = COMPANION_PALETTES[d.palette] || COMPANION_PALETTES.mint;
    const editing = Boolean(d.id && myPet());
    const safeName = d.name.trim();
    const shown = d.visible !== false;
    return `<section class="screen comp-create herpet-editor" style="--comp-a:${p.a};--comp-b:${p.b};--comp-c:${p.c};--comp-glow:${p.glow}">
      <header class="comp-create-head">
        <button class="cb-round" type="button" data-action="back" data-fallback="${editing ? '#/companions' : '#/chats'}" aria-label="Go back">${ico('chevron-left')}</button>
        <div><h1>${editing ? 'Edit your pet' : 'Create your pet'}</h1><span>Your pet lives in Her Chat. It is a pet, not AI.</span></div>
      </header>
      <div class="comp-create-stage herpet-stage">
        <span class="comp-create-glow" aria-hidden="true"></span>
        <span class="herpet-stage-pet" id="herPetPreview" data-motion="${d.motion}">${petHTML(d.pet, d.palette, 'xl', 'comp-preview-blob')}</span>
        <span class="herpet-stage-name" id="herPetStageName">${safeName ? esc(safeName) : 'Your pet'}</span>
        <span class="herpet-stage-note" id="herPetStageNote">${ico('play')}${esc(petMotionLabel({ motion: d.motion }))} preview · tap a motion to change</span>
      </div>
      <form class="comp-create-form" id="companionCreateForm" autocomplete="off">
        <div class="comp-pick">
          <span class="comp-pick-label">1 · Character</span>
          <div class="comp-pets">
            ${PET_TYPES.map((t) => `<button class="comp-pet-tab ${d.pet === t.key ? 'active' : ''}" type="button" data-action="draft-pet" data-value="${t.key}" aria-pressed="${d.pet === t.key}">${petHTML(t.key, d.palette, 'sm')}<span>${t.label}</span></button>`).join('')}
          </div>
        </div>
        <label class="comp-field"><span>2 · Name</span><input id="companionNameInput" type="text" maxlength="16" placeholder="e.g. Mochi" value="${esc(d.name)}" autocomplete="off"></label>
        <div class="comp-pick">
          <span class="comp-pick-label">3 · Colour</span>
          <div class="comp-chips">
            ${Object.entries(COMPANION_PALETTES).map(([key, val]) => `<button class="comp-color ${d.palette === key ? 'active' : ''}" type="button" data-action="draft-palette" data-value="${key}" aria-pressed="${d.palette === key}"><i style="background:linear-gradient(135deg, ${val.a}, ${val.b})"></i>${val.label}</button>`).join('')}
          </div>
        </div>
        <div class="comp-pick">
          <span class="comp-pick-label">4 · Typing motion</span>
          <div class="herpet-motions" role="group" aria-label="Typing motion">
            ${PET_MOTIONS.map((m) => `<button class="herpet-motion ${d.motion === m.key ? 'active' : ''}" type="button" data-action="draft-motion" data-value="${m.key}" aria-pressed="${d.motion === m.key}"><span class="herpet-motion-dot" aria-hidden="true"></span><strong>${m.label}</strong><span>${m.hint}</span></button>`).join('')}
          </div>
        </div>
        <button class="comp-dm-toggle ${shown ? 'on' : ''}" type="button" data-action="draft-visible" aria-pressed="${shown}">
          <span class="comp-dm-copy"><strong>Show on my profile</strong><span>${shown ? `${safeName ? esc(safeName) : 'Your pet'} sits near your profile intro.` : `${safeName ? esc(safeName) : 'Your pet'} stays hidden from visitors.`}</span></span>
          <span class="switch ${shown ? 'on' : ''}" aria-hidden="true"></span>
        </button>
        <div class="comp-create-foot">
          <button class="comp-create-btn" type="submit">${ico(editing ? 'check' : 'sparkles')} ${editing ? 'Save changes' : `Create ${safeName ? esc(safeName) : 'my pet'}`}</button>
        </div>
      </form>
    </section>`;
  }

  function petActionHTML(comp, msg) {
    const act = ['walk', 'munch', 'hop', 'wag', 'nap'].includes(msg.action) ? msg.action : 'hop';
    const stage = act === 'walk'
      ? `<span class="cb-action-track">${petHTML(comp.pet, comp.palette, 'md', 'pet-walk')}</span>`
      : `<span class="cb-action-pet">${petHTML(comp.pet, comp.palette, 'lg', `pet-${act}`)}</span>`;
    return `<div class="cb-action is-${act}">${stage}<span>${esc(msg.text)}</span></div>`;
  }

  function cBubbleHTML(companion, msg) {
    if (msg.action) return petActionHTML(companion, msg);
    if (msg.me) {
      return `<div class="cb-row me"><div class="cb-stack"><div class="cb-bubble">${esc(msg.text)}</div><span class="cb-time">${esc(msg.time || '')}</span></div></div>`;
    }
    return `<div class="cb-row"><span class="cb-ava">${petHTML(companion.pet, companion.palette, 'xs')}</span><div class="cb-stack"><div class="cb-bubble">${esc(msg.text)}</div><span class="cb-time">${esc(msg.time || '')}</span></div></div>`;
  }

  function cTypingHTML(companion) {
    return `<div class="cb-row" id="cTypingRow"><span class="cb-ava">${petHTML(companion.pet, companion.palette, 'xs', 'pet-walk')}</span><div class="cb-bubble cb-typing"><i></i><i></i><i></i></div></div>`;
  }

  function companionChatHTML(id) {
    const comp = aliveCompanion(id);
    if (!comp) {
      return `<section class="screen">
        <header class="topbar"><button class="icon-btn plain" type="button" data-action="back" data-fallback="#/companions" aria-label="Go back">${ico('chevron-left')}</button>${brandLockup()}<span></span></header>
        <div class="empty"><div class="empty-ico">${ico('smile')}</div><h3>Pet not found</h3><p>This pet is no longer in your DMs.</p><button class="btn btn-primary btn-sm" type="button" data-route="#/companions">Back to companions</button></div>
      </section>`;
    }
    const p = COMPANION_PALETTES[comp.palette] || COMPANION_PALETTES.mint;
    const mine = comp.owner === 'me';
    const ownerChat = comp.ownerChat || PET_OWNER_CHAT[comp.owner];
    return `<section class="screen cchat-screen" style="--comp-a:${p.a};--comp-b:${p.b};--comp-c:${p.c};--comp-glow:${p.glow}">
      <span class="cchat-atmo" aria-hidden="true"></span>
      <header class="cchat-head">
        <button class="cb-round" type="button" data-action="back" data-fallback="${mine ? '#/companions' : '#/chats'}" aria-label="Go back">${ico('chevron-left')}</button>
        <div class="cchat-title">
          <h1>${esc(comp.name)}</h1>
          <span class="cchat-role">${esc(petOwnerText(comp))}</span>
          <div class="cchat-traits"><span>${esc(petLabel(comp.pet))}</span><span>${mine ? 'Your pet' : `With ${esc(comp.owner)}`}</span><span>Not AI</span></div>
        </div>
        <button class="cb-round" type="button" data-action="open-companion-menu" data-id="${comp.id}" aria-label="Pet profile and options">${ico('more')}</button>
      </header>
      <div class="cchat-thread" id="companionThread">
        <span class="cchat-day">Today · ${esc(comp.name)} is a pet, not an AI</span>
        ${comp.messages.map((m) => cBubbleHTML(comp, m)).join('')}
      </div>
      <div class="cchat-quick" id="companionQuick">
        ${!mine && ownerChat ? `<button class="quick-owner" type="button" data-route="#/chat/${ownerChat}">${ico('chat')} Message ${esc(comp.owner)}</button>` : ''}
        ${PET_ACTION_ORDER.map((k) => `<button type="button" data-action="pet-do" data-do="${k}" data-id="${comp.id}">${PET_DOINGS[k].label}</button>`).join('')}
      </div>
      <form class="cchat-composer" id="companionForm" data-companion="${comp.id}" autocomplete="off">
        <button class="cb-round" type="button" data-action="companion-emoji" aria-label="Add a smile">${ico('smile')}</button>
        <div class="cchat-field">
          <input id="companionInput" type="text" placeholder="Say hi to ${esc(comp.name)}…" aria-label="Say hi to ${esc(comp.name)}" autocomplete="off">
          <button class="cchat-ico" type="button" data-action="companion-voice" aria-label="Voice note">${ico('mic')}</button>
          <button class="cchat-send" type="submit" aria-label="Send message">${ico('arrow-up')}</button>
        </div>
      </form>
    </section>`;
  }

  function petDo(compId, doing) {
    const comp = aliveCompanion(compId);
    if (!comp) return;
    const info = PET_DOINGS[doing] || PET_DOINGS.cuddle;
    const msg = { me: false, action: info.act, text: `${comp.name} ${info.verb}!`, time: now12() };
    comp.messages.push(msg);
    comp.preview = msg.text;
    comp.added = 'now';
    saveStored('skep:companions', state.companions);
    const thread = $('#companionThread');
    if (thread) {
      thread.insertAdjacentHTML('beforeend', cBubbleHTML(comp, msg));
      scrollToBottom(true);
    }
  }

  function sendCompanion(form) {
    const comp = aliveCompanion(form.dataset.companion);
    const input = $('#companionInput', form);
    if (!comp || !input) return;
    const text = input.value.trim();
    if (!text) { input.focus(); return; }
    const msg = { me: true, text, time: now12() };
    comp.messages.push(msg);
    comp.preview = text;
    comp.added = 'now';
    saveStored('skep:companions', state.companions);
    input.value = '';
    const thread = $('#companionThread');
    if (thread) {
      thread.insertAdjacentHTML('beforeend', cBubbleHTML(comp, msg));
      thread.insertAdjacentHTML('beforeend', cTypingHTML(comp));
      scrollToBottom(true);
    }
    input.focus({ preventScroll: true });
    const compId = comp.id;
    setTimeout(() => {
      const current = aliveCompanion(compId);
      if (!current) return;
      const typing = $('#cTypingRow');
      if (typing) typing.remove();
      const lower = text.toLowerCase();
      const doing = /walk|walkies|park/.test(lower) ? 'walk'
        : /feed|food|treat|biscuit|bone|eat|carrot/.test(lower) ? 'feed'
          : /play|ball|fetch|toy/.test(lower) ? 'play'
            : /good|love|cute|pat|cuddle|hug|\bpet\b/.test(lower) ? 'cuddle' : '';
      let reply;
      if (doing) {
        const info = PET_DOINGS[doing];
        reply = { me: false, action: info.act, text: `${current.name} ${info.verb}!`, time: now12() };
      } else {
        const list = PET_SOUNDS[current.pet] || PET_SOUNDS.dog;
        const idx = (current.replyIndex || 0) % list.length;
        current.replyIndex = (current.replyIndex || 0) + 1;
        reply = { me: false, action: 'hop', text: list[idx], time: now12() };
      }
      current.messages.push(reply);
      current.preview = reply.text;
      saveStored('skep:companions', state.companions);
      const route = getRoute();
      if (route.name === 'companion' && route.id === compId) {
        const t = $('#companionThread');
        if (t) { t.insertAdjacentHTML('beforeend', cBubbleHTML(current, reply)); scrollToBottom(true); }
      }
    }, 1100);
  }

  /* ============================================================
     New post (photo or video)
     ============================================================ */
  function newPostHTML() {
    const np = state.newPost;
    const hasMedia = Boolean(np.media);
    const cats = [
      { key: 'moment', label: 'Moment' }, { key: 'ask', label: 'Ask' }, { key: 'sale', label: 'For sale' },
      { key: 'event', label: 'Event' }, { key: 'ride', label: 'Ride' }, { key: 'room', label: 'Room' }
    ];
    return `<section class="screen np-screen">
      <header class="np-head">
        <button class="cb-round" type="button" data-action="back" data-fallback="#/home" aria-label="Go back">${ico('chevron-left')}</button>
        <div class="np-title"><h1>New post</h1><span>Share a photo or a video with your campus.</span></div>
        <button class="cb-round" type="button" data-action="back" data-fallback="#/home" aria-label="Close">${ico('x')}</button>
      </header>
      <div class="np-stage ${hasMedia ? 'has-media' : ''}">
        ${hasMedia
          ? `${np.kind === 'video'
              ? `<video class="np-preview" src="${np.media}" controls playsinline preload="metadata"></video>`
              : `<img class="np-preview" src="${np.media}" alt="Your photo preview">`}
            <button class="np-remove" type="button" data-action="np-clear" aria-label="Remove media">${ico('x')}</button>`
          : `<div class="np-empty">
              <span class="np-empty-ico">${ico('image')}</span>
              <strong>Add your photo or video</strong>
              <span>Pick a file from this device.</span>
              <div class="np-pick-row">
                <label class="np-pick">${ico('image')}<span>Photo</span><input id="npPhoto" type="file" accept="image/*"></label>
                <label class="np-pick">${ico('video')}<span>Video</span><input id="npVideo" type="file" accept="video/*"></label>
              </div>
            </div>`}
      </div>
      <form class="np-form" id="newPostForm" autocomplete="off">
        <label class="np-caption"><textarea id="npCaption" rows="3" maxlength="180" placeholder="Write a caption…">${esc(np.caption || '')}</textarea></label>
        <div class="np-cats">
          ${cats.map((c) => `<button class="chip ${np.cat === c.key ? 'active' : ''}" type="button" data-action="np-cat" data-value="${c.key}">${c.label}</button>`).join('')}
        </div>
        <button class="np-submit" type="submit" ${hasMedia ? '' : 'disabled'}>${ico('send')} Post to my profile</button>
      </form>
    </section>`;
  }

  /* ============================================================
     Ask Skep helper
     ============================================================ */
  function answerFor(question) {
    const q = question.toLowerCase();
    if (/(event|fest|weekend|plan|party|mirage)/.test(q)) {
      return { text: 'This week looks lively. Mirage \u201926 at Gargi is the plan girls on campus are talking about. Ask in Chats if you want company.' };
    }
    if (/(classmate|friend|interest|similar|match|meet)/.test(q)) {
      return { text: 'You\u2019re in good company. Open Chats and say hi to girls with similar interests.' };
    }
    if (/(note|econ|study|print|exam|help|reading)/.test(q)) {
      return { text: 'Your campus is quick to help. Ask your question in Chats and someone will reply.' };
    }
    if (/(room|roommate|pg|hostel)/.test(q)) {
      return { text: 'For girls-friendly PG and roommate leads, ask in Chats. Girls there share new rooms quickly.' };
    }
    return { text: 'Here\u2019s how Skep can help today: find classmates, get help with notes and roommates, or talk to your campus in Chats.' };
  }

  function askMsgHTML(msg) {
    if (msg.role === 'user') {
      return `<div class="ask-msg me"><div class="ask-content"><div class="ask-bubble">${esc(msg.text)}</div></div></div>`;
    }
    return `<div class="ask-msg"><span class="ask-orb">${ico('sparkles')}</span><div class="ask-content"><div class="ask-bubble">${esc(msg.text)}</div></div></div>`;
  }

  function askHTML() {
    return `<section class="screen ask-screen">
      <header class="topbar">
        <button class="icon-btn plain" type="button" data-action="back" data-fallback="#/home" aria-label="Go back">${ico('chevron-left')}</button>
        <div class="topbar-title"><span class="ask-head-orb">${mark(26)}</span><div><strong>Skep Guide</strong><span>Your campus concierge</span></div></div>
        <span class="online-pill"><i></i>Online</span>
      </header>
      <div class="ask-thread" id="askThread">
        <span class="chat-day">Today</span>
        ${state.askMessages.map((m) => askMsgHTML(m)).join('')}
      </div>
      <form class="ask-composer" id="askThreadForm" autocomplete="off">
        <div class="composer">
          <input id="askThreadInput" type="text" placeholder="Ask a follow-up..." autocomplete="off" aria-label="Ask a follow-up">
          <button class="composer-btn primary" type="submit" aria-label="Send question">${ico('arrow-up')}</button>
        </div>
      </form>
    </section>`;
  }

  function openAsk(question) {
    const answer = answerFor(question);
    state.askMessages = [
      { role: 'user', text: question },
      { role: 'skep', text: answer.text }
    ];
    go('#/ask');
  }

  function sendAskFollowUp(form) {
    const input = $('#askThreadInput', form);
    if (!input) return;
    const q = input.value.trim();
    if (!q) return;
    input.value = '';
    state.askMessages.push({ role: 'user', text: q });
    const thread = $('#askThread');
    if (thread) {
      thread.insertAdjacentHTML('beforeend', askMsgHTML({ role: 'user', text: q }));
      thread.insertAdjacentHTML('beforeend', `<div class="ask-msg" id="askTypingRow"><span class="ask-orb">${ico('sparkles')}</span><div class="ask-content"><div class="ask-bubble typing-bubble"><i></i><i></i><i></i></div></div></div>`);
      scrollToBottom(true);
    }
    input.focus({ preventScroll: true });
    setTimeout(() => {
      const typing = $('#askTypingRow');
      if (typing) typing.remove();
      const answer = answerFor(q);
      state.askMessages.push({ role: 'skep', text: answer.text });
      const t = $('#askThread');
      if (t) {
        t.insertAdjacentHTML('beforeend', askMsgHTML({ role: 'skep', text: answer.text }));
        scrollToBottom(true);
        const field = $('#askThreadInput');
        if (field) field.focus({ preventScroll: true });
      }
    }, 950);
  }

  /* ============================================================
     Drawer + Sheet
     ============================================================ */
  function drawerLink(key, label, icon, active, badge = 0) {
    return `<button class="drawer-link ${active ? 'active' : ''}" type="button" data-action="drawer-nav" data-route="#/${key}">
      ${ico(icon)}<span class="grow">${label}</span>${badge ? `<span class="count">${badge}</span>` : ico('chevron-right', 'chev')}
    </button>`;
  }

  function renderDrawer(route) {
    const active = route.name;
    $('#drawer').innerHTML = `
      <div class="drawer-head">
        ${brandLockup()}
        <button class="icon-btn plain" type="button" data-action="close-drawer" aria-label="Close menu">${ico('x')}</button>
      </div>
      <div class="drawer-id">${avatar(initialsOf(displayName()), 'wine', 'lg')}<div><strong>${esc(displayName())}</strong><span>${esc(handleOf())}</span></div></div>
      <div class="drawer-tags"><span class="tag">${ico('shield')} Verified student</span><span class="tag outline">Miranda House</span></div>
      <div class="drawer-stats">
        <div class="drawer-stat"><strong>166</strong><span>Trust</span></div>
        <div class="drawer-stat"><strong>${state.chats.length}</strong><span>Chats</span></div>
        <div class="drawer-stat"><strong>3.0k</strong><span>Views</span></div>
      </div>
      <p class="drawer-label">Your space</p>
      <nav class="drawer-nav" aria-label="Your space">
        ${drawerLink('profile', 'My profile', 'users', active === 'profile')}
        ${drawerLink('circles', 'Circles', 'users', active === 'circles' || active === 'circle')}
        ${drawerLink('chats', 'Her Chat', 'chat', active === 'chats', unreadChats())}
        ${drawerLink('companions', 'Her Pets', 'smile', active === 'companions' || active === 'companion' || active === 'create-companion')}
        ${drawerLink('alerts', 'Alerts', 'bell', active === 'alerts', unreadAlerts())}
      </nav>
      <p class="drawer-label">Essentials</p>
      <div class="drawer-nav">
        <button class="drawer-link" type="button" data-action="toggle-theme">
          ${ico(theme === 'dark' ? 'sun' : 'moon')}<span class="grow">Night mode</span><span class="switch ${theme === 'dark' ? 'on' : ''}" aria-hidden="true"></span>
        </button>
        <button class="drawer-link" type="button" data-action="open-safety">${ico('shield')}<span class="grow">Safety & privacy</span>${ico('chevron-right', 'chev')}</button>
        <button class="drawer-link" type="button" data-action="sign-out">${ico('lock')}<span class="grow">Sign out</span>${ico('chevron-right', 'chev')}</button>
      </div>
      <div class="drawer-foot">${mark(20)}<span>Skep · verified campus circle</span></div>`;
  }

  function openDrawer() {
    $('#drawer').classList.add('open');
    $('#drawer').setAttribute('aria-hidden', 'false');
    $('#drawerScrim').classList.add('show');
  }

  function closeDrawer() {
    $('#drawer').classList.remove('open');
    $('#drawer').setAttribute('aria-hidden', 'true');
    $('#drawerScrim').classList.remove('show');
  }

  function sheetHead(title, sub) {
    return `<div class="sheet-grab"></div>
      <div class="sheet-head"><div><h3>${esc(title)}</h3>${sub ? `<span>${esc(sub)}</span>` : ''}</div><button class="sheet-close" type="button" data-action="close-sheet" aria-label="Close">${ico('x')}</button></div>`;
  }

  function commentHTML(comment, i = 0) {
    return `<div class="comment" style="--i:${i}">
      ${avatar(comment.initials || comment.name.slice(0, 2).toUpperCase(), comment.grad || 'rose', 'sm')}
      <div class="comment-copy"><div class="comment-top"><strong>${esc(comment.name)}</strong><span>${esc(comment.time)}</span></div><p>${esc(comment.text)}</p></div>
    </div>`;
  }

  function renderSheet() {
    const sheet = $('#sheet');
    const scrim = $('#sheetScrim');
    if (!state.sheet) {
      scrim.classList.remove('show');
      sheet.classList.remove('open');
      sheet.setAttribute('aria-hidden', 'true');
      return;
    }
    let html = '';
    if (state.sheet.type === 'comments') {
      const post = state.posts.find((p) => p.id === state.sheet.postId);
      const comments = state.comments[state.sheet.postId] || [];
      html = `${sheetHead('Comments', post ? `On ${post.author}’s post` : 'Campus conversation')}
        <div class="sheet-body"><div class="comments-list">${comments.length ? comments.map((c, i) => commentHTML(c, i)).join('') : '<div class="sheet-empty">No comments yet. Start the conversation.</div>'}</div></div>
        <form class="sheet-form" id="commentForm" data-post="${state.sheet.postId}" autocomplete="off">
          <div class="composer"><input id="commentInput" type="text" placeholder="Add a comment..." autocomplete="off" aria-label="Add a comment"><button class="composer-btn primary" type="submit" aria-label="Post comment">${ico('arrow-up')}</button></div>
        </form>`;
    } else if (state.sheet.type === 'post-menu') {
      const post = state.posts.find((p) => p.id === state.sheet.postId);
      html = `${sheetHead('Post options', post ? `${post.author} · ${post.college}` : '')}
        <div class="sheet-body"><div class="post-menu">
          <button class="post-menu-btn" type="button" data-action="post-save">${ico('bookmark')}<span>Save post</span>${ico('chevron-right', 'chev')}</button>
          <button class="post-menu-btn" type="button" data-action="post-copy" data-id="${post ? post.id : ''}">${ico('share')}<span>Copy link</span>${ico('chevron-right', 'chev')}</button>
          <button class="post-menu-btn" type="button" data-action="post-report">${ico('shield')}<span>Report post</span>${ico('chevron-right', 'chev')}</button>
        </div></div>`;
    } else if (state.sheet.type === 'profile-menu') {
      html = `${sheetHead('Profile', `${displayName()} · ${handleOf()}`)}
        <div class="sheet-body"><div class="post-menu">
          <button class="post-menu-btn" type="button" data-action="open-edit-profile">${ico('edit')}<span>Edit profile</span>${ico('chevron-right', 'chev')}</button>
          <button class="post-menu-btn" type="button" data-action="share-profile">${ico('share')}<span>Share profile</span>${ico('chevron-right', 'chev')}</button>
          <button class="post-menu-btn" type="button" data-route="#/companions">${ico('smile')}<span>Her Pets</span>${ico('chevron-right', 'chev')}</button>
          <button class="post-menu-btn" type="button" data-action="open-safety">${ico('shield')}<span>Safety & privacy</span>${ico('chevron-right', 'chev')}</button>
        </div></div>`;
    } else if (state.sheet.type === 'edit-profile') {
      html = `${sheetHead('Edit profile', 'This shows on your profile and posts')}
        <form id="profileEditForm" autocomplete="off">
          <div class="sheet-body">
            <label class="edit-field"><span>Display name</span><input id="profileNameInput" type="text" maxlength="20" value="${esc(displayName())}" autocomplete="off"></label>
            <label class="edit-field"><span>Bio</span><textarea id="profileBioInput" rows="3" maxlength="140">${esc(state.profile.bio || '')}</textarea></label>
            <p class="edit-hint">${ico('shield')} Only verified students can see your profile.</p>
          </div>
          <div class="sheet-form"><button class="btn btn-primary btn-block" type="submit">Save profile</button></div>
        </form>`;
    } else if (state.sheet.type === 'companion-menu') {
      const comp = aliveCompanion(state.sheet.id);
      if (comp) {
        const p = COMPANION_PALETTES[comp.palette] || COMPANION_PALETTES.mint;
        const mine = comp.owner === 'me';
        const ownerChat = comp.ownerChat || PET_OWNER_CHAT[comp.owner];
        html = `${sheetHead(comp.name, `${petLabel(comp.pet)} · ${mine ? 'your pet' : `${comp.owner}’s pet`} · ${p.label} colour`)}
          <div class="sheet-body">
            <div class="comp-profile-card" style="--comp-a:${p.a};--comp-b:${p.b};--comp-c:${p.c};--comp-glow:${p.glow}">
              <span class="comp-profile-blob">${petHTML(comp.pet, comp.palette, 'lg', 'pet-hop')}</span>
              <h4>${esc(comp.name)}</h4>
              <span class="comp-role-pill">${esc(petOwnerText(comp))}</span>
              <p>${esc(comp.bio || '')}</p>
            </div>
            <div class="post-menu" style="margin-top:10px">
              ${mine ? `<div class="comp-pic-note">${ico('check')} Shown as your DM picture in Her Chat</div>
              <button class="post-menu-btn" type="button" data-action="open-edit-companion">${ico('edit')}<span>Edit pet</span>${ico('chevron-right', 'chev')}</button>` : ''}
              <button class="post-menu-btn" type="button" data-action="companion-open" data-id="${comp.id}">${ico('smile')}<span>Play with ${esc(comp.name)}</span>${ico('chevron-right', 'chev')}</button>
              ${!mine && ownerChat ? `<button class="post-menu-btn" type="button" data-action="pet-owner" data-route="#/chat/${ownerChat}">${ico('chat')}<span>Message ${esc(comp.owner)}</span>${ico('chevron-right', 'chev')}</button>` : ''}
              ${mine ? `<button class="post-menu-btn" type="button" data-action="companion-clear" data-id="${comp.id}">${ico('trash')}<span>Clear messages</span>${ico('chevron-right', 'chev')}</button>
              <button class="post-menu-btn danger" type="button" data-action="companion-remove" data-id="${comp.id}">${ico('x')}<span>Remove pet</span>${ico('chevron-right', 'chev')}</button>` : ''}
            </div>
          </div>`;
      }
    } else if (state.sheet.type === 'safety') {
      const items = [
        ['shield', 'Verified college emails', 'Only students with a valid DU women’s college email can join. No strangers.'],
        ['lock', 'Women-only space', 'Every member is a verified student. Your campus circle stays private.'],
        ['chat', 'Private by default', 'Your chats stay between you and the other person. You decide what to share.'],
        ['help', 'Report or block anytime', 'If something feels off, tell us. The Skep team reviews every report.']
      ];
      html = `${sheetHead('Safety & privacy', 'How Skep keeps your campus circle safe')}
        <div class="sheet-body"><div class="safety-list">${items.map(([icon, title, body]) => `<div class="safety-item">${ico(icon)}<div><strong>${title}</strong><span>${body}</span></div></div>`).join('')}</div></div>
        <div class="sheet-cta" style="padding:4px 16px calc(16px + env(safe-area-inset-bottom))"><button class="btn btn-primary btn-block" type="button" data-action="close-sheet">Got it</button></div>`;
    }
    sheet.innerHTML = html;
    scrim.classList.add('show');
    sheet.classList.add('open');
    sheet.setAttribute('aria-hidden', 'false');
  }

  function closeSheet() {
    state.sheet = null;
    renderSheet();
  }

  function openComments(postId) {
    state.sheet = { type: 'comments', postId };
    renderSheet();
  }

  function submitComment(form) {
    const postId = form.dataset.post;
    const input = $('#commentInput', form);
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;
    if (!state.comments[postId]) state.comments[postId] = [];
    state.comments[postId].push({ name: displayName(), initials: initialsOf(displayName()), grad: 'wine', text, time: 'now' });
    input.value = '';
    renderSheet();
    const count = document.querySelector(`[data-action="comments"][data-id="${postId}"] span`);
    if (count) count.textContent = state.comments[postId].length;
    const body = $('#sheet .sheet-body');
    if (body) body.scrollTop = body.scrollHeight;
    const field = $('#commentInput');
    if (field) field.focus({ preventScroll: true });
  }

  /* ============================================================
     Toast + clipboard + misc interactions
     ============================================================ */
  let toastTimer = null;
  function showToast(message, icon = 'sparkles') {
    const toast = $('#toast');
    toast.innerHTML = `${ico(icon)}<span>${esc(message)}</span>`;
    toast.classList.remove('show');
    void toast.offsetWidth;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  async function copyString(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      try {
        const area = document.createElement('textarea');
        area.value = text;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        area.remove();
        return true;
      } catch (err2) {
        return false;
      }
    }
  }

  function toggleLike(btn) {
    const post = state.posts.find((p) => p.id === btn.dataset.id);
    if (!post) return;
    let liked;
    if (state.liked.has(post.id)) { state.liked.delete(post.id); liked = false; } else { state.liked.add(post.id); liked = true; }
    btn.classList.toggle('liked', liked);
    btn.setAttribute('aria-pressed', String(liked));
    const count = btn.querySelector('span');
    if (count) count.textContent = post.likes + (liked ? 1 : 0);
    if (liked && !reduceMotion) {
      const icon = btn.querySelector('.ico');
      if (icon) {
        icon.style.animation = 'none';
        void icon.offsetWidth;
        icon.style.animation = '';
      }
    }
  }

  function sharePost(id) {
    const post = state.posts.find((p) => p.id === id);
    if (!post) return;
    copyString(`${post.author} on Skep: “${post.text}” — ${baseUrl()}#/profile`);
    showToast('Link copied', 'check');
  }

  function scrollToBottom(smooth = true) {
    const view = $('#view');
    if (!view) return;
    requestAnimationFrame(() => {
      view.scrollTo({ top: view.scrollHeight, behavior: smooth && !reduceMotion ? 'smooth' : 'auto' });
    });
  }

  /* ============================================================
     Sign-in verification gate
     Step 1: face check (girl student). Step 2: voice statement.
     ============================================================ */
  const AUTH_KEY = 'skep:session';

  function readSession() {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      return data && data.name && data.face && data.voice ? data : null;
    } catch (err) { return null; }
  }

  let auth = readSession();
  let authStep = 'name';            // name | face | voice
  let authName = '';
  let authError = '';
  let authFace = false;
  let authVoice = false;
  let authPhoto = '';
  let authFaceState = 'idle';       // idle | starting | live | checking | ok | noface | error
  let authVoiceState = 'idle';      // idle | listening | recording | checking | ok | retry | blocked
  let authHeard = '';
  let authStream = null;
  let voiceStream = null;
  let recognizer = null;
  let recorder = null;
  let recChunks = [];
  let recTimer = null;
  let authTimers = [];

  const later = (fn, ms) => { const id = setTimeout(fn, ms); authTimers.push(id); return id; };
  const clearAuthTimers = () => { authTimers.forEach(clearTimeout); authTimers = []; };
  const displayName = () => (state.profile && state.profile.name) || (auth && auth.name) || 'Aarohi';
  const initialsOf = (name) => (String(name || '').replace(/[^A-Za-z]/g, '').slice(0, 2) || 'AA').toUpperCase();
  const handleOf = () => `@${String(displayName()).toLowerCase().replace(/[^a-z0-9]/g, '')}.student`;

  function authShell(inner) {
    return `<section class="screen auth">
      <header class="auth-head">${mark(54)}<span class="wordmark">Skep</span></header>
      ${inner}
    </section>`;
  }

  function authProgress(step) {
    return `<div class="auth-progress" aria-label="Verification progress">
      ${['Face check', 'Voice statement'].map((label, i) => {
        const n = i + 1;
        const active = step === n;
        const done = step > n;
        return `<span class="auth-seg ${active ? 'active' : ''} ${done ? 'done' : ''}"><i>${done ? ico('check') : n}</i>${label}</span>`;
      }).join('')}
    </div>`;
  }

  function authWelcomeHTML() {
    return authShell(`
      <div class="auth-body auth-welcome">
        <span class="pill-brand">Verified · Women-only · Your campus</span>
        <h1 class="auth-title">Welcome to <span class="hl">Skep</span></h1>
        <p class="auth-sub">A safe campus circle for students of DU women’s colleges. Complete two quick checks before you sign in.</p>
        <ol class="auth-checks">
          <li><span class="check-num">1</span><div><strong>Face check</strong><span>We check that you are a girl student.</span></div><span class="check-ico">${ico('smile')}</span></li>
          <li><span class="check-num">2</span><div><strong>Voice statement</strong><span>Say “Hi ${authName ? esc(authName) : 'your name'}, I’m ready to join Skep.”</span></div><span class="check-ico">${ico('mic')}</span></li>
        </ol>
      </div>
      <form class="auth-foot" id="authNameForm" autocomplete="on" novalidate>
        <label class="auth-label" for="authName">Your first name</label>
        <input class="auth-input" id="authName" name="name" type="text" placeholder="e.g. Aarohi" maxlength="20" autocomplete="given-name" autocapitalize="words" value="${esc(authName)}" aria-describedby="authNameHint">
        <p class="auth-hint" id="authNameHint">${authError ? esc(authError) : 'This name goes into your voice statement.'}</p>
        <button class="btn btn-primary btn-block auth-cta" type="submit">${ico('arrow-up')} Start verification</button>
        <p class="auth-note">${ico('lock')} In this demo, your selfie and voice stay on your phone.</p>
      </form>`);
  }

  function faceShotHTML() {
    return authPhoto ? `<img src="${authPhoto}" alt="Your selfie">` : `<span class="face-ghost">${avatar(initialsOf(authName), 'wine', 'lg')}</span>`;
  }

  function faceStageHTML(st) {
    if (st === 'error') {
      return `<div class="face-stage fallback"><span class="face-fallback-ico">${ico('eye')}</span><strong>Camera is off</strong><span>Your selfie is checked on this phone.</span></div>`;
    }
    if (st === 'checking') return `<div class="face-stage checking">${faceShotHTML()}<span class="face-scan" aria-hidden="true"></span><span class="face-badge">Checking your face…</span></div>`;
    if (st === 'ok') return `<div class="face-stage ok">${faceShotHTML()}<span class="face-ok">${ico('check')}</span></div>`;
    if (st === 'noface') return `<div class="face-stage noface">${faceShotHTML()}<span class="face-badge">No face found</span></div>`;
    return `<div class="face-stage live"><video id="faceVideo" playsinline autoplay muted aria-label="Selfie camera preview"></video><span class="face-oval" aria-hidden="true"></span><span class="face-badge">${st === 'starting' ? 'Opening camera…' : 'Keep your face in the oval'}</span></div>`;
  }

  function authFaceHTML() {
    const st = authFaceState;
    let actions = '';
    let back = `<button class="text-btn auth-back" type="button" data-action="auth-back">${ico('chevron-left')} Change name</button>`;
    if (st === 'live') {
      actions = `<button class="btn btn-primary btn-block auth-cta" type="button" data-action="auth-face-capture">${ico('eye')} Take selfie</button>
        <button class="text-btn auth-alt" type="button" data-action="auth-face-demo">Camera blocked? Use demo check</button>`;
    } else if (st === 'starting') {
      actions = `<button class="btn btn-primary btn-block auth-cta" type="button" disabled>${ico('eye')} Opening camera…</button>`;
    } else if (st === 'checking') {
      actions = `<button class="btn btn-primary btn-block auth-cta" type="button" disabled>Checking your face…</button>`;
    } else if (st === 'ok') {
      back = '';
      actions = `<div class="auth-result ok">${ico('check')}<div><strong>Face verified</strong><span>You are a girl student. Step 1 is complete.</span></div></div>
        <button class="btn btn-primary btn-block auth-cta" type="button" data-action="auth-face-next">Continue to voice statement</button>`;
    } else if (st === 'noface') {
      actions = `<div class="auth-result warn">${ico('help')}<div><strong>We could not see your face</strong><span>Hold your phone at eye level, in good light, and keep your face inside the oval.</span></div></div>
        <button class="btn btn-primary btn-block auth-cta" type="button" data-action="auth-face-retry">${ico('eye')} Open camera again</button>
        <button class="text-btn auth-alt" type="button" data-action="auth-face-demo">Use demo check instead</button>`;
    } else if (st === 'error') {
      actions = `<div class="auth-result warn">${ico('lock')}<div><strong>Camera is blocked</strong><span>${esc(authError || 'Allow camera access in your browser, then try again.')}</span></div></div>
        <button class="btn btn-primary btn-block auth-cta" type="button" data-action="auth-face-retry">${ico('eye')} Try camera again</button>
        <button class="text-btn auth-alt" type="button" data-action="auth-face-demo">Use demo check instead</button>`;
    }
    return authShell(`
      ${authProgress(1)}
      <div class="auth-body auth-center">
        <p class="eyebrow">Step 1 of 2 · Face check</p>
        <h1 class="auth-title sm">Let’s check your face</h1>
        <p class="auth-sub">Take a quick selfie. We check that you are a girl student before you can join Skep.</p>
        ${faceStageHTML(st)}
      </div>
      <div class="auth-foot">
        ${actions}
        ${back}
        <p class="auth-note">${ico('shield')} The photo is not uploaded in this demo.</p>
      </div>`);
  }

  function voiceStatusText(st) {
    if (st === 'listening') return 'Listening… say the line above, then pause.';
    if (st === 'recording') return 'Recording… tap the mic again when you finish.';
    if (st === 'checking') return 'Checking your statement…';
    if (st === 'retry') return authHeard ? 'Not quite. Say the full line again, clearly.' : 'We did not hear the full line. Tap the mic and try again.';
    if (st === 'blocked') return 'Your mic is blocked here. Allow mic access, or use the options below.';
    return 'Tap the mic and say the line above.';
  }

  function authVoiceHTML() {
    const st = authVoiceState;
    const name = esc(authName);
    let body = '';
    let actions = '';
    let note = `${ico('shield')} The voice check confirms that you agree to Skep’s safety rules.`;
    if (st === 'ok') {
      body = `<span class="voice-ok">${ico('check')}</span>
        <h1 class="auth-title sm">Statement verified</h1>
        <p class="auth-sub">Thank you, ${name}. Both checks are done. Your campus circle is ready.</p>`;
      actions = `<button class="btn btn-primary btn-block auth-cta" type="button" data-action="auth-enter">${ico('check')} Enter Skep</button>`;
      note = `${ico('lock')} You are signing in as ${name}. You can sign out from the menu.`;
    } else {
      const live = st === 'listening' || st === 'recording';
      body = `<p class="eyebrow">Step 2 of 2 · Voice statement</p>
        <h1 class="auth-title sm">Say this out loud</h1>
        <div class="voice-quote"><span class="voice-qmark">“</span>Hi <b>${name}</b>, I’m ready to join Skep.<span class="voice-qmark end">”</span></div>
        <button class="voice-mic ${live ? 'on' : ''}" type="button" data-action="auth-voice-toggle" aria-label="${live ? 'Stop and check' : 'Start speaking'}" aria-pressed="${live}">
          ${ico('mic')}<span class="voice-ring" aria-hidden="true"></span>
        </button>
        <p class="voice-status" id="voiceStatus">${voiceStatusText(st)}</p>
        <p class="voice-heard" id="voiceHeard" aria-live="polite">${authHeard ? `“${esc(authHeard)}”` : ''}</p>`;
      if (live) {
        actions = `<button class="btn btn-soft btn-block auth-cta" type="button" data-action="auth-voice-toggle">${ico('mic')} ${st === 'recording' ? 'Stop and check' : 'Stop listening'}</button>`;
      } else if (st === 'checking') {
        actions = `<button class="btn btn-primary btn-block auth-cta" type="button" disabled>Checking your statement…</button>`;
      } else if (st === 'blocked') {
        actions = `<button class="btn btn-primary btn-block auth-cta" type="button" data-action="auth-voice-record">${ico('mic')} Record my voice instead</button>
          <button class="text-btn auth-alt" type="button" data-action="auth-voice-toggle">Try mic again</button>
          <button class="text-btn auth-alt" type="button" data-action="auth-voice-demo">Use demo check instead</button>`;
      } else {
        actions = `<button class="btn btn-primary btn-block auth-cta" type="button" data-action="auth-voice-toggle">${ico('mic')} ${st === 'retry' ? 'Try again' : 'Start speaking'}</button>
          <button class="text-btn auth-alt" type="button" data-action="auth-voice-demo">No mic? Use demo check</button>`;
      }
    }
    return authShell(`
      ${authProgress(2)}
      <div class="auth-body auth-center">${body}</div>
      <div class="auth-foot">
        ${actions}
        ${st === 'ok' ? '' : `<button class="text-btn auth-back" type="button" data-action="auth-back">${ico('chevron-left')} Back to face check</button>`}
        <p class="auth-note">${note}</p>
      </div>`);
  }

  function authHTML() {
    if (authStep === 'face') return authFaceHTML();
    if (authStep === 'voice') return authVoiceHTML();
    return authWelcomeHTML();
  }

  function afterAuthRender() {
    if (authStep === 'face' && authFaceState === 'idle') startFaceCamera();
  }

  function stopCamera() {
    if (authStream) { authStream.getTracks().forEach((track) => track.stop()); authStream = null; }
    const v = $('#faceVideo');
    if (v) v.srcObject = null;
  }

  function alignCamera() {
    const v = $('#faceVideo');
    if (v && authStream) { v.srcObject = authStream; const p = v.play(); if (p && p.catch) p.catch(() => {}); }
  }

  function setAuthStep(step) {
    clearAuthTimers();
    stopCamera();
    teardownVoice();
    authStep = step;
    if (step === 'face') { authFaceState = 'idle'; authPhoto = ''; authError = ''; }
    if (step === 'voice') { authVoiceState = 'idle'; authHeard = ''; }
    render();
  }

  function startFaceCamera() {
    stopCamera();
    authFaceState = 'starting';
    authError = '';
    authPhoto = '';
    render();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      authFaceState = 'error';
      authError = 'This browser does not support the camera.';
      render();
      return;
    }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 960 } }, audio: false })
      .then((stream) => {
        if (authStep !== 'face' || auth) { stream.getTracks().forEach((track) => track.stop()); return; }
        authStream = stream;
        authFaceState = 'live';
        render();
        alignCamera();
      })
      .catch((err) => {
        if (authStep !== 'face' || auth) return;
        authFaceState = 'error';
        authError = err && err.name === 'NotAllowedError' ? 'Allow camera access in your browser, then try again.' : 'We could not open the camera on this device.';
        render();
      });
  }

  function captureFace() {
    const v = $('#faceVideo');
    if (!v || !v.videoWidth) {
      authFaceState = 'error';
      authError = 'The camera is not ready yet. Try again.';
      stopCamera();
      render();
      return;
    }
    const canvas = document.createElement('canvas');
    const w = 480;
    const h = Math.max(1, Math.round(w * v.videoHeight / v.videoWidth));
    canvas.width = w;
    canvas.height = h;
    try { canvas.getContext('2d').drawImage(v, 0, 0, w, h); authPhoto = canvas.toDataURL('image/jpeg', 0.82); } catch (err) { authPhoto = ''; }
    stopCamera();
    authFaceState = 'checking';
    render();
    const finish = (hasFace) => {
      if (authStep !== 'face' || authFaceState !== 'checking') return;
      authFaceState = hasFace === false ? 'noface' : 'ok';
      if (hasFace !== false) authFace = true;
      render();
    };
    if ('FaceDetector' in window) {
      let detector = null;
      try { detector = new window.FaceDetector({ fastMode: true }); } catch (err) { detector = null; }
      if (detector) {
        detector.detect(canvas).then((faces) => later(() => finish(Boolean(faces && faces.length)), 1000)).catch(() => later(() => finish(true), 1300));
        return;
      }
    }
    later(() => finish(true), 1600);
  }

  function demoFace() {
    clearAuthTimers();
    stopCamera();
    authPhoto = '';
    authFaceState = 'checking';
    render();
    later(() => {
      if (authStep === 'face' && authFaceState === 'checking') { authFaceState = 'ok'; authFace = true; render(); }
    }, 1300);
  }

  function voiceMatches(heard) {
    const clean = String(heard || '').toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim();
    const words = clean.split(' ').filter(Boolean);
    const name = String(authName || '').toLowerCase().replace(/[^a-z\s]/g, ' ').trim().split(' ').filter(Boolean)[0] || '';
    const has = (test) => words.some(test);
    return has((w) => w === 'hi' || w === 'hey' || w === 'hello')
      && (!name || has((w) => w === name || w.startsWith(name)))
      && has((w) => w === 'ready')
      && has((w) => w === 'join' || w === 'joining')
      && has((w) => w === 'skep');
  }

  function teardownVoice() {
    if (recognizer) {
      const rec = recognizer;
      recognizer = null;
      rec.onresult = null; rec.onerror = null; rec.onend = null;
      try { rec.abort(); } catch (err) { /* already stopped */ }
    }
    if (recTimer) { clearTimeout(recTimer); recTimer = null; }
    if (recorder) {
      const active = recorder;
      recorder = null;
      active.ondataavailable = null; active.onstop = null;
      recChunks = [];
      try { if (active.state !== 'inactive') active.stop(); } catch (err) { /* already stopped */ }
    }
    if (voiceStream) { voiceStream.getTracks().forEach((track) => track.stop()); voiceStream = null; }
  }

  function finishVoice(heard, nextState) {
    if (authStep !== 'voice') return;
    authHeard = heard || '';
    authVoiceState = nextState;
    if (nextState === 'ok') authVoice = true;
    teardownVoice();
    render();
  }

  function startVoice() {
    teardownVoice();
    authHeard = '';
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { startRecorder(); return; }
    authVoiceState = 'listening';
    render();
    try {
      recognizer = new SR();
      recognizer.lang = 'en-IN';
      recognizer.continuous = false;
      recognizer.interimResults = true;
      recognizer.maxAlternatives = 1;
      recognizer.onresult = (event) => {
        let text = '';
        for (let i = 0; i < event.results.length; i += 1) text += `${event.results[i][0].transcript} `;
        authHeard = text.trim();
        const box = $('#voiceHeard');
        if (box) box.textContent = authHeard ? `“${authHeard}”` : '';
      };
      recognizer.onerror = (event) => {
        if (!recognizer || authStep !== 'voice' || authVoiceState !== 'listening') return;
        const code = event && event.error;
        if (code === 'aborted') return;
        finishVoice(code === 'not-allowed' || code === 'service-not-allowed' ? '' : authHeard, code === 'not-allowed' || code === 'service-not-allowed' ? 'blocked' : 'retry');
      };
      recognizer.onend = () => {
        if (!recognizer || authStep !== 'voice' || authVoiceState !== 'listening') return;
        finishVoice(authHeard, voiceMatches(authHeard) ? 'ok' : 'retry');
      };
      recognizer.start();
    } catch (err) {
      finishVoice('', 'blocked');
    }
  }

  function toggleVoice() {
    if (authVoiceState === 'checking') return;
    if (authVoiceState === 'listening' && recognizer) { try { recognizer.stop(); } catch (err) { /* ignore */ } return; }
    if (authVoiceState === 'recording' && recorder) { stopRecorder(); return; }
    startVoice();
  }

  function stopRecorder() {
    if (recTimer) { clearTimeout(recTimer); recTimer = null; }
    if (recorder && recorder.state !== 'inactive') { try { recorder.stop(); } catch (err) { /* ignore */ } }
  }

  function startRecorder() {
    teardownVoice();
    authHeard = '';
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      authVoiceState = 'checking';
      render();
      later(() => { if (authStep === 'voice' && authVoiceState === 'checking') finishVoice('', 'ok'); }, 1300);
      return;
    }
    authVoiceState = 'checking';
    render();
    navigator.mediaDevices.getUserMedia({ audio: true })
      .then((stream) => {
        if (authStep !== 'voice' || authVoiceState !== 'checking') { stream.getTracks().forEach((track) => track.stop()); return; }
        voiceStream = stream;
        recChunks = [];
        recorder = new window.MediaRecorder(stream);
        recorder.ondataavailable = (event) => { if (event.data && event.data.size) recChunks.push(event.data); };
        recorder.onstop = () => {
          const size = recChunks.reduce((n, chunk) => n + chunk.size, 0);
          if (voiceStream) { voiceStream.getTracks().forEach((track) => track.stop()); voiceStream = null; }
          recorder = null;
          if (recTimer) { clearTimeout(recTimer); recTimer = null; }
          if (authStep !== 'voice') return;
          authVoiceState = 'checking';
          render();
          later(() => finishVoice(size > 0 ? 'voice recorded' : '', size > 0 ? 'ok' : 'retry'), 900);
        };
        recorder.start();
        authVoiceState = 'recording';
        render();
        recTimer = setTimeout(() => { if (recorder && recorder.state !== 'inactive') stopRecorder(); }, 7000);
      })
      .catch(() => { if (authStep === 'voice') finishVoice('', 'blocked'); });
  }

  function demoVoice() {
    clearAuthTimers();
    teardownVoice();
    authHeard = '';
    authVoiceState = 'checking';
    render();
    later(() => { if (authStep === 'voice' && authVoiceState === 'checking') finishVoice('', 'ok'); }, 1300);
  }

  function finishAuth() {
    if (!authFace || !authVoice) return;
    auth = { name: authName, face: true, voice: true, at: Date.now() };
    try { localStorage.setItem(AUTH_KEY, JSON.stringify(auth)); } catch (err) { /* storage can be blocked */ }
    clearAuthTimers();
    stopCamera();
    teardownVoice();
    authStep = 'name'; authName = ''; authError = ''; authFace = false; authVoice = false; authPhoto = '';
    authFaceState = 'idle'; authVoiceState = 'idle'; authHeard = '';
    if (!/^#\/(home|circles|circle\/|chats|chat\/|companions|companion\/|create-companion|new-post|alerts|profile|ask)/.test(location.hash || '')) {
      try { history.replaceState(null, '', '#/home'); } catch (err) { location.hash = '#/home'; }
    }
    render();
    showToast(`Welcome to Skep, ${auth.name}!`, 'sparkles');
  }

  function signOut() {
    auth = null;
    try { localStorage.removeItem(AUTH_KEY); } catch (err) { /* storage can be blocked */ }
    closeDrawer();
    state.sheet = null;
    renderSheet();
    clearAuthTimers();
    stopCamera();
    teardownVoice();
    authStep = 'name'; authName = ''; authError = ''; authFace = false; authVoice = false; authPhoto = '';
    authFaceState = 'idle'; authVoiceState = 'idle'; authHeard = '';
    render();
    showToast('You are signed out', 'lock');
  }

  /* ============================================================
     Router + render
     ============================================================ */
  function getRoute() {
    const raw = (location.hash || '#/home').replace(/^#\/?/, '');
    const parts = raw.split('/');
    return { name: parts[0] || 'home', id: parts[1] || null };
  }

  function screenFor(route) {
    switch (route.name) {
      case 'home': return homeHTML();
      case 'circles': return circlesHTML();
      case 'circle': return circleDetailHTML(route.id);
      case 'chats': return chatsHTML();
      case 'chat': return chatHTML(route.id);
      case 'companions': return companionsHTML();
      case 'companion': return companionChatHTML(route.id);
      case 'create-companion': return createCompanionHTML();
      case 'new-post': return newPostHTML();
      case 'alerts': return alertsHTML();
      case 'profile': return profileHTML();
      case 'ask': return askHTML();
      default: return homeHTML();
    }
  }

  function render(preserveScroll = false) {
    const view = $('#view');
    if (!auth) {
      closeDrawer();
      if (state.sheet) { state.sheet = null; renderSheet(); }
      view.innerHTML = authHTML();
      const bar = $('#tabbar');
      bar.hidden = true;
      bar.innerHTML = '';
      view.classList.remove('has-dock');
      view.scrollTop = 0;
      view.classList.remove('enter');
      void view.offsetWidth;
      if (!reduceMotion) view.classList.add('enter');
      afterAuthRender();
      return;
    }
    clearAuthTimers();
    stopCamera();
    teardownVoice();
    const scrollTop = view.scrollTop;
    let route = getRoute();
    if (!['home', 'circles', 'circle', 'chats', 'chat', 'companions', 'companion', 'create-companion', 'new-post', 'alerts', 'profile', 'ask'].includes(route.name)) {
      try { history.replaceState(null, '', '#/home'); } catch (err) { location.hash = '#/home'; }
      route = getRoute();
    }
    view.innerHTML = screenFor(route);
    chatTypingOn = false;
    chatMotionAnim = null;
    chatBackAnim = null;
    clearTimeout(chatTypingTimer);
    chatTypingTimer = null;
    herPreviewAnim = null;
    renderTabbar(route);
    renderDrawer(route);
    view.scrollTop = preserveScroll ? scrollTop : 0;
    if (!preserveScroll) {
      view.classList.remove('enter');
      void view.offsetWidth;
      if (!reduceMotion) view.classList.add('enter');
    }
    if (route.name === 'ask') scrollToBottom(false);
    if ((route.name === 'chat' || route.name === 'companion') && route.id) {
      requestAnimationFrame(() => { view.scrollTop = view.scrollHeight; });
    }
    if (route.name === 'create-companion') requestAnimationFrame(() => previewHerPetMotion());
  }

  function go(route) {
    if (!route || !auth) return;
    closeDrawer();
    if (state.sheet) closeSheet();
    if ((location.hash || '#/home') === route) { render(); return; }
    location.hash = route;
  }

  /* ============================================================
     Action handling
     ============================================================ */
  function handleAction(action, el) {
    if (!auth) {
      switch (action) {
        case 'auth-face-capture': captureFace(); break;
        case 'auth-face-retry': startFaceCamera(); break;
        case 'auth-face-demo': demoFace(); break;
        case 'auth-face-next': setAuthStep('voice'); break;
        case 'auth-voice-toggle': toggleVoice(); break;
        case 'auth-voice-record': startRecorder(); break;
        case 'auth-voice-demo': demoVoice(); break;
        case 'auth-back': setAuthStep(authStep === 'voice' ? 'face' : 'name'); break;
        case 'auth-enter': finishAuth(); break;
        default: break;
      }
      return;
    }
    switch (action) {
      case 'sign-out': signOut(); break;
      case 'open-circle': go(`#/circle/${el.dataset.id}`); break;
      case 'toggle-circle': {
        const circle = state.circles.find((c) => c.id === el.dataset.id);
        if (!circle) break;
        circle.joined = !circle.joined;
        circle.members += circle.joined ? 1 : -1;
        render(true);
        showToast(circle.joined ? `Joined ${circle.name}` : `Left ${circle.name}`, circle.joined ? 'check' : 'users');
        break;
      }
      case 'share-circle': {
        const circle = state.circles.find((c) => c.id === el.dataset.id);
        if (!circle) break;
        copyString(`${circle.name} on Skep — a verified circle of ${circle.members} girls: ${baseUrl()}#/circle/${circle.id}`);
        showToast('Circle link copied', 'check');
        break;
      }
      case 'open-drawer': openDrawer(); break;
      case 'close-drawer': closeDrawer(); break;
      case 'drawer-nav': closeDrawer(); go(el.dataset.route); break;
      case 'tab':
        if ((location.hash || '#/home') === el.dataset.route) renderTabbar(getRoute());
        else go(el.dataset.route);
        break;
      case 'back': go(el.dataset.fallback || '#/home'); break;
      case 'toggle-theme':
        applyTheme(theme === 'dark' ? 'light' : 'dark');
        renderDrawer(getRoute());
        break;
      case 'open-safety': state.sheet = { type: 'safety' }; renderSheet(); break;
      case 'close-sheet': closeSheet(); break;
      case 'suggest': openAsk(el.dataset.prompt || ''); break;
      case 'open-ask': openAsk('What can I do on Skep?'); break;
      case 'open-post-menu': state.sheet = { type: 'post-menu', postId: el.dataset.id }; renderSheet(); break;
      case 'post-save': closeSheet(); showToast('Post saved', 'bookmark'); break;
      case 'post-copy': closeSheet(); sharePost(el.dataset.id); break;
      case 'post-report': closeSheet(); showToast('Report sent to the Skep team', 'shield'); break;
      case 'home-idea': {
        const input = $('#askInput');
        const idea = SUGGESTIONS[state.ideaIndex % SUGGESTIONS.length];
        state.ideaIndex += 1;
        if (input) {
          input.value = idea.prompt;
          input.focus();
          if (!reduceMotion) input.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.015)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' });
        }
        break;
      }
      case 'like': toggleLike(el); break;
      case 'comments': openComments(el.dataset.id); break;
      case 'share': sharePost(el.dataset.id); break;
      case 'share-profile':
        closeSheet();
        copyString(`${displayName()} on Skep · Miranda House · verified student — ${baseUrl()}#/profile`);
        showToast('Profile link copied', 'check');
        break;
      case 'open-profile-menu': state.sheet = { type: 'profile-menu' }; renderSheet(); break;
      case 'open-edit-profile': state.sheet = { type: 'edit-profile' }; renderSheet(); break;
      case 'profile-toast': showToast(el.dataset.text || 'Profile', 'users'); break;
      case 'open-create-companion':
      case 'open-edit-companion':
        closeSheet();
        openHerPetEditor();
        break;
      case 'draft-palette': state.companionDraft.palette = el.dataset.value; render(true); break;
      case 'draft-pet': state.companionDraft.pet = el.dataset.value; render(true); break;
      case 'draft-motion': state.companionDraft.motion = PET_MOTIONS.some((m) => m.key === el.dataset.value) ? el.dataset.value : 'walk'; render(true); break;
      case 'draft-visible': state.companionDraft.visible = state.companionDraft.visible === false; render(true); break;
      case 'toggle-pet-visible': {
        const mine = myPet();
        if (!mine) break;
        mine.visible = mine.visible === false;
        saveStored('skep:companions', state.companions);
        render(true);
        showToast(mine.visible ? `${mine.name} is shown on your profile` : `${mine.name} is hidden from your profile`, mine.visible ? 'eye' : 'lock');
        break;
      }
      case 'pet-open': {
        const comp = aliveCompanion(el.dataset.id);
        if (!comp) break;
        const ownerChat = comp.ownerChat || PET_OWNER_CHAT[comp.owner];
        closeSheet();
        if (comp.owner !== 'me' && ownerChat) go(`#/chat/${ownerChat}`);
        else go(`#/companion/${comp.id}`);
        break;
      }
      case 'pet-owner': closeSheet(); go(el.dataset.route); break;
      case 'pet-do': petDo(el.dataset.id, el.dataset.do); break;
      case 'new-post': closeSheet(); go('#/new-post'); break;
      case 'np-cat': state.newPost.cat = el.dataset.value; render(true); break;
      case 'np-clear': state.newPost.media = ''; state.newPost.kind = ''; render(true); break;
      case 'open-companion': closeSheet(); go(`#/companion/${el.dataset.id}`); break;
      case 'open-companion-menu': state.sheet = { type: 'companion-menu', id: el.dataset.id }; renderSheet(); break;
      case 'companion-open': closeSheet(); go(`#/companion/${el.dataset.id}`); break;
      case 'companion-prompt': {
        const input = $('#companionInput');
        if (!input) break;
        if (el.dataset.text) input.value = el.dataset.text;
        input.focus({ preventScroll: true });
        break;
      }
      case 'companion-emoji': {
        const input = $('#companionInput');
        if (input) { input.value = `${input.value} 😊`; input.focus({ preventScroll: true }); }
        break;
      }
      case 'companion-voice': showToast('Voice notes are coming soon', 'mic'); break;
      case 'companion-clear': {
        const comp = aliveCompanion(el.dataset.id);
        if (!comp) break;
        comp.messages = [];
        saveStored('skep:companions', state.companions);
        closeSheet();
        render(true);
        showToast('Chat cleared', 'trash');
        break;
      }
      case 'companion-remove': {
        const comp = aliveCompanion(el.dataset.id);
        if (!comp) break;
        state.companions = state.companions.filter((c) => c.id !== comp.id);
        if (state.myPet === comp.id) { state.myPet = ''; saveStored('skep:mypet', ''); }
        saveStored('skep:companions', state.companions);
        closeSheet();
        const route = getRoute();
        if (route.name === 'companion' && route.id === comp.id) go('#/companions');
        else render(true);
        showToast(`${comp.name} removed from your pets`, 'trash');
        break;
      }
      case 'mark-all-read': markAllRead(); break;
      case 'read-alert':
        state.alertsRead.add(el.dataset.id);
        go(el.dataset.route);
        break;
      case 'open-chat': go(`#/chat/${el.dataset.id}`); break;
      case 'chat-chip':
        state.chatFilter = el.dataset.cat;
        render(true);
        break;
      case 'reset-chats':
        state.chatFilter = 'all';
        state.chatQuery = '';
        render();
        break;
      case 'quick-emoji': {
        const input = $('#chatInput');
        if (input) { input.value = `${input.value} 😊`; input.focus({ preventScroll: true }); }
        break;
      }
      case 'profile-tab':
        state.profileTab = el.dataset.tab;
        render(true);
        break;
      default: break;
    }
  }

  document.addEventListener('click', (event) => {
    const actionEl = event.target.closest('[data-action]');
    if (actionEl) {
      if (actionEl.tagName === 'A') event.preventDefault();
      handleAction(actionEl.dataset.action, actionEl);
      return;
    }
    const routeEl = event.target.closest('[data-route]');
    if (routeEl) {
      event.preventDefault();
      go(routeEl.dataset.route);
    }
  });

  document.addEventListener('submit', (event) => {
    const form = event.target;
    if (form.id === 'authNameForm') {
      event.preventDefault();
      const input = $('#authName', form);
      const name = String(input ? input.value : '').trim().replace(/\s+/g, ' ');
      if (!/^[A-Za-z][A-Za-z .'-]{1,19}$/.test(name)) {
        authName = name;
        authError = 'Enter your first name with 2 to 20 letters.';
        render();
        const field = $('#authName');
        if (field) field.focus();
        return;
      }
      authName = name.charAt(0).toUpperCase() + name.slice(1);
      authError = '';
      setAuthStep('face');
    } else if (form.id === 'askForm') {
      event.preventDefault();
      const input = $('#askInput', form);
      const q = input.value.trim();
      if (!q) {
        showToast('Type a question first, or tap an idea', 'sparkles');
        input.focus();
        return;
      }
      openAsk(q);
    } else if (form.id === 'chatForm') {
      event.preventDefault();
      sendChat(form);
    } else if (form.id === 'askThreadForm') {
      event.preventDefault();
      sendAskFollowUp(form);
    } else if (form.id === 'commentForm') {
      event.preventDefault();
      submitComment(form);
    } else if (form.id === 'profileEditForm') {
      event.preventDefault();
      const nameInput = $('#profileNameInput', form);
      const bioInput = $('#profileBioInput', form);
      const name = String(nameInput ? nameInput.value : '').trim().replace(/\s+/g, ' ');
      if (!/^[A-Za-z][A-Za-z .'-]{1,19}$/.test(name)) {
        showToast('Enter a name with 2 to 20 letters', 'edit');
        if (nameInput) nameInput.focus();
        return;
      }
      state.profile.name = name.charAt(0).toUpperCase() + name.slice(1);
      state.profile.bio = String(bioInput ? bioInput.value : '').trim().slice(0, 140) || PROFILE_SEED.bio;
      saveStored('skep:profile', { name: state.profile.name, bio: state.profile.bio });
      closeSheet();
      render();
      showToast('Profile updated', 'check');
    } else if (form.id === 'companionForm') {
      event.preventDefault();
      sendCompanion(form);
    } else if (form.id === 'newPostForm') {
      event.preventDefault();
      const np = state.newPost;
      if (!np.media) { showToast('Choose a photo or a video first', 'image'); return; }
      const capInput = $('#npCaption', form);
      const caption = String(capInput ? capInput.value : np.caption).trim().slice(0, 180);
      const name = displayName();
      const post = {
        id: `up-${Date.now().toString(36)}`,
        author: name, initials: initialsOf(name), grad: 'wine', college: 'Miranda House',
        handle: handleOf().replace(/^@/, ''), cat: np.cat || 'moment', time: '0m', dist: '',
        text: caption || 'Shared a new moment on campus.', alt: np.kind === 'video' ? 'Shared video' : 'Shared photo',
        media: np.media, kind: np.kind, img: np.kind === 'image' ? np.media : '',
        likes: 0, shares: 0, views: 1, tags: [], mine: true, userPost: true
      };
      state.posts.unshift(post);
      saveStored('skep:myposts', state.posts.filter((p) => p.userPost));
      state.newPost = { media: '', kind: '', caption: '', cat: 'moment' };
      go('#/profile');
      showToast('Your post is live on your profile', 'check');
    } else if (form.id === 'companionCreateForm') {
      event.preventDefault();
      const d = state.companionDraft;
      const nameInput = $('#companionNameInput', form);
      const name = String(nameInput ? nameInput.value : d.name).trim().replace(/\s+/g, ' ');
      if (!/^[A-Za-z][A-Za-z '-]{1,15}$/.test(name)) {
        showToast('Give your pet a name with 2 to 16 letters', 'edit');
        if (nameInput) nameInput.focus();
        return;
      }
      const clean = name.charAt(0).toUpperCase() + name.slice(1);
      const pet = PET_TYPES.some((t) => t.key === d.pet) ? d.pet : 'dog';
      const palette = COMPANION_PALETTES[d.palette] ? d.palette : 'mint';
      const motion = PET_MOTIONS.some((m) => m.key === d.motion) ? d.motion : 'walk';
      const visible = d.visible !== false;
      const mine = myPet();
      if (mine) {
        mine.name = clean;
        mine.pet = pet;
        mine.palette = palette;
        mine.motion = motion;
        mine.visible = visible;
        mine.bio = `Your ${petLabel(pet).toLowerCase()}. Loves treats, walks and time with you.`;
        state.myPet = mine.id;
        saveStored('skep:companions', state.companions);
        saveStored('skep:mypet', mine.id);
        state.companionDraft = { id: '', name: '', pet: 'dog', palette: 'mint', motion: 'walk', visible: true };
        go('#/companions');
        showToast(`${clean} is saved`, 'check');
      } else {
        const comp = {
          id: `pet-${Date.now().toString(36)}`,
          name: clean, pet, palette, motion, visible, owner: 'me', added: 'now', replyIndex: 0,
          bio: `Your ${petLabel(pet).toLowerCase()}. Loves treats, walks and time with you.`,
          preview: `Say hi to ${clean}.`,
          messages: [{ me: false, text: (PET_SOUNDS[pet] || PET_SOUNDS.dog)[0], action: 'hop', time: now12() }]
        };
        state.companions.push(comp);
        state.myPet = comp.id;
        saveStored('skep:companions', state.companions);
        saveStored('skep:mypet', comp.id);
        state.companionDraft = { id: '', name: '', pet: 'dog', palette: 'mint', motion: 'walk', visible: true };
        go('#/companions');
        showToast(`${clean} is now your pet`, 'sparkles');
      }
    }
  });

  document.addEventListener('input', (event) => {
    const target = event.target;
    if (target.id === 'chatSearch') {
      state.chatQuery = target.value;
      refreshChatList();
    }
    if (target.id === 'chatInput') handleChatTyping(target);
    if (target.id === 'companionNameInput') {
      state.companionDraft.name = target.value;
      const stageName = $('#herPetStageName');
      if (stageName) stageName.textContent = target.value.trim() || 'Your pet';
    }
    if (target.id === 'npCaption') state.newPost.caption = target.value;
  });

  document.addEventListener('change', (event) => {
    const target = event.target;
    if (target.id !== 'npPhoto' && target.id !== 'npVideo') return;
    const file = target.files && target.files[0];
    if (!file) return;
    if (file.size > 30 * 1024 * 1024) { showToast('Pick a file under 30 MB', 'image'); target.value = ''; return; }
    const kind = target.id === 'npVideo' ? 'video' : 'image';
    const reader = new FileReader();
    reader.onload = () => {
      state.newPost.media = String(reader.result || '');
      const cap = $('#npCaption');
      if (cap) state.newPost.caption = cap.value;
      state.newPost.kind = kind;
      render(true);
    };
    reader.onerror = () => showToast('Could not open that file', 'image');
    reader.readAsDataURL(file);
  });

  document.addEventListener('dblclick', (event) => {
    const media = event.target.closest('.feed-media');
    if (!media || event.target.closest('button')) return;
    const likeBtn = media.querySelector('[data-action="like"]');
    if (!likeBtn) return;
    if (!state.liked.has(likeBtn.dataset.id)) toggleLike(likeBtn);
    if (!reduceMotion) {
      const burst = document.createElement('span');
      burst.className = 'feed-burst';
      burst.innerHTML = ico('heart');
      media.appendChild(burst);
      setTimeout(() => burst.remove(), 780);
    } else {
      showToast('Liked', 'heart');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (state.sheet) { closeSheet(); return; }
    if ($('#drawer').classList.contains('open')) closeDrawer();
  });

  /* Dock: hold and move along the navigation bar to pick a tab */
  const dock = $('#tabbar');
  let dockDrag = null;
  dock.addEventListener('pointerdown', (event) => {
    if (!auth || dock.hidden || (event.pointerType === 'mouse' && event.button !== 0)) return;
    const tabs = $$('.dock-tab', dock);
    if (!tabs.length) return;
    if (event.target.closest('.dock-post')) return;
    const pressed = event.target.closest('.dock-tab');
    dockDrag = {
      id: event.pointerId,
      tabs: tabs.map((el) => ({ el, rect: el.getBoundingClientRect() })),
      target: pressed || tabs.find((el) => el.classList.contains('active')) || null
    };
    dock.classList.add('dragging');
    if (dockDrag.target) setDockPreview(dockDrag.target);
    try { dock.setPointerCapture(event.pointerId); } catch (err) { /* capture is optional */ }
  });
  dock.addEventListener('pointermove', (event) => {
    if (!dockDrag || event.pointerId !== dockDrag.id) return;
    let hit = dockDrag.tabs.find((item) => event.clientX >= item.rect.left && event.clientX <= item.rect.right);
    if (!hit) {
      let bestDist = Infinity;
      dockDrag.tabs.forEach((item) => {
        const dist = Math.abs(event.clientX - (item.rect.left + item.rect.width / 2));
        if (dist < bestDist) { bestDist = dist; hit = item; }
      });
    }
    if (!hit || hit.el === dockDrag.target) return;
    dockDrag.target = hit.el;
    setDockPreview(hit.el);
  });
  dock.addEventListener('pointerup', (event) => {
    if (!dockDrag || event.pointerId !== dockDrag.id) return;
    const target = dockDrag.target;
    dockDrag = null;
    dock.classList.remove('dragging');
    if (!target || !auth) return;
    const route = target.dataset.route;
    if ((location.hash || '#/home') !== route) go(route);
  });
  dock.addEventListener('pointercancel', (event) => {
    if (!dockDrag || event.pointerId !== dockDrag.id) return;
    dockDrag = null;
    dock.classList.remove('dragging');
    renderTabbar(getRoute());
  });

  window.addEventListener('hashchange', () => {
    closeDrawer();
    if (state.sheet) closeSheet();
    render();
  });

  /* ============================================================
     Init
     ============================================================ */
  applyTheme(theme);
  if (!/^#\/(home|circles|circle\/|chats|chat\/|companions|companion\/|create-companion|new-post|alerts|profile|ask)/.test(location.hash || '')) {
    try { history.replaceState(null, '', '#/home'); } catch (err) { location.hash = '#/home'; }
  }
  render();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => { /* offline cache is optional */ });
    });
  }
})();
