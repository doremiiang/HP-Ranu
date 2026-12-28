## Pembaruan 37 (27 Des 2026)

**Perubahan**
- Ikon Safari memakai gambar dari pemilik (assets/icons/safari.png).
- Lockscreen: "Ranu" dan gembok dihapus, kiri atas menampilkan jam.
- Jam dan tanggal lockscreen diturunkan.

**Cek:** posisi jam dan ikon Safari di HP.
**Berikutnya:** menunggu cek pemilik.

## Pembaruan 36 (27 Des 2026)

**Perubahan**
- Lockscreen (jam, tanggal, senter, kamera) dan status bar memakai SVG serta ukuran HP-Kino.
- Widget Lacak bergaya HP-Kino; nama dan lokasi dari data Lacak yang sudah ada (ikut hari cerita).
- Ikon Safari tidak diubah: sudah identik dengan HP-Kino.
- Font assets/fonts/barlow-condensed-latin-600-normal.woff2 tidak dipakai lagi (boleh dihapus).

**Cek:** widget Lacak sebelum dan sesudah Day +21; apa yang dimaksud soal ikon Safari.
**Berikutnya:** tes di HP.

## Pembaruan 35 (27 Des 2026)

**Perubahan**
- Balon chat bentuk iOS dengan ekor melengkung (putih/hijau).
- Lockscreen: jam font condensed (assets/fonts) dengan titik dua; senter dan kamera lebih besar dan lebih rendah.
- Baterai tanpa angka di semua hari, termasuk saat anomali (tetap beku di 63%, hampir tak terlihat).
- Membuka chat Oyisku lewat notifikasi kini terhitung dibaca.

**Day +21 (tanggal cerita):** tombol Tidur muncul setelah 1) chat Oyisku dibuka dan dibalas sampai habis, 2) kembali ke home, tunggu 8 detik, Terima panggilan, tunggu selesai.

**Cek:** petunjuk baterai beku mau dikembalikan atau tidak; perlu pengingat untuk pembaca atau tidak.
**Berikutnya:** tes di HP.

## Pembaruan 34 (27 Des 2026)

**Perubahan**
- Tab bawah WhatsApp: Pembaruan, Panggilan, Komunitas, Chats (badge jumlah chat belum dibaca), Setelan. Pembaruan dan Setelan hanya tampilan.
- Status bar (kedua part): sinyal dua baris, jam tebal, baterai isi tanpa angka. Angka hanya muncul saat anomali baterai beku (petunjuk cerita).
- Lockscreen: "Ranu" kiri atas, ikon gembok, tanggal pendek, jam tinggi, ikon senter dan kamera baru.

**Cek:** angka baterai saat anomali; isi tab Pembaruan/Setelan diperlukan atau tidak; tampilan di HP asli.
**Berikutnya:** menunggu cek dari pemilik.

## Pembaruan 33 (27 Des 2026)

**Perubahan**
- Ruang chat WhatsApp mengikuti screenshot: header dengan nama anggota, tombol video, banner enkripsi, balon terkirim hijau, nama pengirim di dalam balon, avatar dan ekor di pesan terakhir tiap kelompok, "Hari ini", bar input baru.
- Wallpaper chat: whatsapp1.jpg (sebelum koma), whatsapp2.jpg (sesudah).
- Foto: "oris with mawar" (chat), "pap oris imut" (Pap manyun), "wildan bikin lagu" (post Layar penuh track), "wildan di studio" (post Mixer, jam 4 pagi). Cerita tidak diubah.
- lockscreen2/homescreen2 sudah terpasang sebelumnya.

**Cek:** kecocokan penempatan foto; foto mawar di chat (belum dites visual); tampilan di HP asli.
**Berikutnya:** menunggu cek; opsi: foto "wildan producer" untuk post lain.

## Pembaruan 32 (27 Des 2026)

