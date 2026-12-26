{
const $=i=>document.getElementById(i),T=window.TERRENO,FIN=h('1-17',23),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const num=v=>v.toLocaleString('es-CL',{maximumFractionDigits:v<100?2:0});
// ---------- terreno ----------
const bin=atob(T.alturas),u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
const A=new Uint16Array(u8.buffer),W=T.w,H=T.h,EX=1.8/1000/10;
const my=la=>Math.asinh(Math.tan(la*Math.PI/180)),yN=my(T.norte),yS=my(T.sur);
const AN=(T.este-T.oeste)*92.7,AL=AN*(H-1)/(W-1);           // km
const xz=(lo,la)=>[((lo-T.oeste)/(T.este-T.oeste)-.5)*AN,((yN-my(la))/(yN-yS)-.5)*AL];
const alt=(x,z)=>{const u=Math.min(W-1.001,Math.max(0,(x/AN+.5)*(W-1))),v=Math.min(H-1.001,Math.max(0,(z/AL+.5)*(H-1))),i=u|0,j=v|0,a=u-i,b=v-j,k=j*W+i;
 return ((A[k]*(1-a)+A[k+1]*a)*(1-b)+(A[k+W]*(1-a)+A[k+W+1]*a)*b)*EX};
const pos=([lo,la],up=0)=>{const [x,z]=xz(lo,la);return new THREE.Vector3(x,alt(x,z)+up,z)};
const box=$('esc');
let R;try{R=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){$('car').textContent='Este navegador no puede mostrar gráficos 3D.';throw e}
R.outputEncoding=THREE.LinearEncoding;R.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<=860&&innerHeight>innerWidth?1.75:2));box.prepend(R.domElement);
const S=new THREE.Scene();S.fog=new THREE.Fog('#FFF4DD',190,460);
const cam=new THREE.PerspectiveCamera(38,1,.3,800),ctl=new THREE.OrbitControls(cam,box);
let terr;ctl.enableDamping=true;ctl.dampingFactor=.08;ctl.maxPolarAngle=1.42;ctl.minDistance=5;ctl.maxDistance=260;ctl.screenSpacePanning=false;
{
 const g=new THREE.PlaneGeometry(AN,AL,W-1,H-1);g.rotateX(-Math.PI/2);const p=g.attributes.position;
 for(let i=0;i<A.length;i++)p.setY(i,A[i]*EX);
 g.deleteAttribute('normal');
 const tx=new THREE.TextureLoader().load(T.textura,()=>{$('car').remove();sucio=true});tx.anisotropy=8;
 terr=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:tx}));S.add(terr);
 // paredes de la maqueta
 const v=[],q=[];const lado=(f,n)=>{const b=v.length/3;for(let i=0;i<n;i++){const [x,z,y]=f(i);v.push(x,y,z,x,-3,z)}for(let i=0;i<n-1;i++){const k=b+i*2;q.push(k,k+1,k+2,k+1,k+3,k+2)}};
 const X=i=>(i/(W-1)-.5)*AN,Z=j=>(j/(H-1)-.5)*AL;
 lado(i=>[X(i),AL/2,A[(H-1)*W+i]*EX],W);lado(i=>[X(i),-AL/2,A[i]*EX],W);lado(j=>[-AN/2,Z(j),A[j*W]*EX],H);lado(j=>[AN/2,Z(j),A[j*W+W-1]*EX],H);
 const w=new THREE.BufferGeometry();w.setAttribute('position',new THREE.Float32BufferAttribute(v,3));w.setIndex(q);
 S.add(new THREE.Mesh(w,new THREE.MeshBasicMaterial({color:'#1E2A3A',side:THREE.DoubleSide})));
}
// ---------- ríos ----------
const C=c=>new THREE.Color(c),LIM=C('#7f9db0'),AFL=C('#38aee8'),MNC=C('#c8480f'),VER=C('#00d391');
const OCR=C('#c08a24'),VCA=C('#2f8f86');
const uni={tm:{value:0},pd:{value:2},an:{value:.5}};
const mat=new THREE.ShaderMaterial({uniforms:uni,side:THREE.DoubleSide,transparent:true,
 vertexShader:'attribute vec3 lat;attribute vec3 col;attribute float d;attribute float u;attribute float q;uniform float an;varying vec3 vc;varying float vd,vu,vq;void main(){vq=q;vc=col;vd=d;vu=u;vec4 p=modelViewMatrix*vec4(position+lat*an,1.);gl_Position=projectionMatrix*p;gl_Position.z-=.0006*gl_Position.w;}',
 fragmentShader:'varying vec3 vc;varying float vd,vu,vq;uniform float tm,pd;void main(){if(vq<.5&&fract(vd/pd)>.62)discard;float e=abs(vu);float o=smoothstep(.55,1.,fract(vd*.45-tm))*(1.-e);vec3 c=mix(vc,vec3(1.),o*.55);c*=1.-.35*smoothstep(.7,1.,e);gl_FragColor=vec4(c,1.);}'});
function rio(pts,an=1){
 let P=pts.map(([a,b])=>xz(a,b));
 for(let k=0;k<3;k++)P=P.map((p,i)=>i&&i<P.length-1?[(P[i-1][0]+2*p[0]+P[i+1][0])/4,(P[i-1][1]+2*p[1]+P[i+1][1])/4]:p);
 const n=P.length,D=[0];for(let i=1;i<n;i++)D[i]=D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);
 const v=[],l=[],d=[],u=[],q=[];
 P.forEach(([x,z],i)=>{const a=P[Math.max(0,i-2)],b=P[Math.min(n-1,i+2)],m=Math.hypot(b[0]-a[0],b[1]-a[1])||1,sx=-(b[1]-a[1])/m,sz=(b[0]-a[0])/m;
  let y=0;for(const k of[-.3,0,.3])y=Math.max(y,alt(x+sx*k,z+sz*k));
  for(const s of[-1,1]){v.push(x,y+.06,z);l.push(sx*s*an,0,sz*s*an);d.push(D[i]);u.push(s)}if(i<n-1){const k=i*2;q.push(k,k+1,k+2,k+1,k+3,k+2)}});
 const g=new THREE.BufferGeometry(),f=(a,k)=>new THREE.Float32BufferAttribute(a,k);
 g.setAttribute('position',f(v,3));g.setAttribute('lat',f(l,3));g.setAttribute('d',f(d,1));g.setAttribute('u',f(u,1));g.setAttribute('q',f(new Array(u.length).fill(0),1));g.setAttribute('col',f(new Array(v.length).fill(0),3));g.setIndex(q);
 const m=new THREE.Mesh(g,mat);m.frustumCulled=false;m.renderOrder=2;S.add(m);return{P,D,n,g,m,L:D[n-1]}}
