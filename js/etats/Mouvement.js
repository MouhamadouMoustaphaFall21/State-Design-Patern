// États Monte et Descend (logique commune dans Mouvement) : déplacement étage par étage.
class Mouvement extends Etat{
 constructor(d){super();this.d=d}
 entrer(a){a.visee=a.etage+this.d;a.cabine(a.visee);a.timer=setTimeout(()=>this.fin(a),STEP)}
 fin(a){a.etage=a.visee;const f=a.etage,q=a.queue,x=a.sens[f];
  if(q.includes(f)&&(!x||x===this.d||q[0]===f)){log(`Arrêt au passage : ${lbl(f)}`,'tr');a.retirer(f);a.setEtat(E.PortesOuvertes);return}
  const t=q[0];a.maj();if((t>f?1:-1)!==this.d)a.setEtat(t>f?E.Monte:E.Descend);else this.entrer(a)}
 maintenance(a){log("Maintenance refusée : attendre l'arrêt",'warn')}
 fermer(a){log('Fermer les portes : SANS EFFET (la cabine est en mouvement)','warn')}
}
class Monte extends Mouvement{constructor(){super(1)}}
class Descend extends Mouvement{constructor(){super(-1)}}
