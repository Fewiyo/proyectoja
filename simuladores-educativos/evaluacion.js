/* Evaluación final de los simuladores educativos de Proyecto Ja.
   Es formativa: planificar, hacer, revisar, aplicar y guardar una bitácora. No pone nota, no guarda ni envía datos.
   La página llama a Evaluacion({meta, antes, retos, proyecto, prof}) cuando el simulador ya partió:
   meta      qué se espera lograr, en palabras de estudiante
   antes     {p, op:[…], ok, por}: pregunta para predecir; se retoma en «Reviso»
   retos     [{t, x, pre(), ok(), si, pista}]: se resuelven en el modelo. ok() entrega true, o un texto que orienta
   proyecto  {met, t, x, pasos:[…], crit:[[criterio, nivel 1, nivel 2, nivel 3], …]}
   prof      sugerencias para quien enseña */
window.Evaluacion=D=>{
const $=i=>document.getElementById(i),caja=$('v-eval'),rec=$('rec');if(!caja)return;
const ET=['Planifico','Hago','Reviso','Aplico','Mi bitácora'],SEG=['Poco','Más o menos','Mucho'],SAB=['Recién empiezo','Sé algo','Podría explicarlo'],
 EST=['Pensar antes de mover','Probar y mirar qué pasa','Volver al recorrido','Conversarlo con alguien'],SIR=['Sí, me sirvió','A medias','Probaría otra'],
 REF=[['a','Lo que ahora entiendo y antes no'],['b','Lo que más me costó y cómo lo resolví'],['c','Lo que haría distinto la próxima vez'],['d','Una pregunta que me queda']];
const nada=()=>({et:0,pre:null,sab:null,est:null,des:null,sir:null,r:D.retos.map(()=>({n:0,c:null,ok1:null,ok:false,p:0})),ref:{},yo:{},gr:{}});
let R=nada(),mision=-1;
const seguro=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const chips=(k,L,v)=>`<div class="chips" role="group">${L.map((t,i)=>`<button data-k="${k}" data-i="${i}" aria-pressed="${v===i}">${t}</button>`).join('')}</div>`;
const hechos=()=>R.r.filter(r=>r.ok).length;

/* ---------- Pantallas ---------- */
const P=[
()=>`<p class="ev-meta"><b>Meta.</b> ${D.meta}</p><h3>¿Cuánto sabes de esto hoy?</h3>${chips('sab',SAB,R.sab)}
<h3>Antes de probar: ${D.antes.p}</h3>${chips('pre',D.antes.op,R.pre)}<p class="sub">Todavía no hay respuesta correcta. Vas a volver a esta pregunta al final.</p>
<h3 class="ev-e">¿Cómo vas a enfrentar los desafíos?</h3>${chips('est',EST,R.est)}<button class="ev-sig" data-ir="1">Ir a los desafíos</button>`,
()=>`<p>Resuelve cada desafío en el modelo 3D. Antes de ver el resultado vas a decir qué tan seguro o segura estás.</p><ol class="ev-l">${D.retos.map((q,i)=>{const r=R.r[i];return`<li class="${r.ok?'si':''}"><div><h3>${q.t}</h3><p>${q.x}</p>${r.n?`<p class="sub">${r.ok?`Logrado en ${r.n} ${r.n==1?'intento':'intentos'}`:`${r.n} ${r.n==1?'intento':'intentos'}, todavía en proceso`}${r.p?', con pista':''}.</p>`:''}</div><button data-m="${i}">${r.n?'Repetir':'Empezar'}</button></li>`}).join('')}</ol><button class="ev-sig" data-ir="2">Revisar cómo me fue</button>`,
()=>{const h=R.r.filter(r=>r.n);let sob=0,sub=0;for(const r of h){if(r.c==2&&!r.ok1)sob++;if(r.c==0&&r.ok1)sub++}
 const lec=!h.length?'Todavía no haces ningún desafío. Haz al menos uno para comparar.':sob?`En ${sob==1?'un desafío':sob+' desafíos'} sentías mucha seguridad y no resultó a la primera. Ahí conviene comprobar antes de responder.`:sub?`En ${sub==1?'un desafío':sub+' desafíos'} dudabas y resultó. Sabías más de lo que creías: ¿en qué te fijaste?`:'Tu seguridad se pareció a tus resultados. Saber cuándo sabes ayuda a decidir qué estudiar.';
 return`<h3>Lo que creías y lo que pasó</h3><table class="ev-t"><thead><tr><th>Desafío</th><th>Seguridad</th><th>Primer intento</th></tr></thead><tbody>${D.retos.map((q,i)=>{const r=R.r[i];return`<tr><td>${q.t}</td><td>${r.n?`<span class="ev-b" aria-hidden="true">${[0,1,2].map(j=>`<i class="${j<=r.c?'on':''}"></i>`).join('')}</span>${SEG[r.c]}`:'Sin hacer'}</td><td>${r.n?(r.ok1?'Resultó':'Todavía no'):''}</td></tr>`}).join('')}</tbody></table><p>${lec}</p>
<h3>Vuelve a tu primera idea: ${D.antes.p}</h3>${R.pre!=null?`<p class="sub">Al comenzar elegiste «${D.antes.op[R.pre]}». ¿Qué dices ahora?</p>`:''}${chips('des',D.antes.op,R.des)}${R.des!=null?`<p class="ev-f ${R.des==D.antes.ok?'si':''}"><b>${R.des==D.antes.ok?(R.pre!=null&&R.pre!=R.des?'Cambiaste de idea, y con razón.':'Así es.'):'Dale otra vuelta.'}</b> ${D.antes.por}</p>`:''}
${R.est!=null?`<h3>Elegiste «${EST[R.est].toLowerCase()}». ¿Te sirvió?</h3>${chips('sir',SIR,R.sir)}`:''}
<h3>Escribe con tus palabras</h3><div class="ev-r">${REF.map(([k,t])=>`<label>${t}<textarea data-r="${k}" rows="2" maxlength="600">${seguro(R.ref[k]||'')}</textarea></label>`).join('')}</div><button class="ev-sig" data-ir="3">Llevarlo a la vida real</button>`},
()=>`<p class="ev-meta"><b>${D.proyecto.met}.</b> ${D.proyecto.x}</p><h3>${D.proyecto.t}</h3><ol class="ev-p">${D.proyecto.pasos.map(p=>`<li>${p}</li>`).join('')}</ol>
<h3>Evalúense con esta pauta</h3><p class="sub">Primero cada persona marca cómo ve su propio trabajo. Después el grupo conversa y marca en conjunto. Si no coinciden, expliquen por qué.</p>
${D.proyecto.crit.map((c,i)=>`<div class="ev-c"><h4>${c[0]}</h4>${[['yo','Yo'],['gr','Mi grupo']].map(([k,n])=>`<div class="ev-n"><span>${n}</span>${chips(k+i,c.slice(1),R[k][i])}</div>`).join('')}</div>`).join('')}<button class="ev-sig" data-ir="4">Ver mi bitácora</button>`,
()=>`<div id="ev-bit">${bitacora()}</div><div class="ev-a"><button data-a="imp" class="ev-am">Imprimir o guardar en PDF</button><button data-a="cop">Copiar el texto</button><button data-a="cero">Empezar de nuevo</button></div><p class="sub" id="ev-av" role="status">La bitácora vive solo en esta página: no se guarda ni se envía. Imprímela o cópiala antes de cerrar.</p>`];
const lineas=()=>{const L=[['Meta',D.meta]];const n=v=>v==null?'Sin responder':v;
 L.push(['Al comenzar',n(SAB[R.sab])],['Mi primera idea',R.pre==null?'Sin responder':D.antes.op[R.pre]],['Mi idea al final',R.des==null?'Sin responder':D.antes.op[R.des]],['Estrategia',R.est==null?'Sin elegir':EST[R.est]+(R.sir==null?'':'. '+SIR[R.sir])]);
 D.retos.forEach((q,i)=>{const r=R.r[i];L.push([q.t,r.n?`${r.ok?'Logrado':'En proceso'}, ${r.n} ${r.n==1?'intento':'intentos'}. Seguridad al primer intento: ${SEG[r.c].toLowerCase()}`:'Sin hacer'])});
 REF.forEach(([k,t])=>L.push([t,R.ref[k]||'']));
 D.proyecto.crit.forEach((c,i)=>L.push([c[0],`Yo: ${R.yo[i]==null?'sin marcar':c[R.yo[i]+1]}. Mi grupo: ${R.gr[i]==null?'sin marcar':c[R.gr[i]+1]}`]));return L};
const bitacora=()=>`<h3>${document.querySelector('h1').textContent}</h3><dl>${lineas().map(([a,b])=>`<div><dt>${a}</dt><dd>${seguro(b)||'&nbsp;'}</dd></div>`).join('')}</dl>`;

caja.innerHTML=`<h2>Evaluación final</h2><div class="ev-tabs" role="group" aria-label="Etapas">${ET.map((t,i)=>`<button data-ir="${i}"><i>${i+1}</i>${t}</button>`).join('')}</div><div id="ev-c"></div><details class="ev-pr"><summary>Para quien enseña</summary>${D.prof.map(p=>`<p>${p}</p>`).join('')}<p>Es una evaluación formativa: no entrega nota. Sirve para que cada estudiante planifique, controle y evalúe su aprendizaje, y para que tú veas en qué necesita retroalimentación.</p></details>`;
function pinta(){$('ev-c').innerHTML=P[R.et]();caja.querySelectorAll('.ev-tabs button').forEach((b,i)=>{b.setAttribute('aria-pressed',i==R.et);if(i==R.et)b.parentNode.scrollLeft=b.offsetLeft-b.parentNode.offsetLeft-60})}
function ir(i){R.et=i;pinta();window.Visor?.ir('v-eval')}
caja.addEventListener('input',e=>{const k=e.target.dataset.r;if(k)R.ref[k]=e.target.value});
caja.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.ir)return ir(+d.ir);if(d.m)return empieza(+d.m);
 if(d.k){const i=+d.i,m=d.k.match(/^(yo|gr)(\d+)$/);if(m)R[m[1]][m[2]]=i;else R[d.k]=i;b.parentNode.querySelectorAll('button').forEach(o=>o.setAttribute('aria-pressed',o==b));if(d.k=='des'){const y=$('v-rollo').scrollTop;pinta();$('v-rollo').scrollTop=y;caja.querySelector(`[data-k="des"][data-i="${i}"]`).focus({preventScroll:true})}return}
 if(d.a=='cero'){R=nada();return ir(0)}
 if(d.a=='cop'){const t=document.querySelector('h1').textContent+'\n'+lineas().map(l=>l.join(': ')).join('\n');(navigator.clipboard?.writeText(t)||Promise.reject()).then(()=>$('ev-av').textContent='Texto copiado. Pégalo en tu cuaderno digital o en un documento.',()=>$('ev-av').textContent='No se pudo copiar. Selecciona el texto o usa Imprimir.');return}
 if(d.a=='imp'&&!window.__quieto){let v=$('ev-imp');if(!v){v=document.createElement('div');v.id='ev-imp';document.body.append(v)}v.innerHTML='<p>Proyecto Ja, simuladores educativos</p>'+bitacora();window.print()}});

