// État Immobile : cabine arrêtée, portes fermées.
class Immobile extends Etat{
 appel(a,n,s=0){log(`Immobile : appel ${lbl(n)}`);if(n===a.etage)this.ouvrir(a);else{a.queue.push(n);a.sens[n]=s;this.partir(a)}}
 ouvrir(a){a.setEtat(E.PortesOuvertes)}
 charge(a,on){if(on)a.setEtat(E.Surcharge)}
}
