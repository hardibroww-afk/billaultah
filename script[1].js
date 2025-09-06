function toggleMusic(){
  const bgm = document.getElementById("bgm");
  const btn = document.getElementById("btnPlay");
  if(bgm.paused){
    bgm.play();
    btn.innerText = "⏸ Pause Musik";
  } else {
    bgm.pause();
    btn.innerText = "▶️ Putar Musik";
  }
}

function startRunner(){
  document.getElementById('game-wrapper').classList.remove('hidden');
  if(window.__runnerInit) return;
  window.__runnerInit = true;
  if(window.initRunner) window.initRunner();
}

function startQuiz(){
  if(window.playQuiz) window.playQuiz();
}