const RS=T.rios,sf=rio(RS.sf),ma=rio(RS.mapocho),mb=rio(RS.maipoBajo),mt=rio(RS.maipoAlto),mo=rio(RS.molina);
for(const r of[sf,ma,mb]){r.g2=r.g.clone();r.m2=new THREE.Mesh(r.g2,mat);r.m2.frustumCulled=false;r.m2.renderOrder=2;r.m2.visible=false;S.add(r.m2)}
const pinta=(r,f,k='g')=>{const c=r[k].attributes.col;for(let i=0;i<r.n;i++){const k=f(i);c.setXYZ(i*2,k.r,k.g,k.b);c.setXYZ(i*2+1,k.r,k.g,k.b)}c.needsUpdate=true};
pinta(mt,()=>AFL);pinta(mo,()=>AFL);for(const r of[mt,mo])r.g.attributes.q.array.fill(1);
// tiempo de viaje en horas: la descarga parte a las 0:15 y los diques la contienen unas dos horas, así que al río entra cerca de las 2:15.
// Se notó en Los Almendros a las 7:44 y la desembocadura amaneció verde el 21
const INI=h('12-19',2,15);
const cerca=(r,ll)=>{const [x,z]=xz(...ll);let b=0,m=1e9;r.P.forEach((p,i)=>{const e=Math.hypot(p[0]-x,p[1]-z);if(e<m){m=e;b=i}});return b};
const kA=sf.L+ma.D[cerca(ma,[-70.4553,-33.3693])],kT=sf.L+ma.L+mb.L,HA=5.48,HM=52.75;
const viaje=k=>k<kA?k/kA*HA:HA+(k-kA)/(kT-kA)*(HM-HA);
const DT=DGA.filter(r=>r[1]!=null),T0=DT[0][0],lim=x=>Math.min(1,Math.max(0,x));
const fila=(L,x)=>{let a=0,b=L.length-1;if(x<L[0][0])return null;while(a<b){const m=(a+b+1)>>1;L[m][0]<=x?a=m:b=m-1}return L[a]};
let otra=0;const senal=t0=>{const t=t0>HOY?(otra&&t0>=otra?Math.min(HOY,t0-otra+INI):HOY):t0,r=fila(DT,t+HA);if(r)return[Math.max(lim((r[2]-330)/1000),lim((6.9-r[1])/2.3)),t>=INI-.5?1:0];if(t<=0)return[0,0];let i=1;while(i<SENAL.length-1&&SENAL[i][0]<t)i++;const a=SENAL[i-1],b=SENAL[i],f=Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0]||1)));return[a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]};
const tono=(t,k)=>{const [s,g]=senal(t-viaje(k)),e=Math.min(1,s*1.15)*(k>sf.L+ma.L?.62:1-.12*k/kT),c=MNC.clone().lerp(VER,g);return LIM.clone().lerp(c,Math.min(1,e))};
// continuo solo donde hay una medición cerca
const LA=xz(-70.4553,-33.3693),PM=MED.map(m=>[m[2],...xz(...m[1])]);
const medido=(t,k='g')=>{const on=PM.filter(m=>t>=m[0]-.02&&t-m[0]<=24),s=t>=T0-.02&&t<=HOY+.1;for(const r of[sf,ma,mb]){const q=r[k].attributes.q;for(let i=0;i<r.n;i++){const [x,z]=r.P[i],v=(s&&Math.hypot(x-LA[0],z-LA[1])<3)||on.some(m=>Math.hypot(x-m[1],z-m[2])<1.5)?1:0;q.array[i*2]=q.array[i*2+1]=v}q.needsUpdate=true}};
function pintaRios(t,k){medido(t,k);pinta(sf,i=>tono(t,sf.D[i]),k);pinta(ma,i=>tono(t,sf.L+ma.D[i]),k);pinta(mb,i=>tono(t,sf.L+ma.L+mb.D[i]),k)}
// ---------- ciudad: comunas, calles, canales y edificios ----------
const ciu=new THREE.Group();S.add(ciu);
const seg=(ls,color,op,up=.07)=>{const v=[];for(const l of ls)for(let i=1;i<l.length;i++){const [a,b]=[xz(...l[i-1]),xz(...l[i])],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.4));for(let j=0;j<n;j++){const p=[j/n,(j+1)/n].map(f=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]);if(p.every(q=>Math.abs(q[0])<=AN/2&&Math.abs(q[1])<=AL/2))for(const [x,z] of p)v.push(x,alt(x,z)+up,z)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));const m=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color,transparent:true,opacity:op}));m.renderOrder=1;return m};
const via=k=>VIAS.filter(v=>v[0]===k).map(v=>{const o=[];for(let i=1;i<v.length;i+=2)o.push([v[i],v[i+1]]);return o});
const calles=[seg(via(0),'#7d7460',.5),seg(via(1),'#4a4336',.8)],lcom=seg(COMUNAS.flatMap(c=>c.b),'#0a2c30',.4,.09);
const DEST=['Canal Las Mercedes','Canal Mallarauco'],otros=seg(Object.entries(CANALES).filter(([n])=>!DEST.includes(n)).flatMap(([,l])=>l),'#4f8fa8',.45);
ciu.add(...calles,lcom);S.add(otros);
const chicos={};for(const k in CHICOS){const l0=CHICOS[k],e=CHI[k][1];chicos[k]=l0.map(l=>{const r=rio(l,e===2?.62:.5);r.g.attributes.q.array.fill(e?1:0);r.est=e;pinta(r,()=>e===2?AFL:e?VCA:LIM);return r})}
const canales=DEST.flatMap(n=>CANALES[n].filter(l=>l.length>2).map(l=>{const r=rio(l,.5);r.g.attributes.q.array.fill(1);r.nom=n;return r}));
const edi=(()=>{const g=new THREE.BoxGeometry(1,1,1);g.translate(0,.5,0);const c=[],q=[.72,.55,1,.4,.86,.48];for(let f=0;f<6;f++)for(let k=0;k<4;k++)c.push(q[f]*.98,q[f]*.95,q[f]*.88);g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
 const m=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({vertexColors:true}),EDIF.length),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),ej=new THREE.Vector3(0,1,0);
 EDIF.forEach(([lo,la,w,d,hh,g2],i)=>{const [x,z]=xz(lo,la);Q.setFromAxisAngle(ej,g2);M.compose(new THREE.Vector3(x,alt(x,z),z),Q,new THREE.Vector3(Math.max(w,48)/1000,hh/1000*3.6,Math.max(d,48)/1000));m.setMatrixAt(i,M)});m.frustumCulled=false;ciu.add(m);return m})();
// ---------- capas ----------
const capas={com:1,med:1,agua:1,riego:1,vida:1,ciu:1,chi:1,nap:0};const rot=[];
function rotulo(html,p,pr,cls,capa,clic){const e=document.createElement(clic?'button':'div');e.className='r '+cls;e.innerHTML=html;if(clic)e.onclick=clic;$('rot').append(e);const o={e,p,pr,capa,on:true,w:0,h:0,mide:true};rot.push(o);return o}
LUGARES.forEach(([n,ll,pr])=>rotulo(esc(n),pos(ll,.5),pr,'lug',null));
URBE.forEach(([n,ll])=>{rotulo(esc(n),pos(ll,n==='Costanera Center'?1.2:.3),7.2,'lug','ciu').lej=45});
COMUNAS.forEach(c=>{if(/^(Santiago|Providencia)$/.test(c.n))return;rotulo(esc(c.n),pos(c.c,.2),2+Math.min(1,c.a/900),'lug','ciu').lej=62});
// ríos chicos: rótulo, ficha y resalte
let halo=[];
const lineasDe=k=>k==='sf'?[RS.sf]:k==='molina'?[RS.molina]:k==='mercedes'||k==='mallarauco'?CANALES[DEST[k==='mercedes'?0:1]].filter(l=>l.length>2):CHICOS[k]||[];
function resalta(k){halo.forEach(r=>{S.remove(r.m);r.g.dispose()});halo=(k?lineasDe(k):[]).map(l=>{const r=rio(l,2.1);r.g.attributes.q.array.fill(1);const c=C('#FFB627');pinta(r,()=>c);r.m.renderOrder=1;r.m.position.y=-.025;return r});sucio=true}
const medio=k=>{const l=lineasDe(k).slice().sort((a,b)=>b.length-a.length)[0];return CHI[k][4]||l[Math.floor(l.length*.55)]};
function verRio(k,cam2){const c=CHI[k];detalle(c[0],`<p><span class="et e${c[1]}">${EST[c[1]]}</span></p><p>${c[2]}</p><p><button data-ex="rios:${k}">Ver todos los ríos chicos</button></p>`,c[3][0],c[3]);resalta(k);
 if(cam2){const P=lineasDe(k).flat(),xs=(P.length?P:[c[4]]).map(q=>xz(...q)),d=Math.max(9,Math.max(...xs.map(q=>q[0]))-Math.min(...xs.map(q=>q[0])),Math.max(...xs.map(q=>q[1]))-Math.min(...xs.map(q=>q[1])));ir('x',1.6,[0,medio(k),[-d*.3,d*.95,d*1.15]])}}
