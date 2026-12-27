// Jam cerita: hari pertama dibuka = Day 0, berhenti saat keluar. Tes: ?now=2026-12-25T09:00  hapus progres: ?reset
const q0 = new URLSearchParams(location.search);
let PART2 = false;
try { PART2 = !q0.has('reset') && JSON.parse(localStorage.getItem('ranu:story')).part === 2; } catch (e) {}
const STORY_DAYS = PART2 ? [0, 28, 31, 36, 41, 46, 47, 56, 57, 58, 63, 74, 79, 85, 100] : [0, 2, 10, 15, 18, 21, 23, 24, 26, 27, 28];
const SKEY = 'ranu:story', CHATKEY = PART2 ? 'ranu:p2chat' : 'ranu:chat';
const q = new URLSearchParams(location.search);
let STORY = null;
try {
  if (q.has('reset')) {
    ['ranu:chat', 'ranu:story', 'ranu:p2', 'ranu:p2story', 'ranu:p2chat'].forEach(k => localStorage.removeItem(k));
    q.delete('reset'); history.replaceState(null, '', location.pathname + (q.size ? '?' + q : ''));
  }
  STORY = JSON.parse(localStorage.getItem(SKEY));
} catch (e) {}
if (!STORY) {
  STORY = { start: Date.now(), ch: 0, ms: 0, x: {} };
  try { localStorage.removeItem('ranu:p2chat'); } catch (e) {}
  try { localStorage.removeItem(CHATKEY); } catch (e) {}
}
const saveStory = () => { try { localStorage.setItem(SKEY, JSON.stringify(STORY)); } catch (e) {} };
saveStory();
const DAY = STORY_DAYS[STORY.ch];
// D(hari, 'jam') -> waktu lokal 'YYYY-MM-DDTHH:MM'
const D = (n, hm = '12:00') => {
  const d = new Date(STORY.start); d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}T${hm}`;
};
const TEST = Date.parse(q.get('now') || ''), SHIFT = TEST - Date.now();
const now = () => new Date(isNaN(TEST) ? Date.parse(D(DAY, '19:59')) + STORY.ms : Date.now() + SHIFT);
setInterval(() => { if (!document.hidden) { STORY.ms += 1000; saveStory(); } }, 1000);
