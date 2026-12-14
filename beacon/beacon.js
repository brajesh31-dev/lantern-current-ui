const cap=(n,min,max)=>Math.max(min,Math.min(max,n));
const unit=n=>cap(n,0,1);
const part=(n,a,b)=>unit((n-a)/(b-a));
const mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>1-(1-t)**3;
const smooth=t=>t*t*(3-2*t);
const pulse=(n,a,b)=>n<=a||n>=b?0:Math.sin(Math.PI*part(n,a,b))**2;
const num=(v,last,max)=>(typeof v==='number'||typeof v==='string')&&String(v).trim()!==''&&Number.isFinite(Number(v))?cap(Math.round(Number(v)),0,max):last;
class CurrentControl extends HTMLElement{
 static observedAttributes=['value','disabled'];
 #value=0;#pose={};
 #field;#fields;#out;#art;
 #reduced=matchMedia('(prefers-reduced-motion: reduce)');
 #motion=0;#time=0;#running=false;
 #held=NaN;#armed=-Infinity;#effort=.45;
 #motionChange=()=>this.#snap();
 constructor(){
  super();this.attachShadow({mode:'open'});
  this.shadowRoot.innerHTML=`<style>:host{display:block;color:#f9edf1;font:500 .94rem/1.48 system-ui,sans-serif}article{overflow:hidden;border:1px solid #92819b;border-radius:15px;background:linear-gradient(145deg,#493449,#25243a 72%)}svg{display:block;width:100%;aspect-ratio:2/1;background:#27243b}.panel{padding:1rem 1.12rem}h2{font:600 1.42rem/1.15 Georgia,serif;margin:0}p{color:#ecdbe1;margin:.35rem 0 .72rem}fieldset{border:0;padding:0;margin:0;min-inline-size:0;display:flex;flex-wrap:wrap;gap:.5rem .8rem;align-items:center}label{display:flex;align-items:center;gap:.45rem}input{accent-color:#f2b984;max-width:100%;min-height:44px}input[type=range]{width:clamp(88px,30vw,150px)}button,select{color:#fff0e1;background:#31263c;border:1px solid #b79aaa;border-radius:8px;padding:.45rem .74rem;min-height:44px;font:inherit}button:disabled{opacity:.56}progress{max-width:100%;accent-color:#f2b984}:is(button,select,input):focus-visible{outline:3px solid #ffcf91;outline-offset:4px}output{color:#f8d6b1;display:block;font-size:.83rem;margin-top:.55rem;letter-spacing:.08em}.ferry{transition:transform 690ms cubic-bezier(.22,.89,.24,1)}.s1,.s2,.s4{transition:opacity 380ms ease}.fire{transform-origin:360px 184px}.trail{transform-origin:360px 208px}.cover,.paper-lamp{transform-origin:360px 105px}@media(prefers-reduced-motion:reduce){.ferry,.s1,.s2,.s4{transition:none}}</style><article><svg viewBox="0 0 720 360" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#38334f"/><stop offset="1" stop-color="#181c32"/></linearGradient><linearGradient id="paper" x2="0" y2="1"><stop stop-color="#ffedbc"/><stop offset=".47" stop-color="#eda66c"/><stop offset="1" stop-color="#8d4a5b"/></linearGradient><linearGradient id="metal"><stop stop-color="#6e5065"/><stop offset=".41" stop-color="#e0bd8b"/><stop offset=".62" stop-color="#877082"/><stop offset="1" stop-color="#b79478"/></linearGradient><linearGradient id="glass" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#242843"/><stop offset=".43" stop-color="#52567e"/><stop offset=".55" stop-color="#363c65"/><stop offset="1" stop-color="#9593b0"/></linearGradient><linearGradient id="wet" x2="0" y2="1"><stop stop-color="#eec982" stop-opacity=".81"/><stop offset="1" stop-color="#8b6382" stop-opacity=".06"/></linearGradient><radialGradient id="glow"><stop stop-color="#ffcb91" stop-opacity=".74"/><stop offset="1" stop-color="#ff9f7b" stop-opacity="0"/></radialGradient><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M0 .5h28m-27.5 0v28" stroke="#c9c7ea" opacity=".13"/><circle r="1.2" fill="#ddd1df" opacity=".45"/></pattern></defs><rect x="4" y="4" width="712" height="352" rx="19" fill="url(#sky)" stroke="#8e839b" stroke-width="2"/><rect x="17" y="17" width="686" height="326" rx="13" fill="url(#grid)" stroke="#6f6589"/><path d="M27 73V28h45m576 0h45v45m0 216v44h-45m-576 0H27v-44" fill="none" stroke="#c9a08b" stroke-width="2"/><path d="M29 278q132-32 222-15t157 8 284-18v61H29z" fill="#22213a" opacity=".45"/><path d="M42 273q103-12 178-4t145-1 140-2 168-2m-618 23q128-6 226 0t187-3 194 0" fill="none" stroke="#a999b7" opacity=".35"/><rect x="46" y="44" width="241" height="25" rx="4" fill="#342d48" stroke="#8e8295"/><text x="56" y="61" fill="#f4d9ab" font-size="12" font-family="monospace" letter-spacing="2">LANTERN CURRENT / 09</text><g class="illum"><ellipse cx="360" cy="166" rx="160" ry="143" fill="url(#glow)"/><path d="M290 239q70 11 140 0l64 42H225z" fill="url(#wet)"/></g><path d="M322 78h76m-79 12h82" stroke="url(#metal)" stroke-width="5"/><rect class="tension" x="345" y="88" width="30" height="31" rx="3" fill="url(#metal)" stroke="#f3d494"/><g class="paper-lamp"><path d="M324 120q35-16 72 0l14 91q-51 27-100 0z" fill="url(#paper)" stroke="#f3ce96" stroke-width="2"/><path d="M326 125q-17 47-10 85m24-90q-11 49-8 98m26-101v108m18-106q12 51 11 96m9-90q20 49 8 85" fill="none" stroke="#934f44" opacity=".62"/><path d="M323 119q36-13 72 1m-84 90q48 25 100 0" stroke="url(#metal)" stroke-width="7" fill="none"/></g><path class="cover" d="M304 108h112v120H304z" fill="#382643" stroke="url(#metal)" stroke-width="3"/><g class="ripple" fill="none" stroke="#ffd598" stroke-width="2.4" stroke-linecap="round"><path d="M267 237q92 14 181 0M238 247q113 14 242 0m-227 13q100 15 190 0m-153 14q71 7 126 0"/><path d="M316 239l-46 42m134-42l45 42" opacity=".55"/></g><text x="49" y="319" fill="#e7cdb4" font-size="12" letter-spacing="2" font-family="monospace">SIGNAL BEACON / 01</text></svg><div class="panel"><h2>Signal Beacon</h2><p>Hold the latch, then release to light the river.</p><fieldset aria-label="Signal Beacon"><button id="a" type="button" aria-pressed="false">Open beacon</button></fieldset><output aria-hidden="true"></output></div></article>`;
  this.#art=this.shadowRoot.querySelector('svg');this.#field=this.shadowRoot.querySelector('fieldset');this.#out=this.shadowRoot.querySelector('output');this.#fields=[...this.#field.querySelectorAll('button,input,select')];const [a,b]=this.#fields;
  a.addEventListener('pointerdown',()=>this.#hold());a.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter')this.#hold()});a.addEventListener('pointerup',()=>this.#arm());a.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')this.#arm()});for(const event of ['blur','pointercancel','pointerleave'])a.addEventListener(event,()=>this.#abort());a.addEventListener('click',()=>this.#set(1-this.#value,true));
 }
 connectedCallback(){this.#reduced.addEventListener('change',this.#motionChange);this.#render();this.#snap()}
 disconnectedCallback(){this.#reduced.removeEventListener('change',this.#motionChange);this.#stop();this.#snap()}
 attributeChangedCallback(name,old,raw){if(name==='disabled'){if(this.disabled){this.#stop();this.#snap()}this.#render()}else this.value=raw===null?0:raw}
 get disabled(){return this.hasAttribute('disabled')}
 set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 get value(){return this.#value}
 set value(v){this.#set(v,false)}
 #set(v,emit){
  const old=this.#value;
  this.#value=num(v,old,1);
  
  this.#render();
  if(old===this.#value){return}
  if(!this.isConnected||this.#reduced.matches)this.#snap();else{this.#arm();const effort=performance.now()-this.#armed<255?this.#effort:.45;this.#armed=-Infinity;const from={...this.#pose},open=Boolean(this.#value);
this.#animate(open?1050:790,ms=>({open:mix(from.open??old,this.#value,ease(part(ms,open?118:0,open?531:491))),light:mix(from.light??old,this.#value,smooth(part(ms,open?282:24,open?679:452))),wake:(open?(.31+.67*effort):.24*(from.wake??0))*pulse(ms,open?420:34,open?997:578),tension:(from.tension??0)*(1-part(ms,0,319)),lean:open?effort*8*pulse(ms,186,631):0}),()=>({open:this.#value,light:this.#value}));}
  if(emit)this.#emit();
 }
 #emit(){this.dispatchEvent(new CustomEvent('current-value-change',{bubbles:true,composed:true,detail:{value:this.value}}))}
 #render(){const v=this.#value,out=this.#out,[a,b]=this.#fields;this.#field.disabled=this.disabled;a.setAttribute('aria-pressed',String(Boolean(v)));out.value=v?'BEACON OPEN':'BEACON CLOSED';a.textContent=v?'Close beacon':'Open beacon';}
 #draw(m){this.#pose=m;const v=this.#value,q=s=>this.#art.querySelector(s),sty=s=>q(s).style;const o=m.open??v,light=m.light??v,w=m.wake??0;sty('.cover').transform='scaleX('+(1-o*.88)+')';sty('.cover').opacity=String(1-o);sty('.tension').transform='translateX('+((m.tension??0)*22+o*10)+'px)';sty('.paper-lamp').transform='rotate('+(m.lean??0)+'deg)';sty('.illum').opacity=String(unit(light));sty('.ripple').opacity=String(unit(w));sty('.ripple').transform='translateY('+((1-w)*-8)+'px)';}
 #snap(){cancelAnimationFrame(this.#motion);this.#motion=0;this.#held=NaN;this.#draw({});}
 #animate(len,draw,rest){
  cancelAnimationFrame(this.#motion);const start=performance.now();
  const tick=now=>{const time=Math.max(0,now-start);if(time>=len){this.#motion=0;this.#draw(rest());return}this.#draw(draw(time));this.#motion=requestAnimationFrame(tick);};
  this.#motion=requestAnimationFrame(tick);
 }
 #stop(){cancelAnimationFrame(this.#motion);this.#motion=0;this.#running=false}
 #hold(){
 if(this.disabled||this.#value||this.#reduced.matches||Number.isFinite(this.#held))return;
 const at=performance.now();this.#held=at;
 const tick=now=>{if(this.#held!==at)return;const tension=part(now-at,0,540);this.#draw({...this.#pose,tension});if(tension<1)requestAnimationFrame(tick)};
 requestAnimationFrame(tick);
}
#arm(){
 if(!Number.isFinite(this.#held))return;
 this.#effort=.45+.55*part(performance.now()-this.#held,0,540);
 const mark=this.#armed=performance.now();this.#held=NaN;
 setTimeout(()=>{if(this.#armed===mark&&!this.#value){this.#armed=-Infinity;this.#draw({...this.#pose,tension:0})}},260)
}
#abort(){
 if(!Number.isFinite(this.#held))return;
 this.#held=NaN;this.#armed=-Infinity;
 if(!this.#motion){const from=this.#pose.tension??0;this.#animate(195,ms=>({...this.#pose,tension:from*(1-part(ms,0,193))}),()=>({}))}
}
}
if(!customElements.get('current-beacon'))customElements.define('current-beacon',CurrentControl);
export {CurrentControl};
