import '../../wick/wick.js';
import '../../signal/signal.js';

const wick=document.querySelector('current-wick');
const signal=document.querySelector('current-signal');
const draft=document.querySelector('#draft');
const accepted=document.querySelector('#accepted');
const apply=document.querySelector('#apply');
const restore=document.querySelector('#restore');
const captions=[[1,'Travel'],[2,'Wait'],[4,'Arrive']];
const read=()=>({brightness:wick.value,captionMask:signal.value});
const describe=({brightness,captionMask})=>`Lamp ${brightness}% · Captions: ${captions.filter(([bit])=>captionMask&bit).map(([,name])=>name).join(', ')||'None'}`;
let cue=read();
function render(){
  const proposed=read();
  const text=describe(proposed);
  if(draft.value!==text)draft.value=text;
  const saved=describe(cue);
  if(accepted.value!==saved)accepted.value=saved;
  apply.disabled=restore.disabled=proposed.brightness===cue.brightness&&proposed.captionMask===cue.captionMask;
}
for(const control of [wick,signal])control.addEventListener('current-value-change',render);
apply.addEventListener('click',()=>{cue=read();render()});
restore.addEventListener('click',()=>{wick.value=cue.brightness;signal.value=cue.captionMask;render()});
render();
