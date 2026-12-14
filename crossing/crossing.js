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
  this.shadowRoot.innerHTML=`<style>:host{display:block;color:#f9edf1;font:500 .94rem/1.48 system-ui,sans-serif}article{overflow:hidden;border:1px solid #92819b;border-radius:15px;background:linear-gradient(145deg,#493449,#25243a 72%)}svg{display:block;width:100%;aspect-ratio:2/1;background:#27243b}.panel{padding:1rem 1.12rem}h2{font:600 1.42rem/1.15 Georgia,serif;margin:0}p{color:#ecdbe1;margin:.35rem 0 .72rem}fieldset{border:0;padding:0;margin:0;min-inline-size:0;display:flex;flex-wrap:wrap;gap:.5rem .8rem;align-items:center}label{display:flex;align-items:center;gap:.45rem}input{accent-color:#f2b984;max-width:100%;min-height:44px}input[type=range]{width:clamp(88px,30vw,150px)}button,select{color:#fff0e1;background:#31263c;border:1px solid #b79aaa;border-radius:8px;padding:.45rem .74rem;min-height:44px;font:inherit}button:disabled{opacity:.56}progress{max-width:100%;accent-color:#f2b984}:is(button,select,input):focus-visible{outline:3px solid #ffcf91;outline-offset:4px}output{color:#f8d6b1;display:block;font-size:.83rem;margin-top:.55rem;letter-spacing:.08em}.ferry{transition:transform 690ms cubic-bezier(.22,.89,.24,1)}.s1,.s2,.s4{transition:opacity 380ms ease}.fire{transform-origin:360px 184px}.trail{transform-origin:360px 208px}.cover,.paper-lamp{transform-origin:360px 105px}@media(prefers-reduced-motion:reduce){.ferry,.s1,.s2,.s4{transition:none}}</style><article><svg viewBox="0 0 720 360" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#38334f"/><stop offset="1" stop-color="#181c32"/></linearGradient><linearGradient id="paper" x2="0" y2="1"><stop stop-color="#ffedbc"/><stop offset=".47" stop-color="#eda66c"/><stop offset="1" stop-color="#8d4a5b"/></linearGradient><linearGradient id="metal"><stop stop-color="#6e5065"/><stop offset=".41" stop-color="#e0bd8b"/><stop offset=".62" stop-color="#877082"/><stop offset="1" stop-color="#b79478"/></linearGradient><linearGradient id="glass" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#242843"/><stop offset=".43" stop-color="#52567e"/><stop offset=".55" stop-color="#363c65"/><stop offset="1" stop-color="#9593b0"/></linearGradient><linearGradient id="wet" x2="0" y2="1"><stop stop-color="#eec982" stop-opacity=".81"/><stop offset="1" stop-color="#8b6382" stop-opacity=".06"/></linearGradient><radialGradient id="glow"><stop stop-color="#ffcb91" stop-opacity=".74"/><stop offset="1" stop-color="#ff9f7b" stop-opacity="0"/></radialGradient><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M0 .5h28m-27.5 0v28" stroke="#c9c7ea" opacity=".13"/><circle r="1.2" fill="#ddd1df" opacity=".45"/></pattern></defs><rect x="4" y="4" width="712" height="352" rx="19" fill="url(#sky)" stroke="#8e839b" stroke-width="2"/><rect x="17" y="17" width="686" height="326" rx="13" fill="url(#grid)" stroke="#6f6589"/><path d="M27 73V28h45m576 0h45v45m0 216v44h-45m-576 0H27v-44" fill="none" stroke="#c9a08b" stroke-width="2"/><path d="M29 278q132-32 222-15t157 8 284-18v61H29z" fill="#22213a" opacity=".45"/><path d="M42 273q103-12 178-4t145-1 140-2 168-2m-618 23q128-6 226 0t187-3 194 0" fill="none" stroke="#a999b7" opacity=".35"/><rect x="46" y="44" width="241" height="25" rx="4" fill="#342d48" stroke="#8e8295"/><text x="56" y="61" fill="#f4d9ab" font-size="12" font-family="monospace" letter-spacing="2">LANTERN CURRENT / 09</text><path d="M198 140q63-20 158 0t165 4l-14 91q-76 20-150 3t-159 1z" fill="url(#glass)" stroke="#77758d"/><path d="M251 173H469" stroke="#e3cfb1" stroke-dasharray="2 7" opacity=".65"/><path d="M211 167l40-12 12 17-38 15zm251 0 35-12 26 18-35 14z" fill="url(#metal)" stroke="#bc9e80"/><g class="float"><ellipse cx="248" cy="180" rx="62" ry="46" fill="url(#glow)"/><path d="M218 188l20 16h24l21-16z" fill="#24243d" stroke="#dbaf8b"/><path d="M233 153q17-9 34 0l7 36q-22 14-48 0z" fill="url(#paper)" stroke="#ebc38d"/><path d="M237 156l-2 34m14-38v41m13-37l3 34" stroke="#965644" opacity=".74"/></g><path class="wake" d="M229 216q103-15 243 1m-174 8q102-10 146 2" fill="none" stroke="#ffd199" stroke-linecap="round" stroke-width="2"/><text x="49" y="319" fill="#e7cdb4" font-size="12" letter-spacing="2" font-family="monospace">CROSSING TIMER / 06</text></svg><div class="panel"><h2>Crossing Timer</h2><p>Run a crossing, hold its place, or return it to the starting bank.</p><fieldset aria-label="Crossing Timer"><button id="a" type="button">Start crossing</button><button id="b" type="button">Reset crossing</button><progress value="0" max="100" aria-label="Crossing completion"></progress></fieldset><output aria-hidden="true"></output></div></article>`;
  this.#art=this.shadowRoot.querySelector('svg');this.#field=this.shadowRoot.querySelector('fieldset');this.#out=this.shadowRoot.querySelector('output');this.#fields=[...this.#field.querySelectorAll('button,input,select')];const [a,b]=this.#fields;
  a.addEventListener('click',()=>{this.#running?this.#stop():this.#run();this.#render()});b.addEventListener('click',()=>{this.#stop();this.#set(0,true)});
 }
 connectedCallback(){this.#reduced.addEventListener('change',this.#motionChange);this.#render();this.#snap()}
 disconnectedCallback(){this.#reduced.removeEventListener('change',this.#motionChange);this.#stop();this.#snap()}
 attributeChangedCallback(name,old,raw){if(name==='disabled'){if(this.disabled){this.#stop();this.#snap()}this.#render()}else this.value=raw===null?0:raw}
 get disabled(){return this.hasAttribute('disabled')}
 set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 get value(){return this.#value}
 set value(v){this.#stop();this.#set(v,false)}
 #set(v,emit){
  const old=this.#value;
  this.#value=num(v,old,100);
  this.#time=this.#value;
  this.#render();
  if(old===this.#value){this.#draw({});return}
  if(!this.isConnected||this.#reduced.matches)this.#snap();else{this.#draw({});}
  if(emit)this.#emit();
 }
 #emit(){this.dispatchEvent(new CustomEvent('current-value-change',{bubbles:true,composed:true,detail:{value:this.value}}))}
 #render(){const v=this.#value,out=this.#out,[a,b]=this.#fields;this.#field.disabled=this.disabled;a.textContent=this.#running?'Pause crossing':v===0?'Start crossing':v===100?'Cross again':'Resume crossing';b.disabled=!this.#running&&!v;this.shadowRoot.querySelector('progress').value=v;out.value=v===100?'AT LANDING':v+'% · '+(this.#running?'CROSSING':v?'PAUSED':'READY');}
 #draw(m){this.#pose=m;const v=this.#value,q=s=>this.#art.querySelector(s),sty=s=>q(s).style;const t=this.#time/100, reduced=this.#reduced.matches;sty('.float').transform='translate('+((reduced?Math.round(t*4)/4:t)*224)+'px '+(reduced?0:Math.sin(t*Math.PI*5)*2.4*pulse(t,0,1))+'px)';sty('.wake').opacity=String(reduced?0:pulse(t,.13,.91)*.87);}
 #snap(){this.#draw({});}
 #animate(len,draw,rest){
  cancelAnimationFrame(this.#motion);const start=performance.now();
  const tick=now=>{const time=Math.max(0,now-start);if(time>=len){this.#motion=0;this.#draw(rest());return}this.#draw(draw(time));this.#motion=requestAnimationFrame(tick);};
  this.#motion=requestAnimationFrame(tick);
 }
 #stop(){cancelAnimationFrame(this.#motion);this.#motion=0;this.#running=false}
 #run(){
 if(this.#value===100){this.#value=0;this.#time=0}
 const from=this.#time,at=performance.now();this.#running=true;
 const tick=now=>{
  if(!this.#running)return;
  const n=Math.min(100,from+(now-at)/32),old=this.#value;
  this.#time=n;this.#value=Math.floor(n);
  if(n>=100)this.#stop();
  this.#draw({});if(old!==this.#value)this.#render();
  if(n>=100)this.#emit();else this.#motion=requestAnimationFrame(tick);
 };this.#motion=requestAnimationFrame(tick);
}
}
if(!customElements.get('current-crossing'))customElements.define('current-crossing',CurrentControl);
export {CurrentControl};
