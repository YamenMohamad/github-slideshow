# Components (copy and adapt)

All JS goes in one `<script>{ … }</script>` block at the end of `<body>`.

## Tokens, fonts, bilingual

```html
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@200;300;400;500&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
```
```css
:root{color-scheme:light dark;
--bg:light-dark(#f6f2ec,#120c17);--bg2:light-dark(#ede6dc,#1a1220);--ink:light-dark(#1c1422,#efe8f3);
--mute:light-dark(#6f6573,#a99fb0);--rule:light-dark(#d9cfc3,#33283b);
--au:#2a1838;--au2:#3a2450;--lil:#c4b0e6;--lil2:light-dark(#e7def3,#2a1d36);--onau:#f3ecf8;
--d:Alexandria,Jost,system-ui,sans-serif;--b:"IBM Plex Sans Arabic",Jost,system-ui,sans-serif}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
html[lang=en]{--d:Jost,Alexandria,system-ui,sans-serif;--b:Jost,"IBM Plex Sans Arabic",system-ui,sans-serif}
html[lang=ar] [lang=en],html[lang=en] [lang=ar]{display:none!important}
.dark{background:var(--au);color:var(--onau)}
```
```js
const root=document.documentElement,btn=document.getElementById('lang');
const set=l=>{root.lang=l;root.dir=l==='ar'?'rtl':'ltr';btn.textContent=l==='ar'?'EN':'عربي';try{localStorage.setItem('ml-lang',l)}catch(e){}};
let saved='ar';try{saved=localStorage.getItem('ml-lang')||'ar'}catch(e){}
set(saved);btn.addEventListener('click',()=>set(root.lang==='ar'?'en':'ar'));
```

## Photo-background section (hero and philosophy)

```html
<header class="hero dark" id="top">
  <div class="bg"><div class="ph"><img src="img/hero.jpg" alt="…"></div></div>
  <div class="w"><div class="txt"> …label, h1, intro, buttons, stats… </div></div>
</header>
```
```css
.hero{position:relative;isolation:isolate;min-height:min(100svh,960px);display:flex;align-items:flex-end;padding-block:clamp(160px,34vh,360px) clamp(48px,7vw,88px)}
.hero .bg{position:absolute;inset:0;z-index:-1}
.hero .bg .ph{position:absolute;inset:0;overflow:hidden}
.hero .bg img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:48% 30%}
.hero .bg::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(24,12,32,.96) 0%,rgba(24,12,32,.82) 34%,rgba(24,12,32,.3) 68%,rgba(24,12,32,.4) 100%)}
@media(max-width:760px){
  .hero{display:block;min-height:0;padding-top:60svh}
  .hero .bg{bottom:auto;height:82svh}
  .hero .bg::after{background:linear-gradient(to top,#2a1838 0%,rgba(42,24,56,.88) 20%,rgba(42,24,56,0) 52%)}
}
```

## Shimmering highlight

```html
… لتوصلي <mark class="hl">لأفضل نسخة من نفسك</mark>.
```
Keep a joined Arabic prefix (ل + أ = لأ) inside the mark so letters don't break apart.
```css
.hl{--hl:light-dark(#7a45c8,#c4a6f5);--hs:light-dark(#e4d4ff,#fff);position:relative;font-weight:500;
background:linear-gradient(100deg,var(--hl) 0 38%,var(--hs) 50%,var(--hl) 62% 100%);background-size:250% 100%;
-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
-webkit-box-decoration-break:clone;box-decoration-break:clone;animation:sh 3.2s linear infinite,gl 3.2s ease-in-out infinite}
.hl::after{content:"";position:absolute;inset-inline:0;bottom:-4px;height:2px;background:linear-gradient(90deg,transparent,var(--hl),transparent);background-size:200% 100%;animation:sh 2.4s linear infinite}
.hero .hl{--hl:#d3bcfb;--hs:#fff}
@keyframes sh{from{background-position:150% 0}to{background-position:-50% 0}}
@keyframes gl{0%,100%{filter:drop-shadow(0 0 0 transparent)}50%{filter:drop-shadow(0 0 10px rgba(160,110,230,.6))}}
@media(prefers-reduced-motion:reduce){.hl,.hl::after{animation:none}}
```

## Motion

