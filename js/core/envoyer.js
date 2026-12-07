// Point d’entrée unique des événements : appelle la méthode de l’état courant.
function envoyer(ev,...x){const p=A.etat.nom,q=A.queue.length;A.etat[ev](A,...x);const n=A.etat.nom;marquer(p,ev,n!==p?'tr':A.queue.length!==q?'ok':'no')}
