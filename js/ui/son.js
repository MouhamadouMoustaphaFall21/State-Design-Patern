// Bip d’arrivée / alarme (Web Audio).
function bip(f=880){if(muet)return;try{const c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.frequency.value=f;g.gain.value=.05;o.connect(g);g.connect(c.destination);o.start();setTimeout(()=>{o.stop();c.close()},180)}catch(e){}}
let muet=false,_son=null;
function sonnerie(type){
  if(_son){clearInterval(_son.t);try{_son.c.close()}catch(e){}_son=null}
  if(!type||muet)return;
  try{const c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();
   o.type=type==='incendie'?'square':'sine';g.gain.value=.05;o.connect(g);g.connect(c.destination);o.start();c.resume();let i=0;
   const f=()=>{if(type==='incendie'){o.frequency.value=(i++%2)?960:640}else{o.frequency.value=880;g.gain.value=(i++%2)?0:.05}};f();
   _son={c,t:setInterval(f,type==='incendie'?450:350)}}catch(e){}}
