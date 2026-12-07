// État Surcharge : alarme, portes bloquées ouvertes.
class Surcharge extends Etat{
 entrer(a){a.portes(true);sonnerie('surcharge');log('🚨 ALARME : surcharge, portes bloquées ouvertes','err')}
 sortir(a){sonnerie(null);log('Alarme coupée','tr')}
 fermer(a){log('Fermer REFUSÉ : surcharge','err')}
 ouvrir(a){}
 charge(a,on){if(!on)a.setEtat(E.PortesOuvertes)}
}
