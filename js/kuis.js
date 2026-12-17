// "benar" = nomor pilihan yang benar, dimulai dari 0 (0 = pilihan pertama).
var bank = {
  "1": [
    { q: "Variabel pencarian Google yang membatasi hasil hanya pada satu alamat (domain) situs tertentu adalah...",
      o: ["intitle:", "site:", "daterange:", "intext:"], benar: 1,
      p: "site: mencari konten hanya di domain tertentu, misalnya desainer site:linkedin.com." },
    { q: "Seorang peneliti ingin artikel tentang krisis iklim yang terbit tahun 2018 sampai 2020. Variabel yang paling tepat adalah...",
      o: ["inurl:2018-2020", "daterange:2018-2020", "cache:2018-2020", "inanchor:2018-2020"], benar: 1,
      p: "daterange: membatasi konten pada rentang tanggal tertentu." },
    { q: "Untuk mencari halaman yang judulnya mengandung kata \"lowongan\", variabel yang dipakai adalah...",
      o: ["intitle:lowongan", "inurl:lowongan", "intext:lowongan", "site:lowongan"], benar: 0,
      p: "intitle: mencari kata pada judul halaman. inurl: untuk alamat URL, intext: untuk isi halaman." },
    { q: "Teknik mengumpulkan data tertentu dari halaman web lalu menyalinnya ke tabel atau basis data disebut...",
      o: ["Enkripsi", "Scraping", "Debugging", "Streaming"], benar: 1,
      p: "Scraping adalah penyalinan data tertentu dari halaman web untuk diambil atau dianalisis." },
    { q: "Pada proses web scraping, parsing berarti...",
      o: ["Menghapus kode halaman web", "Mengambil kode halaman web secara utuh untuk dianalisis", "Mengenkripsi data hasil scraping", "Menampilkan data menjadi grafik"], benar: 1,
      p: "Parsing adalah mengambil kode program sebuah halaman web secara utuh untuk kemudian dianalisis." },
    { q: "Turnbackhoax.id dan CekFakta.com termasuk komponen ekosistem periksa fakta berupa...",
      o: ["Platform media sosial", "Organisasi periksa fakta", "Komunitas online", "Regulasi dan kebijakan"], benar: 1,
      p: "Keduanya adalah organisasi periksa fakta di Indonesia yang memeriksa klaim dan melaporkan kebenarannya." },
    { q: "Pada tes CRAAP, huruf \"A\" pertama (Authority) menanyakan...",
      o: ["Apakah sumbernya baru", "Apakah sumber berasal dari pihak yang bereputasi", "Apakah isinya relevan dengan topik", "Apa tujuan penulis menulisnya"], benar: 1,
      p: "Authority (otoritas) menilai apakah publikasi berasal dari pihak yang bereputasi di bidangnya." },
    { q: "Pada tes CRAAP, \"Currency\" berkaitan dengan...",
      o: ["Keaktualan sumber", "Kredibilitas penulis", "Tujuan penulisan", "Keakuratan bukti"], benar: 0,
      p: "Currency adalah keaktualan: apakah sumber mencerminkan penelitian yang baru dilakukan." },
    { q: "Langkah yang paling tepat saat menemukan informasi mencurigakan di media sosial menurut konsep membaca lateral adalah...",
      o: ["Langsung membagikannya", "Terus membaca situs itu sampai selesai", "Keluar dari situs lalu mencari sumber asli dan memeriksanya di sumber terpercaya", "Percaya jika banyak yang menyukainya"], benar: 2,
      p: "Membaca lateral berarti keluar dari situs awal untuk mencari sumber asli, mengenal penyampainya, dan memeriksa kebenarannya." },
    { q: "Kamu menerima SMS dari nomor tak dikenal yang menawarkan kerja paruh waktu dengan gaji besar. Tindakan terbaik adalah...",
      o: ["Segera klik tautan di pesan", "Membalas dan memberikan data pribadi", "Memeriksa kebenaran pengirim dan tawarannya lewat sumber terpercaya sebelum percaya", "Meneruskannya ke semua teman"], benar: 2,
      p: "Pesan dari nomor tak dikenal harus diverifikasi dulu (validitas data dan sumbernya), bukan langsung dipercaya." }
  ],

  "2": [
    { q: "Perbedaan algoritma dan program yang benar adalah...",
      o: ["Algoritma untuk mesin, program untuk manusia", "Algoritma ditulis agar dipahami manusia, program agar dipahami mesin", "Keduanya selalu persis sama", "Program tidak perlu mengikuti algoritma"], benar: 1,
      p: "Algoritma ditulis agar dapat dipahami manusia, sedangkan program ditulis agar dapat dipahami mesin." },
    { q: "Simbol belah ketupat pada diagram alir digunakan untuk...",
      o: ["Awal dan akhir program", "Proses perhitungan", "Percabangan berdasarkan kondisi", "Masukan data"], benar: 2,
      p: "Simbol percabangan menentukan alur Yes/No berdasarkan suatu kondisi." },
    { q: "Hasil dari ekspresi 17 % 5 pada bahasa C adalah...",
      o: ["3", "2", "3,4", "85"], benar: 1,
      p: "Operator % adalah modulo (sisa bagi). 17 dibagi 5 bersisa 2." },
    { q: "Jika x = 1 lalu dijalankan y = ++x; maka nilai x dan y adalah...",
      o: ["x = 1 dan y = 1", "x = 2 dan y = 2", "x = 2 dan y = 1", "x = 1 dan y = 2"], benar: 1,
      p: "Pada bentuk prefix (++x), nilai dinaikkan dulu baru dipakai, sehingga x dan y sama-sama bernilai 2." },
    { q: "Struktur perulangan yang paling tepat jika jumlah pengulangan sudah diketahui sebelumnya adalah...",
      o: ["for", "do-while", "switch-case", "if-else"], benar: 0,
      p: "for umumnya dipakai ketika jumlah perulangan sudah diketahui, misalnya mencetak barisan dari 0 sampai n-1." },
    { q: "Struktur perulangan yang pasti dijalankan minimal satu kali adalah...",
      o: ["for", "while", "do-while", "if"], benar: 2,
      p: "do-while mengerjakan pernyataan dulu baru mengecek kondisi, sehingga minimal dijalankan sekali." },
    { q: "Syarat penting agar fungsi rekursif berhenti adalah memiliki...",
      o: ["Banyak variabel global", "Langkah basis", "Perulangan for", "Tipe data float"], benar: 1,
      p: "Fungsi rekursif harus punya langkah basis (tidak memanggil dirinya) dan langkah rekursif yang akhirnya mencapai langkah basis." },
    { q: "Algoritma pengurutan yang bekerja dengan menukar dua elemen berdekatan berulang kali hingga terurut adalah...",
      o: ["Selection sort", "Insertion sort", "Bubble sort", "Binary search"], benar: 2,
      p: "Bubble sort membandingkan dan menukar elemen yang berdekatan, seperti gelembung yang naik ke posisinya." },
    { q: "Struktur data yang bekerja dengan prinsip LIFO (Last In First Out) adalah...",
      o: ["Queue", "Stack", "Variabel", "Fungsi"], benar: 1,
      p: "Stack (tumpukan): yang terakhir masuk keluar pertama, seperti tumpukan piring. Contoh: tombol Back browser, Undo." },
    { q: "Antrean dokumen yang menunggu giliran dicetak oleh printer paling tepat memakai...",
      o: ["Stack karena LIFO", "Queue karena FIFO", "Rekursi", "Switch-case"], benar: 1,
      p: "Dokumen yang dikirim lebih dulu harus dicetak lebih dulu, sesuai prinsip FIFO pada queue." }
  ],

  "3": [
    { q: "Arsitektur komputer yang dipakai sebagian besar komputer saat ini adalah arsitektur...",
      o: ["Von Neumann", "Round robin", "Vigenère", "Client-server"], benar: 0,
      p: "Arsitektur Von Neumann terdiri dari perangkat masukan, CPU (unit kontrol dan ALU), memori, dan perangkat keluaran." },
    { q: "Tiga komponen utama sistem komputer adalah...",
      o: ["CPU, RAM, monitor", "Perangkat keras, perangkat lunak, dan pengguna", "Input, proses, dan internet", "Windows, Linux, dan Android"], benar: 1,
      p: "Sistem komputer terdiri atas hardware, software, dan pengguna (brainware)." },
    { q: "Jenis komputer yang paling kecil, paling murah, dan paling banyak dipakai sehari-hari adalah...",
      o: ["Mainframe", "Superkomputer", "Minikomputer", "Mikrokomputer"], benar: 3,
      p: "Mikrokomputer (misalnya smartphone, tablet, Raspberry Pi) berukuran kecil, murah, dan paling banyak digunakan." },
    { q: "Berikut ini yang BUKAN fungsi utama sistem operasi adalah...",
      o: ["Mengelola file", "Mengelola memori dan prosesor", "Menyediakan antarmuka pengguna", "Menyediakan aplikasi pengolah dokumen perkantoran"], benar: 3,
      p: "Pengolah dokumen adalah aplikasi, bukan fungsi inti sistem operasi." },
    { q: "Algoritma penjadwalan yang membagi waktu CPU sama rata secara bergiliran untuk multitasking disebut...",
      o: ["Bubble sort", "Round robin", "Binary search", "Enkripsi"], benar: 1,
      p: "Round robin memberi setiap proses jatah waktu (time slice) yang sama dalam urutan melingkar." },
    { q: "Urutan siklus kerja CPU yang berulang selama komputer menyala adalah...",
      o: ["Simpan - hapus - cetak", "Ambil (fetch) - terjemahkan (decode) - jalankan (execute)", "Masukan - cetak - simpan", "Jalankan - ambil - hapus"], benar: 1,
      p: "CPU mengambil instruksi, menerjemahkannya, lalu menjalankannya, berulang terus." },
    { q: "Pada Object Linking and Embedding (OLE), jika data sumber di Excel diubah maka objek tertaut di Word akan...",
      o: ["Tetap seperti semula", "Ikut berubah", "Terhapus otomatis", "Terkunci"], benar: 1,
      p: "Pada OLE dengan tautan (link), perubahan data sumber akan memperbarui objek di dokumen tujuan." },
    { q: "Fitur Word untuk membuat banyak surat dengan isi sama tetapi nama dan alamat berbeda dari satu daftar data disebut...",
      o: ["Table of contents", "Insert chart", "Mail merge", "Update field"], benar: 2,
      p: "Mail merge memakai satu dokumen dan satu daftar (misalnya Excel) untuk menghasilkan surat berulang." },
    { q: "Lisensi yang mengizinkan pengguna melihat, mengubah, dan mendistribusikan kode sumber perangkat lunak adalah lisensi...",
      o: ["Komersial", "Shareware", "Free/Open Source", "Berbayar bulanan"], benar: 2,
      p: "Lisensi free/open source membuka kode sumber sehingga bisa dilihat, diubah, dan dibagikan, contohnya Linux." },
    { q: "Orang yang menganalisis kebutuhan bisnis lalu menerjemahkannya menjadi spesifikasi sistem informasi berprofesi sebagai...",
      o: ["Network Administrator", "Hardware Engineer", "Systems Analyst", "Video Game Developer"], benar: 2,
      p: "Systems Analyst menganalisis dan menerjemahkan tujuan bisnis menjadi produk berupa proses bisnis dan spesifikasi kebutuhan sistem." }
  ],

  "4": [
    { q: "Prinsip keamanan informasi yang memastikan informasi hanya dapat diakses oleh pihak yang berhak adalah...",
      o: ["Integrity", "Availability", "Confidentiality", "Authenticity"], benar: 2,
      p: "Confidentiality (kerahasiaan) melindungi informasi dari akses pihak yang tidak berwenang." },
    { q: "Informasi tetap utuh, akurat, dan tidak berubah tanpa izin merupakan prinsip...",
      o: ["Confidentiality", "Integrity", "Availability", "Encryption"], benar: 1,
      p: "Integrity (integritas) memastikan informasi tidak mengalami perubahan yang tidak diinginkan." },
    { q: "Alamat IP versi yang dibahas di buku terdiri atas...",
      o: ["8 bit dalam 1 bagian", "16 bit dalam 2 bagian", "32 bit dalam 4 bagian", "64 bit dalam 8 bagian"], benar: 2,
      p: "Alamat IP terdiri atas 32 bit yang dibagi 4 bagian, masing-masing 8 bit, lalu ditulis dalam desimal." },
    { q: "Jaringan komputer yang menghubungkan perangkat dalam area terbatas seperti sekolah atau rumah disebut...",
      o: ["Internet", "Jaringan lokal (LAN)", "Satelit", "Dial-up"], benar: 1,
      p: "Jaringan lokal menghubungkan komputer dan perangkat lain pada area terbatas." },
    { q: "Enkripsi adalah proses...",
      o: ["Menghapus virus dari komputer", "Mengubah data menjadi bentuk yang tidak dapat dibaca tanpa kunci", "Memblokir situs berbahaya", "Mencadangkan data"], benar: 1,
      p: "Enkripsi mengodekan data (plaintext menjadi ciphertext) agar tidak bisa dibaca sebelum didekripsi." },
    { q: "Salah satu cara antivirus mendeteksi malware adalah dengan mencocokkan file dengan...",
      o: ["Alamat IP", "Signature (tanda tangan) virus", "Cookie", "Nama pengguna"], benar: 1,
      p: "Antivirus mencari signature virus, yaitu urutan karakter unik, lalu mencocokkannya dengan kamus yang dimilikinya." },
    { q: "Tanda bahwa sebuah situs memakai protokol aman HTTPS adalah...",
      o: ["Tulisan merah di layar", "Simbol gembok pada address bar", "Banyak iklan", "Warna situs biru"], benar: 1,
      p: "HTTPS ditandai gembok pada address bar dan memakai TLS/SSL sehingga komunikasi data terenkripsi." },
    { q: "Contoh autentikasi multifaktor yang benar adalah...",
      o: ["Password dan PIN", "Password dan kode yang dikirim ke ponsel", "Dua password berbeda", "Dua PIN berbeda"], benar: 1,
      p: "Multifaktor memakai minimal dua item dari kategori berbeda: password (diketahui) dan ponsel (dimiliki). Password dan PIN sama-sama kategori diketahui." },
    { q: "Situs palsu seperti klickbca.com yang meniru klikbca.com untuk mencuri data pengguna adalah contoh...",
      o: ["Backup", "Phishing", "Firewall", "Streaming"], benar: 1,
      p: "Phishing (dan pharming) memakai situs palsu untuk mengecoh pengguna. Karena itu alamat situs harus diperiksa teliti." },
    { q: "DNS Internet Sehat digunakan untuk...",
      o: ["Mempercepat unduhan", "Memblokir akses ke situs yang berkonten negatif", "Membuat kata sandi kuat", "Mengenkripsi pesan"], benar: 1,
      p: "DNS Internet Sehat adalah layanan DNS dari pemerintah Indonesia untuk memblokir situs yang dianggap berkonten negatif atau ilegal." }
  ]
};