**Perubahan**
- WhatsApp: judul dan tab jadi "Chats"; ruang chat ala foto referensi (header kapsul, jam di dalam balon, ekor balon, pil tanggal, tombol +, kamera, mik).
- Status bar: angka baterai di dalam ikon.

**Belum**
- Wallpaper ruang chat, angka belum dibaca di tombol kembali, ikon stiker. Layout app lain.

## Pembaruan 31 (27 Des 2026)

**Perubahan**
- js/layout.js dan css/layout.css: kolom cari (Telepon, Mail, Catatan, Safari, Rekaman, Musik, Pengaturan), tab bawah Telepon dan Jam (termasuk Stopwatch), mini player Musik (tanpa audio), footer Mail dan Catatan.
- Wallpaper Part 2 dipasang.

**Belum**
- Layout WhatsApp, Instagram, X, Foto, Kalender, Kamera, Cuaca, YouTube, Kesehatan, Lacak belum dirombak. Audit isi per bab dan tes sampai ending belum.

## Pembaruan 30 (27 Des 2026)

**Perubahan**
- Pengaturan > Reset Progress (dengan konfirmasi), memakai jalur yang sama dengan `?reset`.
- Day +26: postingan Instagram yang memuat Saka tidak dapat dimuat.
- Perbaikan: Story di Part 2 tidak lagi ikut jadi "Story ini tidak tersedia".

**Belum**
- Rombak layout semua app, audit isi per bab, wallpaper Part 2, tes penuh sampai ending, commit ke GitHub.

## Pembaruan 29 (27 Des 2026)

**Perubahan**
- Satu HP: part2.html dihapus, Part 2 berjalan di index.html (STORY.part).
- Passcode hanya saat pertama dibuka/dimuat dan saat HP Part 2 menyala, tidak saat pindah bab.
- H+56 dan H+74: Ranu mengetik lalu menghapus. Jam membeku saat anomali mulai +21, baterai membeku di 63%.
- Placeholder wallpaper Part 2 (isi `WALL` di js/p2.js). Acara kalender hari itu muncul di lock screen dan widget.
- Chat Oris H+57 yang tidak muncul sudah diperbaiki. File tak terpakai dihapus.

**Belum**
- Layout tiap app belum dirombak penuh ala HP-Kino. Foto wallpaper Part 2 asli belum ada.

## Pembaruan 28 (27 Des 2026)

**Perubahan**
- Part 2 dirombak: memakai mesin dan layout HP yang sama dengan Part 1 (part2.html, js/p2.js). js/part2.js dan css/part2.css tidak dipakai lagi.
- Lock screen awal Part 1 dan Part 2 memakai notifikasi sesuai draf.

**Perlu dicek di HP** (`?reset`)
- [ ] Main penuh dari Part 1 sampai ending Part 2.

**Belum**
- Teks H+74 yang diketik lalu dihapus, anomali baterai/jam beku, wallpaper motor Part 2, perapian layout per app ala HP-Kino.

## Pembaruan 27 (27 Des 2026)

**Perubahan**
- Chat W01–W12, telepon, dan memo suara disalin ulang dari draf 16. Memo spesial versi baru, muncul Day +18.
- Bab baru: +18, +23, +24, +26. Ganti nama +24, chat hilang +26, telepon asing +23 tanpa nama.
- Musik menampilkan judul asli. P24 tidak lagi memakai foto futsal. Angka jam alarm dan Kesehatan yang tidak ada di draf jadi "—". "Le" jadi "Tong" di Part 2.

**Perlu dicek di HP** (wajib buka dengan `?reset`)
- [ ] Balas chat dan tombol Tidur di semua bab.
- [ ] Dering +21 dan +23, terima sampai selesai.
- [ ] Chat Oyisku di +26 dan +27.

**Belum**
- Notifikasi lock screen masih diisi pesan WhatsApp terbaru, belum sesuai draf.
- Anomali baterai beku, Part 2 ke mesin HP yang sama, perapian layout HP-Kino, isi Part 2 selain sapaan.

## Pembaruan 26 (27 Des 2026)

