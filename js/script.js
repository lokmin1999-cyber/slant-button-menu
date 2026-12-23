const icons = {
  power: '<path d="M12 3v9M7 6a8 8 0 1 0 10 0"/>',
  loader: '<path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.5 3.5M15.5 15.5 19 19M5 19l3.5-3.5M15.5 8.5 19 5"/>',
  download: '<path d="m6 5 6 6 6-6M6 13l6 6 6-6"/>',
  chat: '<path class="solid" d="M12 4c5.5 0 9 3 9 7s-3.500 7-9 7l-6 3 1-4.500C4.500 15 3 13 3 11c0-4 3.500-7 9-7z"/>',
  search: '<circle cx="14" cy="10" r="6"/><path d="m9.500 14.500-6 6"/>',
  gear: '<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
  home: '<path class="solid" d="m3 11 9-8 9 8h-3v10h-4v-6h-4v6H6V11z"/>',
  folder: '<path class="solid" d="M3 5h7l2 3h9v11H3z"/>',
  share: '<circle cx="5" cy="12" r="2"/><circle cx="18" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><path d="m7 11 9-5M7 13l9 5"/>',
  user: '<circle class="solid" cx="12" cy="7" r="4"/><path class="solid" d="M5 21c0-12 14-12 14 0z"/>',
  pencil: '<path d="m4 20 1-5L16 4l4 4L9 19zM14 6l4 4"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="1"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
  heart: '<path class="solid" d="M12 20 4 12c-5-6 3-12 8-6 5-6 13 0 8 6z"/>',
  feed: '<circle class="solid" cx="6" cy="18" r="2"/><path d="M5 11a8 8 0 0 1 8 8M5 4a15 15 0 0 1 15 15"/>',
  volume: '<path class="solid" d="M4 9h4l7-5v16l-7-5H4z"/><path d="M19 9v6"/>',
  star: '<path class="solid" d="m12 3 2.700 6 6.300.500-4.800 4.300 1.500 6.400L12 16.800l-5.700 3.400 1.500-6.400L3 9.500 9.300 9z"/>',
  pin: '<path d="M12 21C3 12 6 3 12 3s9 9 0 18z"/><circle cx="12" cy="9" r="2"/>',
  eye: '<path d="M2 12c5-9 15-9 20 0-5 9-15 9-20 0z"/><circle class="solid" cx="12" cy="12" r="3"/>'
};

const colors = {
  teal: ['#0a7794', '#07566b'], green: ['#4caf8d', '#2f7a60'], yellow: ['#f2b90c', '#b88a08'],
  orange: ['#ee8611', '#ab5f0b'], purple: ['#8e44a0', '#5c2a6b'], mint: ['#47d1a4', '#2f9174'],
  blue: ['#6480e0', '#40559c'], red: ['#f94d4d', '#b23333'], pink: ['#b5447e', '#7c2d55'],
  emerald: ['#22ab80', '#177558']
};

// [label, icon, color, isSmallTile], listed row by row
const items = [
  ['Activate', 'power', 'teal'], ['Loading', 'loader', 'pink', true], ['Download', 'download', 'green'],
  ['Support', 'chat', 'yellow'], ['Search', 'search', 'orange', true], ['Settings', 'gear', 'purple'],
  ['Home', 'home', 'mint'], ['Folder', 'folder', 'teal', true], ['Share', 'share', 'blue'],
  ['Profile', 'user', 'red'], ['Edit', 'pencil', 'green', true], ['Security', 'lock', 'pink'],
  ['Likes', 'heart', 'orange'], ['Feed', 'feed', 'yellow', true], ['Volume', 'volume', 'emerald'],
  ['Bookmark', 'star', 'yellow'], ['Location', 'pin', 'blue', true], ['Overview', 'eye', 'teal']
];

const menu = document.getElementById('menu');
const status = document.getElementById('status');

items.forEach(([name, icon, color, small]) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = small ? 'btn tile' : 'btn';
  btn.style.setProperty('--c', colors[color][0]);
  btn.style.setProperty('--d', colors[color][1]);
  btn.setAttribute('aria-label', name);
  btn.setAttribute('aria-pressed', 'false');
  const art = `<span class="icon"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[icon]}</svg></span>`;
  const stripe = '<span class="stripe"></span>';
  btn.innerHTML = small ? stripe + art : `${art}${stripe}<span class="label"><span>${name}</span></span>`;
  btn.addEventListener('click', event => select(btn, name, event));
  menu.appendChild(btn);
});

function select(btn, name, event) {
  menu.querySelectorAll('.btn').forEach(other => {
    other.classList.toggle('active', other === btn);
    other.setAttribute('aria-pressed', String(other === btn));
  });
  status.textContent = `${name} is active`;

  btn.classList.remove('clicked');
  void btn.offsetWidth; // restart the icon animation
  btn.classList.add('clicked');

  const size = Math.max(btn.offsetWidth, btn.offsetHeight);
  const box = btn.getBoundingClientRect();
  const x = event.detail ? event.clientX - box.left : box.width / 2; // detail is 0 for keyboard
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.style.cssText = `width:${size}px;height:${size}px;left:${x - size / 2}px;top:${(btn.offsetHeight - size) / 2}px`;
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
}
