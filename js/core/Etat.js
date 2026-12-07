// CLASSE DE BASE du pattern : interface commune + comportement par défaut (ignorer).
class Etat{
 get nom(){return this.constructor.name}
 entrer(a){}
 appel(a,n,s=0){if(!a.queue.includes(n)){a.queue.push(n);a.sens[n]=s;log(`${this.nom} : appel ${lbl(n)}${s>0?' ▲':s<0?' ▼':''} mis en file`)}else if(!s)a.sens[n]=0;a.maj()}
 fermer(a){log(`Fermer : sans effet (${this.nom})`,'warn')}
 ouvrir(a){log(`Ouvrir : sans effet (${this.nom})`,'warn')}
 charge(a,on){}
 incendie(a){a.setEtat(E.Incendie)}
 sortir(a){}
 maintenance(a){a.setEtat(E.HorsService)}
 obstacle(a){log(`Obstacle : sans effet (${this.nom})`,'warn')}
 partir(a){const t=a.queue[0];if(t===undefined){a.setEtat(E.Immobile);return}
  if(t===a.etage){a.retirer(t);a.setEtat(E.PortesOuvertes)}else a.setEtat(t>a.etage?E.Monte:E.Descend)}
}
