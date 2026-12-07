// Ajout en direct de l’état Incendie : enregistre la classe, aucune autre ligne modifiée.
function ajouterIncendie(){
 E.Incendie=new Incendie;addChip('Incendie',true);$('#rowFeu').hidden=false;$('#bAdd').disabled=true;$('#bAdd').textContent='✔ État Incendie ajouté — aucune autre classe modifiée';
 added=true;render();matrice();log('➕ Classe Incendie enregistrée (0 ligne modifiée ailleurs)','warn')}