**Perubahan**
- Telepon layar penuh: T03 (Day +21) dan T06 (bab +27) di js/call.js.
- Part 2 baru: part2.html, js/part2.js, js/data2.js, css/part2.css. Layar akhir Part 1 menuju ke sana.

**Perlu dicek di HP** (`?reset`)
- [ ] Dering, Tolak lalu berdering lagi, Terima.
- [ ] Part 2 dari passcode sampai ending.

**Belum**
- Foto asli, wallpaper Part 2, audio. Tampilan Part 2 masih sederhana (belum setara HP-Kino).

## Pembaruan 25 (27 Des 2026)

**Perubahan**
- Mail, Notes, Kalender, Instagram (8 akun), X, dan riwayat T06 diisi dari draf 12.
- Kalender kini satu sumber: CALENDAR di js/data.js.
- Dialek Keluarga Adiwangsa: "Kue kuwi bentuke piye", "Kowe durung,,".
- Jumlah suka yang dikarang di Instagram dihapus (draf tidak memuatnya).

**Perlu dicek di HP** (`?reset`)
- [ ] Profil, komentar, dan story Instagram; balasan X.
- [ ] Mail, Notes, Kalender; riwayat telepon di Day +27.

**Belum**
- Layar berdering +21 dan T06, Part 2, foto asli.

## Pembaruan 24 (27 Des 2026)

**Perubahan**
- Nama ikut dokumen: Oris, Bang Seymour, Mama Yuri, Keluarga Kwon.
- Chat W01–W12, telepon T01–T05 dan T07–T14, serta 12 memo suara disalin dari draf 12.
- Dihapus: catatan di layar reset, balasan X Wildan, chat "ayah bangun".

**Perlu dicek di HP** (buka dengan `?reset`)
- [ ] Chat Oyisku dari Day 0 sampai +27, Mama Yuri, Meja Pojok, tombol Tidur.
- [ ] Riwayat telepon dan Memo Suara.
- [ ] Day +21: dering sederhana muncul pukul 20.00 cerita (sementara).

**Belum**
- Mail, Notes, Kalender, Instagram, X, layar telepon +21, T06, Part 2.

## Pembaruan 23 (26 Des 2026)

**Perubahan**
- css/style.css: safe-area dan mode standalone ala HP-Kino, gaya mode Layar Penuh, `touch-action: pan-y`.
- js/main.js: ukuran frame mengikuti rumus HP-Kino (lebih besar di HP); sakelar Layar Penuh di Pengaturan.
- css/features.css: status bar putih di Jam/Cuaca/Kamera; detail YouTube tanpa pinggiran abu-abu.
- js/features.js: geser dari tepi kiri = kembali.
- js/chat.js: posisi scroll tidak melompat; tanda "·" kosong di Panggilan dihapus.
- index.html: tanpa `?v=`. sw.js: selalu cek ulang file ke server.

**Perlu dicek di HP**
- [ ] Frame, lalu Pengaturan > Layar Penuh (nyala dan mati).
- [ ] Geser kiri di chat, detail YouTube, dan album Foto.
- [ ] Scroll chat ke atas saat pesan baru masuk.

## Pembaruan 22 (26 Des 2026)

**Perubahan**
- Instagram: logo tulisan tangan, tombol + di Cerita Anda, tab dan grid profil. X: avatar, logo, garis tab.
- Chat berdua: tanpa foto profil dan nama di balon.
- Pesan yang baru terkirim memakai jam HP.

**Perlu dicek**
- [ ] Instagram (utama dan profil) dan X.
- [ ] Chat berdua dan grup.
- [ ] Ketik balasan, cocokkan jam balon dengan jam HP (pakai `?reset`).

## Pembaruan 21 (26 Des 2026)

**Perubahan**
- Layout HP-Kino: Foto (judul Pustaka, jumlah foto, tab mengambang), bar bawah X, ikon hati dan kirim di header Instagram (ikon hiasan).

