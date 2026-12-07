// Console visuelle : affiche chaque appel et chaque transition.
function log(m,c=''){const d=document.createElement('div');d.className=c;d.textContent=new Date().toLocaleTimeString('fr',{minute:'2-digit',second:'2-digit'})+'  '+m;$('#log').prepend(d)}