for(const k in CHI){if(k==='sf'||k==='molina'){}rotulo(esc(CHI[k][0]),pos(medio(k),.3),CHI[k][1]===0?6.4:CHI[k][1]===1?4.6:5.1,'chi e'+CHI[k][1],'chi',()=>verRio(k)).lej=k==='sf'||k==='dolores'?95:60}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ver]');if(b){EXPL.cerrar();cerrarC();UI.libre({chi:1},o=>o.capa==='chi');verRio(b.dataset.ver,true)}});
const fuente=k=>`<a href="${F[k][1]}">${esc(F[k][0])}</a>`;
function detalle(t,cuerpo,k,ks){resalta();UI.detalle(t,cuerpo,(ks||[k]).map(fuente).join(' · '))}
const cil=new THREE.CylinderGeometry(1,1,1,20);cil.translate(0,.5,0);
const sitios={};MED.slice().sort((a,b)=>a[2]-b[2]).forEach(m=>(sitios[m[0]]??=[]).push(m));
const cols=Object.values(sitios).map(l=>{const m=new THREE.Mesh(cil,new THREE.MeshBasicMaterial({color:'#e0561b',transparent:true}));m.position.copy(pos(l[0][1]));S.add(m);
 const s={l,m,a:0,act:null};s.r=rotulo('',m.position.clone(),0,'med','med',()=>{const x=s.act;s.sel=true;detalle(x[0],`<p><b>${num(x[3])} mg/L de manganeso</b>, ${fecha(x[2])}</p><p>Midió: ${esc(x[4])}. ${esc(x[6])}</p>`,x[5])});return s});
const altura=v=>Math.max(.5,(Math.log10(v)+1.1)*2.1);
const plantas=AGUA.map(([n,ll,t,k,det])=>{const g=new THREE.Group(),c=new THREE.MeshBasicMaterial({color:'#2f9bd6'}),a=new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,.7,24),c),b=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,.72,24),new THREE.MeshBasicMaterial({color:'#dff3fb'}));g.add(a,b);g.position.copy(pos(ll,.35));S.add(g);
 const o={g,c,det,n};o.r=rotulo('',pos(ll,1),6,'agua','agua',()=>detalle(n,`<p>${esc(t)}</p><p><button data-ex="agua:${det?5:6}">Ver la animación</button></p>`,k));return o});
// accesos a las animaciones y biofactorías
const PL='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 4.500l12.500 7.500L7 19.500z" fill="#FF6B4A" stroke="#1E2A3A" stroke-width="2.200" stroke-linejoin="round"/></svg>';
const abre=x=>()=>{EXPL.abrir(x)};
rotulo(PL+'Qué falló en la mina',pos([-70.300,-33.158],.8),9.6,'exp',null,abre('mina'));
rotulo(PL+'Por qué se cerró la planta',pos([-70.503,-33.352],1.6),9.2,'exp','agua',abre('agua')).lej=70;
const bio=[['Biofactoría La Farfana',[-70.7874,-33.4714]],['Biofactoría Mapocho-Trebal',[-70.8367,-33.5385]]].map(([n,ll])=>{const g=new THREE.Group();[[-.5,0],[.5,0],[0,.75]].forEach(([x,z],i)=>{const a=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.5,20),new THREE.MeshBasicMaterial({color:'#1E2A3A'})),b=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.52,20),new THREE.MeshBasicMaterial({color:['#7BD8B0','#8EC9F5','#FFB627'][i]}));a.position.set(x,.2,z);b.position.set(x,.2,z);g.add(a,b)});g.position.copy(pos(ll));S.add(g);rotulo(PL+n,pos(ll,.7),4.4,'exp','agua',abre('alc:2')).lej=75;return g});
// cultivos: hileras, una por cada 1% de la superficie
const cg=new THREE.BoxGeometry(1.25,.16,.3),cm=new THREE.MeshBasicMaterial({color:'#7fae35'}),tot=RIEGO.reduce((a,r)=>a+r[2],0),cult=new THREE.InstancedMesh(cg,cm,tot);S.add(cult);
{let k=0;const M=new THREE.Matrix4();RIEGO.forEach(([n,ll,p])=>{const [x,z]=xz(...ll),f=Math.ceil(p/3);for(let i=0;i<p;i++){const X=x+((i%3)-1)*1.4,Z=z+((i/3|0)-(f-1)/2)*.48;M.makeTranslation(X,alt(X,Z)+.12,Z);cult.setMatrixAt(k++,M)}
 rotulo(`${esc(n)} <b>${p}%</b>`,pos(ll,.6),4+p/10,'rie','riego',()=>detalle(n+': riego',`<p>Concentra el ${p}% de la superficie de riego potencialmente comprometida, según Colliers. Las seis comunas marcadas suman el 80%.</p><p>Pudahuel, Maipú, Padre Hurtado, Peñaflor, Talagante y El Monte cultivan lechugas, acelgas, apio, tomates, choclos, porotos verdes y papas.</p><p><button data-ex="riego">Ver qué le pasa a cada cultivo</button></p>`,'col'))});cult.frustumCulled=false}
const cuR=[];[['frutilla',5,-3.2,.9],['uva',4,3.4,-1.2],['limon',5,-3.4,-1.3],['nectarin',3,3.2,-1.1],['lechuga',1,-1.7,.9],['acelga',1,2.6,.5],['cebolla',0,2.9,.4],['betarraga',0,-2.8,1.1],['apio',2,2.9,.7],['zanahoria',2,-2.9,.6],['tomate',3,3.1,1.0],['poroto',3,-3.1,.5],['choclo',4,3.3,.9],['nogal',4,-3.4,1.1],['papa',5,3.4,1.2]].forEach(([k,i,dx,dz])=>{const [lo,la]=RIEGO[i][1];const o=rotulo(icoC(k,26)+`<span>${CULT[k][0]}</span>`,pos([lo+dx/92.7,la-dz/110.9],.3),7.1-CG[k]*.2,'cul e'+CG[k],'riego',abre('riego:'+k));o.lej=62;o.k=k;o.m=0;cuR.push(o)});
const grupo=g=>{cuR.forEach(o=>o.on=g<0||CG[o.k]===g);sucio=true};
const secos=x=>cuR.forEach(o=>{const m=margen(o.k,x);if(m!==o.m){o.m=m;o.e.lastElementChild.innerHTML=CULT[o.k][0]+(m?`: <b>${m===1?'al límite':'sin margen'}</b>`:'');o.mide=true}});
// compuertas: marco con una hoja que baja cuando se cierra
const comp=COMP.map(([n,ll,c,uso,tt,fs,ab=uso==='Riego'?ABR:1/0])=>{const g=new THREE.Group(),T_=new THREE.MeshBasicMaterial({color:'#1E2A3A'}),b=(w,hh,d,m,x,y)=>{const e=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),m);e.position.set(x,y,0);g.add(e);return e};
 b(.2,2,.3,T_,-.75,1);b(.2,2,.3,T_,.75,1);b(1.9,.22,.36,T_,0,2);const mh=new THREE.MeshBasicMaterial({color:'#7BD8B0'}),hoja=b(1.3,.95,.14,mh,0,1.35);g.position.copy(pos(ll));S.add(g);
 const o={g,hoja,mh,c,ab,n,y:1.35,cer:null};o.r=rotulo('',pos(ll),uso==='Riego'?6.9:7.3,'com','com',()=>{const z=t>=c&&t<ab;detalle((uso==='Riego'?'Compuerta: ':'Compuerta de ')+n,`<p><span class="et ${z?'e0':'c2'}">${z?'Cerrada':'Abierta'}</span> <span class="et">${uso}</span></p><p>${tt}</p>${ab===ABM?'<p>Se cerró el 19 de diciembre. El 24, el Gobierno autorizó abrirla: ahí los metales llevaban cuatro días bajo la norma de riego. No encontré la hora exacta.</p>':uso==='Riego'?'<p>El Gobierno cerró 19 bocatomas de riego del Mapocho, pero no publicó la lista. El 24 autorizó abrir la de Mallarauco y el 25 en la noche, todas las demás. Por eso muestro esta como cerrada entre el 19 y el 25, sin una confirmación con su nombre. Es la fecha de la autorización: no sé cuándo le llegó el agua. No encontré la hora exacta: el anuncio ya estaba publicado a las 13:16.</p>':''}${z&&ab===1/0?'<p>No hay fecha para reabrirla.</p>':''}<p><button data-ex="${uso==='Riego'?'riego':'agua:5'}">${uso==='Riego'?'Ver los cultivos':'Ver la animación'}</button></p>`,null,fs||['lt21','agro'])});o.r.lej=75;return o});