**Perlu dicek**
- [ ] Foto: tiga tab, album, buka foto.
- [ ] X dan Instagram di HP.

## Pembaruan 15 (26 Des 2026)

**Perubahan**
- YouTube difokuskan pada Riwayat tontonan: daftar tiga video yang disebut di draf, pencarian riwayat, halaman detail, dan placeholder pemutar karena ID/video asli belum tersedia.
- Navigasi grup dari tab Komunitas ikut memakai pelacakan buka/tutup chat pada sistem cerita.
- WhatsApp kini memiliki lima tab: Pembaruan, Panggilan, Komunitas, Chat, dan Setelan. Daftar grup membuka ruang chat yang sesuai; riwayat panggilan memakai waktu dan durasi T01–T05 dari draf.
- Tujuh transkrip Voice Memos dilengkapi sesuai dokumen `Ranu × Nanda isi HP (draf 1)`. Pemutar tetap simulasi tanpa file audio.
- Cache versi file terkait dinaikkan di `index.html`.

**Perlu dicek di HP**
- [ ] Buka YouTube, cari tiga item riwayat, buka detail, lalu kembali.
- [ ] Buka kelima tab WhatsApp; masuk ke grup melalui Komunitas dan kembali ke daftar Komunitas.
- [ ] Buka Panggilan dan pastikan riwayat mengikuti Day cerita.
- [ ] Buka Memo Suara, putar setiap rekaman, dan cocokkan transkrip serta durasi.
- [ ] Coba tampilan pada ukuran layar ponsel; belum dapat diverifikasi di perangkat fisik.

**Catatan**
- ID video YouTube dan file audio asli belum ada di draf, jadi tidak dibuat-buat. Halaman video memakai pratinjau placeholder dan Voice Memos memakai pemutar waktu simulasi.

# Catatan Pembaruan

Pembaruan terbaru ditulis paling atas. File ini diperbarui di setiap kiriman.

## Pembaruan 20 (26 Des 2026)

**Perubahan**
- Chat masuk yang anomali jelas muncul 2,5 detik lalu hilang, tanpa jam, notifikasi, atau pratinjau.

**Perlu dicek**
- [ ] Chat Nandaku, Keluarga Kecil, Adiwangsa, Ibu, Wisesa, Bu Sinta (pakai `?reset`).

## Tanda anomali di draf (26 Des 2026)

- Teks anomali di draf 2 ditandai 🔴 (jelas) dan 🟡 (halus). Kode tidak berubah.

## Revisi draf (26 Des 2026)

- T03: Day +21 sekitar 20.00, Nanda menelepon Ranu (sebelumnya 19.50, Ranu menelepon). Dialog tetap.
- Urutan Day +21 ditambahkan ke draf. Kode belum diubah.

## Pembaruan 19 (26 Des 2026)

**Perubahan**
- Bunyi dan getar saat notifikasi pesan muncul (`js/suasana.js`, file baru).
- Day +27: chat Nandaku "mengetik…", berhenti, mengetik lagi, lalu diam.
- Layar reset muncul pelan baris demi baris.

**Perlu dicek**
- [ ] Bunyi di HP (sentuh layar sekali dulu; iPhone tidak mendukung getar web).
- [ ] Bab +27: buka chat Nandaku, tunggu 11 detik.

## Pembaruan 18 (26 Des 2026)

**Perubahan**
- Grup: nama pengirim asli dengan warna dan avatar sendiri (bukan "Nama: pesan" di bawah nama grup).
- Stiker, foto, video, dan voice note tampil sebagai media. Stiker memakai emoji dan voice note belum bisa diputar (sementara).
- Avatar berwarna, latar ruang chat bermotif.

**Perlu dicek**
- [ ] Grup Keluarga Kecil, Adiwangsa, Karsa, TK, Tim.
- [ ] Deskripsi di kotak foto/video adalah penanda sampai file asli dipasang.

## Pembaruan 17 (26 Des 2026)

