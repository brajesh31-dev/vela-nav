class LiquidShaderNavbar extends HTMLElement{
 #abort;#view;#timer;#menu;#links;#button;#step=0;#engaged=false;#shown=false;#pinned=false;#bounds;
 connectedCallback(){
  this.#abort=new AbortController();const signal=this.#abort.signal;
  this.#button=this.querySelector('button');this.#menu=this.querySelector('nav');this.#links=[...this.querySelectorAll('[data-hue]')];
  if(!this.#button||!this.#menu||this.#links.length<1)return;
  this.#open(false);this.#color(this.#links[0]);
  const stop=()=>{this.#engaged=true;clearInterval(this.#timer)};
  this.#button.addEventListener('click',()=>{stop();this.#pinned=!this.#pinned;this.#open(this.#pinned)},{signal});
  this.#bounds=this.querySelector('[data-housing]');
  this.#bounds.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){stop();this.#open(true)}},{signal});
  this.#bounds.addEventListener('pointerleave',()=>{if(!this.#pinned&&!this.#bounds.contains(document.activeElement))this.#reset()},{signal});
  this.#bounds.addEventListener('focusin',stop,{signal});
  this.#bounds.addEventListener('focusout',e=>{if(!this.#pinned&&!this.#bounds.contains(e.relatedTarget))this.#reset()},{signal});
  this.addEventListener('keydown',e=>{if(e.key==='Escape'&&this.hasAttribute('data-expanded')){this.#reset();this.#button.focus()}},{signal});
  document.addEventListener('pointerdown',e=>{if(!this.#bounds.contains(e.target))this.#reset()},{signal});
  this.#links.forEach(a=>{
   a.addEventListener('pointerenter',()=>this.#color(a),{signal});a.addEventListener('focus',()=>this.#color(a),{signal});
   a.addEventListener('click',()=>{this.#reset();this.#button.focus({preventScroll:true});this.#color(a)},{signal});
  });
  const mq=matchMedia('(prefers-reduced-motion: reduce)');
  const sync=()=>{clearInterval(this.#timer);if(this.hasAttribute('autoplay')&&this.#shown&&!this.#engaged&&!document.hidden&&!mq.matches)this.#timer=setInterval(()=>{
   const i=this.#step++%(this.#links.length+1);
   if(i===this.#links.length)this.#reset();else {this.#open(true);this.#color(this.#links[i])}
  },1550)};
  this.#view=new IntersectionObserver(([v])=>{this.#shown=v.isIntersecting;sync()},{threshold:.30});this.#view.observe(this);
  mq.addEventListener('change',sync,{signal});document.addEventListener('visibilitychange',sync,{signal});
 }
 disconnectedCallback(){this.#abort?.abort();this.#view?.disconnect();clearInterval(this.#timer);this.#engaged=false;this.#pinned=false;this.#step=0}
 #open(value){this.toggleAttribute('data-expanded',value);this.#button.setAttribute('aria-expanded',String(value));this.#menu.inert=!value}
 #reset(){this.#pinned=false;this.#open(false);this.#color(this.#links[0])}
 #color(a){
  const i=this.#links.indexOf(a), hue=Number(a.dataset.hue);
  if(!Number.isFinite(hue))return;
  this.style.setProperty('--hue',hue+'deg');this.style.setProperty('--position',Math.min(96,(i+.54)*100/(this.#links.length+.17))+'%');
  for(const x of this.#links)x.toggleAttribute('data-active',a===x);
  this.dataset.color=String(i);
 }
}
if(!customElements.get('liquid-shader-navbar'))customElements.define('liquid-shader-navbar',LiquidShaderNavbar);
export {LiquidShaderNavbar};
