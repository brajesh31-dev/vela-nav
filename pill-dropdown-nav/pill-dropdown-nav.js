class PillDropdownNav extends HTMLElement {
  #abort; #observer; #timer; #leave; #links=[]; #panels=[]; #active=-1; #mobile; #nav; #toggle; #seen=false; #touched=false; #turn=0;
  connectedCallback() {
    this.#abort=new AbortController(); const signal=this.#abort.signal;
    this.#nav=this.querySelector('nav'); this.#toggle=this.querySelector('[data-mobile-toggle]');
    this.#links=[...this.querySelectorAll('[data-tab]')]; this.#panels=this.#links.map(tab=>tab.parentElement.querySelector('[data-panel]'));
    if(!this.#nav||!this.#toggle||!this.#links.length)return;
    this.#mobile=matchMedia('(max-width: 510px)'); const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const stop=()=>{this.#touched=true;clearInterval(this.#timer)};
    this.#nav.addEventListener('pointerenter',()=>{clearTimeout(this.#leave);stop()},{signal});
    this.#nav.addEventListener('pointerleave',()=>{if(!this.#mobile.matches&&!this.#nav.matches(':focus-within'))this.#leave=setTimeout(()=>this.#set(-1),130)},{signal});
    this.#nav.addEventListener('focusin',stop,{signal});
    this.#nav.addEventListener('focusout',event=>{if(!this.#nav.contains(event.relatedTarget)&&!this.#mobile.matches)this.#set(-1)},{signal});
    this.#links.forEach((tab,i)=>{
      tab.addEventListener('pointerenter',event=>{if(!this.#mobile.matches&&event.pointerType==='mouse')this.#set(i)},{signal});
      tab.addEventListener('click',()=>{stop();if(tab.tagName==='BUTTON')this.#set((this.#mobile.matches&&this.#active===i)?-1:i)},{signal});
      tab.addEventListener('keydown',event=>{
        if(event.key==='ArrowDown'&&this.#panels[i]){event.preventDefault();this.#set(i);this.#panels[i].querySelector('a')?.focus()}
        if(!this.#mobile.matches&&['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();this.#links[(i+this.#links.length+(event.key==='ArrowRight'?1:-1))%this.#links.length].focus();}
      },{signal});
    });
    this.#toggle.addEventListener('click',()=>{stop();this.#menu(!this.hasAttribute('data-open'))},{signal});
    this.addEventListener('keydown',event=>{
      if(event.key!=='Escape')return;
      if(this.#active>=0){const i=this.#active;this.#set(-1);this.#links[i].focus()}
      else if(this.hasAttribute('data-open')){this.#menu(false);this.#toggle.focus()}
    },{signal});
    document.addEventListener('pointerdown',event=>{if(!this.contains(event.target))this.#menu(false)},{signal});
    const sync=()=>{clearInterval(this.#timer);if(this.hasAttribute('autoplay')&&this.#seen&&!this.#touched&&!document.hidden&&!reduced.matches&&!this.#mobile.matches)this.#timer=setInterval(()=>{const next=this.#turn++%(this.#links.length+1);this.#set(next===this.#links.length?-1:next)},1700)};
    this.#mobile.addEventListener('change',()=>{this.#menu(false);sync()},{signal});reduced.addEventListener('change',sync,{signal});document.addEventListener('visibilitychange',sync,{signal});
    this.#observer=new IntersectionObserver(([entry])=>{this.#seen=entry.isIntersecting;sync()},{threshold:.35});this.#observer.observe(this);
    this.#menu(false);
  }
  disconnectedCallback(){clearInterval(this.#timer);clearTimeout(this.#leave);this.#observer?.disconnect();this.#abort?.abort();this.#seen=false;this.#touched=false}
  #menu(open){this.toggleAttribute('data-open',open);this.#toggle.setAttribute('aria-expanded',String(open));this.#set(-1)}
  #set(i){
    this.#active=i;
    this.#links.forEach((link,index)=>{
      const active=i===index,p=this.#panels[index];
      link.toggleAttribute('data-active',active);
      if(p){p.hidden=!active;link.setAttribute('aria-expanded',String(active))}
    });
    this.toggleAttribute('data-highlight',i>=0);
    if(i>=0){ const a=this.#links[i].getBoundingClientRect(), n=this.#nav.getBoundingClientRect();this.#nav.style.setProperty('--x',`${a.left-n.left}px`);this.#nav.style.setProperty('--w',`${a.width}px`); }
  }
}
if(!customElements.get('pill-dropdown-nav'))customElements.define('pill-dropdown-nav',PillDropdownNav);
export {PillDropdownNav};
