// Pelengkap layout ala HP-Kino: kolom cari, tab bawah, mini player
(() => {
  const win = document.getElementById('appWindow');
  const CARI = { phone: 1, mail: 1, notes: 1, safari: 1, memo: 1, music: 1, settings: 1 };
  const add = (p, cls, html) => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; p.appendChild(e); return e; };
  function tabs(kw, list, views) {
    const body = kw.querySelector('.body'), first = [...body.childNodes];
    const bar = add(kw, 'ltabs', list.map(([i, t], n) => `<button class="${n ? '' : 'on'}"><i>${i}</i>${t}</button>`).join(''));
    const alt = add(body, 'lalt', '');
    [...bar.children].forEach((b, n) => b.onclick = () => {
      [...bar.children].forEach(x => x.classList.toggle('on', x === b));
      first.forEach(e => e.style && (e.style.display = n ? 'none' : ''));
      alt.innerHTML = ''; if (n) views[n - 1](alt);
    });
  }
  const rows = a => `<div class="list">${a.map(([x, y]) => `<div class="row"><div class="rt"><div class="r1">${x}<span>${y}</span></div></div></div>`).join('')}</div>`;
  const judul = t => `<div class="bigtitle">${t}</div>`;
  let timer;
  document.addEventListener('app:open', () => setTimeout(() => {
    const id = win.dataset.app, kw = win.querySelector('.kw:not(.sub)'), body = kw?.querySelector('.body');
    clearInterval(timer);
    if (!body) return;
    if (CARI[id]) {
      const s = document.createElement('input');
      s.className = 'lcari'; s.type = 'search'; s.placeholder = 'Cari';
      const h = body.querySelector('.bigtitle');
      h ? h.after(s) : body.prepend(s);
      s.oninput = () => body.querySelectorAll('.list > .row, .vmitem').forEach(r => r.hidden = !r.textContent.toLowerCase().includes(s.value.toLowerCase()));
    }
    if (id === 'phone') tabs(kw, [['◷', 'Terkini'], ['☺', 'Kontak']], [el => {
      el.innerHTML = judul('Kontak') + rows([...new Set((APPS.phone || []).map(c => c[0]))].sort().map(n => [n, '']));
    }]);
    if (id === 'clock') tabs(kw, [['⏰', 'Alarm'], ['🌐', 'Jam Dunia'], ['⏱', 'Stopwatch']], [
      el => el.innerHTML = judul('Jam Dunia') + rows([['Jakarta', now().toTimeString().slice(0, 5)]]),
      el => {
        el.innerHTML = judul('Stopwatch') + '<div class="lsw">00:00,0</div><button class="lgo">Mulai</button>';
        const out = el.querySelector('.lsw'), go = el.querySelector('.lgo');
        let n = 0;
        clearInterval(timer);
        go.onclick = () => {
          if (go.textContent === 'Berhenti') { clearInterval(timer); go.textContent = 'Mulai'; return; }
          go.textContent = 'Berhenti';
          timer = setInterval(() => { n++; out.textContent = `${String(n / 600 | 0).padStart(2, '0')}:${String((n / 10 | 0) % 60).padStart(2, '0')},${n % 10}`; }, 100);
        };
      }]);
    if (id === 'music') {
      const mini = add(kw, 'lmini', '<span></span><button aria-label="Putar atau jeda">❚❚</button>');
      mini.hidden = true;
      mini.lastChild.onclick = e => e.target.textContent = e.target.textContent === '▶' ? '❚❚' : '▶';
      body.querySelectorAll('.song').forEach(r => r.onclick = () => { mini.hidden = false; mini.firstChild.textContent = r.querySelector('.r1').textContent; mini.lastChild.textContent = '❚❚'; });
    }
    const n = body.querySelectorAll('.list > .row').length;
    if (id === 'mail' || id === 'notes') add(kw, 'lfoot', `${n} ${id === 'mail' ? 'email' : 'catatan'}`);
  }));
})();
