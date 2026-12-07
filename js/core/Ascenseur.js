// CONTEXTE du pattern : garde l’état courant et délègue ; ne contient aucun if sur l’état.
const A={etat:null,etage:0,visee:0,queue:[],sens:{},timer:null,feu:false,
 setEtat(e){clearTimeout(this.timer);const p=this.etat;if(p)p.sortir(this);this.etat=e;
  if(p){log(`${p.nom} → ${e.nom}`,'tr');$('#trans').textContent=`⚡ ${p.nom} → ${e.nom}`}
  this.maj();e.entrer(this)},
 retirer(f){this.queue=this.queue.filter(x=>x!==f);delete this.sens[f]},
 cabine(n){$('#cab').style.transform=`translateY(${-n*90}px)`},
 portes(o){$('#cab').classList.toggle('ouv',o)},
 maj(){const e=this.etat,n=e.nom;$('#aff').textContent=lbl(this.etage);
  $('#affEtat').textContent=(n==='Monte'?'▲ ':n==='Descend'?'▼ ':'')+n;
  document.body.classList.toggle('surcharge',n==='Surcharge');document.body.classList.toggle('feu',n==='Incendie');
  document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('act',c.dataset.n===n));
  document.querySelectorAll('#mat tr[data-n]').forEach(r=>r.classList.toggle('cur',r.dataset.n===n));
  document.querySelectorAll('.pl').forEach(b=>b.classList.toggle('on',this.queue.includes(+b.dataset.n)&&this.sens[+b.dataset.n]==b.dataset.s));
  document.querySelectorAll('#btns button').forEach(b=>b.classList.toggle('on',this.queue.includes(+b.dataset.n)))}};