**Perubahan**
- WhatsApp: tab Pembaruan (status) dan Setelan (akun) dihapus; judul "Obrolan" jadi "Chat".
- Garis pemisah dan jarak baris di Catatan, Rekaman, Jam, Telepon, Mail, Safari, Musik, dll. dirapikan (gaya WhatsApp sebelumnya bocor ke app lain).

**Perlu dicek**
- [ ] WhatsApp: tiga tab (Panggilan, Komunitas, Chat), daftar chat masih rapi.
- [ ] Buka tiap app di HP, catat yang layoutnya belum pas.

## Pembaruan 16 (26 Des 2026)

**Perubahan**
- Semua chat WhatsApp disusun ulang persis dari draf; baris yang tadinya terlewat sudah masuk. "Oh ya?" (Ko Shawn) dan "pusing 🪐" (Saka) ikut jadi fragmen yang berkedip lalu hilang.
- "Mas, sudah makan? / Ibu di sini" pindah ke Keluarga Adiwangsa (sesuai draf).
- Nandaku dan Keluarga Kecil disematkan; TK B dan Tim Proyek bisu (tanpa notifikasi).
- Catatan, Kalender, Mail, Jam, Safari, dan transkrip telepon T01–T05 dilengkapi. Layar reset menampilkan jam.

**Perlu dicek**
- [ ] Buka dengan `?reset` (progres lama tidak cocok lagi), main sampai reset.
- [ ] Obrolan: urutan, sematan, grup bisu, fragmen Day +22 dan +25.
- [ ] Telepon, Mail, Catatan, Kalender.
- [ ] Isian sementara: Day chat tambahan tanpa tanggal (Adiwangsa, Karsa, Tim = Day -30), jam panggilan Bu Sinta dan Wisesa.
- [ ] Putuskan: "Lihat aku dulu" di transkrip telepon +21 tetap atau diganti.
- [ ] Belum ikut draf: Foto Saka berkurang sejak +15 (draf juga menyebut +18); ganti nama kontak baru terlihat di bab +27 (draf +24); animasi "mengetik lalu berhenti" di +27.

## Pembaruan 14 (26 Des 2026)

**Perubahan**
- Chat: centang terkirim/dibaca, status "mengetik…"/"online", pencarian nama, ikon mikrofon (hiasan).

**Perlu dicek**
- [ ] Cari nama, hapus pencarian.
- [ ] Centang berubah biru setelah balasan masuk.
- [ ] Ketik balasan: keyboard dan kolom ketik tetap rapi.

## Pembaruan 13 (26 Des 2026)

**Perubahan**
- WhatsApp: daftar "Obrolan", avatar membulat, tab berikon, ruang chat dengan avatar/nama dan jam di samping balon (mengikuti HP-Kino).
- YouTube: daftar riwayat dengan thumbnail.
- Transkrip rekaman pindah ke `js/transkrip.js` (edit file itu saja).
- `index.html`: nomor versi file dinaikkan.

**Perlu dicek**
- [ ] Chat Nanda dan Keluarga Kecil: balon, jam, keyboard, pilihan balasan, fragmen anomali.
- [ ] YouTube: daftar, buka video, kembali.
- [ ] Rekaman: baris transkrip tampil benar.

## Pembaruan 12 (26 Des 2026)

**Perubahan**
- "Lihat aku dulu…" di chat Nanda (Day +21 dan +27) jadi fragmen anomali: berkedip sekitar 2,5 detik saat chat dibuka, tanpa jam, lalu hilang. Tidak masuk notifikasi, badge, atau pratinjau daftar chat.
- Canon: fragmen ini bukan percakapan normal dan bukan pemicu telepon. Terkait momen Ranu hampir memejamkan mata menjelang kecelakaan. Jangan dijelaskan sebelum twist akhir.
- Panggilan +21 dan urutan kejadian tidak diubah.

