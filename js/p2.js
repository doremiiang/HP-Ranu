// Part 2: isi HP kuliah di mesin yang sama dengan Part 1. Sumber teks: js/data2.js
(() => {
  if (!PART2) return;
  const put = (a, rows) => a.splice(0, a.length, ...rows);
  const ID = { 'Geng Belakang': 'geng', 'Keluarga Adiwangsa': 'adiwangsa', Wisesa: 'wisesa', Oris: 'oris' };
  put(CHATS, P2.chats.map(c => {
    const id = ID[c.name], grup = id === 'geng' || id === 'adiwangsa';
    const msgs = c.msgs.filter(m => m[1] !== '*').map(([h, who, t]) =>
      S(h, h === 31 ? '02:14' : '19:00', who === 'Ranu' ? '>' + t : grup ? `${who}: ${t}` : t));
    return chat(id, c.name, ...msgs);
  }));
  const akun = w => ({ Ranu: 'ranuadiwangsa', Ibu: 'ibu' })[w] || w.replace('@', '');
  IG_USERS.ibu = { name: 'Ibu', bio: '', followers: '', following: '', highlights: [] };
  if (DAY < 57) delete IG_USERS['orison.kwon'];
  const prev = STORY.ch ? STORY_DAYS[STORY.ch - 1] : -31;
  const ig = P2.ig.filter(r => r[0] <= DAY).map(([h, who, type, text, com]) => {
    const [, foto, cap] = text.match(/^(.*?), “(.*)”$/) || [0, text, ''];
    const c = com.match(/^(@?[\w.]+): (.*)$/);
    return { h, type, u: akun(who), foto, cap, com: c ? [[akun(c[1]), c[2]]] : [] };
  });
  put(IG_POSTS, ig.filter(r => r.type === 'Post').map(r => [r.h, r.u, r.foto, r.cap, 0, r.com]));
  put(IG_STORIES, ig.filter(r => r.type === 'Story' && r.h > prev).map(r => [DAY, r.u, r.foto, r.cap]));
  Object.assign(X_USERS, { jendral: 'Jendral', balasan: 'Balasan' });
  put(X_POSTS, P2.x.filter(r => r[0] <= DAY).map(([h, who, text, reps]) => {
    const oris = who === 'Oris';
    return [oris ? 11 : h, '12:00', oris ? 'oris' : 'jendral', text + reps.slice(3).map(r => ' · ' + r).join(''), reps.slice(0, 3).map(r => ['balasan', r])];
  }));
  Object.keys(APPS).forEach(k => APPS[k] = []);
  const misc = re => P2.misc.filter(r => r[0] <= DAY && re.test(r[1])).map(r => r[2].replace(/[“”]/g, ''));
  APPS.notes = misc(/Notes/).map(t => [t, '', t]);
  APPS.safari = misc(/Safari/).map(t => [t, 'Tab', 'Riwayat pencarian']);
  APPS.calendar = [[0, 'Kumpul tugas, 23.59'], [46, 'Psikolog, 16.00'], [53, 'Psikolog, 16.00'], [60, 'Balas budi (sekali)'], [67, 'Balas budi (dua)']]
    .filter(r => r[0] <= Math.max(DAY, 0)).map(([h, t]) => [t, 'H+' + h, '']);
  APPS.weather = [['Jakarta 28°', 'Berawan', 'H:30° L:24°']];
  APPS.settings = [['iPhone Ranu', 'Nama perangkat', 'Ranu']];
  put(CALLS, []); put(VIDEOS, []);
  Object.keys(ALBUMS).forEach(k => delete ALBUMS[k]);
  const coret = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" fill="none" stroke="#e6b800" stroke-width="9"><rect width="400" height="400" fill="#fff" stroke="none"/><circle cx="200" cy="200" r="70"/><ellipse cx="200" cy="200" rx="150" ry="35"/></svg>');
  PHOTOS = DAY >= 35 ? [{ id: 'C35', day: 35, ket: 'Coretan', at: D(35, '12:00'), src: coret }] : [];
  ALBUMS.Favorit = [];
  window.GROUPS = [['Geng Belakang', 'geng', 'Teman kuliah'], ['Keluarga Adiwangsa', 'adiwangsa', 'Keluarga Ranu']];
  document.head.insertAdjacentHTML('beforeend', `<style>${['findmy', 'health', 'clock', 'memo', 'mail', 'music', 'youtube'].map(a => `#homeScreen [data-app="${a}"]`).join(',')}{display:none!important}</style>`);
  const note = (id, who, t) => `<article class="notification" data-chat="${id}"><div class="notification-header"><span>${id ? 'WHATSAPP' : 'KALENDER'}</span><span>sekarang</span></div><strong>${who}</strong><p>${t}</p></article>`;
  window.LOCK0 = P2.notif.map(([a, b]) => note({ Wisesa: 'wisesa', Ibu: 'adiwangsa' }[a] || '', a, b)).join('');

  // Wallpaper: isi dengan path foto asli (mis. 'assets/wallpapers/p2-home.jpg'). Kosong = placeholder.
  const WALL = { lock: 'assets/wallpapers/lockscreen2.jpg', home: 'assets/wallpapers/homescreen2.jpg' };
  const ph = t => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="393" height="852"><rect width="393" height="852" fill="#2f3b45"/><text x="196" y="${t.startsWith("motor") ? 640 : 280}" fill="#fff" font-family="sans-serif" font-size="17" text-anchor="middle">Placeholder: ${t}</text></svg>`);
  const lockBg = WALL.lock || ph('foto nongkrong'), homeBg = WALL.home || ph('motor di parkiran kampus');
  document.head.insertAdjacentHTML('beforeend', `<style>.lock-wallpaper,.passcode-screen::before{background-image:url("${lockBg}")!important}.home-wallpaper{background-image:url("${homeBg}")!important}#chatRoot .wa-msgs{background-image:url(assets/wallpapers/whatsapp2.jpg)!important}</style>`);

  // tombol Lanjut, jeda mengetik, dan ending
  document.addEventListener('DOMContentLoaded', () => {
    const screen = document.querySelector('.phone-screen');
    const btn = screen.appendChild(document.createElement('button'));
    btn.className = 'sleep'; btn.textContent = 'Lanjut'; btn.hidden = true;
    btn.onclick = () => { STORY.ch++; STORY.ms = 0; STORY.skip = 1; saveStory(); location.reload(); };
    let open = null, since = 0;
    screen.addEventListener('click', e => {
      const b = e.target.closest('[data-chat],[data-open-chat]');
      if (b) { open = b.dataset.chat || b.dataset.openChat; since = Date.now(); STORY.x[STORY.ch + ':' + open] = 1; saveStory(); }
      if (e.target.closest('[data-back]')) open = null;
    }, true);
    const perlu = CHATS.filter(c => c.msgs.some(m => { const t = Date.parse(m[2]); return t > Date.parse(D(prev, '23:59')) && t <= Date.parse(D(DAY, '23:59')); }));
    setInterval(() => {
      const home = document.getElementById('lockScreen').classList.contains('unlocked') && !screen.classList.contains('app-open');
      if (home) open = null;
      btn.hidden = !(home && STORY.ch < STORY_DAYS.length - 1 && perlu.every(c => STORY.x[STORY.ch + ':' + c.id] && !chatPending(c.id)));
      const box = document.querySelector('.wa-msgs');
      if (!box || box.querySelector('.p2typing') || !open || chatPending(open)) return;
      const lama = Date.now() - since;
      const ending = DAY === 100 && open === 'oris';
      const ragu = DAY === 47 && open === 'geng' && lama > 2000 && lama < 5000;
      if (!ending && !ragu) return;
      box.insertAdjacentHTML('beforeend', '<div class="bub typing p2typing" style="align-self:flex-end"><i></i><i></i><i></i></div>');
      if (ragu) setTimeout(() => box.querySelector('.p2typing')?.remove(), 5000 - lama);
      box.scrollTop = box.scrollHeight;
    }, 500);
  });
})();
