(() => {
  const statusTime = document.getElementById("statusTime");
  const lockTime = document.getElementById("lockTime");
  const lockDate = document.getElementById("lockDate");
  const month = document.getElementById("calendarMonth");
  const day = document.getElementById("calendarDay");

  function updateClock() {
    if (window.freezeUntil > Date.now()) return;
    const d = now();
    const time = d.toLocaleTimeString("id-ID", { hour:"2-digit", minute:"2-digit", hour12:false });
    const date = d.toLocaleDateString("id-ID", { weekday:"short", day:"numeric", month:"short" }).replace(",", "");
    if (statusTime) statusTime.textContent = time;
    if (lockTime) lockTime.textContent = time.replace(".", ":");
    if (lockDate) lockDate.textContent = date;
    if (month) month.textContent = d.toLocaleDateString("id-ID", { month:"long" }).toUpperCase();
    if (day) day.textContent = d.getDate();
    const acara = PART2 ? (((typeof APPS === 'undefined' ? [] : APPS.calendar || []).find(r => r[1] === 'H+' + DAY)) || [])[0] : ((typeof CALENDAR === 'undefined' ? [] : CALENDAR).find(r => r[0] === DAY) || [])[1];
    const we = document.querySelector('.wcal .we');
    if (we) we.textContent = acara || 'Tidak ada acara hari ini';
    // baterai turun pelan; mulai Day +21 angkanya membeku
    const beku = !PART2 && DAY >= 21, pct = beku ? 63 : Math.max(20, 84 - Math.floor(STORY.ms / 60000));
    let b = document.querySelector('.bpct');
    if (!b) { document.querySelector('.status-icons .battery').insertAdjacentHTML('beforeend', '<em class="bpct"></em>'); b = document.querySelector('.bpct'); }
    b.textContent = pct;
    // tampilan normal tanpa angka; saat anomali beku angkanya muncul (petunjuk cerita)
    b.parentNode.classList.toggle('beku', beku);
    b.parentNode.style.setProperty('--isi', pct + '%');
  }
  updateClock();
  setInterval(updateClock, 1000);
})();
