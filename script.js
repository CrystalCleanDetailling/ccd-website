const CCD_WHATSAPP_NUMBER="59995695666";
const message=encodeURIComponent("Hi Crystal Clean Detailing! I'd like to ask about your services and get a quote.");
document.querySelectorAll(".whatsapp-link").forEach(link=>{link.href=`https://wa.me/${CCD_WHATSAPP_NUMBER}?text=${message}`;link.target="_blank";link.rel="noopener";});
document.getElementById("year").textContent=new Date().getFullYear();
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));}
const interiorImage=document.getElementById("interior-before-after-image"),afterButton=document.getElementById("show-after-button");
if(interiorImage&&afterButton){let showingAfter=false;afterButton.addEventListener("click",()=>{showingAfter=!showingAfter;interiorImage.src=showingAfter?"interior-after.jpg":"interior-before.jpg";interiorImage.alt=showingAfter?"Interior detailing after cleaning — original customer photo":"Interior detailing before cleaning — original customer photo";document.getElementById("interior-photo-label").textContent=showingAfter?"AFTER":"BEFORE";document.getElementById("interior-photo-state").textContent=showingAfter?"AFTER · 2 / 2":"BEFORE · 1 / 2";document.getElementById("interior-photo-caption").textContent=showingAfter?"Finished condition — original photo.":"Starting condition — original photo.";afterButton.innerHTML=showingAfter?'View before photo <span>←</span>':'View after photo <span>→</span>';});}


// Keep every website video muted, including when visitors press play.
document.querySelectorAll("video").forEach(video=>{
  video.muted = true;
  video.defaultMuted = true;
  video.volume = 0;
  video.setAttribute("muted", "");
  video.addEventListener("play", ()=>{
    video.muted = true;
    video.volume = 0;
  });
});