/* ---------- Un desafío: ocupa el lugar del recorrido para dejar el modelo a la vista ---------- */
const M=document.createElement('div');M.id='ev-m';M.hidden=true;rec.prepend(M);
const barra=(t,x,b,c='')=>{M.innerHTML=`<div class="ev-mt"><span>Desafío ${mision+1} de ${D.retos.length}</span><button data-q="x" aria-label="Salir del desafío">Salir</button></div><h3>${t}</h3><p class="${c}" role="status">${x}</p><div class="ev-mb">${b.map(([q,n,k])=>`<button data-q="${q}" class="${k||''}">${n}</button>`).join('')}</div>`};
const enun=()=>{const q=D.retos[mision];barra(q.t,q.x,[['p','Una pista'],['r','Revisar','ev-am']])};
/* mientras dura el desafío, el botón «Recorrido» lleva de vuelta a él */
const bN=document.querySelector('#v-bot [data-s=v-tope]'),nomb=t=>{if(bN){bN.lastChild.textContent=t;bN.style.boxShadow=t=='Desafío'?'0 0 0 3px var(--coral)':'';if(t=='Desafío')$('v-bot').scrollLeft=0}};
function empieza(i){nomb('Desafío');mision=i;rec.classList.add('ev-on');M.hidden=false;D.retos[i].pre?.();enun();window.Visor?.abrir('baja');window.__sim?.volar(D.vista||'todo')}
function sale(){nomb('Recorrido');mision=-1;rec.classList.remove('ev-on');M.hidden=true}
M.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||mision<0)return;const q=D.retos[mision],r=R.r[mision],k=b.dataset.q;
 if(k=='x'){sale();return ir(1)}
 if(k=='p'){r.p++;return barra(q.t,`<b>Pista.</b> ${q.pista}`,[['e','Ver el desafío'],['r','Revisar','ev-am']])}
 if(k=='e')return enun();
 if(k=='r')return barra('¿Qué tan seguro o segura estás?','Piénsalo antes de ver el resultado.',SEG.map((t,i)=>['s'+i,t]));
 if(k[0]=='s'){const c=+k[1],v=q.ok(),ok=v===true;r.n++;if(r.n==1){r.c=c;r.ok1=ok}r.ok=r.ok||ok;
  const cal=ok?(c==0?' Dudabas y resultó: fíjate en qué te guiaste.':''):(c==2?' Sentías mucha seguridad: busca qué supuesto falló.':'');
  return barra(ok?'Resultó':'Todavía no',(ok?q.si:v||q.pista)+cal,ok?[mision<D.retos.length-1?['n','Siguiente desafío','ev-am']:['f','Revisar cómo me fue','ev-am']]:[['p','Una pista'],['e','Intentar otra vez','ev-am']],ok?'si':'')}
 if(k=='n')return empieza(mision+1);if(k=='f'){sale();return ir(2)}});
pinta();window.__eval={R:()=>R,empieza,ir,retos:D.retos};
};
