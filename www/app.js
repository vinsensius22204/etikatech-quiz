const BANK_SOAL = [
  {
    level: "Level 1: Dasar",
    pertanyaan: "1. Menggunakan karya atau kode program orang lain tanpa mencantumkan sumber disebut...",
    opsi: ["Open Source", "Plagiarisme", "Debugging", "Refactoring"],
    jawaban: 1,
    feedback: "Plagiarisme adalah tindakan mengambil karya atau kode orang lain tanpa atribusi yang sah."
  },
  {
    level: "Level 1: Dasar",
    pertanyaan: "2. Undang-undang di Indonesia yang mengatur informasi dan transaksi elektronik adalah...",
    opsi: ["UU Hak Cipta", "UU ITE", "UU Ketenagakerjaan", "UU Kepailitan"],
    jawaban: 1,
    feedback: "UU ITE (Informasi dan Transaksi Elektronik) mengatur hukum aktivitas digital di Indonesia."
  },
  {
    level: "Level 1: Dasar",
    pertanyaan: "3. Tindakan mengirim pesan palsu menyerupai instansi resmi untuk mencuri data disebut...",
    opsi: ["Phishing", "Firewall", "Caching", "Backup"],
    jawaban: 0,
    feedback: "Phishing adalah teknik rekayasa sosial untuk memancing korban menyerahkan data sensitif."
  },
  {
    level: "Level 1: Dasar",
    pertanyaan: "4. Perangkat lunak yang mengizinkan pengguna melihat, mengubah, dan membagikan kode adalah...",
    opsi: ["Proprietary", "Trialware", "Open Source", "Adware"],
    jawaban: 2,
    feedback: "Open Source memberikan kebebasan akses dan modifikasi kode sesuai ketentuan lisensinya."
  },
  {
    level: "Level 1: Dasar",
    pertanyaan: "5. Menjaga agar data pribadi pengguna tidak bocor ke pihak tidak berwenang disebut...",
    opsi: ["Confidentiality", "Latency", "Redundancy", "Throughput"],
    jawaban: 0,
    feedback: "Confidentiality (Kerahasiaan) memastikan data hanya diakses pihak yang memiliki hak."
  },
  {
    level: "Level 2: Lanjutan",
    pertanyaan: "6. Penguji keamanan yang bekerja secara legal dengan izin pemilik sistem disebut...",
    opsi: ["Black Hat Hacker", "Cracker", "White Hat Hacker", "Malware"],
    jawaban: 2,
    feedback: "White Hat Hacker menguji keamanan sistem secara sah untuk menambal kerentanan."
  },
  {
    level: "Level 2: Lanjutan",
    pertanyaan: "7. Jejak aktivitas seseorang di internet yang terekam dan dapat ditelusuri disebut...",
    opsi: ["Digital Footprint", "Virtual RAM", "Localhost", "IP Subnet"],
    jawaban: 0,
    feedback: "Digital Footprint (Jejak Digital) adalah rekaman data dari seluruh aktivitas daring."
  },
  {
    level: "Level 2: Lanjutan",
    pertanyaan: "8. Serangan yang membanjiri server dengan trafik berlebih hingga layanan lumpuh disebut...",
    opsi: ["SQL Injection", "DDoS", "Keylogger", "Spyware"],
    jawaban: 1,
    feedback: "DDoS (Distributed Denial of Service) melumpuhkan layanan dengan membanjiri permintaan."
  },
  {
    level: "Level 2: Lanjutan",
    pertanyaan: "9. Tata krama dan sikap saling menghargai saat berkomunikasi di ruang digital disebut...",
    opsi: ["Netiket", "Cyberbullying", "Doxing", "Spamming"],
    jawaban: 0,
    feedback: "Netiket adalah etika berinteraksi yang sopan dan bertanggung jawab di internet."
  },
  {
    level: "Level 2: Lanjutan",
    pertanyaan: "10. Proses mengubah data asli menjadi format tersandi agar sulit dibaca pihak luar adalah...",
    opsi: ["Kompresi", "Enkripsi", "Sinkronisasi", "Partisi"],
    jawaban: 1,
    feedback: "Enkripsi melindungi data dengan mengubah informasi asli menjadi bentuk tersandi."
  }
];

