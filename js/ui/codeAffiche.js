// Code affiché à droite : bascule « Sans State / Avec State ».
const SANS=`function appuyerFermer(){
  if (etat==='monte' || etat==='descend') return;
  if (etat==='surcharge') { alarme(); return; }
  if (etat==='immobile') return;
  if (etat==='portesOuvertes') etat='portesFermees';
  ${added?"if (etat==='incendie') return;  // ← ajouté ICI\n":''}}
function appuyerEtage(n){
  if (etat==='monte' || etat==='descend') file.push(n);
  else if (etat==='portesOuvertes') { ... }
  else if (etat==='surcharge') { ... }
  ${added?"else if (etat==='incendie') return; // ← et ICI\n  ":''}// ... x6 états x6 méthodes
}
function onCharge(kg){ /* encore des if/else */ }
${added?"// Incendie : on retouche CHAQUE fonction.\n// Risque de régression partout.":"// Chaque nouvel état = on rouvre toutes les fonctions."}`;
const AVEC=`class Etat {            // interface commune
  appel() fermer() ouvrir() charge()
  entrer(a){…} sortir(a){…} obstacle(a){…}
}
class Monte extends Etat {
  fermer(a){ log('sans effet'); }   // règle locale
}
class PortesOuvertes extends Etat {
  fermer(a){ a.setEtat(PortesFermees); }
  charge(a,on){ if(on) a.setEtat(Surcharge); }
}
class Surcharge extends Etat {
  fermer(a){ log('REFUSÉ'); }       // portes bloquées
}
// Le contexte délègue, sans aucun if :
ascenseur.etat.fermer(ascenseur);${added?`

// ✨ AJOUT EN DIRECT — rien d'autre ne change :
class Incendie extends Etat {
  entrer(a){ a.queue=[]; a.descendreAuRDC(); }
  appel(){}  fermer(){}  // tout est refusé
}`:''}`;
function render(){$('#code').textContent=mode==='avec'?AVEC:SANS;$('#tSans').classList.toggle('on',mode==='sans');$('#tAvec').classList.toggle('on',mode==='avec')}
$('#tSans').onclick=()=>{mode='sans';render()};$('#tAvec').onclick=()=>{mode='avec';render()};
