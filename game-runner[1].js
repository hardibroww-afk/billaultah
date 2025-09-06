function initRunner(){
  let score = 0;
  let distance = 100;
  const scoreEl = document.getElementById('score');
  const distEl = document.getElementById('distance');
  const statusEl = document.getElementById('status');

  function gameLoop(){
    score++;
    distance = Math.max(0, 100 - Math.floor(score/10));
    scoreEl.innerText = "Skor: " + score;
    distEl.innerText = "Jarak ke Nabilla: " + distance + "%";
    if(distance <= 0){
      statusEl.innerText = "🎉 Selamat! Kamu berhasil mengejar Nabilla 💖";
      clearInterval(loop);
    }
  }
  const loop = setInterval(gameLoop, 500);
}

// Tebak-tebakan random
function playQuiz(){
  const questions = [
    {q: "Aku selalu datang setahun sekali, tapi selalu ditunggu-tunggu. Aku apa?", a: "ulang tahun"},
    {q: "Aku manis, bulat, sering ada lilin di atas. Aku apa?", a: "kue"},
    {q: "Kalau aku datang, biasanya orang bilang selamat. Aku apa?", a: "ulang tahun"},
    {q: "Aku pasangan hati Hardi, siapa aku?", a: "nabilla"},
    {q: "Kalau aku diputar, bisa bikin suasana tambah rame. Aku apa?", a: "musik"}
  ];

  const soal = questions[Math.floor(Math.random()*questions.length)];
  const jawaban = prompt(soal.q);
  if(jawaban && jawaban.toLowerCase().includes(soal.a)){
    alert("✅ Benar! Kamu hebat 💖");
  } else {
    alert("❌ Salah, coba lagi ya 😅 Jawaban benar: " + soal.a);
  }
}
