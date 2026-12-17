// ===== Pindah bab (tab) =====
(function () {
  var tombol = document.querySelectorAll("#tabBab button");
  var panel = document.querySelectorAll(".panel");

  function tampil(no) {
    tombol.forEach(function (b) { b.classList.toggle("aktif", b.dataset.bab === no); });
    panel.forEach(function (p) { p.classList.toggle("aktif", p.id === "bab" + no); });
    try { history.replaceState(null, "", "#bab" + no); } catch (e) {}
  }

  tombol.forEach(function (b) {
    b.addEventListener("click", function () { tampil(b.dataset.bab); });
  });

  var awal = (location.hash.match(/bab(\d)/) || [])[1] || "1";
  tampil(awal);
})();

// ===== Demo Bubble Sort =====
(function () {
  var kotak = document.getElementById("sortKotak");
  if (!kotak) return;
  var log = document.getElementById("sortLog");
  var data, i, j, selesai, aktif;

  function mulai(arr) {
    data = arr.slice();
    i = 0; j = 0; selesai = false; aktif = null;
    log.textContent = "Tekan \"Langkah berikutnya\" untuk memulai.";
    gambar();
  }

  function gambar() {
    kotak.innerHTML = "";
    data.forEach(function (v, idx) {
      var d = document.createElement("div");
      d.className = "sel";
      d.textContent = v;
      if (selesai || idx >= data.length - i) d.classList.add("urut");
      if (aktif && (idx === aktif.a || idx === aktif.b)) d.classList.add(aktif.tukar ? "tukar" : "banding");
      kotak.appendChild(d);
    });
  }

  document.getElementById("sortLangkah").addEventListener("click", function () {
    if (selesai) { log.textContent = "Data sudah terurut menaik."; return; }
    if (j >= data.length - 1 - i) {
      i++; j = 0;
      if (i >= data.length - 1) {
        selesai = true; aktif = null;
        log.textContent = "Selesai! Data sudah terurut menaik.";
        gambar();
        return;
      }
    }
    var a = j, b = j + 1;
    var tukar = data[a] > data[b];
    if (tukar) {
      var t = data[a]; data[a] = data[b]; data[b] = t;
      log.textContent = "Bandingkan " + data[b] + " dan " + data[a] + ": posisi salah, maka DITUKAR.";
    } else {
      log.textContent = "Bandingkan " + data[a] + " dan " + data[b] + ": sudah benar, tidak ditukar.";
    }
    aktif = { a: a, b: b, tukar: tukar };
    j++;
    gambar();
  });

  document.getElementById("sortAcak").addEventListener("click", function () {
    var arr = [];
    for (var k = 0; k < 6; k++) arr.push(Math.floor(Math.random() * 9) + 1);
    mulai(arr);
  });
  document.getElementById("sortReset").addEventListener("click", function () { mulai([2, 3, 7, 6, 5]); });

  mulai([2, 3, 7, 6, 5]);
})();

// ===== Demo Stack dan Queue =====
(function () {
  var inp = document.getElementById("sqAngka");
  if (!inp) return;
  var stack = [], queue = [];
  var kS = document.getElementById("stackKotak");
  var kQ = document.getElementById("queueKotak");
  var log = document.getElementById("sqLog");

  function isi(el, arr) {
    el.innerHTML = "";
    arr.forEach(function (v) {
      var d = document.createElement("div");
      d.className = "sel";
      d.textContent = v;
      el.appendChild(d);
    });
  }
  function gambar() { isi(kS, stack); isi(kQ, queue); }
  function angka() { var v = parseInt(inp.value, 10); return isNaN(v) ? 0 : v; }

  document.getElementById("btnPush").addEventListener("click", function () {
    var v = angka(); stack.push(v);
    log.textContent = "PUSH " + v + ": " + v + " masuk ke puncak tumpukan.";
    gambar();
  });
  document.getElementById("btnPop").addEventListener("click", function () {
    if (!stack.length) { log.textContent = "Stack kosong, POP tidak berefek."; return; }
    var v = stack.pop();
    log.textContent = "POP: " + v + " keluar dari puncak tumpukan (yang masuk terakhir keluar pertama).";
    gambar();
  });
  document.getElementById("btnEnq").addEventListener("click", function () {
    var v = angka(); queue.push(v);
    log.textContent = "ENQUEUE " + v + ": " + v + " masuk di belakang antrean.";
    gambar();
  });
  document.getElementById("btnDeq").addEventListener("click", function () {
    if (!queue.length) { log.textContent = "Queue kosong, DEQUEUE tidak berefek."; return; }
    var v = queue.shift();
    log.textContent = "DEQUEUE: " + v + " keluar dari depan antrean (yang masuk pertama keluar pertama).";
    gambar();
  });
  gambar();
})();

// ===== Demo Vigenere Cipher =====
(function () {
  var pesan = document.getElementById("vigPesan");
  if (!pesan) return;
  var kunci = document.getElementById("vigKunci");
  var hasil = document.getElementById("vigHasil");

  function proses(arah) {
    var k = kunci.value.toUpperCase().replace(/[^A-Z]/g, "");
    if (!k) { hasil.textContent = "Isi kunci dengan huruf A-Z."; return; }
    var teks = pesan.value.toUpperCase();
    var out = "", n = 0;
    for (var x = 0; x < teks.length; x++) {
      var c = teks.charCodeAt(x);
      if (c >= 65 && c <= 90) {
        var geser = k.charCodeAt(n % k.length) - 65;
        out += String.fromCharCode(((c - 65 + arah * geser + 26) % 26) + 65);
        n++;
      } else {
        out += teks.charAt(x);
      }
    }
    hasil.textContent = out;
  }

  document.getElementById("vigEnkripsi").addEventListener("click", function () { proses(1); });
  document.getElementById("vigDekripsi").addEventListener("click", function () { proses(-1); });
})();