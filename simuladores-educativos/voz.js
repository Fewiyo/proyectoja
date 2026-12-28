/* Voz de los simuladores: reproduce audios grabados de <simulador>/voz/, que se listan en su lista.js.
   Si falta un audio o no carga, lee la frase con la voz del navegador.
   VozJa.di(texto, idioma, velocidad): texto puede ser una frase o una lista de frases que van seguidas.
   VozJa.habla: true mientras suena un audio grabado. */
window.VozJa=(()=>{
  const clave=t=>t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const L={};for(const k in window.VOCES||{})L[clave(k)]=VOCES[k];
  const A=new Audio(),listos={};let turno=0,suelto=false,espera=0;
  A.preload='auto';
  /* iPhone y iPad solo dejan sonar un audio que partió con un toque */
  addEventListener('pointerup',()=>{if(suelto||V.habla)return;suelto=true;A.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';A.play().catch(()=>{})},{once:true,capture:true});
  function navegador(t,l,v){try{const s=window.speechSynthesis;if(!s)return;const u=new SpeechSynthesisUtterance(t),Q=s.getVoices();u.lang=l=='es'?'es-CL':'en-GB';u.rate=v;
    const q=Q.find(o=>o.lang.replace('_','-')==u.lang)||Q.find(o=>l=='es'&&/^es[-_](MX|US|419)/.test(o.lang))||Q.find(o=>o.lang.startsWith(l));if(q)u.voice=q;s.speak(u)}catch(e){}}
  /* una frase completa o, si no está grabada entera, sus oraciones una por una */
  function archivos(t){const u=L[clave(t)];if(u)return[u];const o=t.match(/[^.!?…]+[.!?…]*/g)||[],r=[];
    for(let i=0;i<o.length;){let j=o.length,f;for(;j>i;j--)if(f=L[clave(o.slice(i,j).join(''))])break;if(!f){if(!clave(o[i])){i++;continue}return null}r.push(f);i=j}
    return r.length?r:null}
  const ruta=f=>'voz/'+f+'.mp3',carga=f=>{if(!listos[f]){const a=listos[f]=new Audio();a.preload='auto';a.src=ruta(f)}};
  const V={habla:false,calla(){turno++;clearTimeout(espera);A.pause();V.habla=false;try{window.speechSynthesis?.cancel()}catch(e){}},
    di(t,l='es',v=.85){V.calla();const p=Array.isArray(t)?t:[t],R=[];if(!clave(p.join(' ')))return;const yo=turno;
      const falla=()=>{if(yo!=turno)return;V.habla=false;turno++;navegador(p.join(' '),l,v)};
      for(const x of p){const f=archivos(x);if(!f)return falla();R.push(...f)}
      R.slice(1).forEach(carga);V.habla=true;let i=0;
      const sigue=()=>{if(yo!=turno)return;if(i>=R.length){V.habla=false;return}A.onended=()=>{espera=setTimeout(sigue,i<R.length?160:0)};A.onerror=falla;clearTimeout(espera);espera=setTimeout(falla,5000);A.onplaying=()=>clearTimeout(espera);A.src=ruta(R[i++]);A.play().catch(e=>{if(e.name!='AbortError')falla()})};
      sigue()}};
  return V})();
