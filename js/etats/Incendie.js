// État Incendie : AJOUTÉ EN DIRECT pendant la démo (principe Ouvert/Fermé).
class Incendie extends Etat{
 entrer(a){sonnerie('incendie');a.queue=[];a.sens={};a.maj();a.portes(false);log('🔥 INCENDIE : appels annulés, retour au RDC','err');this.go(a)}
 go(a){if(a.visee!==a.etage){a.timer=setTimeout(()=>{a.etage=a.visee;a.maj();this.go(a)},STEP)}
  else if(a.etage>0){a.visee=a.etage-1;a.cabine(a.visee);a.timer=setTimeout(()=>{a.etage=a.visee;a.maj();this.go(a)},STEP)}
  else{a.portes(true);log('RDC atteint : portes ouvertes, évacuation','tr')}}
 sortir(a){sonnerie(null)}
  appel(a,n){log(`Appel ${lbl(n)} REFUSÉ (incendie)`,'err')}
 fermer(a){log('Fermer REFUSÉ (incendie)','err')}
 ouvrir(a){if(a.etage===0)a.portes(true)}
 incendie(){}
 maintenance(a){log('Maintenance refusée (incendie)','err')}
}
