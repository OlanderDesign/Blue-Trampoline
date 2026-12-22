(()=>{
document.currentScript.insertAdjacentHTML('beforebegin',`
<section id="bt-eco" aria-label="Økosystemet">
<style>
html{overflow-x:clip}
#bt-eco{position:relative;width:100vw;margin-left:calc(50% - 50vw);aspect-ratio:1536/865;background:url("assets/oeko-bred.jpg") center/cover}
#bt-eco *{box-sizing:border-box}
#bt-eco h2{position:absolute;left:50%;top:7%;transform:translate(-50%,-50%);margin:0;white-space:nowrap;background:#fff;border-radius:99px;padding:6px 22px;box-shadow:0 2px 8px #0003;color:#FF5A5F;font:900 clamp(24px,3.2vw,46px)/1.2 'Segoe UI Black','Segoe UI',sans-serif}
#bt-eco svg{position:absolute;inset:0;width:100%;height:100%;fill:none;pointer-events:none}
#bt-eco path{stroke:#163A5F;stroke-width:1.2;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1.02;visibility:hidden;transition:stroke-dashoffset 1.2s ease,visibility 0s 1.2s,opacity .3s}
#bt-eco path.on{stroke-dashoffset:0;visibility:visible;transition:stroke-dashoffset 1.2s ease,opacity .3s}
#bt-eco path.faded{opacity:.2}
#bt-eco button{position:absolute;left:var(--x);top:var(--y);width:44px;height:44px;margin:-22px;padding:0;border:0;background:none;cursor:pointer}
#bt-eco button:focus-visible{outline:2px solid #163A5F;border-radius:50%}
#bt-eco i{display:block;width:16px;height:16px;margin:auto;border-radius:50%;background:#FF5A5F;border:3px solid #fff;box-shadow:0 1px 4px #0004}
#bt-eco button[aria-pressed="true"]:not(.mid) i{box-shadow:0 0 0 4px #FF5A5F}
#bt-eco span{position:absolute;left:50%;bottom:33px;transform:translateX(-50%);background:#fff;color:#163A5F;padding:4px 12px;border-radius:99px;font:900 14px/1.4 'Segoe UI Black','Segoe UI',sans-serif;white-space:nowrap;box-shadow:0 2px 8px #0003}
#bt-eco .mid i{width:24px;height:24px;border:0;background:#163A5F;box-shadow:none}
#bt-eco .mid[aria-pressed="true"] i{animation:bt-breathe 3.6s ease-in-out infinite}
@keyframes bt-breathe{0%,100%{transform:scale(.85);box-shadow:0 0 0 0 #163A5F55}50%{transform:scale(1.2);box-shadow:0 0 0 7px #163A5F22}}
@media(max-width:780px){
#bt-eco{aspect-ratio:1}
#bt-eco button{left:var(--mx);top:var(--my)}
#bt-eco span{font-size:12px;padding:2px 8px}
}
@media(prefers-reduced-motion:reduce){#bt-eco .mid i{animation:none!important}#bt-eco path{transition:none!important}}
</style>
<h2>Økosystemet</h2>
<svg aria-hidden="true"></svg>
<button type="button" style="--x:28%;--y:51%;--mx:14%;--my:51%"><i></i><span>Universiteter</span></button>
<button type="button" style="--x:70.6%;--y:51%;--mx:86%;--my:51%"><i></i><span>Partnere</span></button>
<button type="button" style="--x:32.5%;--y:75%;--mx:19%;--my:75%"><i></i><span>Fonde</span></button>
<button type="button" style="--x:65%;--y:76%;--mx:81%;--my:80%"><i></i><span>Kunder</span></button>
<button type="button" class="mid" aria-label="Alle forbindelser" style="--x:50%;--y:54%;--mx:50%;--my:54%"><i></i></button>
</section>`);

const box=document.getElementById('bt-eco'),svg=box.querySelector('svg'),mid=box.querySelector('.mid');
const dots=[...box.querySelectorAll('button:not(.mid)')];
const lines=dots.map(()=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('pathLength','1');return svg.appendChild(p)});

// Hver forbindelse er: 'off' (ikke tegnet), 'on' (tegnet) eller 'faded' (gennemsigtig)
let all=true,state=dots.map(()=>'on');
function paint(){
  mid.setAttribute('aria-pressed',String(all));
  state.forEach((s,i)=>{
    dots[i].setAttribute('aria-pressed',String(s==='on'));
    lines[i].classList.toggle('on',s!=='off');
    lines[i].classList.toggle('faded',s==='faded');
  });
}
mid.addEventListener('click',()=>{
  const full=all&&state.every(s=>s==='on');
  all=!full;
  state=dots.map(()=>full?'off':'on');
  paint();
});
dots.forEach((b,i)=>b.addEventListener('click',()=>{
  state[i]=state[i]==='on'?'faded':'on';
  paint();
}));

const centre=b=>[b.offsetLeft+22,b.offsetTop+22];
function draw(){
  svg.setAttribute('viewBox',`0 0 ${box.clientWidth} ${box.clientHeight}`);
  const [cx,cy]=centre(mid);
  dots.forEach((b,i)=>{
    const [x,y]=centre(b),dx=cx-x,dy=cy-y,d=Math.hypot(dx,dy)||1,k=(i%2?1:-1)*.11;
    lines[i].setAttribute('d',`M${cx-dx/d*11} ${cy-dy/d*11}C${x+dx*.65+dy*k*.5} ${y+dy*.65-dx*k*.5} ${x+dx*.35-dy*k} ${y+dy*.35+dx*k} ${x} ${y}`);
  });
}
draw();paint();
new ResizeObserver(draw).observe(box);
})();
