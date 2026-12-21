(()=>{
const here=document.currentScript;
here.insertAdjacentHTML('beforebegin',"<section id=\"bt-eco\" aria-label=\"Udviklingsøkosystem\">\n<style>\nhtml{overflow-x:clip}\n#bt-eco{position:relative;width:100vw;margin-left:calc(50% - 50vw);aspect-ratio:1536/865;background:url(\"assets/oeko-bred.jpg\") center/cover}\n#bt-eco *{box-sizing:border-box}\n#bt-eco svg{position:absolute;inset:0;width:100%;height:100%;fill:none;pointer-events:none}\n#bt-eco path{stroke:#163A5F;stroke-width:1.2;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1.02;visibility:hidden;transition:stroke-dashoffset 1.2s ease,visibility 0s 1.2s,opacity .25s}\n#bt-eco.on path{stroke-dashoffset:0;visibility:visible;transition:stroke-dashoffset 1.2s ease,opacity .25s}\n#bt-eco path.dim{opacity:.2}\n#bt-eco button{position:absolute;left:var(--x);top:var(--y);width:44px;height:44px;margin:-22px;padding:0;border:0;background:none;cursor:pointer}\n#bt-eco button:focus-visible{outline:2px solid #163A5F;border-radius:50%}\n#bt-eco i{display:block;width:16px;height:16px;margin:auto;border-radius:50%;background:#FF5A5F;border:3px solid #fff;box-shadow:0 1px 4px #0004}\n#bt-eco button[aria-pressed=\"true\"]:not(.mid) i{box-shadow:0 0 0 4px #FF5A5F}\n#bt-eco span{position:absolute;left:50%;bottom:33px;transform:translateX(-50%);background:#fff;color:#163A5F;padding:4px 12px;border-radius:99px;font:900 14px/1.4 'Segoe UI Black',\"Segoe UI\",sans-serif;white-space:nowrap;box-shadow:0 2px 8px #0003}\n#bt-eco .mid i{width:24px;height:24px;border:0;background:#163A5F;box-shadow:none;animation:bt-breathe 3.6s ease-in-out infinite}\n@keyframes bt-breathe{0%,100%{transform:scale(.85);box-shadow:0 0 0 0 #163A5F55}50%{transform:scale(1.2);box-shadow:0 0 0 7px #163A5F22}}\n@media(max-width:780px){\n#bt-eco{aspect-ratio:1}\n#bt-eco button{left:var(--mx);top:var(--my)}\n#bt-eco span{font-size:12px;padding:2px 8px}\n}\n@media(prefers-reduced-motion:reduce){#bt-eco .mid i{animation:none}#bt-eco path{transition:none!important}}\n</style>\n<svg aria-hidden=\"true\"></svg>\n<button type=\"button\" aria-pressed=\"false\" style=\"--x:28%;--y:51%;--mx:14%;--my:51%\"><i></i><span>Universiteter</span></button>\n<button type=\"button\" aria-pressed=\"false\" style=\"--x:70.6%;--y:51%;--mx:86%;--my:51%\"><i></i><span>Partnere</span></button>\n<button type=\"button\" aria-pressed=\"false\" style=\"--x:32.5%;--y:75%;--mx:19%;--my:75%\"><i></i><span>Fonde</span></button>\n<button type=\"button\" aria-pressed=\"false\" style=\"--x:65%;--y:76%;--mx:81%;--my:80%\"><i></i><span>Kunder</span></button>\n<button type=\"button\" class=\"mid\" aria-pressed=\"false\" aria-label=\"Vis forbindelser\" style=\"--x:50%;--y:54%;--mx:50%;--my:54%\"><i></i></button>\n\n</section>");
})();
(()=>{
const box=document.getElementById('bt-eco'),svg=box.querySelector('svg'),mid=box.querySelector('.mid');
const dots=[...box.querySelectorAll('button:not(.mid)')];
const lines=dots.map(()=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('pathLength','1');return svg.appendChild(p)});
const centre=b=>[b.offsetLeft+22,b.offsetTop+22];
function draw(){
  svg.setAttribute('viewBox',`0 0 ${box.clientWidth} ${box.clientHeight}`);
  const [cx,cy]=centre(mid);
  dots.forEach((b,i)=>{
    const [x,y]=centre(b),dx=cx-x,dy=cy-y,d=Math.hypot(dx,dy)||1,k=(i%2?1:-1)*.11;
    lines[i].setAttribute('d',`M${cx-dx/d*11} ${cy-dy/d*11}C${x+dx*.65+dy*k*.5} ${y+dy*.65-dx*k*.5} ${x+dx*.35-dy*k} ${y+dy*.35+dx*k} ${x} ${y}`);
  });
}
new ResizeObserver(draw).observe(box);
mid.addEventListener('click',()=>{
  mid.setAttribute('aria-pressed',String(box.classList.toggle('on')));
  dots.forEach((b,i)=>{b.setAttribute('aria-pressed','false');lines[i].classList.remove('dim')});
});
dots.forEach((b,i)=>b.addEventListener('click',()=>{
  const pick=b.getAttribute('aria-pressed')!=='true';
  dots.forEach((o,j)=>{o.setAttribute('aria-pressed',String(pick&&j===i));lines[j].classList.toggle('dim',pick&&j!==i)});
}));
})();
