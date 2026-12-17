class CompactDropdownNav extends HTMLElement{
 #abort;#observer;#timer;#close;#buttons;#panels;#mobile;#menu;#nav;#index=-1;#step=0;#manual=false;
 connectedCallback(){
  this.#abort=new AbortController();const signal=this.#abort.signal;
  this.#nav=this.querySelector('nav');this.#menu=this.querySelector('[data-menu]');this.#buttons=[...this.querySelectorAll('[data-choice]')];this.#panels=[...this.querySelectorAll('[data-panel]')];this.#mobile=matchMedia('(max-width: 430px)');
  if(!this.#nav||!this.#menu||!this.#buttons.length)return;
  const top=this.querySelector('[data-toolbar]');
  const stop=()=>{this.#manual=true;clearInterval(this.#timer)};
  this.#nav.addEventListener('pointerenter',()=>{stop();clearTimeout(this.#close)},{signal});
  this.#nav.addEventListener('pointerleave',()=>{if(!this.#mobile.matches&&!this.#nav.matches(':focus-within'))this.#close=setTimeout(()=>this.#select(-1),125)},{signal});
  this.#nav.addEventListener('focusin',stop,{signal});
  this.#nav.addEventListener('focusout',e=>{if(!this.#nav.contains(e.relatedTarget))this.#select(-1)},{signal});
  this.#buttons.forEach((button,i)=>{
   button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!this.#mobile.matches)this.#select(i)},{signal});
   button.addEventListener('click',()=>{stop();this.#select(this.#index===i&&this.#mobile.matches?-1:i)},{signal});
   button.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();this.#select(i);this.#panels[i].querySelector('a')?.focus()}},{signal});
  });
  this.#menu.addEventListener('click',()=>{stop();this.#setMobile(!this.hasAttribute('data-open'))},{signal});
  this.#nav.addEventListener('keydown',e=>{if(e.key==='Escape'){
   if(this.#index!==-1){const i=this.#index;this.#select(-1);this.#buttons[i].focus()}else if(this.hasAttribute('data-open')){this.#setMobile(false);this.#menu.focus()}
  }},{signal});
  this.#nav.addEventListener('click',e=>{if(e.target.closest('[data-panel] a')){if(this.#mobile.matches){this.#setMobile(false);this.#menu.focus()}else{const i=this.#index;this.#select(-1);this.#buttons[i]?.focus()}}},{signal});
  document.addEventListener('pointerdown',e=>{if(!this.#nav.contains(e.target))this.#setMobile(false)},{signal});
  const rm=matchMedia('(prefers-reduced-motion: reduce)');let shown=false;
  const sync=()=>{clearInterval(this.#timer);if(shown&&!this.#manual&&!document.hidden&&!rm.matches&&!this.#mobile.matches&&this.hasAttribute('autoplay'))this.#timer=setInterval(()=>this.#select([0,1,-1][this.#step++%3]),2100)};
  rm.addEventListener('change',sync,{signal});document.addEventListener('visibilitychange',sync,{signal});this.#mobile.addEventListener('change',()=>{this.#setMobile(false);sync()},{signal});
  this.#observer=new IntersectionObserver(([x])=>{shown=x.isIntersecting;sync()},{threshold:.35});this.#observer.observe(this);
  top?.addEventListener('pointerover',event=>{if(!this.#mobile.matches&&event.target.closest('a'))this.#select(-1)},{signal});
  this.#setMobile(false);
 }
 disconnectedCallback(){this.#abort?.abort();this.#observer?.disconnect();clearTimeout(this.#close);clearInterval(this.#timer);this.#manual=false;this.#step=0}
 #setMobile(value){this.toggleAttribute('data-open',value);this.#menu.setAttribute('aria-expanded',String(value));this.#select(-1)}
 #select(i){this.#index=i;this.#buttons.forEach((b,j)=>b.setAttribute('aria-expanded',String(j===i)));this.#panels.forEach((p,j)=>p.hidden=j!==i)}
}
if(!customElements.get('compact-dropdown-nav'))customElements.define('compact-dropdown-nav',CompactDropdownNav);
export { CompactDropdownNav };