// napas: superficie esquemática bajo el valle
const nap=new THREE.Group();nap.visible=false;S.add(nap);const gotas=[],flu=[];
{const P=2,nx=Math.floor((W-1)/P)+1,nz=Math.floor((H-1)/P)+1,ok=new Uint8Array(nx*nz),ay=new Float32Array(nx*nz),X=i=>(i*P/(W-1)-.5)*AN,Z=j=>(j*P/(H-1)-.5)*AL,a=(i,j)=>A[Math.min(H-1,j*P)*W+Math.min(W-1,i*P)]*EX;
 const [x0]=xz(-71.12,-33.5),[x1]=xz(-70.50,-33.5),R_=ma.P.filter((_,i)=>i%4===0);
 for(let j=1;j<nz-1;j++)for(let i=1;i<nx-1;i++){const y=a(i,j),x=X(i),z=Z(j);if(x<x0||x>x1||y>900*1.8/1000)continue;const s=Math.max(Math.abs(a(i+1,j)-a(i-1,j)),Math.abs(a(i,j+1)-a(i,j-1)));if(s<.1)ok[j*nx+i]=1}
 // quita manchas sueltas: solo lo conectado con Santiago
 const [sx,sz]=xz(-70.66,-33.46),q=[Math.round((sz/AL+.5)*(H-1)/P)*nx+Math.round((sx/AN+.5)*(W-1)/P)],vis=new Uint8Array(nx*nz);vis[q[0]]=1;while(q.length){const k=q.pop();for(const e of[1,-1,nx,-nx])if(ok[k+e]&&!vis[k+e]){vis[k+e]=1;q.push(k+e)}}
 const v=[],c=[],I=[],id=new Int32Array(nx*nz).fill(-1),c1=C('#C4E3F8'),c2=C('#2f86c4');
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const k=j*nx+i;if(!vis[k])continue;const x=X(i),z=Z(j);let m=1e9;for(const p of R_)m=Math.min(m,Math.hypot(p[0]-x,p[1]-z));
  const lo=T.oeste+(x/AN+.5)*(T.este-T.oeste),f=lim((lo+70.95)/.35),pr=Math.min(5+58*f,8+m*13);id[k]=v.length/3;v.push(x,a(i,j)-.35-pr*.04,z);const q=c1.clone().lerp(c2,lim(pr/60));c.push(q.r,q.g,q.b)}
 for(let j=0;j<nz-1;j++)for(let i=0;i<nx-1;i++){const k=j*nx+i,l=[id[k],id[k+1],id[k+nx],id[k+nx+1]];if(Math.min(...l)<0)continue;I.push(l[0],l[2],l[1],l[1],l[2],l[3])}
 {const N=new Map(),e=new Map();for(let i=0;i<I.length;i+=3)for(const [p,q] of[[I[i],I[i+1]],[I[i+1],I[i+2]],[I[i+2],I[i]]]){const k=Math.min(p,q)+'_'+Math.max(p,q);e.has(k)?e.delete(k):e.set(k,[p,q])}for(const [p,q] of e.values()){(N.get(p)||N.set(p,[]).get(p)).push(q);(N.get(q)||N.set(q,[]).get(q)).push(p)}
  for(let r=0;r<14;r++){const o=[];for(const [p,l] of N){if(l.length<2)continue;let x=0,z=0;for(const q of l){x+=v[q*3];z+=v[q*3+2]}o.push([p,(v[p*3]+x/l.length)/2,(v[p*3+2]+z/l.length)/2])}for(const [p,x,z] of o){v[p*3]=x;v[p*3+2]=z}}}
 // borde hacia abajo, para que se lea como un cuerpo de agua
 const E_=new Map();for(let i=0;i<I.length;i+=3)for(const [p,q] of[[I[i],I[i+1]],[I[i+1],I[i+2]],[I[i+2],I[i]]]){const r=q+'_'+p;E_.has(r)?E_.delete(r):E_.set(p+'_'+q,[p,q])}
 for(const [p,q] of E_.values()){const b=v.length/3;for(const k of[p,q]){v.push(v[k*3],v[k*3+1],v[k*3+2],v[k*3],v[k*3+1]-.7,v[k*3+2]);for(let z=0;z<2;z++)c.push(.12,.32,.5)}I.push(b,b+1,b+2,b+2,b+1,b+3)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setIndex(I);nap.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})));
 const hon=([lo,la])=>{const [x,z]=xz(lo,la),k=Math.round((z/AL+.5)*(H-1)/P)*nx+Math.round((x/AN+.5)*(W-1)/P);return id[k]<0?alt(x,z)-1.2:v[id[k]*3+1]};
 // el agua baja en la parte alta y sube en la baja
 const go=new THREE.SphereGeometry(.2,8,6),mB=new THREE.MeshBasicMaterial({color:'#2f9bd6'}),mS=new THREE.MeshBasicMaterial({color:'#7BD8B0'});
 const lon=p=>T.oeste+(p[0]/AN+.5)*(T.este-T.oeste),pone=(p,s)=>{const la=[lon(p),0],y=alt(p[0],p[1]),i=Math.round((p[0]/AN+.5)*(W-1)/P),j=Math.round((p[1]/AL+.5)*(H-1)/P),k=j*nx+i;if(id[k]<0)return;for(let n=0;n<2;n++){const m=new THREE.Mesh(go,s>0?mB:mS);nap.add(m);gotas.push([m,p[0],p[1],s>0?y:v[id[k]*3+1],s>0?v[id[k]*3+1]:y,n/2+Math.random()*.3])}};
 let u=-9;ma.P.forEach((p,i)=>{if(ma.D[i]-u<1.5)return;u=ma.D[i];const l=lon(p);if(l>-70.78&&l<-70.50)pone(p,1);else if(l<-70.88)pone(p,-1)});
 // pozos
 const po=(ll,n,tt,fs)=>{const p=pos(ll),y=hon(ll),l=p.y-y+.5,m=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,l,10),new THREE.MeshBasicMaterial({color:'#1E2A3A'})),b=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,.3,16),new THREE.MeshBasicMaterial({color:'#FFB627'}));m.position.set(p.x,p.y-l/2,p.z);b.position.set(p.x,p.y+.15,p.z);nap.add(m,b);rotulo(n,pos(ll,.5),9.7,'agua','nap',()=>detalle(n,`<p>${tt}</p><p><button data-ex="napa:5">Ver la animación</button></p>`,null,fs))};
 po([-70.77,-33.51],'Pozos de Maipú','SMAPA abastece su red solo con pozos profundos. Dice que sus controles no muestran cambios por el derrame. El punto es ilustrativo: la ubicación de los pozos no viene en la nota.',['smapa']);
 po([-70.56,-33.415],'Pozos del oriente','Con las plantas del Mapocho detenidas, cerca del 40% del agua del sector oriente viene de pozos. El punto es ilustrativo.',['cnn']);
 po([-70.945,-33.672],'Pozos rurales','El Ministerio de Obras Públicas dice que no ha detectado efectos en los pozos de agua potable rural que revisa. El punto es ilustrativo.',['g5']);
 rotulo(PL+'Qué son las napas',pos([-70.66,-33.47],-.3),9,'exp','nap',abre('napa'));
 rotulo('Aquí el río llena la napa',pos([-70.60,-33.415],.2),7.6,'lug','nap');rotulo('Aquí la napa vuelve al río',pos([-70.97,-33.68],.2),7.6,'lug','nap');}