let indeksSoal = 0;
let skor = 0;
let jumlahBenar = 0;
let sisaWaktu = 15;
let intervalTimer = null;
let bantuanDipakai = false;
let riwayatFeedback = [];

function bunyiEfek(jenis) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.frequency.value = jenis === "benar" ? 784 : 220;
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    osc.start();
    osc.stop(ctx.currentTime + 0.22);
  } catch (e) {}
}

function tampilkanScreen(idScreen) {
  document.querySelectorAll(".screen").forEach((el) => el.classList.remove("active"));
  document.getElementById(idScreen).classList.add("active");
}

function updateHighScoreMenu() {
  const highScore = Number(localStorage.getItem("etikatech_highscore") || 0);
  document.getElementById("menu-highscore").textContent = highScore;
}

function bukaPetunjuk() {
  tampilkanScreen("screen-petunjuk");
}

function kembaliKeMenu() {
  clearInterval(intervalTimer);
  updateHighScoreMenu();
  tampilkanScreen("screen-menu");
}

function mulaiGame() {
  indeksSoal = 0;
  skor = 0;
  jumlahBenar = 0;
  bantuanDipakai = false;
  riwayatFeedback = [];

  const btn5050 = document.getElementById("btn-5050");
  btn5050.disabled = false;
  btn5050.textContent = "Bantuan 50:50 (1x)";

  tampilkanScreen("screen-game");
  muatSoal();
}

function muatSoal() {
  if (indeksSoal >= BANK_SOAL.length) {
    tampilkanHasilAkhir();
    return;
  }

  const soal = BANK_SOAL[indeksSoal];
  const huruf = ["A", "B", "C", "D"];

  document.getElementById("game-level").textContent = soal.level;
  document.getElementById("game-skor").textContent = `Skor: ${skor}`;
  document.getElementById("game-nomor").textContent = `Soal ${indeksSoal + 1}/${BANK_SOAL.length}`;
  document.getElementById("game-pertanyaan").textContent = soal.pertanyaan;

  soal.opsi.forEach((teksOpsi, idx) => {
    const btn = document.getElementById(`opsi-${idx}`);
    btn.textContent = `${huruf[idx]}. ${teksOpsi}`;
    btn.disabled = false;
    btn.style.visibility = "visible";
  });

  mulaiTimer();
}

function mulaiTimer() {
  clearInterval(intervalTimer);
  sisaWaktu = 15;
  const timerEl = document.getElementById("game-timer");
  timerEl.textContent = `Waktu: ${sisaWaktu} dtk`;
  timerEl.classList.remove("urgent");

  intervalTimer = setInterval(() => {
    sisaWaktu--;
    timerEl.textContent = `Waktu: ${sisaWaktu} dtk`;
    if (sisaWaktu <= 5) {
      timerEl.classList.add("urgent");
    }
    if (sisaWaktu <= 0) {
      clearInterval(intervalTimer);
      kunciOpsi();
      bunyiEfek("salah");

      const soal = BANK_SOAL[indeksSoal];
      const huruf = ["A", "B", "C", "D"];
      const jawabanBenarTeks = `${huruf[soal.jawaban]}. ${soal.opsi[soal.jawaban]}`;
      const pesan = `Waktu habis! Jawaban benar: ${jawabanBenarTeks}. ${soal.feedback}`;

      riwayatFeedback.push({
        nomor: indeksSoal + 1,
        benar: false,
        statusLabel: `Soal ${indeksSoal + 1}: ⏱️ Waktu Habis`,
        penjelasan: pesan
      });

      bukaFeedback(false, pesan);
    }
  }, 1000);
}

function kunciOpsi() {
  for (let i = 0; i < 4; i++) {
    document.getElementById(`opsi-${i}`).disabled = true;
  }
}

