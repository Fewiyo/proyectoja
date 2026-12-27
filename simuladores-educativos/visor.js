/* Visor de los simuladores educativos de Proyecto Ja.
   Maneja la hoja inferior (baja, media, alta), los botones que abren cada sección y los botones del modelo.
   La página entrega window.__sim con {cam, ctl, E, volar, marcar} y llama a Visor.encuadre(cam, ancho, alto) al medir. */
(()=>{
const $=i=>document.getElementById(i),raiz=document.documentElement,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lim=(v,a,b)=>Math.min(b,Math.max(a,v)),suave=t=>t*t*(3-2*t);
const hoja=$('v-hoja'),asa=$('v-asa'),rollo=$('v-rollo'),rec=$('rec'),bot=$('v-bot'),capas=$('v-capas'),bcap=$('v-bcap');
let estado='baja',alto=0,fijada=null;
const sim=()=>window.__sim;

/* ---------- Alturas de la hoja ---------- */
/* En un celular acostado la hoja va a la izquierda, para no tapar el modelo. */
const lado=()=>innerHeight<500&&innerWidth>innerHeight;
const topes=()=>{const H=innerHeight,sup=$('v-top').getBoundingClientRect().bottom,baja=Math.min(asa.offsetHeight+rec.offsetHeight+3,H*.45),alta=H-sup-6;return{baja,media:lado()?alta:Math.min(alta,Math.max(baja+60,H*.48)),alta}};
const pon=h=>{alto=h;raiz.style.setProperty('--alto',h+'px')};
function abrir(e){estado=e;document.body.dataset.hoja=e;pon(topes()[e]);if(e=='baja')rollo.scrollTop=0;
 asa.setAttribute('aria-expanded',e!='baja');asa.setAttribute('aria-label',{baja:'Abrir la información',media:'Ampliar la información',alta:'Cerrar la información'}[e]);marca();reencuadrar()}

/* ---------- Encuadre: el modelo queda centrado en la parte visible ---------- */
let zona=null,cuadroId=0;
const meta=()=>{const t=topes();const s=$('v-top').getBoundingClientRect().bottom*.9;if(lado()&&estado!='baja')return[s,0,hoja.offsetWidth];return[s,estado=='alta'?t.media:t[estado],0]};
const lejos=a=>a<1.25?Math.min(2.1,1.35/a):1;
function encuadre(cam,w,h){zona=zona||meta();const[s,i,l]=zona,v=Math.max(80,h-s-i);cam.setViewOffset(w-l,v,-l,-s,w,h)}
function acercar(k){const s=sim(),o=s.ctl.target,v=s.cam.position.clone().sub(o),d=v.length();v.setLength(lim(d*k,s.ctl.minDistance,s.ctl.maxDistance));s.cam.position.copy(o).add(v);s.marcar()}
function reencuadrar(){const s=sim(),B=meta();if(!s||!zona){zona=B;return}
 const A=zona.slice(),t0=performance.now();cancelAnimationFrame(cuadroId);if(Math.abs(A[0]-B[0])+Math.abs(A[1]-B[1])+Math.abs(A[2]-B[2])<1)return;
 const paso=t=>{const k=quieto?1:lim((t-t0)/260,0,1),a=lejos(s.cam.aspect);zona=[0,1,2].map(i=>A[i]+(B[i]-A[i])*suave(k));encuadre(s.cam,innerWidth,innerHeight);acercar(lejos(s.cam.aspect)/a);if(k<1)cuadroId=requestAnimationFrame(paso)};
 paso(quieto?t0+999:t0)}
window.Visor={encuadre,abrir,ir};

/* ---------- Botones que abren información ---------- */
const unid=document.createElement('section');unid.className='sec';unid.id='v-unid';unid.hidden=true;rollo.append(unid);
const secs=[...rollo.querySelectorAll('[data-t]')],IC={
 rec:'M5 19c5 0 3-7 7-7s2-7 7-7M5 19h.01M19 5h.01',ctl:'M4 7h9M18 7h2M4 17h2M11 17h9M15.500 4.500v5M8.500 14.500v5',datos:'M5 20V11M12 20V4M19 20v-6',extra:'M2 12c3-9 5-9 8 0s5 9 8 0l2-5',preg:'M8.500 9a3.500 3.500 0 1 1 5 3.200c-1 .6-1.500 1.300-1.500 2.300M12 18.500h.01',eval:'M6 21V4M6 5h12l-3.500 4L18 13H6',fue:'M12 6.500C10 5 7 4.500 4 5v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500v13'};
bot.innerHTML=secs.map(s=>`<button data-s="${s.id}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[s.dataset.i]}"/></svg>${s.dataset.t}</button>`).join('');
const activa=()=>{if(fijada)return fijada;const y=rollo.scrollTop+rollo.clientHeight*.25;let a=secs[0];for(const s of secs)if(lugar(s)<=y)a=s;return a.id};
const lugar=s=>s.getBoundingClientRect().top-rollo.getBoundingClientRect().top+rollo.scrollTop;
function marca(){const a=estado=='baja'?null:activa();for(const b of bot.querySelectorAll('[data-s]')){const si=b.dataset.s==a;if(si&&b.getAttribute('aria-pressed')=='false'){const x=b.offsetLeft-bot.offsetLeft;if(x<bot.scrollLeft||x+b.offsetWidth>bot.scrollLeft+bot.clientWidth)bot.scrollTo({left:x-12,behavior:quieto?'auto':'smooth'})}b.setAttribute('aria-pressed',si)}}
function ir(id,e){fijada=id;abrir(e||(estado=='alta'?'alta':'media'));rollo.scrollTop=id==secs[0].id?0:lugar($(id));marca()}
bot.onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;b.getAttribute('aria-pressed')=='true'?abrir('baja'):ir(b.dataset.s)};
rollo.addEventListener('scroll',marca,{passive:true});
for(const t of['wheel','touchmove','keydown'])rollo.addEventListener(t,()=>{fijada=null},{passive:true});
rollo.addEventListener('wheel',e=>{if(estado=='baja'&&e.deltaY>0)abrir('media')},{passive:true});
/* Lo que cambia el modelo se tiene que ver: con la hoja arriba, baja a la mitad. */
rollo.addEventListener('click',e=>{if(estado=='alta'&&e.target.closest('#est button,#est article,#v-ctl button,#rep button'))abrir('media')});
rollo.addEventListener('focusin',e=>{if(estado=='baja'&&!rec.contains(e.target))abrir('media')});

/* ---------- Arrastre ---------- */
let a=null;
const parte=(y,x)=>a={y,x,h:alto,t:performance.now(),v:0,u:y,m:false};
const mueve=y=>{const t=performance.now();a.v=.6*a.v+.4*(a.u-y)/Math.max(1,t-a.t);a.t=t;a.u=y;a.m=a.m||Math.abs(y-a.y)>5;document.body.classList.add('arrastra');const T=topes();pon(lim(a.h+a.y-y,T.baja-20,T.alta))};
const suelta=()=>{document.body.classList.remove('arrastra');const T=topes(),h=alto+a.v*160;fijada=null;abrir(Object.keys(T).reduce((p,q)=>Math.abs(T[q]-h)<Math.abs(T[p]-h)?q:p));a=null};
/* El toque se resuelve al soltar, porque Chrome puede omitir el clic justo después de un arrastre. */
let resuelto=false;const alterna=()=>{fijada=null;abrir({baja:'media',media:lado()?'baja':'alta',alta:'baja'}[estado])};
asa.addEventListener('pointerdown',e=>{resuelto=false;asa.setPointerCapture(e.pointerId);parte(e.clientY)});
asa.addEventListener('pointermove',e=>{if(a&&(a.m||Math.abs(e.clientY-a.y)>5))mueve(e.clientY)});
for(const t of['pointerup','pointercancel'])asa.addEventListener(t,()=>{if(!a)return;resuelto=true;if(a.m)suelta();else{a=null;if(t=='pointerup')alterna()}});
asa.onclick=e=>{if(resuelto&&e.detail){resuelto=false;return}alterna()};
let modo='';
rollo.addEventListener('touchstart',e=>{modo=e.touches.length>1||e.target.closest('input')?'no':'';if(!modo)parte(e.touches[0].clientY,e.touches[0].clientX)},{passive:true});
rollo.addEventListener('touchmove',e=>{if(modo=='no'||!a)return;const p=e.touches[0],dy=p.clientY-a.y,dx=p.clientX-a.x;
 if(!modo){if(!dy&&!dx)return;modo=Math.abs(dx)<=Math.abs(dy)&&(estado=='baja'||(rollo.scrollTop<=0&&dy>0))?'si':'no';if(modo=='no'){a=null;return}}
 if(e.cancelable)e.preventDefault();mueve(p.clientY)},{passive:false});
for(const t of['touchend','touchcancel'])rollo.addEventListener(t,()=>{if(modo=='si'&&a)suelta();a=null;modo=''});

/* ---------- Botones del modelo ---------- */
const cierra=()=>{capas.hidden=true;bcap.setAttribute('aria-expanded',false)};
bcap.onclick=()=>{capas.hidden=!capas.hidden;bcap.setAttribute('aria-expanded',!capas.hidden);if(!capas.hidden){capas.style.bottom='';const r=capas.getBoundingClientRect(),t=$('v-top').getBoundingClientRect().bottom+6;if(r.top<t)capas.style.bottom=Math.max(8,innerHeight-r.bottom-(t-r.top))+'px'}};
let ultima=null;
$('vis').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b){ultima=b.dataset.v;cierra()}});
addEventListener('pointerdown',e=>{if(!capas.hidden&&!capas.contains(e.target)&&!bcap.contains(e.target))cierra()});
addEventListener('keydown',e=>{if(e.key!='Escape')return;if(!capas.hidden){cierra();bcap.focus()}else if(estado!='baja')abrir('baja')});
$('v-cen').onclick=()=>{const s=sim();s&&s.volar(s.E.vista||ultima||document.querySelector('#vis [data-v]').dataset.v)};
const zum=k=>{if(!sim())return;let n=quieto?1:10;const q=Math.pow(k,1/n),f=()=>{acercar(q);if(--n>0)requestAnimationFrame(f)};f()};
$('v-mas').onclick=()=>zum(.75);$('v-men').onclick=()=>zum(1/.75);

