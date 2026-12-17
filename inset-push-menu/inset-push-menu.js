class InsetPushMenu extends HTMLElement{
  #abort; #observer; #timer; #toggle; #nav; #page; #interacted=false;
  connectedCallback(){
    this.#abort=new AbortController();const signal=this.#abort.signal;
    this.#toggle=this.querySelector('[data-toggle]');this.#nav=this.querySelector('nav');this.#page=this.querySelector('[data-page]');
    if(!this.#toggle||!this.#nav||!this.#page)return;
    this.#set(this.hasAttribute('open'));
    const manual=()=>{this.#interacted=true;clearInterval(this.#timer)};
    this.addEventListener('pointerenter',manual,{signal});
    this.addEventListener('focusin',manual,{signal});
    this.#toggle.addEventListener('click',()=>{manual();this.#set(!this.hasAttribute('open'))},{signal});
    this.addEventListener('keydown',event=>{
      if(event.key==='Escape'&&this.hasAttribute('open')){
        manual();this.#set(false);this.#toggle.focus();
      }
    },{signal});
    this.#page.addEventListener('click',()=>{if(this.hasAttribute('open')){manual();this.#set(false);this.#toggle.focus()}},{signal});
    this.#nav.addEventListener('click',event=>{
      if(event.target.closest('a')){manual();this.#set(false);this.#toggle.focus()}
    },{signal});
    if(!this.hasAttribute('autoplay'))return;
    const mq=matchMedia('(prefers-reduced-motion: reduce)');
    let visible=false;
    const sync=()=>{clearInterval(this.#timer);if(visible&&!mq.matches&&!document.hidden&&!this.#interacted)this.#timer=setInterval(()=>this.#set(!this.hasAttribute('open')),2800)};
    this.#observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:.35});this.#observer.observe(this);
    document.addEventListener('visibilitychange',sync,{signal});mq.addEventListener('change',sync,{signal});
  }
  disconnectedCallback(){this.#abort?.abort();this.#observer?.disconnect();clearInterval(this.#timer);this.#interacted=false}
  #set(open){
    this.toggleAttribute('open',open);this.#toggle.setAttribute('aria-expanded',String(open));
    this.#toggle.querySelector('[data-label]').textContent=open?'Close':'Menu';
    this.#nav.inert=!open;
  }
}
if(!customElements.get('inset-push-menu'))customElements.define('inset-push-menu',InsetPushMenu);
export {InsetPushMenu};