function pakaiBantuan5050() {
  if (bantuanDipakai) return;
  bantuanDipakai = true;

  const btn5050 = document.getElementById("btn-5050");
  btn5050.disabled = true;
  btn5050.textContent = "Bantuan 50:50 (Terpakai)";

  const benarIdx = BANK_SOAL[indeksSoal].jawaban;
  let dihapus = 0;
  for (let i = 0; i < 4; i++) {
    if (i !== benarIdx && dihapus < 2) {
      document.getElementById(`opsi-${i}`).style.visibility = "hidden";
      dihapus++;
    }
  }
}

function pilihJawaban(pilihanIdx) {
  clearInterval(intervalTimer);
  kunciOpsi();

  const soal = BANK_SOAL[indeksSoal];
  const huruf = ["A", "B", "C", "D"];
  const benar = pilihanIdx === soal.jawaban;
  const jawabanBenarTeks = `${huruf[soal.jawaban]}. ${soal.opsi[soal.jawaban]}`;

  if (benar) {
    skor += 10;
    jumlahBenar++;
    document.getElementById("game-skor").textContent = `Skor: ${skor}`;
    bunyiEfek("benar");

    riwayatFeedback.push({
      nomor: indeksSoal + 1,
      benar: true,
      statusLabel: `Soal ${indeksSoal + 1}: ✅ Benar (+10 Poin)`,
      penjelasan: soal.feedback
    });

    bukaFeedback(true, soal.feedback);
  } else {
    bunyiEfek("salah");
    const pesanSalah = `Jawaban benar: ${jawabanBenarTeks}. ${soal.feedback}`;

    riwayatFeedback.push({
      nomor: indeksSoal + 1,
      benar: false,
      statusLabel: `Soal ${indeksSoal + 1}: ❌ Kurang Tepat`,
      penjelasan: pesanSalah
    });

    bukaFeedback(false, pesanSalah);
  }
}

function bukaFeedback(benar, penjelasan) {
  document.getElementById("feedback-judul").textContent = benar
    ? "✅ Jawaban Benar! (+10 Poin)"
    : "❌ Jawaban Kurang Tepat";
  document.getElementById("feedback-teks").textContent = penjelasan;
  document.getElementById("feedback-modal").classList.remove("hidden");
}

function lanjutSoalBerikutnya() {
  document.getElementById("feedback-modal").classList.add("hidden");
  indeksSoal++;
  muatSoal();
}

function renderRingkasanFeedback() {
  const container = document.getElementById("hasil-feedback-list");
  container.innerHTML = "";

  riwayatFeedback.forEach((item) => {
    const div = document.createElement("div");
    div.className = `feedback-item ${item.benar ? "benar" : "salah"}`;

    const statusDiv = document.createElement("div");
    statusDiv.className = "feedback-item-status";
    statusDiv.textContent = item.statusLabel;

    const teksDiv = document.createElement("div");
    teksDiv.textContent = item.penjelasan;

    div.appendChild(statusDiv);
    div.appendChild(teksDiv);
    container.appendChild(div);
  });
}

function tampilkanHasilAkhir() {
  clearInterval(intervalTimer);
  tampilkanScreen("screen-hasil");

  document.getElementById("hasil-skor").textContent = skor;
  document.getElementById("hasil-detail").textContent =
    `Jawaban Benar: ${jumlahBenar} dari ${BANK_SOAL.length} soal`;

  let predikat = "Perlu Belajar Lagi 📚";
  if (skor >= 80) {
    predikat = "Sangat Paham Etika Digital! 🏆";
  } else if (skor >= 60) {
    predikat = "Cukup Baik, Terus Tingkatkan! 👍";
  }
  document.getElementById("hasil-predikat").textContent = `Predikat: ${predikat}`;

  renderRingkasanFeedback();

  const highScoreLama = Number(localStorage.getItem("etikatech_highscore") || 0);
  if (skor > highScoreLama) {
    localStorage.setItem("etikatech_highscore", String(skor));
  }
}

updateHighScoreMenu();