/* ---------- Tocar una parte del modelo abre su ficha ---------- */
let toque=-1e9,desde=null;
$('esc').addEventListener('pointerdown',e=>desde=[e.clientX,e.clientY],true);
$('esc').addEventListener('pointerup',e=>{if(desde&&Math.hypot(e.clientX-desde[0],e.clientY-desde[1])<7)toque=performance.now()},true);
const ficha=rollo.querySelector('[data-ficha]');
if(ficha)new MutationObserver(()=>{if(performance.now()-toque<400&&!sim()?.E.quiz){toque=-1e9;ir('v-ctl')}}).observe(ficha,{childList:true});

/* ---------- Pasar de una unidad a otra sin volver al buscador ----------
   El orden sale de catalogo.js: curso, luego asignatura y luego OA. Un simulador nuevo se suma solo.
   3° y 4° medio van juntos, porque comparten la formación general. */
const cat=document.createElement('script');cat.src='../simuladores-educativos/catalogo.js';
cat.onload=()=>{
 const ASIG=['Lenguaje y Comunicación','Matemática','Historia, Geografía y Ciencias Sociales','Ciencias Naturales','Inglés','Artes Visuales','Música','Tecnología','Educación Física y Salud','Orientación','Filosofía','Educación Ciudadana','Ciencias para la Ciudadanía'];
 const curso=s=>/^[34]° .*medio/.test(s.curso)?'3° y 4° medio':s.curso,nc=s=>parseInt(s.curso)+(/medio/.test(s.curso)?8:0),
  na=s=>(ASIG.indexOf(s.asig)+1)||99,todos=(window.SIMULADORES||[]).map((s,i)=>({...s,c:curso(s),i})).sort((a,b)=>Math.min(nc(a),11)-Math.min(nc(b),11)||na(a)-na(b)||a.oa-b.oa||a.i-b.i);
 const id=decodeURIComponent(location.pathname).replace(/index\.html$/,'').split('/').filter(Boolean).pop(),n=todos.findIndex(s=>s.id==id);if(n<0)return;
 const yo=todos[n],mios=todos.filter(s=>s.c==yo.c),k=mios.indexOf(yo),ant=todos[n-1],sig=todos[n+1],url=s=>`../${s.id}/`,
  F={a:'M15 5l-7 7 7 7',s:'M9 5l7 7-7 7'},svg=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,
  rot=(s,a)=>`${a?'Unidad anterior':'Siguiente unidad'}${s.c==yo.c?'':` (${s.c})`}`,
  fl=(s,a)=>s?`<a href="${url(s)}" rel="${a?'prev':'next'}" aria-label="${rot(s,a)}: ${s.t}" title="${rot(s,a)}: ${s.t}">${svg(F[a?'a':'s'])}</a>`:`<span class="no" aria-hidden="true">${svg(F[a?'a':'s'])}</span>`;
 /* Botón doble junto a los de información */
 const g=document.createElement('div');g.id='v-uni';g.setAttribute('role','group');g.setAttribute('aria-label','Unidades de '+yo.c);
 g.innerHTML=fl(ant,1)+`<button data-s="v-unid" aria-pressed="false" aria-label="${yo.c}, unidad ${k+1} de ${mios.length}. Ver todas">${yo.c} · ${k+1} de ${mios.length}</button>`+fl(sig,0);bot.prepend(g);bot.scrollLeft=0;
 /* Todas las unidades del curso */
 const pas=(s,a)=>s?`<a class="v-pas ${a?'a':'s'}" href="${url(s)}">${a?svg(F.a):''}<span><small>${rot(s,a)}</small>${s.t}</span>${a?'':svg(F.s)}</a>`:'';
 unid.innerHTML=`<h2>Unidades de ${yo.c}</h2><div class="v-dos">${pas(ant,1)}${pas(sig,0)}</div><ol class="v-lis">${mios.map(s=>`<li><a href="${url(s)}"${s==yo?' aria-current="page"':''}><img src="../img/${s.id}.webp" alt="" width="96" height="72" loading="lazy"><span><small>${s.asig} · OA ${s.oa}</small>${s.t}${s==yo?'<em>Estás aquí</em>':''}</span></a></li>`).join('')}</ol>`;
 unid.hidden=false;secs.push(unid);
 if(!sig)return;
 /* La que sigue también aparece al terminar el recorrido y al terminar la evaluación */
 $('v-eval')?.insertAdjacentHTML('afterend',`<div class="v-dos v-fin">${pas(sig,0)}</div>`);
 rec.insertAdjacentHTML('beforeend',`<a id="v-sig" href="${url(sig)}" hidden><span>${rot(sig,0)}: <b>${sig.t}</b></span>${svg(F.s)}</a>`);
 const fin=()=>{const m=$('rn').textContent.match(/(\d+) de (\d+)/);$('v-sig').hidden=!m||m[1]!=m[2]};
 new MutationObserver(fin).observe($('rn'),{childList:true,characterData:true,subtree:true});fin();
};
document.head.append(cat);

new ResizeObserver(()=>{if(estado=='baja'&&!a&&Math.abs(topes().baja-alto)>1)abrir('baja')}).observe(rec);
let w0=innerWidth,h0=innerHeight;
addEventListener('resize',()=>{if(w0==innerWidth&&h0==innerHeight)return;w0=innerWidth;h0=innerHeight;zona=null;abrir(estado)});
document.fonts?.ready.then(()=>abrir(estado));
abrir('baja');zona=meta();
})();