```css
nav{transition:translate .45s cubic-bezier(.2,.7,.2,1)}nav.hid:not(:focus-within){translate:0 -100%}
.pg{position:absolute;left:0;right:0;bottom:-1px;height:2px;background:var(--lil);transform-origin:left;scale:var(--p,0) 1}
html[dir=rtl] .pg,html[dir=rtl] .k::before{transform-origin:right}
.mo .rv{opacity:0;translate:0 32px;transition:opacity .9s cubic-bezier(.2,.7,.2,1) var(--dl,0s),translate 1.1s cubic-bezier(.2,.7,.2,1) var(--dl,0s)}
.mo .rv.in{opacity:1;translate:0 0}
.mo .k.rv::before{scale:0 1;transition:scale 1s cubic-bezier(.2,.7,.2,1) calc(var(--dl,0s) + .3s)}.mo .k.rv.in::before{scale:1 1}
.mo .rvp{clip-path:inset(100% 0 0 0);transition:clip-path 1.3s cubic-bezier(.77,0,.18,1) var(--dl,0s)}.mo .rvp.in{clip-path:inset(-80px)}
.mo .ph img{scale:1.12;translate:0 var(--py,0px);transition:scale 1.6s cubic-bezier(.2,.7,.2,1) var(--dl,0s)}
.mo .rvp:not(.in) img{scale:1.35}
.mo .wd{opacity:.2;transition:opacity .35s}.mo .wd.on{opacity:1}
```
```js
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
  root.classList.add('mo');
  const nav=document.querySelector('nav');nav.insertAdjacentHTML('beforeend','<i class="pg" aria-hidden="true"></i>');
  const pg=nav.querySelector('.pg');
  ['.hero .k','.hero h1','.hero .intro','.hero .intro2','.hero .cta','.hero .stats'].forEach((s,i)=>{const e=document.querySelector(s);if(!e)return;e.classList.add('rv');e.style.setProperty('--dl',(.2+i*.12)+'s')});
  document.querySelectorAll('.hero .ph').forEach((e,i)=>{e.classList.add('rvp');e.style.setProperty('--dl',(.05+i*.4)+'s')});
  requestAnimationFrame(()=>requestAnimationFrame(()=>{for(const e of document.querySelectorAll('.hero .rv,.hero .rvp'))e.classList.add('in')}));
  // follower counter: 0 → 114K
  const st=document.querySelector('.stats b'),t0=performance.now()+900;
  const count=t=>{const p=Math.min(1,Math.max(0,(t-t0)/1500));st.textContent=Math.round(114*(1-(1-p)**3))+'K';if(p<1)requestAnimationFrame(count)};requestAnimationFrame(count);
  const io=new IntersectionObserver(es=>{for(const x of es)if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}},{rootMargin:'0px 0px -8% 0px',threshold:.12});
  const cnt=new Map();
  for(const e of document.querySelectorAll('section .k,section h2,.hd p,.cols>div,.pk article,.note,.steps li,.cf fieldset,.meta div,.wk,.fv a,.tr>div,footer .big')){
    const n=cnt.get(e.parentNode)||0;cnt.set(e.parentNode,n+1);e.classList.add('rv');e.style.setProperty('--dl',Math.min(n,7)*.08+'s');io.observe(e)}
  for(const e of document.querySelectorAll('section .ph')){e.classList.add('rvp');io.observe(e)}
  // quote word by word
  const q=document.querySelector('.ph-q');
  for(const s of q.children)s.innerHTML=s.textContent.split(' ').map(w=>`<span class="wd">${w}</span>`).join(' ');
  const phs=[...document.querySelectorAll('.ph')];let last=scrollY,tick=false;
  const frame=()=>{tick=false;const y=scrollY,vh=innerHeight,h=document.documentElement.scrollHeight-vh;
    pg.style.setProperty('--p',h>0?(y/h).toFixed(4):0);
    nav.classList.toggle('hid',y>last&&y>400);last=y;
    for(const p of phs){const r=p.getBoundingClientRect();if(r.bottom<0||r.top>vh)continue;p.querySelector('img').style.setProperty('--py',((r.top+r.height/2-vh/2)*-.05).toFixed(1)+'px')}
    const r=q.getBoundingClientRect(),pr=Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.35)));
    const ws=q.querySelectorAll(`[lang=${root.lang}] .wd`);ws.forEach((e,i)=>e.classList.toggle('on',i<pr*ws.length+.5))};
  addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(frame)}},{passive:true});
  addEventListener('resize',frame);btn.addEventListener('click',()=>requestAnimationFrame(frame));frame();
}
```

## Closed section that opens on click (form, course details)

