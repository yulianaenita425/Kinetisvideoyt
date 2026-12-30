---
name: kinetic-neon-editor
description: Mengubah video talking-head mentah menjadi video vertikal 9:16 bergaya kinetic typography dark-neon modern menggunakan Remotion lengkap dengan auto-subtitle dan efek suara (SFX).
---

# Aturan Analisis & Kurasi Highlight (Wajib Sebelum Editing)

1. **Analisis Keseluruhan Video & Screening Multi-Topik (Jangan Otomatis Ambil Awal Video):**
   - Sebelum memotong atau menyusun storyboard, baca dan analisis keseluruhan isi `public/mentah.mp4` (ekstrak audio + transkrip penuh menggunakan FFmpeg/`@remotion/install-whisper-cpp` serta sampel frame visual).
   - Pilih **segmen/topik paling unik, kuat secara hook di 3 detik pertama, memancing rasa penasaran, emosional/lucu/mengejutkan, dan berpotensi trending/viral** — jangan asal mengambil bagian awal video.
   - **Aturan Multi-Topik & Durasi (Maksimal 10 Topik):**
     - Setiap topik terpilih berdurasi **60–90 detik utuh dan tuntas** (jangan memotong kalimat di tengah-tengah).
     - Jika ditemukan **1 topik** kuat: total durasi akhir **60–90 detik**.
     - Jika ditemukan **lebih dari 1 topik** kuat (minimal 2 hingga **maksimal 10 topik** pada video panjang): gabungkan seluruh topik terpilih secara berurutan (**Topik 1: 60–90 detik → Pemisah Topik / Chapter Bumper bergaya Kinetic Neon ~2 detik → Topik 2: 60–90 detik → ... → Topik N**) sehingga total durasi akhir menyesuaikan jumlah topik terpilih (misalnya 2 topik = 120–180 detik, hingga maksimal 10 topik = ~10–15 menit).
     - Jika ditemukan lebih dari 10 kandidat, prioritaskan **maksimal 10 topik terkuat** secara hook dan potensi viral/trending.
   - Laporkan secara singkat alasan pemilihan masing-masing topik, judul pemisah topiknya, beserta rentang timestamp aslinya (`start – end`) sebelum menyusun timeline final.
2. **Kurasi Visual Fokus Manusia (Tanpa Meja Kosong & Tanpa Ilustrasi Kaku):**
   - Seluruh visual wajib fokus pada **orang yang sedang berbicara, berekspresi, atau berinteraksi**.
   - Hindari/potong/geser setiap scene yang mengarah ke **meja kosong, objek tidak jelas, sudut kamera tanpa subjek, atau jeda mati**.
   - Untuk video sumber 16:9 *wide two-shot*, gunakan framing kamera horizontal (`focusX`, `focusY`) yang mengarah tepat ke wajah pembicara, atau gunakan mode **split-screen vertikal atas-bawah (`splitTwoShot: true`)** agar kedua pembicara terlihat berinteraksi tanpa menyorot meja kosong di tengah.
   - Jangan gunakan cutaway ilustrasi/grafik statis penuh yang kaku dan menutupi video pembicara (kecuali diminta secara eksplisit). Pertahankan cuplikan video asli orang berbicara dengan overlay *Kinetic Neon* yang dinamis.
3. **Area Atas Layar Harus Bersih (Tanpa Overlay Pengganggu):**
   - **Dilarang menampilkan** *progress bar* di bagian atas, *timestamp pill* (`00:34`), maupun *headline/badge* besar (`KineticBadge` seperti label pil + judul + blok highlight di atas layar) karena mengganggu dan menutupi wajah/kepala pembicara.
   - Pertahankan area atas layar bersih agar ekspresi pembicara terlihat utuh; cukup tampilkan *auto-subtitle* per kata (`KineticCaptions`) di *safe zone* bawah dengan highlight warna `#A3FF12` / `#FF3B30`.

# Aturan Desain & Animasi (Style Guide)

1. **Resolusi & FPS:** 1080x1920 (9:16), 30fps.
2. **Palet Warna:**
   - Background gelap: `#0B0F0E` dengan pola *subtle grid* garis tipis `#1A2622`.
   - Warna Aksen Utama (Acid Green): `#A3FF12` dengan efek `box-shadow` / `drop-shadow` berpendar (*glow*).
   - Warna Teks Utama: `#FFFFFF` (Font tebal seperti *Montserrat* atau *Inter* ExtraBold).
   - Warna Alert/Bahaya: `#FF3B30` (untuk kata negatif seperti "MARAH", "RUGI", "SALAH").
3. **Aturan Gerak (Physics):**
   - Dilarang menggunakan animasi linear kaku. Wajib gunakan fungsi `spring()` Remotion dengan `damping: 14, stiffness: 120` agar gerakan memantul halus (*snappy*).
4. **Aturan Audio & Efek Suara (SFX):**
   - Pastikan semua file SFX tersedia di folder `public/sfx/` (diunduh gratis dari Pixabay atau Mixkit) sebelum merender:
     - `public/sfx/whoosh.mp3` → diputar pada setiap pergantian adegan/transisi (`<Audio src={staticFile('sfx/whoosh.mp3')} volume={0.4} />`).
     - `public/sfx/pop.mp3` → diputar saat teks kata kunci atau *node card* muncul (`<Audio src={staticFile('sfx/pop.mp3')} volume={0.35} />`).
     - `public/sfx/bass-drop.mp3` → diputar saat penekanan angka besar, statistik, atau poin utama (`<Audio src={staticFile('sfx/bass-drop.mp3')} volume={0.45} />`).
5. **Pola Visual Dinamis (Ganti setiap 2-4 detik):**
   - **Pola A (Talking Head + Kinetic Text):** Video pembicara di-scale 1.05x perlahan (*slow push-in*), teks kata kunci muncul besar di area atas atau bawah (*safe zone* TikTok/Reels) diiringi `pop.mp3`.
   - **Pola B (Node Card):** Muncul 2-3 kartu UI gelap ber-border hijau neon (`#A3FF12`) yang terhubung garis animasi SVG diiringi `whoosh.mp3` dan `pop.mp3`.
   - **Pola C (Full-Screen Data/B-Roll):** Potong video pembicara sejenak (2-3 detik), tampilkan grafik batang animasi atau foto B-Roll penuh dengan angka *counter* berjalan (`interpolate`) diiringi `bass-drop.mp3`, lalu kembali ke pembicara.

# Checklist Sebelum Eksekusi Kode
- Cek keberadaan folder `public/sfx/` beserta tiga file (`whoosh.mp3`, `pop.mp3`, `bass-drop.mp3`). Jika salah satu belum ada, beri peringatan kepada pengguna agar mengunduhnya dari Pixabay/Mixkit dan menyimpannya ke `public/sfx/`.
- Gunakan `staticFile()` dari `remotion` untuk memanggil seluruh aset video, gambar, dan file `.mp3` di folder `public/`.