**Perlu dicek**
- [ ] Buka chat Nanda di Day +21 dan +27: fragmen muncul sebentar, lalu tidak muncul lagi.
- [ ] Layar kunci dan daftar chat tidak menampilkan kalimat itu.
- [ ] Putuskan: kalimat sama di transkrip panggilan +21 tetap atau diganti.

## Pembaruan 11 (26 Des 2026)

**Perubahan**
- Ikon Cuaca di Home diganti Memo Suara (label "Rekaman") (`js/memo.js`): 7 rekaman, pemutar simulasi, transkrip.
- Widget Cuaca tetap ada dan tetap membuka Cuaca.
- Voice memo dipindah dari Catatan ke Memo Suara.
- Transkrip "Mas bangun" dan "Urutan planet" ditulis baru.

**Perlu dicek**
- [ ] Ketuk widget Cuaca, lalu ikon Memo Suara.
- [ ] Putar, jeda, tutup app saat memutar.
- [ ] Memo "Selamat lima tahun" muncul di Day +2, "Buat nanti" di Day +10.

## Pembaruan 10 (26 Des 2026)

**Perubahan**
- Keyboard buatan (`js/keyboard.js`): pesan Ranu di bab yang sedang berjalan dikirim setelah pembaca mengetuk kolom pesan. Balasan masuk sesudahnya. Chat yang menunggu ditandai "Draf".
- Tombol Tidur baru muncul setelah semua pesan di chat Nanda terkirim.
- Cuaca jadi Jakarta.
- Label tampilan jadi bahasa Indonesia.
- Foto Saka tetap mulai berkurang di Day +15.

**Perlu dicek**
- [ ] Ketik beberapa balasan; keluar di tengah ketikan (pesan batal, bisa diulang).
- [ ] Ukuran keyboard dan suaranya di HP.
- [ ] Main dari Day 0 sampai reset.

## Pembaruan 9 (26 Des 2026)

**Perubahan**
- Instagram (feed, story, profil, komentar) dan X (feed, balasan) dengan isi dari draf isi HP (`js/social.js`, `css/social.css`, `js/data.js`).
- Kamera: menampilkan foto acak dari album, bisa jepret.
- Foto: tab Albums. Mulai Day +15 foto Saka berkurang tanpa masuk Recently Deleted.
- Widget kalender menampilkan acara hari ini.
- Tanggal posting yang tidak ada di draf diisi sementara.

**Perlu dicek**
- [ ] Instagram: buka story di Day +2, profil, satu postingan, suka.
- [ ] X: buka cuitan "tidur lama" di Day +10.
- [ ] Foto: album Saka di Day +10, +15, +21.
- [ ] Kamera: jepret, balik, buka thumbnail.

## Pembaruan 8 (26 Des 2026)

**Perubahan**
- Layout HP-Kino untuk Catatan, Kalender, Jam, Cuaca, Pengaturan, Telepon, Mail, Safari, Kesehatan, Lacak, Musik (`js/kino.js`, `css/kino.css`).

**Perlu dicek**
- [ ] Buka tiap app, masuk ke detail, kembali, lalu tutup.

## Pembaruan 7 (26 Des 2026)

**Perubahan**
- Isi cerita Ranu × Nanda di `js/data.js` (mengganti konten contoh).
- Jam cerita: Day 0 = pertama dibuka, berhenti saat keluar (`js/time.js`).
- `js/story.js` baru: tombol Sleep, chat hilang di Day +27, layar reset Day +28.

**Perlu dicek**
- [ ] Buka `?reset`, baca chat Nanda, tekan Sleep sampai reset.
- [ ] Di Day +27, buka chat, kembali, buka lagi.

## Pembaruan 6 (26 Des 2026)

**Perubahan**
- Koleksi SVG masuk ke `js/icon-library.js` dan `assets/icons/svg/`.
- Ikon Photos, Instagram, Calendar, X, Safari diganti; ikon Clock dan Calendar ikut jam cerita.
- Status bar (sinyal, Wi-Fi, baterai) pakai ikon koleksi.

**Perlu dicek**
- [ ] Semua ikon di Home dan status bar tampil benar di HP.