var namaBab = {
  "1": "Bab 1: Data, Informasi, dan Validasinya",
  "2": "Bab 2: Algoritma dan Struktur Data",
  "3": "Bab 3: Teknologi dan Budaya Digital",
  "4": "Bab 4: Keamanan dan Manajemen Informasi",
  "semua": "Semua Bab"
};

function $(id) { return document.getElementById(id); }

var layarPilih = $("layarPilih"), layarSoal = $("layarSoal"), layarHasil = $("layarHasil");
var babAktif = null, soalAktif = [], urut = 0, skor = 0, jawabanUser = [], sudahJawab = false;

function acak(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function tampilLayar(nama) {
  layarPilih.classList.toggle("sembunyi", nama !== "pilih");
  layarSoal.classList.toggle("sembunyi", nama !== "soal");
  layarHasil.classList.toggle("sembunyi", nama !== "hasil");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function mulai(bab) {
  babAktif = bab;
  if (bab === "semua") {
    soalAktif = acak([].concat(bank["1"], bank["2"], bank["3"], bank["4"]));
  } else {
    soalAktif = acak(bank[bab]);
  }
  urut = 0; skor = 0; jawabanUser = [];
  $("judulKuis").textContent = namaBab[bab];
  tampilSoal();
  tampilLayar("soal");
}

function tampilSoal() {
  var s = soalAktif[urut];
  sudahJawab = false;
  $("nomorSoal").textContent = "Soal " + (urut + 1) + " dari " + soalAktif.length;
  $("bilahProgres").style.width = (urut / soalAktif.length * 100) + "%";
  $("teksSoal").textContent = (urut + 1) + ". " + s.q;
  $("penjelasan").classList.remove("tampil");
  $("tombolLanjut").classList.add("sembunyi");
  $("tombolLanjut").textContent = (urut === soalAktif.length - 1) ? "Lihat Hasil" : "Soal Berikutnya";

  var huruf = ["A", "B", "C", "D", "E"];
  var daftar = $("daftarOpsi");
  daftar.innerHTML = "";
  s.o.forEach(function (teks, idx) {
    var b = document.createElement("button");
    b.className = "opsi";
    b.innerHTML = '<span class="huruf">' + huruf[idx] + "</span>";
    b.appendChild(document.createTextNode(teks));
    b.addEventListener("click", function () { jawab(idx); });
    daftar.appendChild(b);
  });
}

function jawab(idx) {
  if (sudahJawab) return;
  sudahJawab = true;
  var s = soalAktif[urut];
  var tombol = $("daftarOpsi").querySelectorAll(".opsi");
  var benar = (idx === s.benar);
  if (benar) skor++;
  jawabanUser.push({ s: s, pilih: idx, benar: benar });

  tombol.forEach(function (b, i) {
    b.disabled = true;
    if (i === s.benar) b.classList.add("benar");
    if (i === idx && !benar) b.classList.add("salah");
  });

  var p = $("penjelasan");
  p.innerHTML = (benar ? "✅ <b>Benar!</b> " : "❌ <b>Belum tepat.</b> Jawaban yang benar: <b>" + s.o[s.benar] + "</b>. ") + s.p;
  p.classList.add("tampil");
  $("tombolLanjut").classList.remove("sembunyi");
}

$("tombolLanjut").addEventListener("click", function () {
  if (urut < soalAktif.length - 1) {
    urut++;
    tampilSoal();
  } else {
    tampilHasil();
  }
});

function tampilHasil() {
  $("bilahProgres").style.width = "100%";
  var nilai = Math.round(skor / soalAktif.length * 100);
  $("judulHasil").textContent = "Hasil: " + namaBab[babAktif];
  $("angkaNilai").textContent = nilai;
  $("ketSkor").textContent = skor + " dari " + soalAktif.length + " benar";

  var pesan;
  if (nilai >= 80) pesan = "Hebat! Pemahamanmu sudah sangat baik. 🎉";
  else if (nilai >= 60) pesan = "Bagus! Sedikit lagi, coba baca ulang bagian yang masih salah. 👍";
  else pesan = "Tetap semangat! Baca materinya sekali lagi lalu coba lagi. 💪";
  $("pesanHasil").textContent = pesan;

  var html = "<h3>Tinjauan jawaban</h3>";
  jawabanUser.forEach(function (j, i) {
    html += '<div class="item ' + (j.benar ? "benar" : "salah") + '"><b>' + (i + 1) + ". " + j.s.q + "</b>";
    html += "<small>Jawabanmu: " + j.s.o[j.pilih] + (j.benar ? " ✅" : " ❌") + "</small>";
    if (!j.benar) html += "<small>Jawaban benar: " + j.s.o[j.s.benar] + "</small>";
    html += "</div>";
  });
  $("tinjau").innerHTML = html;
  tampilLayar("hasil");
}

$("ulangi").addEventListener("click", function () { mulai(babAktif); });
$("kePilih").addEventListener("click", function () { tampilLayar("pilih"); });

document.querySelectorAll(".kartu-bab").forEach(function (b) {
  b.addEventListener("click", function () { mulai(b.dataset.bab); });
});

// Jika dibuka dari tombol di halaman materi (kuis.html?bab=2), langsung mulai
(function () {
  var m = location.search.match(/bab=(\d)/);
  if (m && bank[m[1]]) mulai(m[1]);
})();