const verN=x=>{capas.nap=x?1:0;nap.visible=!!x;const m=terr.material;m.transparent=!!x;m.opacity=x?.4:1;m.depthWrite=!x;m.needsUpdate=true;ciu.visible=!!capas.ciu&&!x;cult.visible=otros.visible=!!capas.riego&&!x;rot.forEach(o=>{if(/^(com|riego)$/.test(o.capa))o.nn=x});comp.forEach(o=>o.g.visible=!!capas.com&&!x);document.querySelector('[data-c=nap]')?.setAttribute('aria-pressed',!!x);sucio=true};
// temperatura sobre el mapa durante la proyección
const te=[rotulo('',pos([-70.99,-33.60],2.2),9.4,'tem',null),rotulo('',pos([-70.305,-33.135],2),9.3,'tem',null)];te.forEach(o=>o.on=false);
const cs=[C('#7fae35'),C('#c99a3c'),C('#8f6a48')],suelo=x=>x<CIE?cs[0]:x>=ABR?cs[1]:cs[1].clone().lerp(cs[2],lim((x-CIE)/192));
const vida=VIDA.map(([n,ll,t,k])=>{const m=new THREE.Group();for(const [x,z,s] of[[0,0,1],[.8,.4,.7],[-.7,.5,.8]]){const c=new THREE.Mesh(new THREE.ConeGeometry(.42*s,1.5*s,7),new THREE.MeshBasicMaterial({color:s===1?'#4f8a3a':'#6aa84a'}));c.position.set(x,.75*s,z);m.add(c)}m.position.copy(pos(ll));S.add(m);
 rotulo(esc(n),pos(ll,1.8),5.5,'vida','vida',()=>detalle(n,`<p>${esc(t)}</p>`,k));return m});
// frente del agua verde
const fr=new THREE.Mesh(new THREE.TorusGeometry(1.1,.16,8,32),new THREE.MeshBasicMaterial({color:'#fff'}));fr.rotation.x=Math.PI/2;S.add(fr);
const rf=rotulo('Llegada estimada del agua',new THREE.Vector3(),8.5,'',null);
const tramo=k=>k<=sf.L?[sf,k]:k<=sf.L+ma.L?[ma,k-sf.L]:[mb,k-sf.L-ma.L];
const punto=k=>{const [r,d]=tramo(k);let i=1;while(i<r.n-1&&r.D[i]<d)i++;const [x,z]=r.P[i];return new THREE.Vector3(x,alt(x,z)+.2,z)};
const kDe=v=>v<=HA?v/HA*kA:kA+(v-HA)/(HM-HA)*(kT-kA);
// ---------- estado según la hora ----------
const base=Date.UTC(2026,10,25);
const fmt=(t,o)=>new Date(base+t*36e5).toLocaleString('es-CL',{timeZone:'UTC',...o});
function fecha(t){return fmt(t,{day:'numeric',month:'long'})}
// gráfico de la estación
const VAR=[['pH','',1,3.5,9,5.5,'La línea marca 5,5, el mínimo para riego.'],['Conductividad','µS/cm',2,0,2000,350,'La línea marca 350, el máximo habitual del río.'],['Turbiedad','NTU',3,0,3500,270,'La línea marca 270, el máximo habitual en diciembre.'],['Caudal','m³/s',4,0,30,null,'El Mapocho llevaba cerca de 18 m³/s el 19 de diciembre. El vertido, hasta 0,34.']];
let va=0;$('var').innerHTML=VAR.map((v,i)=>`<button data-i="${i}">${v[0]}<strong></strong></button>`).join('');
const NS='http://www.w3.org/2000/svg';let gw=0;
function trazar(){const v=VAR[va],w=gw=$('gr').clientWidth,H=120,Y=x=>98-(x-v[3])/(v[4]-v[3])*90,X=x=>x/HOY*w;let d='',a=-9;
 DGA.forEach(r=>{const y=r[v[2]];if(y==null)return;d+=(r[0]-a>3?'M':'L')+X(r[0]).toFixed(1)+' '+Y(y).toFixed(1);a=r[0]});
 $('gr').innerHTML=(va<3?`<rect x="0" y="8" width="${X(T0)}" height="90" fill="#FFE9B8"/><text x="6" y="56">Sin sensor</text>`:'')+(v[5]?`<path d="M0 ${Y(v[5])}H${w}" stroke="#c8480f" stroke-dasharray="4 4"/>`:'')+`<path d="${d}" fill="none" stroke="#1E2A3A" stroke-width="1.8"/><path id="gc" stroke="#FF6B4A" stroke-width="3"/><text y="115">25 nov</text><text x="${w}" y="115" text-anchor="end">21 dic</text>`;
 document.querySelectorAll('#var button').forEach((b,i)=>b.setAttribute('aria-pressed',i===va));$('gx').textContent=v[6]}
function grafico(){if(!gw)trazar();const r=fila(DGA,t+.02),ok=r&&t<=HOY&&t-r[0]<2.6;document.querySelectorAll('#var strong').forEach((e,i)=>{const x=ok?r[VAR[i][2]]:null;e.textContent=x==null?'Sin dato':x.toLocaleString('es-CL',{maximumFractionDigits:x<10?2:x<100?1:0})+' '+VAR[i][1]});$('gc').setAttribute('d',`M${Math.min(1,t/HOY)*gw} 4V100`)}
$('var').onclick=e=>{const b=e.target.closest('button');if(b){va=+b.dataset.i;trazar();grafico()}};
const rg=new ResizeObserver(()=>{trazar();grafico()});
const tinta=(ce,do_)=>{for(const k in chicos)for(const r of chicos[k])if(r.est<2)pinta(r,()=>r.est?(ce?OCR:VCA):do_?MNC:LIM)};
const verT=x=>/^riego/.test(x)?'Ver los cultivos':/^rios/.test(x)?'Ver los ríos chicos':/^fut/.test(x)?'Ver la proyección':'Ver la animación';
let cp=false,t=0,ult=-1,hi=-1,sucio=true,sigue=false;
function poner(n){t=Math.max(0,Math.min(FIN,n));if(Math.abs(t-ult)<.02)return;ult=t;sucio=true;
 $('t').value=t;$('t').setAttribute('aria-valuetext',fmt(t,{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}));$('cur').style.left=Math.min(1,t/HOY)*100+'%';
 $('fecha').textContent=fmt(t,{day:'numeric',month:'long'});$('hora').textContent=fmt(t,{hour:'2-digit',minute:'2-digit',hour12:false})+' h';
 pintaRios(t);
 const fu2=t>HOY,di=Math.min(PRON.length-1,Math.floor((t-h('12-22'))/24+.001));te.forEach((o,j)=>{const x=fu2&&di>=0?`${j?'Mina':'Valle'}: ${PRON[di][j?4:1]}°`:'';o.on=!!x;if(x&&o.txt!==x){o.txt=x;o.e.textContent=x;o.mide=true}});
 UI.tiempo(t);
 cols.forEach(s=>{const a=s.l.filter(m=>m[2]<=t+.02).pop();if(a!==s.act){s.act=a;if(a){s.r.e.innerHTML=`${esc(a[0])} <b>${num(a[3])}</b>`;s.r.mide=true}}s.r.on=!!a;if(a){const re=t-a[2]<72;s.r.pr=re?9.5:6.5;s.m.material.opacity=re?1:.45;s.r.e.style.opacity=re?1:.75}});
 grafico();
 const off=t>=h('12-1',12),ce=t>=CIE&&t<ABR;
 plantas.forEach(o=>{const x=o.det&&off;o.c.color.set(x?'#b3261e':'#2f9bd6');const s=x?`${o.n}: detenidas`:o.n;if(o.r.txt!==s){o.r.txt=s;o.r.e.textContent=s;o.r.mide=true}});
 cm.color.copy(suelo(t));secos(t);canales.forEach(r=>pinta(r,()=>ce&&!(t>=ABM&&r.nom==='Canal Mallarauco')?OCR:VCA));tinta(ce,t>=h('11-27',22));
 comp.forEach(o=>{const z=t>=o.c&&t<o.ab;if(z!==o.cer){o.cer=z;o.mh.color.set(z?'#FF6B4A':'#7BD8B0');o.r.e.innerHTML=`${esc(o.n)}: <b>${z?'cerrada':'abierta'}</b>`;o.r.e.classList.toggle('ce',z);o.r.mide=true}});
 if(cp)lados();
 const e=otra&&t>=otra?otra:t>=INI?INI:t<h('11-27',22)&&t>=h('11-25',3,40)?h('11-25',3,40):-1,v=t-e;fr.visible=e>=0&&v<=HM;rf.on=fr.visible;if(cp)fr.visible=rf.on=false;if(fr.visible){fr.position.copy(punto(kDe(v)));rf.p.copy(fr.position)}
}
// ---------- cámara ----------
const VISTAS={todo:['Mapa completo',[-70.93,-33.49],[-8,101,122]],mina:['La mina',[-70.325,-33.205],[-15,20,25]],chicos:['Ríos chicos',[-70.40,-33.30],[-20,31,38]],plantas:['Agua potable',[-70.45,-33.365],[-7,10,15]],ciudad:['Santiago',[-70.62,-33.425],[-9,17,25]],riego:['Riego',[-70.93,-33.612],[-6,28,24]],comp:['Compuertas',[-70.845,-33.545],[-4,16,17]],napas:['Napas',[-70.79,-33.52],[-10,34,44]],mar:['El mar',[-71.54,-33.67],[17,20,26]]};
let vuelo=null;
// en un teléfono vertical el mapa completo se acerca a la cuenca, de la mina al valle de riego
const DEPIE=['Mapa completo',[-70.66,-33.42],[-5,84,71]];
function ir(k,seg=1.6,otra){const v=otra||(k==='todo'&&cam.aspect<.9?DEPIE:VISTAS[k]),a=pos(v[1]);let [dx,dy,dz]=v[2];const f=cam.aspect<1?1.45:1;const b=a.clone().add(new THREE.Vector3(dx*f,dy*f,dz*f));sigue=false;
 if(quieto||!seg){vuelo=null;ctl.target.copy(a);cam.position.copy(b);ctl.update();sucio=true;return}
 vuelo={a0:ctl.target.clone(),b0:cam.position.clone(),a,b,s:performance.now(),d:seg*1000}}
