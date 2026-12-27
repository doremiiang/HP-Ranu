(() => {
  const win = document.getElementById('appWindow'), root = document.getElementById('chatRoot');
  const screen = document.querySelector('.phone-screen');
  let save = { seen: {}, ans: {}, sent: {} }, current = null, last = '', tab = 'chats', typingBox = null, opened = 0;
  try { save = Object.assign(save, JSON.parse(localStorage.getItem(CHATKEY))); } catch (e) {}
  const store = () => { try { localStorage.setItem(CHATKEY, JSON.stringify(save)); } catch (e) {} };
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const hm = t => new Date(t).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  // semua pesan satu chat (naskah + jawaban pemain), termasuk yang belum waktunya
  function timeline(chat) {
    const out = [];
    chat.msgs.forEach(([from, text, at, ask]) => {
      const t = Date.parse(at);
      out.push({ from, text, t, ask });
      const a = ask && save.ans[ask.id];
      if (!a) return;
      const o = ask.opsi[a.i];
      if (!o) return;
      out.push({ from: 'me', text: o.teks, t: a.at });
      o.balasan.forEach((b, n) => out.push({ from: 'them', text: b, t: a.at + (n + 1) * 3500, live: true }));
    });
    return gate(chat, out.sort((x, y) => x.t - y.t));
  }
  // Pesan Ranu di bab ini belum terkirim: pembaca mengetuk kolom pesan, Ranu yang "mengetik".
  // Balasan sesudahnya baru masuk setelah terkirim. show = kapan pesan muncul, t = jam yang tertulis.
  const sinceDay = STORY.ch ? STORY_DAYS[STORY.ch - 1] : PART2 ? 0 : -1;
  const from = Date.parse(D(sinceDay, '23:59')), to = Date.parse(D(DAY, '23:59'));
  function gate(chat, list) {
    let release = 0, blocked = false;
    return list.map(m => {
      m.show = m.t;
      if (m.t <= from || m.t > to) return m;
      const key = chat.id + ':' + m.t;
      if (blocked) m.show = Infinity;
      else if (m.from === 'me') {
        if (save.sent[key]) release = m.show = save.sent[key];
        else { m.show = Infinity; m.pending = key; blocked = true; }
      } else if (release) release = m.show = release + Math.min(4000, 1500 + m.text.length * 40);
      else return m;
      // jam di balon = jam terkirim di HP; tanggal naskah lain tetap dipertahankan
      if (m.show < Infinity) m.t = new Date(m.t).toDateString() === new Date(m.show).toDateString() ? m.show : Math.min(m.t, m.show);
      return m;
    });
  }
  const visible = c => timeline(c).filter(m => m.from !== 'ghost' && m.show <= +now());
  // fragmen anomali: hanya terlihat 2,5 detik sejak pertama kali tampil di layar, lalu tidak pernah lagi
  const flash = (c, m) => {
    const key = c.id + ':' + m.t;
    save.ghost = save.ghost || {};
    if (!save.ghost[key]) { save.ghost[key] = +now(); store(); if (PART2 ? false : DAY >= 21) window.freezeUntil = Date.now() + 8000; }
    return +now() - save.ghost[key] < 2500;
  };
  // pesan Ranu yang sedang menunggu diketik (hanya kalau pesan sebelumnya sudah masuk)
  const pending = c => {
    const all = timeline(c), i = all.findIndex(m => m.pending);
    return i < 0 || all.slice(0, i).some(m => m.show > +now()) ? null : all[i];
  };
  window.chatPending = id => { const c = CHATS.find(x => x.id === id); return !!c && timeline(c).some(m => m.pending); };
  const unread = c => visible(c).filter(m => m.from !== 'me' && m.show > (save.seen[c.id] || 0)).length;

  const HUE = ['#c2556b', '#3b7dd8', '#2a9d8f', '#d9822b', '#7a5cc7', '#4c956c', '#b5651d', '#5c6bc0'];
  const hue = n => HUE[[...n].reduce((a, x) => a + x.codePointAt(0), 0) % HUE.length];
  const av = c => c.foto ? `<img class="av" src="${c.foto}" alt="">` : `<span class="av" style="background:${hue(c.name)};color:#fff">${esc(c.name[0])}</span>`;
  const GRUP = ['kecil', 'adiwangsa', 'karsa', 'tk', 'tim', 'pojok', 'geng'];
  // stiker, foto, video, dan voice note tampil sebagai media, bukan teks dalam kurung
  function isi(t) {
    const f = t.match(/^\[foto oris pegang bunga mawar\]\s*([\s\S]*)$/i);
    if (f) return `<img class="wa-photo" src="assets/img/oris%20with%20mawar.jpg" alt="Foto Oris pegang bunga mawar">${esc(f[1])}`;
    if (/^(\[stiker[^\]]*\]\s*)+$/.test(t)) return `<span class="stk">${t.includes('nangis') ? '😭' : ['🪐', '🚀', '⭐'].slice(0, t.match(/\[/g).length).join('')}</span>`;
    const m = t.match(/^\[(foto|video|voice note)[ :]*([^\]]*)\]\s*([\s\S]*)$/);
    if (!m) return esc(t);
    const [, jenis, ket, sisa] = m;
    const kotak = jenis === 'voice note'
      ? `<span class="vn">▶ <i></i> ${esc(ket.slice(0, 4))}</span><em>${esc(ket.slice(4).replace(/^:\s*/, ''))}</em>`
      : `<span class="media">${jenis === 'video' ? '▶' : '📷'}<small>${esc(ket)}</small></span>`;
    return kotak + esc(sisa);
  }
  const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const ICON = { chats: 'M4 5h16v11H9l-5 4z', calls: 'M6 3l3 5-2 2c1 3 4 6 7 7l2-2 5 3-2 3C10 22 2 14 3 5z' };
  let query = '';
  const MIC = '<i class="mic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6a3 3 0 016 0v5a3 3 0 01-6 0zM6 11a6 6 0 0012 0M12 17v4"/></svg></i>';
  // centang: biru kalau sesudahnya sudah ada balasan
  const tick2 = read => `<svg class="ck ${read ? 'read' : ''}" viewBox="0 0 18 10" aria-label="${read ? 'Dibaca' : 'Terkirim'}"><path d="M1 5l3 3 6-7M7 7l1 1 7-7"/></svg>`;
  const filter = () => root.querySelectorAll('.wa-row').forEach(r => r.hidden = !r.querySelector('b').textContent.toLowerCase().includes(query.toLowerCase()));
  const TAB_ICON = {
    calls: 'M6 3l3 5-2 2c1 3 4 6 7 7l2-2 5 3-2 3C10 22 2 14 3 5z',
    communities: 'M3 5h18v12H8l-5 4zM8 9h8M8 13h5',
    chats: 'M4 5h16v11H9l-5 4z'
  };
  const NAV = [
    ['', 'Pembaruan', 'M12 3a9 9 0 11-7.5 14L3 21l4-1.500A9 9 0 0012 3zM12 8a4 4 0 100 8 4 4 0 000-8z'],
    ['calls', 'Panggilan', 'M6 3l3 5-2 2c1 3 4 6 7 7l2-2 5 3-2 3C10 22 2 14 3 5z'],
    ['communities', 'Komunitas', 'M12 6a3 3 0 100 6 3 3 0 000-6zM7 19v-1a5 4 0 0110 0v1zM5 8a2 2 0 100 4 2 2 0 000-4zM19 8a2 2 0 100 4 2 2 0 000-4zM2 18a3.500 3.500 0 014-3.500M22 18a3.500 3.500 0 00-4-3.500'],
    ['chats', 'Chats', 'M9 4c-4 0-7 2.500-7 6 0 2 1 3.500 2.500 4.500L4 18l4-2h1c4 0 7-2.500 7-6s-3-6-7-6zM18 8.500c2.500 1 4 3 4 5 0 1.500-.700 2.800-2 3.800l.500 2.700-3-1.500c-2.500.500-5-.200-6.500-1.500 4-.500 7.500-3.500 7-8.500z'],
    ['', 'Setelan', 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 10a2 2 0 100 4 2 2 0 000-4zM14 12h7M11 10.300L7.500 4.300M11 13.700l-3.500 6']
  ];
  // Pembaruan dan Setelan hanya tampilan: belum punya halaman
  const tabs = () => {
    const n = CHATS.filter(c => !c.mute && unread(c)).length;
    return `<nav class="wa-tabs">${NAV.map(([k, v, d]) => `<button ${k ? `data-tab="${k}"` : 'aria-disabled="true"'} class="${k && tab === k ? 'on' : ''}">${ic(d)}<span>${v}</span>${k === 'chats' && n ? `<i>${n}</i>` : ''}</button>`).join('')}</nav>`;
  };
  const head = (title, actions='') => `<div class="wa-head"><h1>${title}</h1><div class="wa-actions">${actions}</div></div>`;
  function calls() {
    const done = CALLS.filter(x => Date.parse(x.at) <= +now()).sort((a,b)=>Date.parse(b.at)-Date.parse(a.at));
    return head('Panggilan', `${ic('M4 4l16 16M20 4L4 20')}${ic('M12 5v14M5 12h14')}`) + `<div class="wa-list wa-call-list">${done.map(x => `<button class="wa-call-row" data-call="${esc(x.name)}"><span class="wa-call-avatar">${esc(x.name[0])}</span><span class="wa-call-detail"><b>${esc(x.name)}</b><small class="${x.missed?'missed':''}">${x.missed?'Panggilan tak terjawab':x.direction==='in'?'Panggilan masuk':'Panggilan keluar'}${x.duration ? ' · ' + esc(x.duration) : ''}</small></span><time>${hm(x.at)}</time><span class="wa-call-icon">${ic('M6 3l3 5-2 2c1 3 4 6 7 7l2-2 5 3-2 3C10 22 2 14 3 5z')}</span></button>`).join('') || '<p class="wa-empty">Belum ada panggilan</p>'}</div>` + tabs();
  }
  function communities() {
    const groups = window.GROUPS || [['Keluarga Kecil','kecil','Ayah, Papa, dan Saka'],['Keluarga Adiwangsa','adiwangsa','Keluarga Ranu'],['Keluarga Kwon','karsa','Keluarga Oris'],['TK B Matahari','tk','Grup kelas Saka'],['Tim Proyek','tim','Pekerjaan']];
    return head('Komunitas', `${ic('M12 5v14M5 12h14')}`) + `<div class="wa-community"><div class="wa-community-banner">${ic('M3 8h18v12H3zM8 8V5h8v3')}<span><b>Komunitas</b><small>Satukan grup yang saling terhubung</small></span></div><h3>Grup</h3>${groups.map(([name,id,sub])=>`<button class="wa-community-row" data-open-chat="${id}"><span class="wa-community-avatar">${esc(name[0])}</span><span><b>${esc(name)}</b><small>${esc(sub)}</small></span><span class="wa-chevron">›</span></button>`).join('')}</div>` + tabs();
  }
  function list() {
    const rows = CHATS.map(c => ({ c, m: visible(c).pop() || (pending(c) ? { t: +now(), text: '' } : null), n: unread(c) })).filter(r => r.m)
      .sort((a, b) => (b.c.pin || 0) - (a.c.pin || 0) || b.m.t - a.m.t);
    return `<div class="wa-head"><h1>Chats</h1>${ic('M10 4a6 6 0 100 12 6 6 0 000-12zm4.500 10.500L20 20')}${ic('M4 20l1-4L16 5l3 3L8 19z')}</div><input class="wa-search" type="search" placeholder="Cari" aria-label="Cari chat"><div class="wa-list">` + rows.map(({ c, m, n }) =>
      `<button class="wa-row" data-chat="${c.id}">${av(c)}
       <span class="rt"><span class="r1"><b>${esc(c.name)}</b><time>${hm(m.t)}</time></span>
       <span class="r2"><span>${pending(c) ? `<em>Draf:</em> ${esc(pending(c).text)}` : esc(m.text)}</span>${n ? `<i>${n}</i>` : ''}</span></span></button>`).join('') + `</div>` + tabs();
  }

  function room(c) {
    const all = timeline(c), shown = all.filter(m => m.show <= +now());
    // Day +27: Oyisku mengetik, berhenti, mengetik lagi, lalu diam
    const lama = Date.now() - opened;
    const ragu = c.id === 'nanda' && DAY >= 27 && ((lama > 1500 && lama < 6000) || (lama > 9000 && lama < 11000));
    const typing = ragu || all.some(m => m.from !== 'me' && m.show < Infinity && m.show > +now() && m.show - now() < 8000);
    const draft = pending(c);
    const q = [...shown].reverse().find(m => m.ask && !save.ans[m.ask.id]);
    let day = '', prev = '';
    const list = shown.filter(m => m.from !== 'ghost' || flash(c, m));
    const grup = GRUP.includes(c.id);
    const siapa = m => m.from === 'me' ? 'me' : (grup && (m.text.match(/^([^:\n\[]{1,24}):\s/) || [])[1]) || c.name;
    const hari = m => new Date(m.t).toDateString();
    // subjudul grup: hanya nama yang pesannya sudah terlihat (tanpa spoiler)
    const anggota = grup ? [...new Set(list.filter(m => m.from !== 'me').map(siapa).map(n => n.replace(/^~/, '')))].join(', ') : '';
    const bubbles = list.map((m, i) => {
      const d = new Date(m.t).toLocaleDateString('id-ID', { day: 'numeric', month: 'long' });
      const label = new Date(m.t).toDateString() === new Date(+now()).toDateString() ? 'Hari ini' : d;
      const sep = d !== day ? `<div class="wa-day">${(day = d, label)}</div>` : '';
      const them = m.from !== 'me';
      const g = them && GRUP.includes(c.id) && m.text.match(/^([^:\n\[]{1,24}):\s+([\s\S]*)$/);
      const nama = g ? g[1] : c.name, teks = g ? g[2] : m.text;
      const kunci = them ? m.from + nama : 'me';
      const head = sep || kunci !== prev;
      prev = kunci;
      const next = list[i + 1], tail = !next || siapa(next) !== siapa(m) || hari(next) !== hari(m);
      const read = !them && shown.some(x => x.from === 'them' && x.show > m.show);
      return `${sep}<div class="km ${them ? '' : 'me'} ${head ? 'head' : ''} ${tail ? 'tail' : ''}">${them && grup ? (tail ? av(g ? { name: nama } : c) : '<span class="gap"></span>') : ''}<div class="col"><div class="line"><div class="bub ${them ? '' : 'me'}">${them && head && grup ? `<span class="who" style="color:${hue(nama)}">${esc(nama)}</span>` : ''}${isi(teks)}${m.from === 'ghost' ? '' : `<time>${hm(m.t)}${them ? '' : tick2(read)}</time>`}</div></div></div></div>`;
    }).join('');
    return `<div class="wa-nav"><button data-back aria-label="Kembali">‹</button>${av(c)}<span class="wa-pill" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 7h12v10H3zM15 11l6-4v10l-6-4"/></svg><svg class="chev" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></span><h2>${esc(c.name)}<small>${typing ? 'mengetik…' : shown.some(m => m.from === 'them' && now() - m.show < 120000) ? 'online' : anggota ? esc(anggota) : ''}</small></h2></div>
      <div class="wa-msgs"><div class="wa-e2e">🔒 Pesan dan panggilan terenkripsi secara end-to-end. Hanya orang dalam chat ini yang dapat membaca, mendengarkan, atau membagikannya.</div>${bubbles}${typing ? '<div class="bub typing"><i></i><i></i><i></i></div>' : ''}</div>
      <div class="wa-reply">${q && !typing ? q.ask.opsi.map((o, i) =>
        `<button data-ask="${q.ask.id}" data-i="${i}">${esc(o.teks)}</button>`).join('') : draft ? '<button class="wa-input" data-type>Ketuk untuk membalas</button>' + MIC : '<span>Pesan</span>' + MIC}</div>`;
  }

  function render() {
    if (win.hidden || win.dataset.app !== 'whatsapp') return;
    if (typingBox && typingBox.isConnected) return; // jangan gambar ulang saat keyboard sedang jalan
    const c = CHATS.find(x => x.id === current);
    if (c && unread(c)) { save.seen[c.id] = +now(); store(); }
    const html = c ? room(c) : tab === 'calls' ? calls() : tab === 'communities' ? communities() : list();
    if (html === last) return;
    const searching = document.activeElement && document.activeElement.className === 'wa-search';
    // gambar ulang tidak boleh melempar posisi scroll pembaca
    const view = current || tab;
    const old = root.dataset.view === view && root.querySelector('.wa-msgs, .wa-list, .wa-community');
    const top = old ? old.scrollTop : null;
    const atBottom = old && old.scrollHeight - old.scrollTop - old.clientHeight < 60;
    root.innerHTML = last = html;
    root.dataset.view = view;
    const search = root.querySelector('.wa-search');
    if (search) { search.value = query; filter(); if (searching) search.focus(); }
    const box = root.querySelector('.wa-msgs');
    if (box) box.scrollTop = box.scrollHeight;
    const scroller = root.querySelector('.wa-msgs, .wa-list, .wa-community');
    if (top !== null && scroller && !(box && atBottom)) scroller.scrollTop = top;
  }

  // notifikasi layar kunci, badge ikon, dan toast
  const card = (c, m) => `<article class="notification" data-chat="${c.id}"><div class="notification-header"><span>WHATSAPP</span><span>${hm(m.t)}</span></div><strong>${esc(c.name)}</strong><p>${esc(m.text)}</p></article>`;
  const icon = document.querySelector('[data-app="whatsapp"]');
  const badge = icon.appendChild(document.createElement('b'));
  badge.className = 'badge';
  const toast = screen.appendChild(document.createElement('div'));
  toast.className = 'wa-toast';
  let lockHtml = '', since = +now(), hide;

  function tick() {
    const fresh = CHATS.filter(c => !c.mute).flatMap(c => visible(c).filter(m => m.from !== 'me' && m.show > (save.seen[c.id] || 0)).map(m => ({ c, m })))
      .sort((a, b) => b.m.t - a.m.t);
    badge.textContent = fresh.length; badge.hidden = !fresh.length;
    const html = !STORY.ch && window.LOCK0 ? window.LOCK0 : fresh.slice(0, 3).map(f => card(f.c, f.m)).join('');
    const ev = PART2 ? (APPS.calendar.find(r => r[1] === 'H+' + DAY) || [])[0] : (CALENDAR.find(r => r[0] === DAY) || [])[1];
    const agenda = ev && !(!STORY.ch && window.LOCK0) ? `<article class="notification"><div class="notification-header"><span>KALENDER</span><span>hari ini</span></div><strong>Calendar</strong><p>${ev}</p></article>` : '';
    if (agenda + html !== lockHtml) document.querySelector('.notifications').innerHTML = lockHtml = agenda + html;
    const unlocked = document.getElementById('lockScreen').classList.contains('unlocked');
    const inc = fresh.find(f => f.m.show > since && !(f.c.id === current && !win.hidden));
    since = +now();
    if (inc && unlocked) {
      toast.innerHTML = card(inc.c, inc.m); toast.classList.add('on');
      clearTimeout(hide); hide = setTimeout(() => toast.classList.remove('on'), 4000);
    }
    render();
  }

  function callFromHistory(name) {
    const overlay = document.createElement('div'); overlay.className = 'wa-call-confirm';
    overlay.innerHTML = `<div><span class="wa-call-avatar">${esc(name[0])}</span><b>${esc(name)}</b><small>Mulai panggilan suara?</small><button data-dismiss>Batalkan</button></div>`;
    overlay.addEventListener('click', e => { if (e.target.closest('[data-dismiss]') || e.target === overlay) overlay.remove(); });
    root.appendChild(overlay);
  }
    root.addEventListener('input', e => { if (e.target.className === 'wa-search') { query = e.target.value; filter(); } });
  root.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if ('type' in b.dataset) return reply(b);
    typingBox = null; last = '';
    if (b.dataset.chat) { current = b.dataset.chat; opened = Date.now(); }
    else if (b.dataset.openChat) current = b.dataset.openChat;
    else if (b.dataset.tab) { current = null; tab = b.dataset.tab; }
    else if ('back' in b.dataset) current = null;
    else if (b.dataset.ask) { save.ans[b.dataset.ask] = { i: +b.dataset.i, at: +now() }; store(); }
    else if (b.dataset.call) { callFromHistory(b.dataset.call); return; }
    tick();
  });
  function reply(button) {
    const c = CHATS.find(x => x.id === current), m = c && pending(c);
    if (!m || (typingBox && typingBox.isConnected)) return;
    typingBox = root.querySelector('.wa-reply');
    const ragu = PART2 && ({ '56:Ulang': '•••', '74:Minum dulu': 'Kebiasaan, Sayang' })[DAY + ':' + m.text];
    if (ragu) return hapus(typingBox, ragu, () => kirim(c, m));
    kirim(c, m);
  }
  function hapus(box, teks, lanjut) {
    box.innerHTML = '<div class="kfield"></div>';
    const field = box.firstChild, chars = [...teks];
    let n = 0, arah = 1, ulang = teks === '•••' ? 3 : 1;
    const step = () => {
      if (!box.isConnected) return;
      n += arah; field.textContent = chars.slice(0, n).join('');
      if (n >= chars.length) { arah = -1; return setTimeout(step, 1400); }
      if (n <= 0) { if (!--ulang) return setTimeout(() => box.isConnected && lanjut(), 900); arah = 1; return setTimeout(step, 600); }
      setTimeout(step, arah > 0 ? 110 : 70);
    };
    step();
  }
  function kirim(c, m) {
    typeOut(root, typingBox, m.text, () => { save.sent[m.pending] = +now(); store(); typingBox = null; last = ''; tick(); });
  }
  toast.addEventListener('click', e => {
    const n = e.target.closest('[data-chat]');
    if (!n) return;
    toast.classList.remove('on');
    icon.click();
    current = n.dataset.chat; tick();
  });
  document.addEventListener('app:open', () => { current = null; tab = 'chats'; last = ''; typingBox = null; tick(); });
  tick();
  setInterval(tick, 1000);
})();
