(() => {
  'use strict';

  /* ============================================================
     Helpers
     ============================================================ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (value = '') => String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const pad2 = (n) => String(n).padStart(2, '0');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NOW = Date.now();
  const MIN = 60000;
  const HOUR = 60 * MIN;
  const INK_FORMAT = new Intl.NumberFormat('en-IN');

  const ICONS = {
    menu: '<path d="M4 7h16M4 12h11M4 17h16"/>',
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
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'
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

  const brandLockup = () => `<a class="brand-center" href="#/home" data-route="#/home" aria-label="Skep home">${mark(25)}<span class="wordmark sm">Skep</span></a>`;

  const baseUrl = () => location.href.split('#')[0];
  const fmtShort = (ms) => {
    if (ms <= 0) return 'Closed';
    const h = Math.floor(ms / HOUR);
    const m = Math.floor((ms % HOUR) / MIN);
    return h > 0 ? `${h}h ${m}m` : `${Math.max(1, m)}m`;
  };
  const fmtClock = (ms) => {
    if (ms <= 0) return 'Closed just now';
    const total = Math.floor(ms / 1000);
    return `${pad2(Math.floor(total / 3600))}:${pad2(Math.floor((total % 3600) / 60))}:${pad2(total % 60)}`;
  };
  const nowTime = () => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false });

  /* ============================================================
     Data
     ============================================================ */
  const SUGGESTIONS = [
    { icon: 'users', text: 'Find classmates with similar interests.', prompt: 'Find classmates with similar interests' },
    { icon: 'calendar', text: 'Explore campus events & group plans.', prompt: 'What is happening on campus this week?' },
    { icon: 'help', text: 'Get help from people at your college.', prompt: 'I need help with my ECON notes' }
  ];

  const CATS = [
    { key: 'all', label: 'All' },
    { key: 'ask', label: 'Asks' },
    { key: 'ride', label: 'Rides' },
    { key: 'group', label: 'Group buys' },
    { key: 'sale', label: 'For sale' },
    { key: 'event', label: 'Events' },
    { key: 'room', label: 'Rooms' }
  ];
  const CAT_LABEL = { ask: 'Asks', ride: 'Rides', group: 'Group buys', sale: 'For sale', event: 'Events', room: 'Rooms' };
  const CAT_TAG = { ask: 'Ask', ride: 'Ride', group: 'Group buy', sale: 'For sale', event: 'Event', room: 'Room' };

  const POSTS = [
    { id: 'p1', author: 'Ananya', initials: 'AN', grad: 'rose', college: 'Miranda House', cat: 'sale', time: '2h', dist: '0.4 km away', text: 'Selling my silver mesh watch — wore it twice and kept it back in the box. Pickup from Miranda House gate.', price: 1199, img: 'assets/watch.jpg', alt: 'Silver watch with a pale strap', likes: 24, views: 105 },
    { id: 'p2', author: 'Riya', initials: 'RI', grad: 'wine', college: 'Daulat Ram College', cat: 'ask', time: '3h', dist: '1.1 km away', text: 'Best place to print last-minute notes near North Campus? Need it before tomorrow’s test.', likes: 12, views: 86 },
    { id: 'p3', author: 'Ishita', initials: 'IS', grad: 'val', college: 'LSR', cat: 'group', time: '4h', dist: '2.1 km away', text: 'Hostel room refresh pool is open! Fairy lights, a mirror and cute organisers for under ₹450 if 10 of us join.', price: 449, img: 'assets/dorm.jpg', alt: 'A calm, bright room corner with plants and a table', likes: 41, views: 133 },
    { id: 'p4', author: 'Sanya', initials: 'SA', grad: 'plum', college: 'Gargi College', cat: 'ride', time: '5h', dist: '2.6 km away', text: 'Sharing an auto to Kamla Nagar around 6 pm. Two seats free — split the fare?', likes: 9, views: 54 },
    { id: 'p5', author: 'Meher', initials: 'ME', grad: 'sand', college: 'Jesus & Mary College', cat: 'event', time: '6h', dist: '3.4 km away', text: 'Mirage ’26 is this weekend at Gargi! Coming with me? The food stalls are supposed to be so good.', img: 'assets/fest.jpg', alt: 'Festival lights and confetti over a crowd', likes: 58, views: 241 },
    { id: 'p6', author: 'Tara', initials: 'TA', grad: 'rose', college: 'IP College', cat: 'room', time: '8h', dist: '4.2 km away', text: 'Looking for a roommate for a girls-only PG near North Campus. DM if you’re also looking for a calm, tidy space.', likes: 19, views: 122 },
    { id: 'p7', author: 'Aarohi', initials: 'AA', grad: 'wine', college: 'Miranda House', cat: 'ask', time: '1d', dist: '', text: 'Does anyone have the ECON 105 reading list? I’ll trade my macro notes for it.', likes: 15, views: 98, mine: true },
    { id: 'p8', author: 'Aarohi', initials: 'AA', grad: 'wine', college: 'Miranda House', cat: 'room', time: '2d', dist: '', text: 'Looking for one more girl to share a PG in Vijay Nagar. Quiet building, metro is a 5-minute walk.', likes: 11, views: 87, mine: true },
    { id: 'p9', author: 'Aarohi', initials: 'AA', grad: 'wine', college: 'Miranda House', cat: 'group', time: '2d', dist: '', text: 'Pooling for a stationery bundle before end-sems — 3 spots left. Print credits, highlighters and sticky notes included.', price: 249, img: 'assets/notes.jpg', alt: 'Notes and stationery on a study desk', likes: 22, views: 118, mine: true }
  ];

  const COMMENT_SEED = {
    p1: [
      { name: 'Meher', initials: 'ME', grad: 'sand', text: 'Is the price negotiable?', time: '1h' },
      { name: 'Ananya', initials: 'AN', grad: 'rose', text: 'A little, if you can pick it up today :)', time: '45m' }
    ],
    p2: [
      { name: 'Ishita', initials: 'IS', grad: 'val', text: 'Pradeep Photostat opposite Daulat Ram — open till 9 pm.', time: '2h' },
      { name: 'Tara', initials: 'TA', grad: 'rose', text: 'Campus Print Hub on Patel Chest Road is quick too.', time: '1h' }
    ],
    p3: [
      { name: 'Ananya', initials: 'AN', grad: 'rose', text: 'Just joined! Need fairy lights so badly.', time: '2h' },
      { name: 'Meher', initials: 'ME', grad: 'sand', text: 'Adding my mirror to the list if that helps?', time: '1h' }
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
    p9: [{ name: 'Meher', initials: 'ME', grad: 'sand', text: 'Count me in for one spot!', time: '1d' }]
  };

  const POOLS = [
    {
      id: 'pool1', title: 'Hostel Room Refresh Kit', kicker: 'Campus essentials', sub: 'Fairy lights, a mirror and two cute organisers.',
      was: 599, price: 449, best: 349, mid: 4, target: 10, joined: 7, watching: 133,
      img: 'assets/dorm.jpg', alt: 'A calm room corner with a table, plants and a mirror',
      closesAt: NOW + 2 * HOUR + 14 * MIN + 8 * 1000,
      pickup: 'Miranda House main gate · tomorrow, 5–7 pm', closesNote: 'Price drops as more girls join',
      about: 'A small-batch kit put together with a Delhi supplier: warm fairy lights, a round table mirror and two stackable organisers that fit hostel shelves. Pickup is from the main gate. If the pool reaches 10 girls, everyone pays ₹349.',
      members: [{ i: 'IS', g: 'val' }, { i: 'AN', g: 'rose' }, { i: 'ME', g: 'sand' }, { i: 'TA', g: 'plum' }]
    },
    {
      id: 'pool2', title: 'Glow Week Skincare Minis', kicker: 'Self-care week', sub: 'Sunscreen, a hydrating serum and a lip balm.',
      was: 799, price: 499, best: 399, mid: 4, target: 8, joined: 5, watching: 86,
      img: 'assets/glow.svg', alt: 'Illustration of a serum bottle, a face wash tube and a cream jar in rose tones',
      closesAt: NOW + 5 * HOUR + 40 * MIN + 25 * 1000,
      pickup: 'LSR back gate · Friday, 12–3 pm', closesNote: 'Best price unlocks at 8 joined',
      about: 'Travel-size picks for a full week of self-care: SPF 50 sunscreen, a hydrating serum and a tinted lip balm. Perfect to split with your roommates or try before buying the full size. The pool closes on Friday afternoon.',
      members: [{ i: 'RI', g: 'wine' }, { i: 'SA', g: 'plum' }, { i: 'AN', g: 'rose' }, { i: 'TA', g: 'rose' }]
    },
    {
      id: 'pool3', title: 'Silver Mesh Watch', kicker: 'Just missed', sub: 'Sold out in 38 minutes.', was: 1799, price: 1199, best: 1199, mid: 4, target: 6, joined: 6, watching: 0,
      img: 'assets/watch.jpg', alt: 'Silver watch with a pale strap', missed: true, about: ''
    },
    {
      id: 'pool4', title: 'Cozy Winter Hamper', kicker: 'Just missed', sub: 'A scarf, mittens and hot chocolate.', was: 1099, price: 699, best: 699, mid: 4, target: 6, joined: 6, watching: 0,
      img: 'assets/hamper.jpg', alt: 'A wrapped gift box with a red ribbon', missed: true, about: ''
    }
  ];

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
      id: 'c3', name: 'Hostel Room Refresh', initials: 'HR', grad: 'val', kind: 'group', verified: false, online: false,
      sub: 'Pool chat · 7 joined', time: '1h', unread: 0,
      replyAs: { sender: 'Ishita', initials: 'IS', grad: 'val' },
      messages: [
        { me: false, sender: 'Ishita', initials: 'IS', grad: 'val', text: 'Just joined the pool! Two more girls and we unlock ₹349 🎉', time: '11:05' },
        { me: true, text: 'Added the mirror to my saved list. It’s so cute!', time: '11:12' },
        { me: false, sender: 'Meher', initials: 'ME', grad: 'sand', text: 'I can pick up from the main gate on my way back.', time: '11:20' }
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
    c3: ['Just joined the pool! Two more girls and we unlock ₹349 🎉', 'I can pick up from the main gate on my way back.'],
    c4: ['Received! Sending the reading list now.', 'Let me know if any page is missing.'],
    c5: ['I saw a blue water bottle near the library steps today. Could be yours?', 'Dropping it at the notice desk by 4 pm.'],
    c6: ['Pradeep Photostat stays open till 9 pm — I got mine printed there.', 'Tell them Riya sent you, they print notes in 10 minutes.']
  };

  const ALERT_GROUPS = [
    {
      label: 'Today',
      items: [
        { id: 'n1', icon: 'heart', tone: '', title: 'Ananya liked your ask', body: '“Does anyone have the ECON 105 reading list?”', time: '12m', route: '#/discover' },
        { id: 'n2', icon: 'bag', tone: 'wine', title: 'Your pool needs 3 more girls', body: 'Hostel Room Refresh Kit is at ₹449. The best price of ₹349 unlocks at 10 joined.', time: '45m', route: '#/pool/pool1' },
        { id: 'n3', icon: 'chat', tone: '', title: 'Ishita sent you a message', body: '“I have the reading list — sending it now!”', time: '1h', route: '#/chat/c4' }
      ]
    },
    {
      label: 'Earlier',
      items: [
        { id: 'n4', icon: 'help', tone: 'sand', title: 'Riya answered your question', body: '“Pradeep Photostat stays open till 9 pm.”', time: '2d', route: '#/discover' },
        { id: 'n5', icon: 'users', tone: 'green', title: '16 girls viewed your post', body: 'Your roommate hunt in Vijay Nagar is getting noticed.', time: '3d', route: '#/profile' },
        { id: 'n6', icon: 'shield', tone: 'green', title: 'Your college email is verified', body: 'Welcome to Skep. Your campus circle is ready.', time: '5d', route: '#/profile' }
      ]
    }
  ];

  const QUICK_RESULTS = {
    event: { kicker: 'EVENT · THIS WEEKEND', title: 'Mirage ’26 at Gargi', meta: 'Inter-college fest · 241 views', img: 'assets/fest.jpg', route: '#/discover' },
    pool: { kicker: 'GROUP BUY · 3 SPOTS LEFT', title: 'Hostel Room Refresh Kit', meta: '₹449 now · best price ₹349', img: 'assets/dorm.jpg', route: '#/pool/pool1' },
    notes: { kicker: 'ASK · 2 ANSWERS', title: 'Where to print notes near campus', meta: 'Riya: “Pradeep Photostat, open till 9 pm”', img: 'assets/notes.jpg', route: '#/discover' },
    room: { kicker: 'ROOMMATE HUNT', title: 'Girls-only PG near Vijay Nagar', meta: 'Posted by Aarohi · 11 likes', img: 'assets/dorm.jpg', route: '#/profile' },
    friends: { kicker: 'CAMPUS MATCH', title: '6 girls near you like what you like', meta: 'Books, café hops and budget finds', img: 'assets/cafe.jpg', route: '#/discover' },
    watch: { kicker: 'FOR SALE · MIRANDA HOUSE', title: 'Silver mesh watch · ₹1,199', meta: 'Ananya · pickup near the college gate', img: 'assets/watch.jpg', route: '#/discover' }
  };

  /* ============================================================
     State
     ============================================================ */
  let theme = 'light';
  try { theme = localStorage.getItem('skep:theme') || 'light'; } catch (err) { /* storage can be blocked */ }

  const state = {
    feedFilter: 'all',
    feedQuery: '',
    profileTab: 'all',
    chatFilter: 'all',
    chatQuery: '',
    ideaIndex: 0,
    liked: new Set(),
    saved: new Set(),
    joined: new Set(),
    alertsRead: new Set(['n4', 'n5', 'n6']),
    comments: JSON.parse(JSON.stringify(COMMENT_SEED)),
    chats: JSON.parse(JSON.stringify(CHAT_SEED)),
    askMessages: [],
    sheet: null,
    timer: null
  };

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
  const currentPrice = (pool) => (pool.joined >= pool.target ? pool.best : pool.price);

  function filteredPosts() {
    const q = state.feedQuery.trim().toLowerCase();
    return POSTS.filter((post) => {
      if (state.feedFilter !== 'all' && post.cat !== state.feedFilter) return false;
      if (!q) return true;
      return [post.author, post.college, post.text, CAT_LABEL[post.cat] || ''].join(' ').toLowerCase().includes(q);
    });
  }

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

  function renderTabbar(route) {
    const bar = $('#tabbar');
    const tabs = [
      { key: 'home', route: '#/home', label: 'Ask', icon: 'sparkles' },
      { key: 'discover', route: '#/discover', label: 'Discover', icon: 'compass' },
      { key: 'chats', route: '#/chats', label: 'Chats', icon: 'chat' },
      { key: 'deals', route: '#/deals', label: 'Group buys', icon: 'bag' },
      { key: 'alerts', route: '#/alerts', label: 'Alerts', icon: 'bell' }
    ];
    if (!tabs.some((tab) => tab.key === route.name)) {
      bar.hidden = true;
      bar.innerHTML = '';
      return;
    }
    bar.hidden = false;
    bar.innerHTML = tabs.map((tab) => {
      const active = tab.key === route.name;
      let badge = '';
      if (tab.key === 'chats' && unreadChats() > 0) badge = `<span class="badge-num">${unreadChats()}</span>`;
      if (tab.key === 'alerts' && unreadAlerts() > 0) badge = `<span class="badge-num">${unreadAlerts()}</span>`;
      return `<button class="tab ${active ? 'active' : ''}" type="button" data-action="tab" data-route="${tab.route}" aria-label="${tab.label}" aria-current="${active ? 'page' : 'false'}">
        <span class="tab-icon">${ico(tab.icon)}${badge}</span>
        <span class="tab-label">${tab.label}</span>
      </button>`;
    }).join('');
  }

  function avatarStack(pool, size = 'xs') {
    const shown = pool.members.slice(0, 4);
    const extra = Math.max(0, pool.joined - shown.length);
    return `<span class="avatar-stack" data-pool-stack="${pool.id}" data-size="${size}">${shown.map((m) => avatar(m.i, m.g, size)).join('')}${extra ? `<span class="more">+${extra}</span>` : ''}</span>`;
  }

  /* ============================================================
     Home
     ============================================================ */
  function homeHTML() {
    const unread = unreadAlerts();
    return `<section class="screen home">
      ${mainTopbar(`<button class="icon-btn" type="button" data-route="#/alerts" aria-label="Open alerts">${ico('bell')}${unread ? `<span class="badge-num">${unread}</span>` : ''}</button>`)}
      <div class="home-inner">
        <div class="orb-stack" aria-hidden="true">
          <span class="orb-user av-ring">${avatar(initialsOf(displayName()), 'wine', 'lg')}</span>
          <span class="orb-bubble">${mark(40)}<span class="orb-flag">${ico('sparkles')}</span></span>
        </div>
        <span class="pill-brand">Verified · Women-only · Your campus</span>
        <h1 class="home-title">Hi <span class="hl">${esc(displayName())}</span>, what would you like to do today?</h1>
        <button class="notif-pill" type="button" data-route="#/alerts">${ico('bell')} ${unread ? `See notifications <span class="num">${unread}</span>` : 'You’re all caught up'}</button>
        <div class="home-suggestions">
          ${SUGGESTIONS.map((s, i) => `<button class="suggest-btn" type="button" style="animation: rise .55s var(--ease) both; animation-delay: ${130 + i * 70}ms" data-action="suggest" data-prompt="${esc(s.prompt)}">
            <span class="suggest-ico">${ico(s.icon)}</span>
            <span class="suggest-text">${esc(s.text)}</span>
            ${ico('chevron-right')}
          </button>`).join('')}
        </div>
      </div>
      <div class="home-composer screen-pad">
        <form class="composer" id="askForm" autocomplete="off">
          <button class="composer-btn" type="button" data-action="home-idea" aria-label="Fill in an idea">${ico('plus')}</button>
          <input id="askInput" type="text" placeholder="Ask your campus..." autocomplete="off" aria-label="Ask your campus">
          <button class="composer-btn primary" type="submit" aria-label="Send question">${ico('arrow-up')}</button>
        </form>
      </div>
    </section>`;
  }

  /* ============================================================
     Discover
     ============================================================ */
  function postHTML(post, i = 0) {
    const liked = state.liked.has(post.id);
    const cc = commentCount(post.id);
    const tag = CAT_TAG[post.cat] || 'Post';
    let media = '';
    if (post.img) {
      let badge = '';
      if (post.cat === 'group' && post.price) badge = `<span class="media-tag">Group buy · ₹${INK_FORMAT.format(post.price)}</span>`;
      else if (post.cat === 'sale' && post.price) badge = `<span class="media-tag">₹${INK_FORMAT.format(post.price)}</span>`;
      media = `<div class="post-media"><img src="${post.img}" alt="${esc(post.alt || 'Post image')}">${badge}</div>`;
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

  function feedHTML() {
    const list = filteredPosts();
    if (!list.length) {
      return `<div class="empty">
        <div class="empty-ico">${ico('search')}</div>
        <h3>No posts found</h3>
        <p>Try a different search or category. New posts from your campus show up here.</p>
        <button class="btn btn-soft btn-sm" type="button" data-action="reset-feed">Clear filters</button>
      </div>`;
    }
    return list.map((post, i) => postHTML(post, i)).join('');
  }

  function discoverHTML() {
    return `<section class="screen">
      ${mainTopbar()}
      <div class="page-head">
        <div><p class="eyebrow">Your campus, right now</p><h1 class="page-title">Discover</h1></div>
        <span class="live-chip"><i></i>Live</span>
      </div>
      <div class="search-box">
        ${ico('search')}
        <input id="feedSearch" type="text" role="searchbox" placeholder="Search posts, girls, colleges" value="${esc(state.feedQuery)}" autocomplete="off" aria-label="Search posts">
        ${state.feedQuery ? `<button class="search-clear" type="button" data-action="clear-feed" aria-label="Clear search">${ico('x')}</button>` : ''}
      </div>
      <div class="chips" id="feedChips">
        ${CATS.map((c) => `<button class="chip ${state.feedFilter === c.key ? 'active' : ''}" type="button" data-action="feed-chip" data-cat="${c.key}">${c.label}</button>`).join('')}
      </div>
      <div class="feed" id="feedList">${feedHTML()}</div>
    </section>`;
  }

  function refreshFeed() {
    const list = $('#feedList');
    if (!list) return;
    list.innerHTML = feedHTML();
    $$('#feedChips .chip').forEach((chip) => chip.classList.toggle('active', chip.dataset.cat === state.feedFilter));
  }

  /* ============================================================
     Group buys
     ============================================================ */
  function poolCardHTML(pool, i) {
    const price = currentPrice(pool);
    const off = Math.max(1, Math.round((1 - price / pool.was) * 100));
    const pct = Math.min(100, Math.round((pool.joined / pool.target) * 100));
    const saved = state.saved.has(pool.id);
    const joined = state.joined.has(pool.id);
    return `<article class="pool-card" style="--i:${i}">
      <div class="pool-media">
        <img src="${pool.img}" alt="${esc(pool.alt || pool.title)}">
        <span class="off-pill">${off}% off</span>
        <button class="save-btn ${saved ? 'saved' : ''}" type="button" data-action="save" data-id="${pool.id}" aria-label="${saved ? 'Remove from saved' : 'Save pool'}" aria-pressed="${saved}">${ico('bookmark')}</button>
      </div>
      <div class="pool-body">
        <p class="pool-kicker">${ico('clock')}<span data-pool-kicker="${pool.id}">Closes in ${fmtShort(pool.closesAt - Date.now())}</span></p>
        <h3 class="pool-name">${esc(pool.title)}</h3>
        <p class="pool-sub">${esc(pool.sub)}</p>
        <div class="pool-price"><strong data-pool-price="${pool.id}">₹${price}</strong><s>₹${pool.was}</s><span class="best-pill">Best ₹${pool.best}</span></div>
        <div class="pool-social">${avatarStack(pool, 'xs')}<span><b data-pool-joined="${pool.id}">${pool.joined}</b> of ${pool.target} joined</span></div>
        <div class="progress"><i data-pool-bar="${pool.id}" style="width:${pct}%"></i></div>
        <div class="pool-actions">
          <button class="btn btn-soft btn-sm" type="button" data-route="#/pool/${pool.id}">View pool</button>
          <button class="btn btn-primary btn-sm" type="button" data-action="join" data-id="${pool.id}" data-from="card" ${joined ? 'disabled' : ''}>${joined ? 'Joined ✓' : 'Join'}</button>
        </div>
      </div>
    </article>`;
  }

  function missedCardHTML(pool, i) {
    return `<article class="missed-card" style="--i:${i}">
      <div class="missed-media"><img src="${pool.img}" alt="${esc(pool.alt || pool.title)}"><span class="sold-stamp">SOLD OUT</span></div>
      <div class="missed-body">
        <h3 class="missed-name">${esc(pool.title)}</h3>
        <div class="missed-row"><strong>₹${pool.price}</strong><s>₹${pool.was}</s></div>
        <button class="btn btn-soft btn-sm btn-block" type="button" data-action="missed" data-id="${pool.id}">View</button>
      </div>
    </article>`;
  }

  function dealsHTML() {
    return `<section class="screen deals">
      ${mainTopbar()}
      <div class="page-head">
        <div><p class="eyebrow">Better together</p><h1 class="page-title">Group buys</h1></div>
        <div class="deals-head-right"><span class="saved-pill">${ico('bookmark')}<span id="savedCount">${state.saved.size} saved</span></span></div>
      </div>
      <p class="page-sub screen-pad" style="margin-top:-6px;padding-bottom:6px">Pool with campus girls. The more who join, the less everyone pays.</p>
      <div class="section-head"><h2 class="section-title">Live pools</h2><span class="live-chip"><i></i>Open now</span></div>
      <div class="pool-scroll">${POOLS.filter((p) => !p.missed).map((p, i) => poolCardHTML(p, i)).join('')}</div>
      <div class="section-head"><div><h2 class="section-title">Just missed</h2><p class="section-sub">Don’t miss out on the next one!</p></div><span class="section-note">Sold out</span></div>
      <div class="missed-grid">${POOLS.filter((p) => p.missed).map((p, i) => missedCardHTML(p, i)).join('')}</div>
      <div class="trust-note">${ico('shield')}<div><strong>Pools you can trust</strong>Every pool starts with a verified student. Your payment is protected until the pool closes.</div></div>
    </section>`;
  }

  function ladderHTML(pool) {
    const steps = [
      { label: `₹${pool.was}`, cap: 'Started', done: true },
      { label: `₹${pool.price}`, cap: `${pool.mid} joined`, done: pool.joined >= pool.mid },
      { label: `₹${pool.best}`, cap: `${pool.target} joined`, done: pool.joined >= pool.target }
    ];
    return steps.map((s) => `<div class="ladder-step ${s.done ? 'done' : ''}"><span class="ladder-dot">${ico('check')}</span><b>${s.label}</b><span>${s.cap}</span></div>`).join('');
  }

  function poolHTML(id) {
    const pool = POOLS.find((p) => p.id === id);
    if (!pool || pool.missed) {
      return `<section class="screen">
        <header class="topbar"><button class="icon-btn plain" type="button" data-action="back" data-fallback="#/deals" aria-label="Go back">${ico('chevron-left')}</button>${brandLockup()}<span></span></header>
        <div class="empty"><div class="empty-ico">${ico('bag')}</div><h3>This pool has closed</h3><p>Look for a new pool in Group buys. New ones open every week.</p><button class="btn btn-primary btn-sm" type="button" data-route="#/deals">See live pools</button></div>
      </section>`;
    }
    const price = currentPrice(pool);
    const off = Math.max(1, Math.round((1 - price / pool.was) * 100));
    const pct = Math.min(100, Math.round((pool.joined / pool.target) * 100));
    const isJoined = state.joined.has(pool.id);
    const saved = state.saved.has(pool.id);
    return `<section class="screen pool-detail">
      <div class="pool-hero">
        <img src="${pool.img}" alt="${esc(pool.alt || pool.title)}">
        <div class="hero-shade"></div>
        <div class="hero-top">
          <button class="icon-btn" type="button" data-action="back" data-fallback="#/deals" aria-label="Go back">${ico('chevron-left')}</button>
          <div class="hero-actions">
            <button class="icon-btn ${saved ? 'saved' : ''}" type="button" data-action="save" data-id="${pool.id}" aria-label="${saved ? 'Remove from saved' : 'Save pool'}" aria-pressed="${saved}">${ico('bookmark')}</button>
            <button class="icon-btn" type="button" data-action="invite" data-id="${pool.id}" aria-label="Share pool">${ico('share')}</button>
          </div>
        </div>
        <span class="hero-pill" data-hero-pill><i></i>${isJoined ? 'You’re in this pool' : 'Live pool'}</span>
      </div>
      <div class="detail-body">
        <div class="detail-head">
          <p class="eyebrow">${esc(pool.kicker)}</p>
          <h1 class="detail-title">${esc(pool.title)}</h1>
          <p class="detail-sub">${esc(pool.sub)}</p>
          <div class="detail-price"><strong data-pool-price="${pool.id}">₹${price}</strong><s>₹${pool.was}</s><span class="off-tag">${off}% off</span></div>
          <p class="price-caption">Best price so far · <b>₹${pool.best}</b> when ${pool.target} girls join</p>
        </div>
        <div class="social-row">${avatarStack(pool, 'sm')}<span><b data-pool-joined="${pool.id}">${pool.joined}</b> girls joined</span><span class="dot"></span><span>${pool.watching} viewing</span></div>
        <div class="info-card" style="--i:1">
          <div class="info-row">${ico('map-pin')}<div><strong>Campus pickup</strong><span>${esc(pool.pickup)}</span></div></div>
          <div class="divider"></div>
          <div class="info-row">${ico('clock')}<div><strong class="timer-num" data-pool-timer="${pool.id}">Closes in ${fmtClock(pool.closesAt - Date.now())}</strong><span>${esc(pool.closesNote)}</span></div></div>
        </div>
        <div class="ladder-card" style="--i:2">
          <div class="row-between"><strong>Pool progress</strong><span><b data-pool-joined="${pool.id}">${pool.joined}</b> of ${pool.target} joined</span></div>
          <div class="progress big"><i data-pool-bar="${pool.id}" style="width:${pct}%"></i></div>
          <div class="ladder" data-ladder="${pool.id}">${ladderHTML(pool)}</div>
        </div>
        <div class="about-card" style="--i:3"><h3>About this pool</h3><p>${esc(pool.about)}</p></div>
        <div class="safety-line">${ico('shield')}Verified students only · Every pool is checked by Skep</div>
      </div>
      <div class="sticky-cta">
        ${isJoined
          ? `<button class="btn btn-primary btn-block" type="button" data-action="invite" data-id="${pool.id}">${ico('send')} Invite a friend${pool.joined >= pool.target ? '' : ` to unlock ₹${pool.best}`}</button>`
          : `<button class="btn btn-primary btn-block" type="button" data-action="join" data-id="${pool.id}" data-from="detail" data-join-cta="${pool.id}">${ico('bag')} Join pool · ₹${price}</button>`}
      </div>
    </section>`;
  }

  function syncPoolUI(pool) {
    const joined = pool.joined;
    const price = currentPrice(pool);
    const pct = Math.min(100, Math.round((joined / pool.target) * 100));

    $$(`[data-pool-joined="${pool.id}"]`).forEach((el) => { el.textContent = joined; });
    $$(`[data-pool-bar="${pool.id}"]`).forEach((el) => { el.style.width = `${pct}%`; });
    $$(`[data-pool-price="${pool.id}"]`).forEach((el) => { el.textContent = `₹${price}`; });
    $$(`[data-pool-stack="${pool.id}"]`).forEach((el) => {
      const size = el.dataset.size || 'xs';
      el.outerHTML = avatarStack(pool, size);
    });
    $$(`[data-ladder="${pool.id}"] .ladder-step`).forEach((step, idx) => {
      const done = [true, joined >= pool.mid, joined >= pool.target][idx];
      step.classList.toggle('done', Boolean(done));
    });
    $$(`[data-action="join"][data-id="${pool.id}"][data-from="card"]`).forEach((btn) => {
      btn.textContent = 'Joined ✓';
      btn.disabled = true;
    });
    const cta = $(`[data-join-cta="${pool.id}"]`);
    if (cta) {
      cta.dataset.action = 'invite';
      cta.removeAttribute('data-from');
      cta.removeAttribute('data-join-cta');
      cta.innerHTML = `${ico('send')} Invite a friend${joined >= pool.target ? '' : ` to unlock ₹${pool.best}`}`;
    }
    const heroPill = $('[data-hero-pill]');
    if (heroPill) heroPill.innerHTML = '<i></i>You’re in this pool';
  }

  function joinPool(id, btn) {
    const pool = POOLS.find((p) => p.id === id);
    if (!pool) return;
    if (state.joined.has(id)) { invitePool(id); return; }
    state.joined.add(id);
    if (pool.joined < pool.target) pool.joined += 1;
    pool.members.unshift({ i: 'AA', g: 'wine' });
    syncPoolUI(pool);
    if (btn) {
      btn.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(.94)' }, { transform: 'scale(1)' }],
        { duration: 380, easing: 'cubic-bezier(.34,1.56,.64,1)' }
      );
    }
    showToast(pool.joined >= pool.target ? 'Pool unlocked! You’re getting the best price.' : 'You’re in! Invite a friend to unlock the best price.', 'sparkles');
  }

  function invitePool(id) {
    const pool = POOLS.find((p) => p.id === id);
    if (!pool) return;
    copyString(`Join my Skep pool for ${pool.title} — ₹${currentPrice(pool)} for ${pool.target} girls! ${baseUrl()}#/pool/${pool.id}`);
    showToast('Invite link copied', 'send');
  }

  function toggleSave(id) {
    const pool = POOLS.find((p) => p.id === id);
    if (!pool) return;
    let saved;
    if (state.saved.has(id)) { state.saved.delete(id); saved = false; } else { state.saved.add(id); saved = true; }
    $$(`[data-action="save"][data-id="${id}"]`).forEach((btn) => {
      btn.classList.toggle('saved', saved);
      btn.setAttribute('aria-pressed', String(saved));
      btn.setAttribute('aria-label', saved ? 'Remove from saved' : 'Save pool');
    });
    const count = $('#savedCount');
    if (count) count.textContent = `${state.saved.size} saved`;
    showToast(saved ? 'Saved to your pools' : 'Removed from saved', 'bookmark');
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
      <p class="page-sub screen-pad" style="margin-top:-6px;padding-bottom:13px">Likes, replies, pool updates and campus news.</p>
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
  function chatRowHTML(chat, i) {
    const last = chat.messages[chat.messages.length - 1];
    const preview = `${last.me ? 'You: ' : ''}${last.text}`;
    return `<button class="chat-row" type="button" data-action="open-chat" data-id="${chat.id}" style="--i:${i}">
      <span class="chat-ava">${avatar(chat.initials, chat.grad, 'lg', { online: chat.online })}</span>
      <span class="chat-copy">
        <span class="chat-name">${esc(chat.name)}${chat.verified ? verified() : ''}</span>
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
        <div><p class="eyebrow">Talk to your campus</p><h1 class="page-title">Chats</h1></div>
        <span class="live-chip">${unread ? `<i></i>${unread} unread` : `${ico('check')} All read`}</span>
      </div>
      <p class="page-sub screen-pad" style="margin-top:-6px;padding-bottom:12px">Private chats, pool groups and campus rooms.</p>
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
    return `<div class="bubble-row ${msg.me ? 'me' : ''}">
      ${!msg.me ? avatar(msg.initials || chat.initials, msg.grad || chat.grad, 'xs') : ''}
      <div class="bubble-wrap">
        ${showSender ? `<span class="bubble-sender">${esc(msg.sender || chat.name)}</span>` : ''}
        <div class="bubble">${esc(msg.text)}</div>
        <span class="bubble-meta">${esc(msg.time)}</span>
      </div>
    </div>`;
  }

  function typingHTML(chat) {
    return `<div class="bubble-row" id="typingRow">${avatar(chat.initials, chat.grad, 'xs')}<div class="bubble-wrap"><div class="bubble typing-bubble"><i></i><i></i><i></i></div></div></div>`;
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
        ${avatar(chat.initials, chat.grad, 'md', { online: chat.online })}
        <div class="topbar-title"><div><strong>${esc(chat.name)}${chat.verified ? verified() : ''}</strong><span>${esc(chat.sub)}</span></div></div>
        <span class="chat-lock" title="Verified students only" aria-label="Verified students only">${ico('lock')}</span>
      </header>
      <div class="chat-thread" id="chatThread">
        <span class="chat-day">Today</span>
        ${bubbles}
      </div>
      <form class="chat-composer" id="chatForm" data-chat="${chat.id}" autocomplete="off">
        <button class="emoji-btn" type="button" data-action="quick-emoji" aria-label="Add a smile">${ico('smile')}</button>
        <div class="composer">
          <input id="chatInput" type="text" placeholder="Message ${esc(chat.name.split(' ')[0])}..." autocomplete="off" aria-label="Message">
          <button class="composer-btn primary" type="submit" aria-label="Send message">${ico('arrow-up')}</button>
        </div>
      </form>
    </section>`;
  }

  function sendChat(form) {
    const chat = state.chats.find((c) => c.id === form.dataset.chat);
    const input = $('#chatInput', form);
    if (!chat || !input) return;
    const text = input.value.trim();
    if (!text) return;
    const msg = { me: true, text, time: nowTime() };
    chat.messages.push(msg);
    chat.time = 'now';
    input.value = '';
    const thread = $('#chatThread');
    if (thread) {
      thread.insertAdjacentHTML('beforeend', bubbleHTML(chat, msg, false));
      thread.insertAdjacentHTML('beforeend', typingHTML(chat));
      scrollToBottom(true);
    }
    input.focus({ preventScroll: true });
    const chatId = chat.id;
    setTimeout(() => {
      const current = state.chats.find((c) => c.id === chatId);
      if (!current) return;
      const list = REPLIES[chatId] || ['Sounds good!'];
      const idx = (current.replyIndex || 0) % list.length;
      current.replyIndex = (current.replyIndex || 0) + 1;
      const reply = { me: false, text: list[idx], time: nowTime() };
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
      const onThisChat = getRoute().name === 'chat' && getRoute().id === chatId;
      if (onThisChat) {
        const t = $('#chatThread');
        if (t) {
          const typing = $('#typingRow');
          if (typing) typing.remove();
          t.insertAdjacentHTML('beforeend', bubbleHTML(current, reply, current.kind === 'group'));
          scrollToBottom(true);
        }
      } else {
        current.unread = (current.unread || 0) + 1;
      }
    }, 1150);
  }

  /* ============================================================
     Profile
     ============================================================ */
  function profileHTML() {
    const tabs = [{ key: 'all', label: 'All' }, { key: 'ask', label: 'Asks' }, { key: 'room', label: 'Rooms' }, { key: 'group', label: 'Group buys' }];
    const mine = POSTS.filter((post) => post.mine && (state.profileTab === 'all' || post.cat === state.profileTab));
    return `<section class="screen">
      <div class="profile-cover">
        <span class="cover-word" aria-hidden="true">skep</span>
        <div class="profile-top">
          <button class="icon-btn" type="button" data-action="back" data-fallback="#/discover" aria-label="Go back">${ico('chevron-left')}</button>
          <button class="icon-btn" type="button" data-action="share-profile" aria-label="Share profile">${ico('share')}</button>
        </div>
      </div>
      <div class="profile-body">
        <div class="profile-avatar av-ring">${avatar('AA', 'wine', 'xl')}${verified()}</div>
        <h1 class="profile-name">${esc(displayName())} ${verified()}</h1>
        <p class="handle">${esc(handleOf())}</p>
        <div class="profile-tags">
          <span class="tag">${ico('shield')} Verified student</span>
          <span class="tag outline">Miranda House</span>
          <span class="tag outline">Economics ’27</span>
        </div>
        <p class="bio">Finding the best momos near campus · always up for a group buy · here for hostel tips and honest notes.</p>
        <div class="stat-grid">
          <div class="stat-card">${ico('shield')}<strong>166</strong><span>Trust score</span></div>
          <div class="stat-card">${ico('bag')}<strong>4</strong><span>Pools joined</span></div>
          <div class="stat-card">${ico('eye')}<strong>3.0k</strong><span>Views</span></div>
        </div>
        <div class="level-card">
          <div class="level-top">
            <span class="level-ico">${ico('star')}</span>
            <div class="level-copy"><strong>Next: Campus Star</strong><span>You’re 8 karma away. Complete “Listed for sale” to get there.</span></div>
            <span class="level-pct">89%</span>
          </div>
          <div class="progress"><i style="width:89%"></i></div>
        </div>
        <div class="verify-card">
          <span class="level-ico">${ico('shield')}</span>
          <div class="verify-copy"><strong>Miranda House verified</strong><span>College email verified · Class of 2027</span></div>
          <span class="verify-check">${ico('check')}</span>
        </div>
      </div>
      <div class="chips profile-tabs">
        ${tabs.map((t) => `<button class="chip ${state.profileTab === t.key ? 'active' : ''}" type="button" data-action="profile-tab" data-tab="${t.key}">${t.label}</button>`).join('')}
      </div>
      <div class="feed profile-feed">
        ${mine.length ? mine.map((post, i) => postHTML(post, i)).join('') : `<div class="empty"><div class="empty-ico">${ico('grid')}</div><h3>Nothing here yet</h3><p>Posts you share in this category will appear here.</p><button class="btn btn-soft btn-sm" type="button" data-action="profile-tab" data-tab="all">Show all posts</button></div>`}
      </div>
    </section>`;
  }

  /* ============================================================
     Ask Skep helper
     ============================================================ */
  function answerFor(question) {
    const q = question.toLowerCase();
    const R = QUICK_RESULTS;
    if (/(event|fest|weekend|plan|party|mirage)/.test(q)) {
      return { text: 'This week looks lively. Two plans girls on campus are talking about:', results: [R.event, R.pool] };
    }
    if (/(classmate|friend|interest|similar|match|meet)/.test(q)) {
      return { text: 'You’re in good company. Here’s where girls with similar interests are hanging out:', results: [R.friends, R.pool] };
    }
    if (/(note|econ|study|print|exam|help|reading)/.test(q)) {
      return { text: 'Your campus is quick to help. Start with these:', results: [R.notes, R.pool] };
    }
    if (/(room|roommate|pg|hostel)/.test(q)) {
      return { text: 'Two girls-friendly options near campus are getting attention today:', results: [R.room, R.pool] };
    }
    if (/(buy|sell|watch|deal|price|shop|sale)/.test(q)) {
      return { text: 'I found a few good campus deals for you:', results: [R.watch, R.pool] };
    }
    return { text: 'Here’s what I found on Skep for you today:', results: [R.pool, R.event] };
  }

  function askMsgHTML(msg) {
    if (msg.role === 'user') {
      return `<div class="ask-msg me"><div class="ask-content"><div class="ask-bubble">${esc(msg.text)}</div></div></div>`;
    }
    const results = msg.results && msg.results.length
      ? `<div class="result-list">${msg.results.map((r) => `<button class="result-card" type="button" data-action="result" data-route="${r.route}">
          <img class="result-img" src="${r.img}" alt="">
          <span class="result-copy"><span class="result-kicker">${esc(r.kicker)}</span><span class="result-title">${esc(r.title)}</span><span class="result-meta">${esc(r.meta)}</span></span>
          <span class="result-arrow">${ico('chevron-right')}</span>
        </button>`).join('')}</div>`
      : '';
    return `<div class="ask-msg"><span class="ask-orb">${ico('sparkles')}</span><div class="ask-content"><div class="ask-bubble">${esc(msg.text)}</div>${results}</div></div>`;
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
      { role: 'skep', text: answer.text, results: answer.results }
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
      state.askMessages.push({ role: 'skep', text: answer.text, results: answer.results });
      const t = $('#askThread');
      if (t) {
        t.insertAdjacentHTML('beforeend', askMsgHTML({ role: 'skep', text: answer.text, results: answer.results }));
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
        <div class="drawer-stat"><strong>4</strong><span>Pools</span></div>
        <div class="drawer-stat"><strong>3.0k</strong><span>Views</span></div>
      </div>
      <p class="drawer-label">Your space</p>
      <nav class="drawer-nav" aria-label="Your space">
        ${drawerLink('profile', 'My profile', 'users', active === 'profile')}
        ${drawerLink('discover', 'Discover', 'compass', active === 'discover')}
        ${drawerLink('chats', 'Chats', 'chat', active === 'chats', unreadChats())}
        ${drawerLink('deals', 'Group buys', 'bag', active === 'deals')}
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
      const post = POSTS.find((p) => p.id === state.sheet.postId);
      const comments = state.comments[state.sheet.postId] || [];
      html = `${sheetHead('Comments', post ? `On ${post.author}’s post` : 'Campus conversation')}
        <div class="sheet-body"><div class="comments-list">${comments.length ? comments.map((c, i) => commentHTML(c, i)).join('') : '<div class="sheet-empty">No comments yet. Start the conversation.</div>'}</div></div>
        <form class="sheet-form" id="commentForm" data-post="${state.sheet.postId}" autocomplete="off">
          <div class="composer"><input id="commentInput" type="text" placeholder="Add a comment..." autocomplete="off" aria-label="Add a comment"><button class="composer-btn primary" type="submit" aria-label="Post comment">${ico('arrow-up')}</button></div>
        </form>`;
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
    } else if (state.sheet.type === 'missed') {
      const pool = POOLS.find((p) => p.id === state.sheet.poolId);
      if (pool) {
        html = `${sheetHead('Sold out', 'This pool closed at a great price')}
          <div class="sheet-body">
            <img src="${pool.img}" alt="${esc(pool.alt || pool.title)}" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:18px;filter:saturate(.65)">
            <div style="padding:12px 2px 4px">
              <p class="eyebrow">Just missed</p>
              <h3 style="font-family:'Fraunces',Georgia,serif;font-size:23px;margin-top:4px;color:var(--ink-strong)">${esc(pool.title)}</h3>
              <p class="page-sub">It closed at <b style="color:var(--brand)">₹${pool.price}</b> <s>₹${pool.was}</s>. Join the waitlist and we’ll ping you when a new pool opens.</p>
            </div>
          </div>
          <div class="sheet-cta" style="padding:4px 16px calc(16px + env(safe-area-inset-bottom))"><button class="btn btn-primary btn-block" type="button" data-action="notify-missed" data-id="${pool.id}">${ico('bell')} Notify me</button></div>`;
      }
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
    const post = POSTS.find((p) => p.id === btn.dataset.id);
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
    const post = POSTS.find((p) => p.id === id);
    if (!post) return;
    copyString(`${post.author} on Skep: “${post.text}” — ${baseUrl()}#/discover`);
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
  const displayName = () => (auth && auth.name) || 'Aarohi';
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
    if (!/^#\/(home|discover|chats|chat\/|deals|pool\/|alerts|profile|ask)/.test(location.hash || '')) {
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
      case 'discover': return discoverHTML();
      case 'chats': return chatsHTML();
      case 'chat': return chatHTML(route.id);
      case 'deals': return dealsHTML();
      case 'pool': return poolHTML(route.id);
      case 'alerts': return alertsHTML();
      case 'profile': return profileHTML();
      case 'ask': return askHTML();
      default: return homeHTML();
    }
  }

  function startPoolTimer(id) {
    const pool = POOLS.find((p) => p.id === id);
    if (!pool) return;
    const tick = () => {
      const el = document.querySelector(`[data-pool-timer="${id}"]`);
      if (!el) { clearInterval(state.timer); state.timer = null; return; }
      el.textContent = `Closes in ${fmtClock(pool.closesAt - Date.now())}`;
    };
    tick();
    state.timer = setInterval(tick, 1000);
  }

  function render(preserveScroll = false) {
    clearInterval(state.timer);
    state.timer = null;
    const view = $('#view');
    if (!auth) {
      closeDrawer();
      if (state.sheet) { state.sheet = null; renderSheet(); }
      view.innerHTML = authHTML();
      const bar = $('#tabbar');
      bar.hidden = true;
      bar.innerHTML = '';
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
    const route = getRoute();
    view.innerHTML = screenFor(route);
    renderTabbar(route);
    renderDrawer(route);
    view.scrollTop = preserveScroll ? scrollTop : 0;
    if (!preserveScroll) {
      view.classList.remove('enter');
      void view.offsetWidth;
      if (!reduceMotion) view.classList.add('enter');
    }
    if (route.name === 'pool' && route.id) startPoolTimer(route.id);
    if (route.name === 'ask') scrollToBottom(false);
    if (route.name === 'chat' && route.id) {
      requestAnimationFrame(() => { view.scrollTop = view.scrollHeight; });
    }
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
      case 'open-drawer': openDrawer(); break;
      case 'close-drawer': closeDrawer(); break;
      case 'drawer-nav': closeDrawer(); go(el.dataset.route); break;
      case 'tab': go(el.dataset.route); break;
      case 'back': go(el.dataset.fallback || '#/discover'); break;
      case 'toggle-theme':
        applyTheme(theme === 'dark' ? 'light' : 'dark');
        renderDrawer(getRoute());
        break;
      case 'open-safety': state.sheet = { type: 'safety' }; renderSheet(); break;
      case 'close-sheet': closeSheet(); break;
      case 'suggest': openAsk(el.dataset.prompt || ''); break;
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
        copyString(`${displayName()} on Skep · Miranda House · verified student — ${baseUrl()}#/profile`);
        showToast('Profile link copied', 'check');
        break;
      case 'feed-chip': {
        state.feedFilter = el.dataset.cat;
        refreshFeed();
        const active = $(`#feedChips .chip[data-cat="${state.feedFilter}"]`);
        if (active) active.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest', inline: 'center' });
        break;
      }
      case 'clear-feed':
        state.feedQuery = '';
        render(true);
        { const input = $('#feedSearch'); if (input) input.focus(); }
        break;
      case 'reset-feed':
        state.feedFilter = 'all';
        state.feedQuery = '';
        render();
        break;
      case 'save': toggleSave(el.dataset.id); break;
      case 'join': joinPool(el.dataset.id, el); break;
      case 'invite': invitePool(el.dataset.id); break;
      case 'missed': state.sheet = { type: 'missed', poolId: el.dataset.id }; renderSheet(); break;
      case 'notify-missed': closeSheet(); showToast('We’ll tell you when a new pool opens', 'bell'); break;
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
      case 'result': go(el.dataset.route); break;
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
    }
  });

  document.addEventListener('input', (event) => {
    const target = event.target;
    if (target.id === 'feedSearch') {
      state.feedQuery = target.value;
      refreshFeed();
      const box = target.closest('.search-box');
      let clear = box ? box.querySelector('.search-clear') : null;
      if (box && target.value && !clear) {
        box.insertAdjacentHTML('beforeend', `<button class="search-clear" type="button" data-action="clear-feed" aria-label="Clear search">${ico('x')}</button>`);
      } else if (box && !target.value && clear) {
        clear.remove();
      }
    } else if (target.id === 'chatSearch') {
      state.chatQuery = target.value;
      refreshChatList();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (state.sheet) { closeSheet(); return; }
    if ($('#drawer').classList.contains('open')) closeDrawer();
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
  if (!/^#\/(home|discover|chats|chat\/|deals|pool\/|alerts|profile|ask)/.test(location.hash || '')) {
    try { history.replaceState(null, '', '#/home'); } catch (err) { location.hash = '#/home'; }
  }
  render();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => { /* offline cache is optional */ });
    });
  }
})();
