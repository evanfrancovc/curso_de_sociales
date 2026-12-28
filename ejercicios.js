// Arma los ejercicios con los departamentos y los temas. No toca la pantalla.
const NIVELES=["5.º de primaria","6.º de primaria","1.º de secundaria","2.º de secundaria"];
const REPASO=new Map(PREGUNTAS_D.map(q=>[q.k,q]));

// Azar con semilla: el mismo número da siempre la misma hoja.
function azar(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function revolver(l,r){const a=l.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
// La respuesta correcta y dos falsas, mezcladas.
const preparar=(q,r)=>Object.assign({},q,{ops:revolver([q.a,...revolver(q.otras,r).slice(0,2)],r)});
const deTema=([t,a,otras,exp])=>({t,a,otras,exp});

// "vista" (opcional) dice qué preguntas ya salieron: las nuevas van primero.
function tandaDeptos(n,semilla,vista){
 const r=azar(semilla),l=revolver(PREGUNTAS_D,r);
 return(vista?[...l.filter(q=>!vista(q.k)),...l.filter(q=>vista(q.k))]:l).slice(0,n).map(q=>preparar(q,r));
}
function tandaTema(nivel,i,semilla){const r=azar(semilla);return revolver(LECCIONES[nivel][i].q.map(deTema),r).map(q=>preparar(q,r))}
function tandaRepaso(claves,semilla){const r=azar(semilla);return revolver(claves,r).map(k=>preparar(REPASO.get(k),r))}
// 8 preguntas de los temas del plan, repartidas entre las lecciones, y 2 de departamentos.
function tandaMezclada(nivel,semilla){
 const r=azar(semilla),temas=revolver(LECCIONES[nivel].filter(l=>!l.extra),r).map(l=>revolver(l.q,r));
 const ocho=Array.from({length:8},(_,i)=>deTema(temas[i%temas.length][Math.floor(i/temas.length)]));
 return revolver([...ocho,...revolver(PREGUNTAS_D,r).slice(0,2)],r).map(q=>preparar(q,r));
}