for(const i of['rot','cmp','mt','lg','m2'])$(i).addEventListener('pointerdown',e=>e.stopPropagation());
function seguir(){poner(INI);const p=fr.position;ir('mina',0);ctl.target.copy(p);cam.position.set(p.x+9,p.y+15,p.z+19);sigue=true;if(!anda)tocar()}
ctl.addEventListener('start',()=>{vuelo=null;UI.suelta()});ctl.addEventListener('change',()=>{sucio=true});
let filtro=null;
function muestra(o,f){Object.assign(capas,{com:0,med:0,agua:0,riego:0,vida:0,ciu:1,chi:0,nap:0},o);filtro=f||null;plantas.forEach(o=>o.g.visible=!!capas.agua);canales.forEach(r=>r.m.visible=!!(capas.riego||capas.com||capas.chi));bio.forEach(g=>g.visible=!!capas.agua);vida.forEach(o=>o.visible=!!capas.vida);comp.forEach(o=>o.g.visible=!!capas.com);if(!capas.chi)resalta();verN(capas.nap);sucio=true}
let relieve=null,foto=null;
function satelite(x){relieve??=terr.material.map;const pone=()=>{terr.material.map=x?foto:relieve;terr.material.needsUpdate=true;sucio=true};if(!x||foto)return pone();
 const s=document.createElement('script');s.src='satelite.js';s.onload=()=>{foto=new THREE.TextureLoader().load(window.SATELITE,()=>{foto.anisotropy=8;if(UI.tipo()==='satelite')pone()})};document.head.append(s)}
// ---------- proyección ----------
function escen(x){otra=x;ult=-1;poner(t)}
// ---------- tiempo ----------
let anda=false,espera=0;
// ---------- comparar dos momentos ----------
let cx=.5,tA=0;
const chip=(e,x)=>{const r=fila(DGA,x+.02);e.innerHTML=`<strong>${fmt(x,{day:'numeric',month:'short'})}, ${fmt(x,{hour:'2-digit',minute:'2-digit',hour12:false})}</strong>${r&&r[1]!=null?`pH ${num(r[1])} · ${num(Math.round(r[2]))} µS/cm`:'Sin pH ni conductividad'}`};
function lados(){chip($('ca'),tA);chip($('cb'),t)}
function linea(x){cx=Math.min(.95,Math.max(.05,x));$('div').style.left=cx*100+'%';$('div').setAttribute('aria-valuenow',Math.round(cx*100));$('ca').style.right=(1-cx)*100+'%';$('ca').style.marginRight='30px';$('cb').style.left=cx*100+'%';$('cb').style.marginLeft='30px';sucio=true}
function antes(x){tA=x;$('ta').value=x;pintaRios(x,'g2');lados();sucio=true}
function comparar(i){if(anda)tocar();sigue=false;const p=PARES[i],nuevo=!cp;cp=true;$('cmp').hidden=false;$('app').classList.add('cmpa');ult=-1;poner(p[2]);antes(p[1]);linea(cx);
 document.querySelectorAll('#cz button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));if(nuevo)ir('ciudad',1.4,[0,[-70.55,-33.395],[-6,17,24]])}
function cerrarC(){if(!cp)return;cp=false;$('cmp').hidden=true;$('app').classList.remove('cmpa');for(const r of[sf,ma,mb]){r.m.visible=true;r.m2.visible=false}ult=-1;poner(t)}
$('cz').innerHTML=PARES.map((p,i)=>`<button data-i="${i}">${p[0]}</button>`).join('');$('cz').onclick=e=>{const i=e.target.dataset.i;if(i)comparar(+i)};
$('ta').oninput=e=>{antes(+e.target.value);document.querySelectorAll('#cz button').forEach(b=>b.setAttribute('aria-pressed',false))};$('cx').onclick=cerrarC;
$('div').onpointerdown=e=>{e.currentTarget.setPointerCapture(e.pointerId)};
$('div').onpointermove=e=>{if(e.currentTarget.hasPointerCapture(e.pointerId)){const b=box.getBoundingClientRect();linea((e.clientX-b.left)/b.width)}};
$('div').onkeydown=e=>{const k={ArrowLeft:-.03,ArrowRight:.03}[e.key];if(k){e.preventDefault();linea(cx+k)}};
// ---------- busca tu comuna ----------
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z]+/g,'-');
let borde=null;
function llega(c){const p=c.mapo>=1?[ma,sf.L]:c.maipo>0?[mb,sf.L+ma.L]:null;if(!p)return null;const [r,b]=p;let m=1e9,i0=0;const B=c.b[0].map(q=>xz(...q));
 const den=(x,z)=>{let o=false;for(let i=0,j=B.length-1;i<B.length;j=i++){const [a,d]=B[i],[e,f]=B[j];if((d>z)!==(f>z)&&x<(e-a)*(z-d)/(f-d)+a)o=!o}return o};
 for(let i=0;i<r.n;i++){const [x,z]=r.P[i];if(den(x,z)){i0=i;m=0;break}}
 if(m)for(let i=0;i<r.n;i++){const [x,z]=r.P[i];for(const q of B){const e=Math.hypot(q[0]-x,q[1]-z);if(e<m){m=e;i0=i}}}
 return INI+viaje(b+r.D[i0])}
