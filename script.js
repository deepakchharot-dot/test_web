const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");
const musicText = document.getElementById("musicText");

function setMusicUI(playing){
  musicBtn.innerHTML = playing ? "⏸️ <span id=\"musicText\">Pause Rose Garden</span>" : "🎵 <span id=\"musicText\">Play Rose Garden</span>";
}
musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    try { await music.play(); setMusicUI(true); } catch(e) { alert("Music file nahi mili. Folder me music/rose-garden.mp3 add karo."); }
  } else { music.pause(); setMusicUI(false); }
});

// Browsers often block audible autoplay. We try it, and the first user interaction starts it if allowed.
window.addEventListener("load", async () => {
  try { await music.play(); setMusicUI(true); } catch(e) {}
});
["pointerdown","keydown","touchstart"].forEach(evt => {
  window.addEventListener(evt, async () => {
    if (music.paused) {
      try { await music.play(); setMusicUI(true); } catch(e) {}
    }
  }, {once:true, passive:true});
});

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
document.querySelectorAll(".memory img").forEach(img=>{
  img.addEventListener("click", ()=>{
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add("open");
  });
});
document.getElementById("closeLightbox").addEventListener("click",()=>lightbox.classList.remove("open"));
lightbox.addEventListener("click",e=>{ if(e.target===lightbox) lightbox.classList.remove("open"); });

// Floating hearts
const hearts = document.querySelector(".hearts");
setInterval(()=>{
  const h=document.createElement("span");
  h.className="heart";
  h.textContent=["❤️","🌹","💗","✨"][Math.floor(Math.random()*4)];
  h.style.left=Math.random()*100+"%";
  h.style.fontSize=(10+Math.random()*16)+"px";
  h.style.animationDuration=(7+Math.random()*7)+"s";
  hearts.appendChild(h);
  setTimeout(()=>h.remove(),15000);
},900);
