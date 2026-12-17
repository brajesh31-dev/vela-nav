class ModernNavbar extends HTMLElement {
  #events;
  #observer;
  #timer;
  #step=0;
  #visible=false;
  #engaged=false;
  #links=[];
  #button;
  #motion;
  connectedCallback(){
    this.disconnectedCallback();
    const events=this.#events=new AbortController(), opts={signal:events.signal};
    this.#links=[...this.querySelectorAll('[data-roll]')];
    this.#button=this.querySelector('[data-toggle]');
    this.#motion=matchMedia('(prefers-reduced-motion: reduce)');
    const stop=()=>{this.#engaged=true;this.#sync()};
    this.addEventListener('pointerenter',stop,opts);
    this.addEventListener('pointerdown',stop,opts);
    this.addEventListener('focusin',stop,opts);
    this.addEventListener('keydown',event=>{
      if(event.key==='Escape'&&this.#button?.getAttribute('aria-expanded')==='true'){
        this.#open(false); this.#button.focus();
      }
    },opts);
    this.addEventListener('click',event=>{
      if(event.target.closest?.('a'))this.#open(false);
    },opts);
    this.#button?.addEventListener('click',()=>this.#open(this.#button.getAttribute('aria-expanded')!=='true'),opts);
    this.#motion.addEventListener('change',()=>this.#sync(),opts);
    document.addEventListener('visibilitychange',()=>this.#sync(),opts);
    matchMedia('(min-width: 641px)').addEventListener('change',()=>this.#open(false),opts);
    this.#observer=new IntersectionObserver(([entry])=>{this.#visible=entry.isIntersecting;this.#sync()},{threshold:.35});
    this.#observer.observe(this);
  }
  disconnectedCallback(){
    this.#events?.abort(); this.#observer?.disconnect(); this.#engaged=false; this.#visible=false; this.#step=0; this.#clear();
  }
  #open(open){
    this.#button?.setAttribute('aria-expanded',String(open)); this.toggleAttribute('data-open',open);
  }
  #clear(){
    clearInterval(this.#timer); this.#timer=undefined;
    for(const link of this.#links)link.removeAttribute('data-demo-active');
  }
  #sync(){
    this.#clear();
    if(!this.hasAttribute('autoplay')||this.#engaged||!this.#visible||document.hidden||this.#motion.matches||!this.#links.length)return;
    this.#timer=setInterval(()=>{
      for(const link of this.#links)link.removeAttribute('data-demo-active');
      this.#links[this.#step++%this.#links.length]?.setAttribute('data-demo-active','');
    },1800);
  }
}
if(!customElements.get('modern-navbar'))customElements.define('modern-navbar',ModernNavbar);
export { ModernNavbar };