function ficha(n){const c=COMUNAS.find(x=>x.n===n);if(borde){S.remove(borde);borde.geometry.dispose();borde=null}if(!c){$('fic').hidden=true;sucio=true;return}
 cerrarC();if(anda)tocar();
 const B=c.b[0],P=[];for(let i=1;i<B.length;i++){const a=B[i-1],b=B[i],k=Math.max(1,Math.ceil(Math.hypot((b[0]-a[0])*92.8,(b[1]-a[1])*110.9)/.35));for(let j=0;j<k;j++)P.push([a[0]+(b[0]-a[0])*j/k,a[1]+(b[1]-a[1])*j/k])}P.push(B[0]);
 const v=[];P.forEach(q=>{const [x,z]=xz(...q),y=alt(x,z)-.05;v.push(x,y,z,x,y+1,z)});const I=[];for(let i=0;i<P.length-1;i++){const k=i*2;I.push(k,k+1,k+2,k+1,k+3,k+2)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(I);borde=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:'#ffe08a',side:THREE.DoubleSide,transparent:true,opacity:.75,depthWrite:false}));borde.renderOrder=3;S.add(borde);
 const xs=B.map(q=>xz(...q)),w=Math.max(...xs.map(q=>q[0]))-Math.min(...xs.map(q=>q[0])),d=Math.max(...xs.map(q=>q[1]))-Math.min(...xs.map(q=>q[1])),z=Math.min(95,Math.max(9,Math.max(w,d)*1.25));
 {const p=borde.geometry.attributes.position;for(let i=1;i<p.count;i+=2)p.setY(i,p.getY(i-1)+.05+Math.max(.18,z*.018))}
 const lo=B.map(q=>q[0]),la=B.map(q=>q[1]),mid=[(Math.min(...lo)+Math.max(...lo))/2,(Math.min(...la)+Math.max(...la))/2];
 ir('x',1.6,[0,mid,[-z*.25,z*.8,z*.95]]);
 const agua=ORIENTE.includes(n)?['Antes venía principalmente del Mapocho y del estero Arrayán. Con 6 de 8 plantas detenidas, hoy llega cerca de 60% del Maipo y 40% de pozos. Aguas Andinas y la autoridad de Salud dicen que se puede tomar.','cnn']
  :n==='Maipú'?['La red de SMAPA usa solo pozos profundos. La empresa dice que la contaminación del Mapocho no la afecta. No encontré un detalle de qué sectores atiende otra empresa.','smapa']
  :['No encontré información pública de qué fuente llega a esta comuna en particular. Para toda la región, el Maipo aporta más del 80% del agua potable, según el CR2. La autoridad de Salud declaró segura el agua de la red.','cr2'];
 const L=llega(c),cruza=c.mapo>=1?`El Mapocho cruza o bordea la comuna por unos ${num(Math.max(1,Math.round(c.mapo)))} km.`:c.maipo>0?`El Maipo cruza o bordea la comuna por unos ${num(Math.round(c.maipo))} km, ya con el agua del Mapocho.`:'El Mapocho no pasa por esta comuna.';
 const lleg=!L?'':n==='Lo Barnechea'?' La estación de la DGA detectó aquí el vertido verde el 19 de diciembre a las 7:44.':` El vertido verde habría llegado hacia las ${new Date(base+L*36e5).getUTCHours()} h del ${fecha(L)}. Es una estimación y puede variar en varias horas.`;
 const rg2=RIEGO.find(r=>r[0]===n),can=[...new Set([...c.can,...(MERCEDES.includes(n)?['Canal Las Mercedes']:[])])];
 const rie=(rg2?`Concentra el ${rg2[2]}% de la superficie de riego potencialmente comprometida, según Colliers. `:'')+(can.length?`Hay riego vinculado al ${can.join(' y al ')}. `:'')+(rg2||can.length?'El Gobierno cerró 19 bocatomas del Mapocho el 19 de diciembre. El 25 en la noche autorizó abrirlas todas.':'No encontré información pública sobre riego con agua del Mapocho aquí.');
 const [px,pz]=xz(...c.c),ce=MED.filter(m=>m[0]!=='Salida de la planta').map(m=>[Math.hypot(xz(...m[1])[0]-px,xz(...m[1])[1]-pz),m]).sort((a,b)=>a[0]-b[0]||b[1][2]-a[1][2])[0],m=ce[1];
 const f=$('fic');f.hidden=false;f.innerHTML=`<h2>${esc(n)}</h2><h3>Agua de la llave</h3><p>${agua[0]}</p><p class="f">${fuente(agua[1])}</p><h3>El río</h3><p>${cruza}${lleg}</p><h3>Riego</h3><p>${rie}</p>${rg2||can.length?'<p><button data-ex="riego">Ver los cultivos</button></p>':''}${rg2||can.length?`<p class="f">${fuente(rg2?'col':'lib')}</p>`:''}<h3>Medición de manganeso más cercana</h3><p><b>${num(m[3])} mg/L</b> en ${esc(m[0])}, a unos ${num(Math.max(1,Math.round(ce[0])))} km del centro de la comuna. ${fecha(m[2]).replace(/^./,x=>x.toUpperCase())}, ${esc(m[4])}.</p><p class="f">Es agua del río, no de la llave.</p><h3>Qué recomienda la autoridad</h3><p>Evitar el contacto con el río y los canales, no dejar que las mascotas beban ahí y lavar bien frutas y verduras.</p><p class="f">${fuente('sal')} · ${fuente('lib')}</p>`;
 sucio=true}
// ---------- quién dice qué ----------
$('qk').innerHTML=Object.values(ACT).map(([n,c])=>`<span><i style="background:${c}"></i>${n}</span>`).join('');
$('ql').innerHTML=COMPARA.map(([t,a,b,c])=>`<div class="cmp"><h3>${t}</h3>${[a,b].map(x=>`<p><span class="f">${x[0]}</span><strong>${x[1]}</strong>${x[2]} <span class="f">${fuente(x[3])}</span></p>`).join('')}<p class="con">${c}</p></div>`).join('');
function dibQ(){const w=$('qg').clientWidth;if(!w)return;const a=h('11-30',18),b=h('12-17',12),L=44,X=x=>L+(x-a)/(b-a)*(w-L-14),Y=v=>300-(Math.log10(v)+1)/2.75*285;
 const lin=(v,n)=>`<path d="M${L} ${Y(v)}H${w}" stroke="#c8480f" stroke-dasharray="4 4"/><text class="m" x="${L+4}" y="${Y(v)-5}">${n}</text>`;
 $('qg').innerHTML=[.1,1,10].map(v=>`<path d="M${L} ${Y(v)}H${w}" stroke="#1E2A3A" opacity=".25"/><text class="m" x="${L-8}" y="${Y(v)+4}" text-anchor="end">${num(v)}</text>`).join('')+lin(.2,'Límite de riego: 0,2')+lin(.6,w<560?'Para captar: 0,6':'Para volver a captar: menos de 0,6')
 +`<rect x="${X(h('12-8'))}" y="${Y(2.8)}" width="${X(h('12-16',18))-X(h('12-8'))}" height="${Y(1.2)-Y(2.8)}" rx="4" fill="${ACT.emp[1]}" opacity=".45"/><text x="${X(h('12-8'))+6}" y="${(Y(2.8)+Y(1.2))/2+5}">${w<560?'1,2 a 2,8':'Puente Ñilhue: 1,2 a 2,8'}</text>`
 +DICE.map(([k,x,v,l],i)=>{const r=i===3,iz=x>h('12-12')||i===1||(w<560&&i===2);return `<g role="button" tabindex="0" data-i="${i}" aria-label="${ACT[k][0]}, ${l}: ${num(v)} mg/L, ${fecha(x)}"><circle cx="${X(x)}" cy="${Y(v)}" r="22" fill="#0000"/><circle cx="${X(x)}" cy="${Y(v)}" r="7" fill="${ACT[k][1]}" stroke="#1E2A3A" stroke-width="2"/><text x="${X(x)+(iz?-12:12)}" y="${Y(v)+(r?16:i===2?-7:4)}" text-anchor="${iz?'end':'start'}">${w<560?'':l+' '}<tspan font-weight="800">${num(v)}</tspan></text></g>`}).join('')
 +['12-1','12-4','12-8','12-12','12-16'].map(d=>`<text class="m" x="${X(h(d,12))}" y="324" text-anchor="middle">${+d.slice(3)} dic</text>`).join('')}