```html
<button type="button" class="open" id="openf" aria-expanded="false" aria-controls="coach">
  <span><span lang="ar">ابدئي طلب الكوتشينغ</span><span lang="en">Start your application</span>
  <small><span lang="ar">كم سؤال بسيط، بياخد دقيقتين</span><span lang="en">A few questions, about two minutes</span></small></span>
  <span class="pl" aria-hidden="true">+</span></button>
<form id="coach" hidden name="coaching" method="POST" data-netlify="true" netlify-honeypot="bot-field" novalidate>…</form>
```
```css
.open{display:flex;align-items:center;justify-content:space-between;gap:20px;width:100%;padding:clamp(22px,3vw,34px);border:1px solid var(--ink);background:var(--bg);color:var(--ink);text-align:start;cursor:pointer;font:300 clamp(20px,2.2vw,26px)/1.3 var(--d);transition:background .25s,color .25s}
.open small{display:block;font:300 14px var(--b);color:var(--mute);margin-top:6px}
.open:hover,.open[aria-expanded=true]{background:var(--au);color:var(--onau);border-color:var(--au)}
.open .pl{font:200 40px/1 var(--d);transition:rotate .35s}.open[aria-expanded=true] .pl{rotate:45deg}
.dark .open{background:transparent;color:var(--onau);border-color:rgba(243,236,248,.4)}
.dark .open:hover,.dark .open[aria-expanded=true]{background:var(--onau);color:var(--au)}
#coach:not([hidden]),#cbody:not([hidden]){animation:dn .55s cubic-bezier(.2,.7,.2,1)}
@keyframes dn{from{opacity:0;translate:0 -10px}}
```
```js
const coach=document.getElementById('coach'),openf=document.getElementById('openf');
const showF=on=>{coach.hidden=!on;openf.setAttribute('aria-expanded',on)};
openf.addEventListener('click',()=>showF(coach.hidden));
for(const a of document.querySelectorAll('a[href="#apply"]'))a.addEventListener('click',()=>showF(true));
```
Submit: `preventDefault()`; on a real host POST `new URLSearchParams(new FormData(coach))` to `/` (Netlify Forms);
inside the artifact viewer show "preview only, nothing was sent".

## Before/after slider (results)

```css
.tr{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(250px,calc((100% - 48px)/3));gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.tr>div{scroll-snap-align:start}
.cmp{position:relative;aspect-ratio:4/5;margin:0;overflow:hidden;direction:ltr;user-select:none}
.im{position:absolute;inset:0;display:flex;align-items:center;font-size:14px;color:var(--mute)}
.im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.im.b{background:var(--bg2);padding-left:9%}
.im.a{background:var(--lil2);justify-content:flex-end;padding-right:9%;clip-path:inset(0 0 0 var(--x))}
.ln{position:absolute;top:0;bottom:0;left:var(--x);width:2px;margin-left:-1px;background:var(--onau);pointer-events:none}
.ln::after{content:"‹ ›";position:absolute;top:50%;left:50%;width:44px;height:44px;translate:-50% -50%;border-radius:50%;background:var(--au);border:2px solid var(--onau);color:var(--onau);display:grid;place-items:center}
.tg{position:absolute;top:14px;font:500 12.5px var(--b);padding:4px 10px;background:color-mix(in srgb,var(--bg) 85%,transparent)}
.tb{left:14px}.ta{right:14px}
.cmp input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize}
```
```js
const T=[{b:'',a:''},{b:'',a:''},{b:'',a:''}]; // b/a = image paths once clients consent
const tr=document.getElementById('tr');
tr.innerHTML=T.map((t,i)=>`<div><figure class="cmp" style="--x:50%"><div class="im b">${t.b?`<img src="${t.b}" alt="">`:'<span>صورة قبل</span>'}</div><div class="im a">${t.a?`<img src="${t.a}" alt="">`:'<span>صورة بعد</span>'}</div><span class="ln"></span><b class="tg tb">قبل</b><b class="tg ta">بعد</b><input type="range" min="0" max="100" value="50" aria-label="Before and after"></figure></div>`).join('');
for(const r of tr.querySelectorAll('input'))r.addEventListener('input',()=>r.parentNode.style.setProperty('--x',r.value+'%'));
for(const b of document.querySelectorAll('.trn button'))b.addEventListener('click',()=>{const w=tr.firstElementChild.offsetWidth+24;tr.scrollBy({left:w*(+b.dataset.d)*(root.dir==='rtl'?-1:1),behavior:'smooth'})});
```

## Name band over a photo (hides a bad edit)

```html
<div class="ph cph"><img src="img/course.jpg" alt="…"><div class="cname"><small>الكورس الأونلاين</small><b>قوية ومتوازنة</b></div></div>
```
```css
.cg .ph.cph{aspect-ratio:1000/1159} /* the image's own ratio, so the band stays on the same spot */
.mo .cph img,.mo .cph.rvp:not(.in) img{scale:1;translate:0 0}
.cname{position:absolute;left:0;right:0;top:44.5%;height:18%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:rgba(42,24,56,.62);backdrop-filter:blur(14px);border-block:1px solid rgba(196,176,230,.45);color:var(--onau)}
.cname small{font:400 12px var(--b);color:var(--lil)}.cname b{font:200 clamp(24px,2.6vw,34px)/1.15 var(--d)}
```
