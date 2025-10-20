const langToggle=document.getElementById('lang-toggle');let isArabic=false;
langToggle.addEventListener('click',()=>{isArabic=!isArabic;
document.querySelectorAll('[data-en]').forEach(el=>{el.textContent=isArabic?el.dataset.ar:el.dataset.en;});
langToggle.textContent=isArabic?'EN':'AR';document.body.dir=isArabic?'rtl':'ltr';});
const loader=document.getElementById('loader');const popAudio=document.getElementById('pop-audio');popAudio.volume=0.5;let audioUnlocked=false;
function unlockAudio(){if(!audioUnlocked){popAudio.play().then(()=>{audioUnlocked=true;}).catch(()=>{audioUnlocked=true;});}
window.removeEventListener('click',unlockAudio);window.removeEventListener('keydown',unlockAudio);window.removeEventListener('touchstart',unlockAudio);}
window.addEventListener('click',unlockAudio);window.addEventListener('keydown',unlockAudio);window.addEventListener('touchstart',unlockAudio);
window.addEventListener('load',()=>{setTimeout(()=>{loader.style.opacity='0';setTimeout(()=>loader.style.display='none',450);},1200);});
const observer=new IntersectionObserver((entries)=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');
if(entry.target.id==='hero'&&audioUnlocked){popAudio.currentTime=0;popAudio.play().catch(()=>{});}}});},{threshold:0.2});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));