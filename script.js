const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
}, { threshold: .12 });
document.querySelectorAll('.reveal,.split-reveal').forEach(el => observer.observe(el));

const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');
menu.addEventListener('click', () => {
  const open = menu.classList.toggle('open'); nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); nav.classList.remove('open'); }));

const expand = document.querySelector('.media-expand');
const frame = document.querySelector('.media-frame');
const media = frame.querySelector('video');
const mediaTitle = document.querySelector('.media-title');
const mediaCopy = document.querySelector('.media-copy');
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const smooth = x => x * x * (3 - 2 * x);
function updateExpand() {
  const rect = expand.getBoundingClientRect();
  const progress = smooth(clamp(-rect.top / (rect.height - innerHeight), 0, 1));
  const mobile = innerWidth < 800;
  const startW = mobile ? 82 : 44, startH = mobile ? 55 : 58;
  frame.style.width = `${startW + (100 - startW) * progress}%`;
  frame.style.height = `${startH + (100 - startH) * progress}%`;
  frame.style.borderRadius = `${24 * (1 - progress)}px`;
  media.style.transform = `scale(${1.25 - .25 * progress})`;
  mediaTitle.style.opacity = 1 - smooth(clamp((progress - .12) / .42, 0, 1));
  const inCopy = smooth(clamp((progress - .68) / .25, 0, 1));
  mediaCopy.style.opacity = inCopy; mediaCopy.style.transform = `translateY(${30 * (1 - inCopy)}px)`;
}

const canvas = document.querySelector('#particles');
const ctx = canvas.getContext('2d'); let points = []; let mouse = {x:-999,y:-999};
function sizeCanvas(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);points=Array.from({length:Math.min(110,Math.floor(innerWidth/11))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-.5)*.18,vy:(Math.random()-.5)*.18,r:Math.random()*1.6+.3}));}
function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);points.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>innerWidth)p.vx*=-1;if(p.y<0||p.y>innerHeight)p.vy*=-1;const dx=p.x-mouse.x,dy=p.y-mouse.y,d=Math.hypot(dx,dy);if(d<140){p.x+=dx/d*.45;p.y+=dy/d*.45;}ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle='rgba(184,218,226,.55)';ctx.fill();});requestAnimationFrame(draw)}
addEventListener('pointermove',e=>mouse={x:e.clientX,y:e.clientY});
addEventListener('scroll',()=>{if(!reduceMotion)requestAnimationFrame(updateExpand)},{passive:true});
addEventListener('resize',()=>{sizeCanvas();updateExpand()});
sizeCanvas();updateExpand();if(!reduceMotion)draw();
