class NodeNavigation extends HTMLElement {
 #events;#observer;#resize;#ctx;#canvas;#track;#links;#brand;#word;#menu;#nav;#motion;#visible=false;#used=false;#frame=0;#interval=0;#scramble=0;#phase=0;#aim=null;#dots=[];#width=0;#height=0;#previous=[];
 connectedCallback(){
  this.#events=new AbortController();const signal=this.#events.signal;
  this.#nav=this.querySelector('nav');this.#canvas=this.querySelector('canvas');this.#ctx=this.#canvas?.getContext('2d');this.#track=this.querySelector('[data-track]');this.#links=[...this.querySelectorAll('[data-node-link]')];this.#brand=this.querySelector('[data-brand]');this.#word=this.querySelector('[data-word]');this.#menu=this.querySelector('[data-menu]');
  if(!this.#nav||!this.#track||!this.#canvas||!this.#menu||!this.#brand||!this.#word)return;
  this.#motion=matchMedia('(prefers-reduced-motion: reduce)');
  const stop=()=>{this.#used=true;clearInterval(this.#interval)};
  this.addEventListener('pointerenter',()=>{if(!this.matches(':focus-within'))this.#highlight(null);stop()},{signal});this.addEventListener('focusin',stop,{signal});
  this.#links.forEach(a=>{
   a.addEventListener('pointerenter',()=>this.#highlight(a),{signal});
   a.addEventListener('focus',()=>this.#highlight(a),{signal});
   a.addEventListener('click',()=>{this.#expand(false);this.#highlight(null)},{signal});
  });
  this.#track.addEventListener('pointerleave',()=>{if(!this.#track.matches(':focus-within'))this.#highlight(null)},{signal});
  this.#track.addEventListener('focusout',e=>{if(!this.#track.contains(e.relatedTarget))this.#highlight(null)},{signal});
  this.#brand.addEventListener('pointerenter',()=>this.#decode(),{signal});
  this.#brand.addEventListener('focus',()=>this.#decode(),{signal});
  this.#menu.addEventListener('click',()=>{stop();this.#expand(!this.hasAttribute('data-open'))},{signal});
  this.addEventListener('keydown',e=>{if(e.key==='Escape'&&this.hasAttribute('data-open')){this.#expand(false);this.#highlight(null);this.#menu.focus()}},{signal});
  document.addEventListener('visibilitychange',()=>this.#sync(),{signal});this.#motion.addEventListener('change',()=>this.#sync(),{signal});
  matchMedia('(min-width: 581px)').addEventListener('change',()=>this.#expand(false),{signal});
  this.#observer=new IntersectionObserver(([v])=>{this.#visible=v.isIntersecting;this.#sync()},{threshold:.3});this.#observer.observe(this);
  this.#resize=new ResizeObserver(()=>this.#size());this.#resize.observe(this.#canvas);
  this.#expand(false);this.#size();
 }
 disconnectedCallback(){this.#events?.abort();this.#observer?.disconnect();this.#resize?.disconnect();cancelAnimationFrame(this.#frame);clearInterval(this.#interval);clearInterval(this.#scramble);if(this.#word)this.#word.textContent=this.#word.dataset.label;this.#visible=false;this.#used=false;this.#frame=0}
 #expand(open){this.toggleAttribute('data-open',open);this.#menu.setAttribute('aria-expanded',String(open))}
 #decode(){
  if(this.#motion.matches)return;const str=this.#word.dataset.label??this.#word.textContent;const pool='01/<>+';let i=0;
  clearInterval(this.#scramble);this.#scramble=setInterval(()=>{i++;this.#word.textContent=[...str].map((c,j)=>j<i?c:pool[(i+j*3)%pool.length]).join('');if(i>=str.length){clearInterval(this.#scramble);this.#word.textContent=str}},46);
 }
 #highlight(a){
  this.#aim=a;
  this.#links.forEach(link=>link.toggleAttribute('data-active',link===a));
  if(this.#motion?.matches)this.#draw(0);
 }
 #size(){
  const r=this.#canvas.getBoundingClientRect(),scale=Math.min(devicePixelRatio||1,2);
  this.#width=r.width;this.#height=r.height;this.#canvas.width=Math.round(r.width*scale);this.#canvas.height=Math.round(r.height*scale);this.#ctx?.setTransform(scale,0,0,scale,0,0);
  const n=Math.max(8,Math.min(42,Number(this.getAttribute('nodes'))||28));
  this.#previous=[];this.#dots=Array.from({length:n},(_,i)=>({x:((i*73+13)%313)/313*r.width,y:((i*31+7)%89)/89*r.height,phase:i*2.399}));
  this.#draw(0);
 }
 #sync(){
  clearInterval(this.#interval);cancelAnimationFrame(this.#frame);this.#frame=0;
  if(this.#motion.matches||!this.#visible||document.hidden){this.#draw(0);return}
  const render=t=>{this.#draw(t/1000);this.#frame=requestAnimationFrame(render)};this.#frame=requestAnimationFrame(render);
  if(this.hasAttribute('autoplay')&&!this.#used&&this.#links.length)this.#interval=setInterval(()=>this.#highlight(this.#links[this.#phase++%this.#links.length]),1550);
 }
 #draw(t){
  const c=this.#ctx,w=this.#width,h=this.#height;if(!c||!w||!h)return;c.clearRect(0,0,w,h);
  const p=this.#dots.map(o=>({x:Math.max(0,Math.min(w,o.x+Math.sin(t*.88+o.phase)*5)),y:Math.max(0,Math.min(h,o.y+Math.cos(t*.7+o.phase)*3))}));
  if(this.#aim){const a=this.#aim.getBoundingClientRect(),r=this.#canvas.getBoundingClientRect(),x=a.left+a.width/2-r.left,y=a.bottom-r.top-3;
   p.map((v,i)=>({i,dist:Math.hypot(v.x-x,v.y-y)})).sort((u,v)=>u.dist-v.dist).slice(0,7).forEach(({i},j)=>Object.assign(p[i],{x:x+(j-3)*4,y,active:true}));
  }
  if(t&&!this.#motion?.matches&&this.#previous.length===p.length)for(let i=0;i<p.length;i++){p[i].x=this.#previous[i].x+(p[i].x-this.#previous[i].x)*.17;p[i].y=this.#previous[i].y+(p[i].y-this.#previous[i].y)*.17;}
  this.#previous=p;
  for(let i=0;i<p.length;i++){
   const a=p[i];for(let j=i+1;j<p.length;j++){const b=p[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d>23)continue;c.strokeStyle=a.active&&b.active?'#f58246a5':'#bfc8df18';c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}
   c.fillStyle=a.active?'#ff9458':i%7===0?'#eb774944':'#cdd1e649';c.beginPath();c.arc(a.x,a.y,a.active?1.25:.62,0,Math.PI*2);c.fill();
  }
 }
}
if(!customElements.get('node-navigation'))customElements.define('node-navigation',NodeNavigation);
export {NodeNavigation};
