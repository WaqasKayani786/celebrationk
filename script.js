(()=>{
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

// Date and certificate copies
const today=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
const source=$('#certSource');
$$('.certSlot').forEach(s=>s.append(source.content.cloneNode(true)));
$('#print').append(source.content.cloneNode(true));
$$('.date').forEach(d=>d.textContent=today);

// Gentle decorative particles
$$('.dots').forEach(box=>{for(let i=0;i<12;i++){const p=document.createElement('i');p.style.cssText=`left:${(i*37)%96}%;top:${(i*53)%92}%;animation-delay:-${i}s`;if(i%2)p.style.background='var(--accent)';box.append(p)}});
function confetti(){if(calm)return;for(let i=0;i<40;i++){const c=document.createElement('span');c.className='confetti';c.setAttribute('aria-hidden','true');c.style.cssText=`left:${Math.random()*97}%;background:var(${i%2?'--gold':'--accent'});animation-delay:${Math.random()*.7}s`;document.body.append(c);setTimeout(()=>c.remove(),3800)}}

// Cheer: unlocked by the opening tap, played once at the reveal
const audio=new Audio('assets/audio/cheer.mp3'),btn=$('#cheer');
audio.preload='auto';
let wanted=false,revealed=false,broken=false;
const label=t=>btn.textContent=t;
audio.onerror=()=>{broken=true;label('Cheer audio unavailable')};
audio.onplaying=()=>label('Stop cheer');
audio.onended=audio.onpause=()=>{if(!broken)label('Play celebration cheer')};
const play=()=>{wanted=true;audio.muted=false;audio.play().catch(()=>label(broken?'Cheer audio unavailable':'Play celebration cheer'))};
btn.onclick=()=>{if(!audio.paused){audio.pause();audio.currentTime=0}else{if(broken){broken=false;audio.load()}play()}};
$('#start').addEventListener('click',()=>{if(revealed)return;audio.muted=true;audio.play().then(()=>{if(!wanted){audio.pause();audio.currentTime=0;audio.muted=false}}).catch(()=>{audio.muted=false})});
function reveal(){if(revealed)return;revealed=true;btn.hidden=false;confetti();play()}

// Scroll reveals (content stays visible if unsupported)
if('IntersectionObserver'in window){
document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');if(e.target.id==='revealBox')reveal();io.unobserve(e.target)}),{threshold:.2});
$$('.rv').forEach(el=>io.observe(el));
}else reveal();

// Buttons, dialogs and print
document.addEventListener('click',e=>{const t=e.target.closest('[data-go],[data-open],[data-close],[data-print],.tap,#biz');if(!t)return;
if(t.dataset.go)$(t.dataset.go).scrollIntoView();
if(t.dataset.open){$('#'+t.dataset.open).showModal();if(t.dataset.open==='certBox'&&!calm)confetti()}
if(t.hasAttribute('data-close'))t.closest('dialog').close();
if(t.hasAttribute('data-print'))print();
if(t.classList.contains('tap'))t.classList.toggle('on');
if(t.id==='biz'){$('#news').hidden=false;t.setAttribute('aria-expanded','true')}});
document.addEventListener('visibilitychange',()=>document.documentElement.classList.toggle('paused',document.hidden));
})();
