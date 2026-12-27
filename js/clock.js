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
    const date = d.toLocaleDateString("id-ID", { weekday:"long", day:"numeric", month:"long" });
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
    document.querySelector('.kbatt .isi')?.setAttribute('width', Math.max(2, pct / 5));
  }
  // dipasang setelah semua skrip data dimuat
  addEventListener('load', () => {
    const peta = document.querySelector('.fmw-map');
    const f = typeof APPS !== 'undefined' && APPS.findmy && APPS.findmy[0];
    if (peta && f) {
      const ada = !/tidak/i.test(f[2]);
      peta.innerHTML = '<svg viewBox="0 0 160 160" preserveAspectRatio="xMidYMid slice"><rect width="160" height="160" fill="#f2efe6"/><path d="M0 92 C40 84 60 118 100 108 S140 80 160 86 L160 104 C130 100 110 128 90 128 S30 106 0 112z" fill="#a9d3f5"/><g stroke="#fff" stroke-width="4" fill="none"><path d="M0 40 L160 52"/><path d="M58 0 L72 160"/><path d="M118 0 L126 160"/></g></svg>' + `<i class="fmw-pin${ada ? '' : ' off'}">${f[0][0]}</i>`;
      document.querySelector('.fmw-t').innerHTML = `<b>${f[0]}</b><span>${f[2]}</span>`;
    }
  });
  updateClock();
  setInterval(updateClock, 1000);
})();
