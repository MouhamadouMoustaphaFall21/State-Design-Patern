// Matrice états × événements qui se remplit pendant les tests du public.
const EV=['appel','fermer','ouvrir','charge','obstacle','incendie','maintenance'],M={},SY={no:'✖',ok:'✔',tr:'⟶'};
function matrice(){$('#mat').innerHTML='<tr><th></th>'+EV.map(e=>`<th>${e}</th>`).join('')+'</tr>'+Object.keys(E).map(n=>`<tr data-n="${n}"><th>${n}</th>`+EV.map(e=>`<td id="c-${n}-${e}" class="${M[n+e]||''}">${SY[M[n+e]]||''}</td>`).join('')+'</tr>').join('')}
function marquer(n,e,c){const R={no:1,ok:2,tr:3};if((R[M[n+e]]||0)>=R[c])return;M[n+e]=c;const d=document.getElementById(`c-${n}-${e}`);if(d){d.className=c;d.textContent=SY[c]}}
