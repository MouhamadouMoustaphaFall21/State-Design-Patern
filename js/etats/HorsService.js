// État Hors service : maintenance, tous les appels refusés.
class HorsService extends Etat{
 entrer(a){a.queue=[];a.sens={};a.portes(true);log('🔧 Hors service : maintenance en cours','warn')}
 appel(a,n){log(`Appel ${lbl(n)} refusé (hors service)`,'warn')}
 fermer(a){log('Fermer refusé (hors service)','warn')}
 maintenance(a){log('Remise en service','tr');a.setEtat(E.PortesOuvertes)}
}
