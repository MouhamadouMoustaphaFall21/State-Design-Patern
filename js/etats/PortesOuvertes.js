// État Portes ouvertes : attend 2,5 s puis referme.
class PortesOuvertes extends Etat{
 entrer(a){a.portes(true);bip();a.timer=setTimeout(()=>a.setEtat(E.PortesFermees),2500)}
 appel(a,n,s=0){if(n===a.etage){log('Déjà à cet étage');this.entrer(a)}else super.appel(a,n,s)}
 fermer(a){a.setEtat(E.PortesFermees)}
 obstacle(a){log('Obstacle détecté : portes maintenues ouvertes','tr');this.entrer(a)}
 ouvrir(a){this.entrer(a)}
 charge(a,on){if(on)a.setEtat(E.Surcharge)}
}
