// Branche les boutons de la page sur envoyer(...) (aucune logique d’état ici).
for(let n=3;n>=0;n--){const d=document.createElement('div');d.innerHTML=`<span>${lbl(n)}</span>`;
 [[1,'▲',n<3],[-1,'▼',n>0]].forEach(([sv,t,ok])=>{if(!ok)return;const q=document.createElement('button');q.className='pl';q.textContent=t;q.dataset.n=n;q.dataset.s=sv;q.onclick=()=>envoyer('appel',n,sv);d.append(q)});$('#etages').append(d);
 const b=document.createElement('button');b.textContent=lbl(n);b.dataset.n=n;b.onclick=()=>envoyer('appel',n);$('#btns').append(b)}
$('#bOuv').onclick=()=>envoyer('ouvrir');$('#bFer').onclick=()=>envoyer('fermer');$('#bObs').onclick=()=>envoyer('obstacle');$('#bMnt').onclick=()=>envoyer('maintenance');
$('#bMute').onclick=()=>{muet=!muet;$('#bMute').textContent=muet?'🔇 Muet':'🔊 Son';const n=A.etat.nom;sonnerie(muet?null:n==='Incendie'?'incendie':n==='Surcharge'?'surcharge':null)};
$('#bFeu').onclick=()=>envoyer('incendie');
$('#bRea').onclick=()=>{if(A.etat.nom==='Incendie'){log('Réarmement','tr');A.setEtat(E.Immobile)}};
$('#bAdd').onclick=ajouterIncendie;
$('#sl').oninput=e=>{const v=+e.target.value;$('#kg').textContent=v;const j=$('#jf');j.style.width=v/9+'%';j.style.background=v>LIM?'var(--er)':v>LIM*.85?'var(--wa)':'var(--ok)';envoyer('charge',v>LIM)};
$('#sv').oninput=e=>{STEP=800/+e.target.value;document.documentElement.style.setProperty('--step',STEP+'ms');$('#vit').textContent=e.target.value+'×'};
$('#bSc').onclick=()=>{const S=[[0,()=>envoyer('appel',3)],[400,()=>envoyer('appel',1,-1)],[900,()=>envoyer('fermer')],[1500,()=>envoyer('ouvrir')],[2200,()=>envoyer('appel',2,1)]];S.forEach(([t,f])=>setTimeout(f,t*(800/STEP)))};
