// Diagramme d’états vivant (pastilles) + variables d’affichage.
let added=false,mode='avec';
function addChip(n,neuf){const c=document.createElement('span');c.className='chip'+(neuf?' neuf':'');c.textContent=n;c.dataset.n=n;$('#chips').append(c)}
Object.keys(E).forEach(n=>addChip(n));
