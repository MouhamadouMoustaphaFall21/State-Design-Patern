// État Portes fermées : fermeture 0,7 s puis départ ou repos.
class PortesFermees extends Etat{
 entrer(a){a.portes(false);a.timer=setTimeout(()=>this.partir(a),700)}
 appel(a,n,s=0){n===a.etage?a.setEtat(E.PortesOuvertes):super.appel(a,n,s)}
 obstacle(a){log('Obstacle détecté : les portes se rouvrent','tr');a.setEtat(E.PortesOuvertes)}
 ouvrir(a){a.setEtat(E.PortesOuvertes)}
 charge(a,on){if(on)a.setEtat(E.Surcharge)}
}