## Pembaruan 5 (25 Des 2026)

**Perubahan**
- Ikon Phone, Mail, Camera, Settings, Clock, Notes, Weather, Health, Music dari HP-Kino (`js/icons.js`).
- App mengecil mengikuti jari, notifikasi bisa digeser untuk dihapus, passcode salah bergetar, ikon mengecil saat ditekan.

**Perlu dicek**
- [ ] Semua ikon tampil benar.
- [ ] Tiga gesture baru di HP.

## Pembaruan 4 (25 Des 2026)

**Perubahan**
- Animasi keluar app: sudut jendela sekarang membulat (tidak seperti kotak terpotong).
- Isi app ikut mengecil bersama jendela, tulisan "Belum ada isinya." tidak muncul lagi saat ditutup.

**Perlu dicek**
- [ ] Buka dan tutup YouTube, Notes, Phone, WhatsApp, Photos di HP.
- [ ] Di Notes, buka satu catatan lalu Back.

## Pembaruan 3 (25 Des 2026)

**Perubahan**
- Lock, Passcode, Home, dan jendela app sekarang dibuat oleh `js/screens.js`.
- WhatsApp: tab Chats dan Calls, bisa pakai foto profil (`foto: 'assets/...'` di `CHATS`).
- Photos: judul per bulan, tab Library dan For You, kartu Memories.

**Perlu dicek**
- [ ] Buka kunci, home, dan semua ikon masih berfungsi.
- [ ] Chat, balasan, notifikasi, dan badge WhatsApp.
- [ ] Tab WhatsApp dan Photos, lalu buka satu foto.

## Pembaruan 2 (25 Des 2026)

**Perubahan**
- Lock screen: jam lebih besar, notifikasi di bawah, ikon senter dan kamera, ketuk atau geser untuk membuka, tombol Cancel.
- Gesture: geser dari bawah ke home.
- Aplikasi kosong diisi konten contoh (`APPS` di `js/data.js`).
- Tambah `PANDUAN.md`.

**Perlu dicek**
- [ ] Buka kunci dengan ketuk dan geser, passcode 0670, tombol Cancel.
- [ ] Geser dari bawah ke home dan geser dari kiri untuk kembali.
- [ ] Semua aplikasi terbuka dan bisa kembali.
- [ ] Gesture tidak mengganggu scroll di chat dan foto.
- [ ] WhatsApp, Photos, dan progres chat lama masih jalan.
- Catatan: senter hanya berubah tampilan, tombol kamera belum berfungsi.

## Pembaruan 1 (25 Des 2026)

**Perubahan**
- Layer JavaScript untuk YouTube, halaman video, dan Contacts.
- Bisa dipasang ke home screen, ada suara, simulasi panggilan, notifikasi lokal.

**Perlu dicek**
- [ ] Pasang ke home screen.
- [ ] Panggilan lewat `?call=Ibu` (ketuk layar sekali agar ada suara).
- [ ] Izin notifikasi muncul saat membuka WhatsApp.

## Catatan serah terima (25 Des 2026)
- RINGKASAN.md ditulis ulang lengkap untuk pindah akun. Kode tidak berubah.
- Pembaruan 3 belum ada di GitHub saat dicek.

## Selanjutnya
- Tahap 3: header seragam, ikon lebih detail, dan tampilan khusus untuk app lain.
- Nanti: Supabase untuk push saat aplikasi tertutup.

## 26 Des 2026: foto, lagu, YouTube
- Foto dari assets/img dipasang (P09, P24, P32) dan 12 foto baru ditambahkan.
- Music berisi 5 lagu LNGSHOT (daftar saja, tanpa audio).
- YouTube memakai 3 video asli; CoComelon diganti Ms Rachel.
- Teks laporan soto dan bekal Ranu di chat disamakan dengan draf 3.
- Layar akhir "Halo" punya tombol "Ulang dari awal" (menghapus progres cerita dan chat).
