// Datos de los 9 departamentos y las preguntas que salen de ellos.
// Superficie: INE. Población: resultados finales del Censo 2024. Los vecinos se comprobaron con el mapa.
// "lugares": [nombre, dato]. Cada lugar debe estar en un solo departamento (o casi todo en él).
const REGIONES={altiplano:"Altiplano",valles:"Valles",llanos:"Llanos"};
const DEPTOS={
 lapaz:{n:"La Paz",cap:"La Paz",region:"altiplano",km:133985,hab:3030917,prov:20,x:88,y:285,
  fecha:"16 de julio",hecho:"Recuerda la revolución del 16 de julio de 1809.",
  vecinos:["pando","beni","cochabamba","oruro"],paises:["Perú","Chile"],
  relieve:"Tiene altiplano y nevados, pero también Yungas (valles húmedos y calientes) y selva en el norte.",
  economia:"Servicios y comercio, oro, café, coca y papa.",
  lugares:[["Tiwanaku","Fue el centro de una gran cultura antigua. Es Patrimonio Mundial."],["la parte boliviana del lago Titicaca","Es un lago muy alto, a unos 3.800 metros, compartido con Perú."],["el Parque Nacional Madidi","Va desde los nevados hasta la selva."]]},
 oruro:{n:"Oruro",cap:"Oruro",region:"altiplano",km:53588,hab:571471,prov:16,x:102,y:464,
  fecha:"10 de febrero",hecho:"Recuerda la rebelión del 10 de febrero de 1781.",
  vecinos:["lapaz","cochabamba","potosi"],paises:["Chile"],
  relieve:"Casi todo es altiplano, con montañas y salares.",
  economia:"Minería, comercio, quinua y cría de llamas.",
  lugares:[["el nevado Sajama","Con 6.542 metros, es la montaña más alta de Bolivia."],["el lago Poopó","Recibe agua del río Desaguadero y se seca en algunas épocas."]]},
 potosi:{n:"Potosí",cap:"Potosí",region:"altiplano",km:118218,hab:861292,prov:16,x:140,y:565,
  fecha:"10 de noviembre",hecho:"Recuerda la revolución del 10 de noviembre de 1810.",
  vecinos:["oruro","cochabamba","chuquisaca","tarija"],paises:["Chile","Argentina"],
  relieve:"Tiene altiplano, montañas y salares. Hacia el este baja a valles.",
  economia:"Minería de zinc y plata, quinua y turismo.",
  lugares:[["el salar de Uyuni","Es una enorme llanura de sal, de más de 9.000 km²."],["el Cerro Rico","De allí salió muchísima plata durante la colonia."],["la Casa Nacional de Moneda","Allí se fabricaban monedas de plata. Hoy es un museo."]]},
 cochabamba:{n:"Cochabamba",cap:"Cochabamba",region:"valles",km:55631,hab:2016357,prov:16,x:204,y:392,
  fecha:"14 de septiembre",hecho:"Recuerda la revolución del 14 de septiembre de 1810.",
  vecinos:["lapaz","beni","santacruz","chuquisaca","potosi","oruro"],paises:[],
  relieve:"Tiene valles templados, montañas y una zona tropical, el Chapare.",
  economia:"Agricultura de los valles, frutas del trópico, industria y comercio.",
  lugares:[["Incallajta","Son los restos de una gran construcción inca."],["la zona tropical del Chapare","Es una zona húmeda y calurosa donde crecen muchas frutas."]]},
 chuquisaca:{n:"Chuquisaca",cap:"Sucre",region:"valles",km:51524,hab:606027,prov:10,x:262,y:540,
  fecha:"25 de mayo",hecho:"Recuerda la revolución del 25 de mayo de 1809.",
  vecinos:["cochabamba","santacruz","tarija","potosi"],paises:["Paraguay"],
  relieve:"Tiene montañas y valles. En el este está el Chaco, llano y seco.",
  economia:"Cemento, hidrocarburos (gas y petróleo) y agricultura.",
  lugares:[["la Casa de la Libertad","Allí se firmó el Acta de Independencia, el 6 de agosto de 1825."],["Cal Orck'o","Es una pared de roca con miles de huellas de dinosaurios."]]},
 tarija:{n:"Tarija",cap:"Tarija",region:"valles",km:37623,hab:534210,prov:6,x:288,y:622,
  fecha:"15 de abril",hecho:"Recuerda la batalla de La Tablada, del 15 de abril de 1817.",
  vecinos:["potosi","chuquisaca"],paises:["Argentina","Paraguay"],
  relieve:"Tiene montañas al oeste, valles en el centro y el Chaco al este.",
  economia:"Gas natural, uvas, vino y singani.",
  lugares:[["la Reserva de Tariquía","Protege un bosque húmedo de montaña."],["el Valle de la Concepción","Es conocido por sus viñedos (campos de uvas)."]]},
 santacruz:{n:"Santa Cruz",cap:"Santa Cruz de la Sierra",region:"llanos",km:370621,hab:3122605,prov:15,x:410,y:400,
  fecha:"24 de septiembre",hecho:"Recuerda la revolución del 24 de septiembre de 1810.",
  vecinos:["beni","cochabamba","chuquisaca"],paises:["Brasil","Paraguay"],
  relieve:"Casi todo es llano: bosques, sabanas y el Chaco. Al oeste tiene valles.",
  economia:"Soya, caña de azúcar, ganadería e industria.",
  lugares:[["el Fuerte de Samaipata","Es una gran roca tallada por pueblos antiguos. Es Patrimonio Mundial."],["las Misiones Jesuíticas de Chiquitos","Son pueblos con iglesias de los siglos XVII y XVIII. Son Patrimonio Mundial."],["el Parque Nacional Noel Kempff Mercado","Es el único Patrimonio Mundial natural de Bolivia."]]},
 beni:{n:"Beni",cap:"Trinidad",region:"llanos",km:213564,hab:488260,prov:8,x:225,y:200,
  fecha:"18 de noviembre",hecho:"Recuerda la creación del departamento, en 1842.",
  vecinos:["pando","lapaz","cochabamba","santacruz"],paises:["Brasil"],
  relieve:"Es llano, con ríos grandes, bosques y sabanas que se inundan.",
  economia:"Ganadería, castaña, madera y pesca.",
  lugares:[["San Ignacio de Moxos","Su fiesta, la Ichapekene Piesta, es patrimonio inmaterial de la humanidad."],["las lomas y canales antiguos de Moxos","Los hicieron pueblos amazónicos para vivir y cultivar entre inundaciones."]]},
 pando:{n:"Pando",cap:"Cobija",region:"llanos",km:63827,hab:134194,prov:5,x:112,y:78,
  fecha:"24 de septiembre",hecho:"Recuerda la creación del departamento, en 1938.",
  vecinos:["lapaz","beni"],paises:["Brasil","Perú"],
  relieve:"Es llano y casi todo está cubierto por la selva amazónica.",
  economia:"Castaña, madera y otros productos del bosque.",
  lugares:[["la Reserva Manuripi","Protege una parte de la selva amazónica del norte del país."]]}
};
const IDS=Object.keys(DEPTOS),PAISES=["Perú","Chile","Argentina","Paraguay","Brasil"];
const miles=n=>String(n).replace(/\B(?=(\d{3})+$)/g,".");
const nombres=l=>l.length<2?l.join(""):l.slice(0,-1).join(", ")+" y "+l[l.length-1];

