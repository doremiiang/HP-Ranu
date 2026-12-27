// Tombol Sleep (maju bab), jejak chat yang sudah dibuka, dan layar reset
(() => {
  if (PART2) return;
  const screen = document.querySelector('.phone-screen'), root = document.getElementById('chatRoot');
  if (DAY === 28) {
    const d = new Date().toLocaleDateString('id-ID', { weekday: 'long', month: 'long', day: 'numeric' });
    const jam = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    screen.insertAdjacentHTML('beforeend', `<div class="reset"><h1>Halo</h1><p>${d} · ${jam}</p><button class="again" type="button">Buka</button></div>`);
    screen.querySelector('.reset .again').onclick = () => { try { localStorage.removeItem('ranu:p2chat'); localStorage.setItem('ranu:story', JSON.stringify({ start: Date.now(), ch: 0, ms: 0, x: {}, part: 2 })); } catch (e) {} location.reload(); };
    return;
  }
  const btn = screen.appendChild(document.createElement('button'));
  btn.className = 'sleep'; btn.textContent = 'Tidur'; btn.hidden = true;
  btn.onclick = () => { STORY.ch++; STORY.ms = 0; STORY.skip = 1; saveStory(); location.reload(); };
  let open = null;
  root.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const chatId = b.dataset.chat || b.dataset.openChat;
    if (chatId) { open = chatId; if (open === 'nanda') { STORY.read = STORY.ch; saveStory(); } }
  }, true);
  screen.addEventListener('click', e => { if (e.target.closest('[data-chat="nanda"],[data-open-chat="nanda"]')) { STORY.read = STORY.ch; saveStory(); } }, true);
  const leave = () => {
    if (DAY >= 26 && open && !chatPending(open)) { STORY.x[open] = DAY; saveStory(); trim(CHATS.find(c => c.id === open), DAY); }
    open = null;
  };
  root.addEventListener('click', e => { if (e.target.closest('[data-back]')) leave(); }, true);
  setInterval(() => {
    const home = document.getElementById('lockScreen').classList.contains('unlocked') && !screen.classList.contains('app-open');
    if (!screen.classList.contains('app-open') && open) leave();
    btn.hidden = !(home && STORY.read === STORY.ch && !chatPending('nanda') && !(DAY === 21 && !STORY.t3) && !(DAY === 23 && !STORY.t6));
  }, 500);
})();