const rq=new ResizeObserver(dibQ);rq.observe($('qg'));
$('qc').onclick=()=>$('qd').close();
const verQ=e=>{const g=e.target.closest('g[data-i]');if(!g)return;const x=DICE[g.dataset.i];$('qd').close();UI.salta(x[1],x[3]==='Parque de la Familia'?'ciudad':'plantas')};
$('qg').onclick=verQ;$('qg').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();verQ(e)}};
function tocar(){if(!anda&&t>=HOY)poner(0);anda=!anda;$('play').textContent=anda?'Pausa':'Reproducir';$('play').setAttribute('aria-label',anda?'Pausar':'Reproducir')}
$('play').onclick=()=>{UI.alto();tocar()};
$('t').oninput=e=>{UI.alto();if(anda)tocar();poner(+e.target.value)};
addEventListener('keydown',e=>{if(EXPL.abierto()||/INPUT|BUTTON|A|SELECT/.test(e.target.tagName))return;if(e.key===' '){e.preventDefault();if(!$('tie').hidden)$('play').click()}});
$('dias').innerHTML=[['11-25','25 nov'],['12-1','1 dic'],['12-5','5 dic',1],['12-10','10 dic',1],['12-14','14 dic'],['12-19','19 dic'],['12-21','21 dic']].map(([d,n,x],i,l)=>`<span class="${x?'x':''}" style="left:${i===l.length-1?100:h(d)/HOY*100}%">${n}</span>`).join('');
{const c=$('pc').getContext('2d');for(let i=0;i<648;i++){c.fillStyle='#'+tono(i,kA).getHexString();c.fillRect(i,0,1,1)}}
$('fue').onclick=()=>{$('dlg').showModal()};$('cer').onclick=()=>$('dlg').close();
$('lf').innerHTML=Object.keys(F).map(k=>`<li>${fuente(k)}</li>`).join('');
// ---------- dibujo ----------
const v3=new THREE.Vector3();let dcam=100;
function rotulos(){const w=box.clientWidth,H2=box.clientHeight,oc=[],bo=box.getBoundingClientRect();
 let nr=0,nl=0;for(const i of['ca','cb','cp','mb','cc','lg','tb','hoja','cab','fue']){if(!$(i))continue;if(i==='cab'&&!UI.movil())continue;if(/tb|hoja|cab|fue/.test(i)&&!UI.movil())continue;const b=(i==='cab'?$('cab').querySelector('h1'):$(i)).getBoundingClientRect();if(b.height)oc.push([b.left-bo.left,b.top-bo.top,b.right-bo.left,b.bottom-bo.top])}
 const leer=rot.filter(o=>o.mide);leer.forEach(o=>o.e.style.display='');leer.forEach(o=>{o.w=o.e.offsetWidth;o.h=o.e.offsetHeight;o.mide=false});
 rot.slice().sort((a,b)=>b.pr-a.pr).forEach(o=>{const lu=/ lug/.test(o.e.className);let ok=o.on&&(!filtro||filtro(o))&&(UI.todas()||(lu?nl<4:nr<6))&&(!o.capa||capas[o.capa])&&!o.nn&&!(o.lej&&dcam>o.lej)&&!(cp&&/med|agua/.test(o.capa));if(ok){v3.copy(o.p).project(cam);const ax=(v3.x+1)/2*w,x=lu||ax<0||ax>w?ax-o.w/2:Math.max(6,Math.min(w-o.w-6,ax-o.w/2)),y=(1-v3.y)/2*H2-o.h-4;
  ok=v3.z<1&&x>4&&x+o.w<w-4&&y>4&&!oc.some(b=>x<b[2]+3&&x+o.w>b[0]-3&&y<b[3]+2&&y+o.h>b[1]-2);
  if(ok){lu?nl++:nr++;oc.push([x,y,x+o.w,y+o.h]);o.e.style.transform=`translate(${x|0}px,${y|0}px)`}}o.e.style.display=ok?'':'none'})}
// el centro del mapa sube cuando el panel tapa la parte de abajo
let tap=0,tapM=0;const vista=()=>{const w=box.clientWidth,g=box.clientHeight;tap>1?cam.setViewOffset(w,g,0,tap/2,w,g):cam.clearViewOffset()};
function tapa(px){tapM=px;sucio=true}
function medir(){const w=box.clientWidth,g=box.clientHeight;if(!w||!g)return;R.setSize(w,g);cam.aspect=w/g;cam.updateProjectionMatrix();vista();sucio=true}
const ro=new ResizeObserver(medir);ro.observe(box);medir();
document.fonts?.ready.then(()=>{rot.forEach(o=>o.mide=true);sucio=true});
function cuadro(dt,ahora){
 if(anda){if(espera>0)espera-=dt;else{const pr=HITOS.find(x=>x[0]>t+.02),n=t+dt*(sigue?3.2:t>=h('12-19')?5:22);if(pr&&n>=pr[0]&&!sigue){poner(pr[0]);espera=quieto?4:1.6}else poner(n);if(t>=HOY){poner(HOY);tocar();sigue=false}}}
 if(sigue&&fr.visible){const d=fr.position.clone().sub(ctl.target).multiplyScalar(Math.min(1,dt*4));ctl.target.add(d);cam.position.add(d)}
 if(vuelo){let f=Math.min(1,(ahora-vuelo.s)/vuelo.d);f=f*f*(3-2*f);ctl.target.lerpVectors(vuelo.a0,vuelo.a,f);cam.position.lerpVectors(vuelo.b0,vuelo.b,f);if(f>=1)vuelo=null;sucio=true}
 if(Math.abs(tap-tapM)>.5){tap+=(tapM-tap)*(quieto?1:Math.min(1,dt*9));vista();sucio=true}
 ctl.update();const dist=dcam=cam.position.distanceTo(ctl.target);edi.visible=dist<80;calles[0].visible=dist<55;calles[1].visible=dist<95;uni.pd.value=Math.max(.5,dist*.017);uni.an.value=Math.min(.62,Math.max(.1,dist*.0042));
 let crece=false;const es=Math.min(1,Math.max(.22,dist/120));cols.forEach(s=>{const o=s.act&&capas.med?altura(s.act[3])*es*1.5:0;s.a+=(o-s.a)*(quieto?1:Math.min(1,dt*5));if(Math.abs(o-s.a)>.01)crece=true;s.m.visible=s.a>.02&&!cp;const r=.95*es;s.m.scale.set(r,Math.max(.01,s.a),r);s.r.p.y=s.m.position.y+s.a+.1});
 const ee=Math.min(1,Math.max(.3,dist/110));plantas.forEach(o=>o.g.scale.setScalar(ee));vida.forEach(o=>o.scale.setScalar(ee*1.2));fr.scale.setScalar(ee*1.2);
 const ec=Math.min(1.5,Math.max(.12,dist/78));comp.forEach(o=>{o.g.scale.setScalar(ec);o.r.p.y=o.g.position.y+2.15*ec;const y=o.cer?.5:1.4;if(Math.abs(y-o.y)>.01){o.y+=(y-o.y)*(quieto?1:Math.min(1,dt*2.5));o.hoja.position.y=o.y;sucio=true}});
 if(capas.nap&&!quieto){gotas.forEach(q=>{q[5]=(q[5]+dt*.35)%1;q[0].position.set(q[1],q[3]+(q[4]-q[3])*q[5],q[2])})}
 if(!quieto){uni.tm.value+=dt*.5;sucio=true}
 if(sucio||crece){if(cp){const w=box.clientWidth,g=box.clientHeight,k=Math.round(w*cx);R.setScissorTest(true);for(const izq of[true,false]){for(const r of[sf,ma,mb]){r.m.visible=!izq;r.m2.visible=izq}const x=izq?tA:t,ce=x>=CIE;cm.color.copy(suelo(x));canales.forEach(r=>pinta(r,()=>ce?OCR:VCA));tinta(ce,x>=h('11-27',22));plantas.forEach(o=>o.c.color.set(o.det&&x>=h('12-1',12)?'#b3261e':'#2f9bd6'));izq?R.setScissor(0,0,k,g):R.setScissor(k,0,w-k,g);R.render(S,cam)}R.setScissorTest(false)}else R.render(S,cam);rotulos();sucio=false}}
let pre=performance.now(),vive=true;function bucle(n){if(!vive)return;const dt=Math.min(.1,(n-pre)/1000);pre=n;if(!document.hidden&&!EXPL.abierto()&&!box.classList.contains('plano'))cuadro(dt,n);requestAnimationFrame(bucle)}
rg.observe($('gr'));
window.SIM={tapa,verN,verRio,resalta,ficha,comparar,cerrarC,seguir,poner,irA:ir,ir:k=>ir(k,0),cuadro,muestra,grupo,escen,llega,satelite,xz,AN,AL,num,fuente,esc,slug,quieto,quita(){ficha('')},medir,para(){sigue=false;vuelo=null;if(anda)tocar()},redibuja(){sucio=true;medir()},arranca(){pre=performance.now();requestAnimationFrame(bucle)},
 fichas:()=>COMUNAS.map(c=>{ficha(c.n);return $('fic').innerText}),parar(){vive=false},info:()=>({t,anda,cp,vis:rot.filter(o=>o.e.style.display!=='none'&&o.on).map(o=>o.e.textContent)})};
}