// Cada pregunta: k (nombre para el repaso), t, a (correcta), otras (falsas posibles), exp y, si hay, "pinta" (departamento en el mapa).
const PREGUNTAS_D=IDS.flatMap(id=>{
 const d=DEPTOS[id],q=[],otros=IDS.filter(x=>x!==id),nom=l=>l.map(x=>DEPTOS[x].n);
 q.push({k:`d:${id}:mapa`,t:"¿Qué departamento está pintado en el mapa?",a:d.n,otras:nom(otros),pinta:id,exp:`Es ${d.n}. Limita con ${nombres(nom(d.vecinos))}.`});
 // Si la capital se llama igual que el departamento, la pregunta se responde sola.
 if(d.cap!==d.n)q.push({k:`d:${id}:capital`,t:`¿Cuál es la capital de ${d.n}?`,a:d.cap,otras:otros.map(x=>DEPTOS[x].cap),exp:`La capital de ${d.n} es ${d.cap}.`});
 q.push({k:`d:${id}:vecino`,t:`¿Cuál de estos departamentos limita con ${d.n}?`,a:DEPTOS[d.vecinos[0]].n,otras:nom(otros.filter(x=>!d.vecinos.includes(x))),exp:`${d.n} limita con ${nombres(nom(d.vecinos))}.`});
 q.push(d.paises.length?{k:`d:${id}:pais`,t:`¿Con cuál de estos países limita ${d.n}?`,a:d.paises[0],otras:PAISES.filter(p=>!d.paises.includes(p)),exp:`${d.n} limita con ${nombres(d.paises)}.`}
  :{k:`d:${id}:pais`,t:"¿Qué departamento no limita con ningún otro país?",a:d.n,otras:nom(otros),exp:`${d.n} está en el centro: es el único departamento sin frontera con otro país.`});
 q.push({k:`d:${id}:fecha`,t:`¿Qué día es el aniversario de ${d.n}?`,a:d.fecha,otras:[...new Set(otros.map(x=>DEPTOS[x].fecha))].filter(f=>f!==d.fecha),exp:d.hecho});
 d.lugares.forEach(([l,dato],i)=>q.push({k:`d:${id}:lugar${i+1}`,t:`¿En qué departamento ${/^(las|los) /.test(l)?"están":"está"} ${l}?`,a:d.n,otras:nom(otros),exp:`${d.n}. ${dato}`}));
 return q;
});
