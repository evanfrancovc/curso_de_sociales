// Lecciones escritas para este curso (no copiadas de libros). Un arreglo por nivel; el de 5.º está vacío.
// id: nombre para guardar el récord (no lo cambies). plan: dónde aparece en el plan oficial (RM 1040/2022).
// p: [subtítulo, texto]. q: [pregunta, correcta, [falsas], explicación]. La página mezcla las opciones.
const LECCIONES=[
[],
[
{id:"abyayala",t:"Los pueblos del Abya Yala",plan:"6.º de primaria · primer trimestre",p:[
 ["¿Qué es el Abya Yala?","Es un nombre que usan muchos pueblos indígenas para llamar a América. Viene del pueblo guna, que vive en Panamá y Colombia. Mucho antes de que llegaran los europeos, ya vivían aquí pueblos con sus propias ciudades, idiomas y leyes."],
 ["Tres grandes pueblos","En el norte, los aztecas construyeron Tenochtitlan, donde hoy está la Ciudad de México. En el centro, los mayas vivían en ciudades con gobierno propio y crearon calendarios y una escritura. En el sur, los incas unieron un territorio enorme, el Tawantinsuyu, con capital en Cusco."],
 ["Cómo convivían","En los Andes, las familias se agrupaban en ayllus: comunidades que comparten tierra y trabajo. Practicaban el ayni: hoy te ayudo yo y mañana me ayudas tú. Muchas comunidades de Bolivia todavía lo hacen."],
 ["La invasión y la resistencia","Desde 1492, los europeos ocuparon el continente. Las guerras, el trabajo forzado y las enfermedades nuevas causaron muchísimas muertes. La Iglesia católica acompañó la colonia: enseñó la religión, muchas veces a la fuerza, aunque algunos religiosos, como Bartolomé de las Casas, denunciaron los abusos. Los pueblos resistieron: conservaron sus idiomas y costumbres, y también se rebelaron."]],
 q:[
 ["¿Qué es el Abya Yala?","Un nombre indígena de América",["Una ciudad de los incas","Un idioma de los Andes"],"Es el nombre que usan muchos pueblos indígenas para el continente."],
 ["¿Cuál era la capital del Tawantinsuyu?","Cusco",["Tenochtitlan","Tiwanaku"],"Tenochtitlan era de los aztecas. Tiwanaku fue de una cultura más antigua."],
 ["¿Qué pueblo construyó Tenochtitlan?","Los aztecas",["Los mayas","Los incas"],"Estaba donde hoy se encuentra la Ciudad de México."],
 ["¿Qué es un ayllu?","Una comunidad que comparte tierra y trabajo",["Un camino que unía las ciudades de los incas","Un impuesto en productos que cobraba el rey"],"Es la forma de organización de las familias en los Andes."],
 ["Tu vecino te ayuda a cosechar y después tú le ayudas a él. ¿Qué es?","Ayni",["Tributo","Conquista"],"El ayni es ayuda que se devuelve con ayuda."],
 ["¿Cómo se organizaban los mayas?","En ciudades con gobierno propio",["En un solo imperio con capital en Cusco","En barcos que viajaban por el mar"],"Por eso se habla de ciudades-estado mayas."],
 ["¿Qué hizo Bartolomé de las Casas?","Denunció los abusos contra los indígenas",["Conquistó el imperio de los aztecas","Organizó las minas de plata de Potosí"],"Fue un religioso español que escribió sobre los malos tratos."],
 ["¿Cuál es un ejemplo de resistencia de los pueblos?","Conservar su idioma y sus costumbres",["Olvidar su historia","Entregar todas sus tierras"],"Resistir no es solo pelear: también es mantener viva la cultura."]]},
{id:"territorio",t:"Cómo cambió el territorio de Bolivia",plan:"6.º de primaria · primer trimestre",p:[
 ["Bolivia era más grande","El 6 de agosto de 1825 nació Bolivia. Según el texto escolar oficial de 2025, tenía unos 2.363.769 km². Hoy tiene 1.098.581 km²: perdió un poco más de la mitad. Otros libros dan cifras algo distintas, porque las fronteras antiguas no estaban bien marcadas."],
 ["Por guerra o por diplomacia","Una guerra es un enfrentamiento armado. La diplomacia es negociar entre países, y sus acuerdos se escriben en tratados. Bolivia perdió territorio de las dos formas."],
 ["Tres guerras","En la Guerra del Pacífico, que empezó en 1879, Chile ocupó el Litoral y Bolivia se quedó sin costa; el tratado se firmó en 1904. En la Guerra del Acre, Brasil obtuvo esa región con el Tratado de Petrópolis, de 1903. En la Guerra del Chaco, de 1932 a 1935, Bolivia y Paraguay pelearon por el Chaco, y murieron decenas de miles de soldados de los dos países."],
 ["Los tratados","También hubo cambios de límites por acuerdos con Brasil, Argentina y Perú. Por ejemplo, el límite con Perú se acordó en 1909. Hoy Bolivia no tiene costa propia y limita con cinco países: Perú, Chile, Argentina, Paraguay y Brasil."]],
 q:[
 ["¿Cuándo nació Bolivia?","El 6 de agosto de 1825",["El 16 de julio de 1809","El 9 de abril de 1952"],"Ese día se firmó el Acta de Independencia en Sucre."],
 ["¿Qué perdió Bolivia en la Guerra del Pacífico?","Su costa en el mar",["El lago Titicaca","La ciudad de Potosí"],"Chile ocupó el Litoral. El tratado se firmó en 1904."],
 ["¿Con qué país fue la Guerra del Chaco?","Paraguay",["Chile","Perú"],"Fue de 1932 a 1935."],
 ["¿Qué país obtuvo el Acre?","Brasil",["Argentina","Paraguay"],"Fue con el Tratado de Petrópolis, en 1903."],
 ["¿Qué es un tratado?","Un acuerdo escrito entre países",["Una batalla entre ejércitos","Un mapa muy antiguo"],"Es una herramienta de la diplomacia."],
 ["¿Qué parte de su territorio inicial perdió Bolivia?","Un poco más de la mitad",["Casi nada","Casi todo"],"Pasó de unos 2,36 millones de km² a casi 1,1 millones, según el texto escolar oficial."],
 ["¿Cuántos países limitan hoy con Bolivia?","Cinco",["Tres","Siete"],"Perú, Chile, Argentina, Paraguay y Brasil."],
 ["¿Por qué los libros dan cifras distintas del territorio de 1825?","Porque las fronteras no estaban bien marcadas",["Porque Bolivia todavía no tenía presidente","Porque los países cambiaron de nombre"],"Muchas zonas no se habían medido todavía."]]},
{id:"revolucion52",t:"Del estaño a la Revolución de 1952",plan:"6.º de primaria · segundo trimestre",p:[
 ["Los barones del estaño","A comienzos del siglo XX, el estaño era el mineral más importante de Bolivia. Tres empresarios controlaban casi todo el negocio: Simón Patiño, Mauricio Hochschild y Carlos Aramayo. Ellos eran muy ricos, mientras los mineros trabajaban en condiciones duras y peligrosas."],
 ["Abril de 1952","El 9 de abril de 1952 empezó una revolución. Mineros, obreros y vecinos vencieron al ejército en pocos días. Víctor Paz Estenssoro, del partido MNR, fue presidente."],
 ["Los grandes cambios","Con el voto universal pudieron votar las mujeres, los indígenas y quienes no sabían leer. Con la nacionalización, las minas grandes pasaron al Estado. Con la reforma agraria, firmada en Ucureña (Cochabamba) en 1953, se repartieron tierras a los campesinos. En 1955 se cambió la ley de educación para llevar escuelas al campo."],
 ["Las dictaduras","En 1964 un golpe militar terminó con ese gobierno. Un golpe es tomar el poder por la fuerza. Hasta 1982 hubo varias dictaduras: gobiernos que mandan sin respetar las leyes ni los derechos. En octubre de 1982 volvió la democracia."]],
 q:[
 ["¿Quiénes eran los \"barones del estaño\"?","Empresarios dueños de las minas grandes",["Reyes que llegaron de España","Soldados de la Guerra del Chaco"],"Eran Patiño, Hochschild y Aramayo."],
 ["¿Cuándo empezó la Revolución Nacional?","El 9 de abril de 1952",["El 6 de agosto de 1825","El 10 de octubre de 1982"],"En pocos días, mineros, obreros y vecinos vencieron al ejército."],
 ["¿Qué permitió el voto universal?","Que votaran mujeres e indígenas",["Que votaran solo los dueños de minas","Que votaran los niños"],"Antes solo podía votar una parte pequeña de los adultos."],
 ["¿Qué significa nacionalizar una mina?","Que pasa a ser del Estado",["Que se cierra para siempre","Que se vende a otro país"],"En 1952 pasaron al Estado las minas de los barones del estaño."],
 ["¿Qué hizo la reforma agraria?","Repartió tierras a los campesinos",["Creó el primer ferrocarril","Cambió la capital del país"],"Se firmó en Ucureña, Cochabamba, en 1953."],
 ["¿Qué es un golpe de Estado?","Tomar el poder por la fuerza",["Ganar una elección","Escribir una ley nueva"],"Eso pasó en 1964."],
 ["¿Cuándo volvió la democracia a Bolivia?","En 1982",["En 1964","En 1952"],"Fue en octubre, después de varias dictaduras."],
 ["Un gobierno prohíbe opinar y no permite elecciones. ¿Qué es?","Una dictadura",["Una democracia","Una reforma agraria"],"En democracia la gente elige y puede opinar."]]},
{id:"democracia",t:"Democracia y derechos",plan:"6.º de primaria · tercer trimestre",p:[
 ["La ley más importante","La Constitución es la ley principal del país. La actual es de 2009. Dice que Bolivia es un Estado Plurinacional: un país formado por muchos pueblos y culturas. Por eso son oficiales el castellano y los idiomas de los pueblos indígenas."],
 ["Tres formas de democracia","Según el artículo 11, hay tres. Participativa: la gente decide directamente, por ejemplo en un referendo. Representativa: votamos para elegir autoridades. Comunitaria: los pueblos indígenas eligen a sus autoridades con sus propias normas."],
 ["Cuatro órganos","El poder se reparte para que nadie mande solo. El Legislativo hace las leyes. El Ejecutivo gobierna: lo forman el presidente, el vicepresidente y los ministros. El Judicial aplica la justicia. El Electoral organiza las elecciones."],
 ["El agua es un derecho","El artículo 20 dice que el agua potable es un derecho humano y que su servicio no se puede privatizar. Todos tenemos derecho al agua, y también la tarea de cuidarla."]],
 q:[
 ["¿Qué es la Constitución?","La ley más importante del país",["El himno nacional","Una lista de presidentes"],"Todas las demás leyes deben respetarla."],
 ["¿Qué significa \"plurinacional\"?","Formado por muchos pueblos y culturas",["Que tiene más de una capital","Que se unió con otros países vecinos"],"\"Pluri\" significa varios."],
 ["En un referendo votas Sí o No sobre una pregunta. ¿Qué democracia es?","Participativa",["Representativa","Comunitaria"],"La gente decide directamente."],
 ["Tu familia vota para elegir a la alcaldesa o al alcalde. ¿Qué democracia es?","Representativa",["Participativa","Comunitaria"],"Eliges a alguien para que te represente."],
 ["Un pueblo indígena elige a su autoridad con sus propias normas. ¿Qué democracia es?","Comunitaria",["Representativa","Participativa"],"La Constitución reconoce esta forma en el artículo 11."],
 ["¿Qué órgano hace las leyes?","El Legislativo",["El Judicial","El Electoral"],"Es la Asamblea Legislativa: diputados y senadores."],
 ["¿Qué órgano organiza las elecciones?","El Electoral",["El Ejecutivo","El Judicial"],"Es uno de los cuatro órganos del Estado."],
 ["¿Qué dice la Constitución sobre el agua potable?","Es un derecho humano",["Es un premio","Es solo para las ciudades"],"Lo dice el artículo 20."]]}
],
[
{id:"geografia",t:"Geografía de Bolivia",plan:"1.º de secundaria · tercer trimestre",p:[
 ["Dónde estamos","Bolivia está en el centro de América del Sur y no tiene costa. Mide 1.098.581 km² y limita con Brasil al norte y al este, Paraguay al sureste, Argentina al sur, y Chile y Perú al oeste."],
 ["Tres grandes regiones","El Altiplano es una meseta (un terreno plano y alto) entre dos cordilleras, a casi 4.000 metros: es frío y seco. Los Valles están a media altura y son templados; los Yungas son más húmedos. Los Llanos son bajos y calurosos: ocupan más de la mitad del país, con selva al norte y Chaco seco al sur."],
 ["Tres cuencas","Una cuenca es la zona donde todos los ríos van al mismo lugar. La amazónica es la mayor, cerca del 66 % del país: allí están el Mamoré, el Beni y el Madre de Dios. En la del Plata están el Pilcomayo y el Bermejo. La endorreica o cerrada no llega al mar: incluye el Titicaca, el Desaguadero, el Poopó y los salares."],
 ["Cuidado con las simplificaciones","Un departamento puede tener varias regiones. La Paz tiene nevados, Yungas y selva. Tarija y Chuquisaca tienen valles y también Chaco. En nuestro mapa, el color muestra solo la región más conocida."]],
 q:[
 ["¿Qué es una meseta?","Un terreno plano y alto",["Un terreno bajo y húmedo","Una fila de montañas"],"El Altiplano es una meseta entre dos cordilleras."],
 ["¿Qué región ocupa más de la mitad de Bolivia?","Los Llanos",["El Altiplano","Los Valles"],"Van desde la selva del norte hasta el Chaco."],
 ["¿Qué es una cuenca?","La zona donde los ríos van al mismo lugar",["La parte más alta de una montaña","El límite entre dos países"],"Bolivia tiene tres: amazónica, del Plata y endorreica."],
 ["¿Cuál es la cuenca más grande de Bolivia?","La amazónica",["La del Plata","La endorreica"],"Ocupa cerca del 66 % del país."],
 ["El agua del Titicaca pasa al Desaguadero y no llega al mar. ¿Qué cuenca es?","Endorreica",["Amazónica","Del Plata"],"Endorreica quiere decir cerrada, sin salida al mar."],
 ["¿En qué cuenca está el río Pilcomayo?","En la del Plata",["En la amazónica","En la endorreica"],"El Bermejo también está en esa cuenca."],
 ["¿Qué país limita con Bolivia al sur?","Argentina",["Perú","Brasil"],"Brasil está al norte y al este. Perú está al oeste."],
 ["¿Por qué no es exacto decir \"La Paz es solo altiplano\"?","Porque también tiene Yungas y selva",["Porque no tiene montañas altas","Porque allí no vive casi nadie"],"Un departamento puede tener varias regiones."]]},
{id:"organizacion",t:"Cómo se organiza el territorio",plan:"1.º de secundaria · tercer trimestre",p:[
 ["De lo grande a lo pequeño","El artículo 269 de la Constitución dice que Bolivia se organiza en departamentos, provincias, municipios y territorios indígena originario campesinos. Son 9 departamentos y 112 provincias. Hay más de 330 municipios."],
 ["Quién gobierna","El departamento lo dirige una gobernadora o un gobernador, con una asamblea departamental. El municipio lo dirige una alcaldesa o un alcalde, con un concejo municipal. Se eligen por voto."],
 ["Autonomías indígenas","Algunos pueblos tienen su propio gobierno y sus propias normas, dentro de la Constitución. El primero fue el guaraní Charagua Iyambae, en Santa Cruz, en 2017. Otros son Uru Chipaya, en Oruro, y Raqaypampa, en Cochabamba."],
 ["Capital y sede de gobierno","Sucre es la capital, según el artículo 6. En La Paz están el Órgano Ejecutivo y el Legislativo; por eso se la llama sede de gobierno. En la Cámara de Senadores hay 4 personas por cada departamento: 36 en total."]],
 q:[
 ["¿Cuántos departamentos tiene Bolivia?","9",["7","112"],"112 es el número de provincias."],
 ["¿Qué orden va de lo más grande a lo más pequeño?","Departamento, provincia, municipio",["Municipio, provincia, departamento","Provincia, departamento, municipio"],"Un departamento se divide en provincias, y estas en municipios."],
 ["¿Quién dirige un municipio?","La alcaldesa o el alcalde",["La gobernadora o el gobernador","El presidente"],"La gobernación dirige el departamento."],
 ["¿Cuál es la capital de Bolivia según la Constitución?","Sucre",["La Paz","Santa Cruz de la Sierra"],"La Paz es la sede de gobierno."],
 ["¿Por qué se llama a La Paz \"sede de gobierno\"?","Porque allí están el Ejecutivo y el Legislativo",["Porque es la ciudad más antigua","Porque tiene más provincias que el resto"],"El Órgano Judicial está en Sucre."],
 ["¿Cuál fue la primera autonomía indígena?","Charagua Iyambae",["Uru Chipaya","Raqaypampa"],"Es guaraní y está en Santa Cruz. Empezó en 2017."],
 ["Cada departamento elige 4 senadores. ¿Cuántos hay en total?","36",["13","130"],"9 × 4 = 36. Diputados hay 130."],
 ["¿Quién aprueba normas junto a la gobernadora o el gobernador?","La asamblea departamental",["El concejo municipal","La junta de vecinos"],"El concejo municipal trabaja con la alcaldía."]]},
{id:"culturas",t:"Las primeras culturas",plan:"1.º de secundaria · tercer trimestre",p:[
 ["Viscachani: los cazadores","En Viscachani, en el altiplano de La Paz, se encontraron muchas puntas de piedra. Las usaban grupos que cazaban y recolectaban plantas hace miles de años. Eran nómadas: se movían para buscar alimento."],
 ["Las primeras aldeas","Después, la gente aprendió a cultivar y criar animales, y pudo quedarse en un lugar. En Oruro, la cultura Wancarani vivió en aldeas de casas de barro y crió llamas. Cerca del lago Titicaca, la cultura Chiripa cultivó, pescó y levantó un templo."],
 ["Los urus: gente del agua","Los urus son uno de los pueblos más antiguos del altiplano. Vivieron de la pesca, la caza de aves y la totora, una planta del lago. Hoy siguen los uru chipaya y los uru murato, en Oruro, y los uru irohito, en La Paz."],
 ["Los kallawayas: médicos viajeros","Vienen del norte de La Paz. Conocen cientos de plantas y viajaban largas distancias para curar. La UNESCO reconoció su cultura como patrimonio inmaterial, es decir, conocimientos y costumbres valiosos para toda la humanidad."]],
 q:[
 ["¿Qué significa ser nómada?","Moverse de un lugar a otro para buscar alimento",["Vivir siempre en la misma aldea y cultivar","Vivir en una ciudad grande con templos"],"Los cazadores de Viscachani se movían."],
 ["¿Qué se encontró en Viscachani?","Puntas de piedra",["Monedas de plata","Libros antiguos"],"Eran herramientas para cazar."],
 ["¿Qué permitió vivir en aldeas fijas?","Cultivar y criar animales",["Encontrar plata","La llegada de los europeos"],"Con comida cerca, ya no hacía falta moverse tanto."],
 ["¿En qué departamento se desarrolló sobre todo la cultura Wancarani?","Oruro",["Pando","Tarija"],"Vivían en aldeas y criaban llamas."],
 ["¿Cerca de qué lugar vivió la cultura Chiripa?","Del lago Titicaca",["Del río Mamoré","Del Chaco"],"Allí cultivaron, pescaron y levantaron un templo."],
 ["¿Para qué servía la totora a los urus?","Para hacer balsas y casas",["Para fabricar monedas","Para hacer puntas de flecha"],"Es una planta que crece en el agua. La balsa de totora es un ejemplo famoso."],
 ["¿Por qué son conocidos los kallawayas?","Por curar con plantas",["Por construir barcos","Por extraer estaño"],"Eran médicos que viajaban largas distancias."],
 ["¿Cuál es un ejemplo de patrimonio inmaterial?","Los conocimientos de los kallawayas",["La pirámide de piedra de Akapana","Las casas antiguas de una ciudad"],"Inmaterial quiere decir que no es un objeto: son saberes, fiestas o costumbres."]]},
{id:"tiwanaku",t:"Tiwanaku y los aymaras",plan:"1.º de secundaria · tercer trimestre",p:[
 ["De aldea a gran ciudad","Tiwanaku está cerca del lago Titicaca, en La Paz. Empezó como una aldea y creció hasta ser una gran ciudad. Su mejor época fue entre los años 400 y 1100. Su influencia llegó a zonas de lo que hoy son Perú y Chile."],
 ["Agua, papas y llamas","Cultivaban en sukakollos: terrenos levantados y rodeados de canales. De día el agua se calentaba con el sol, y de noche protegía las plantas de la helada. Las caravanas de llamas llevaban productos entre el altiplano, los valles y la costa."],
 ["Piedras enormes","Los lugares más conocidos son la pirámide de Akapana, el templo de Kalasasaya, la Puerta del Sol y Puma Punku. Alrededor del siglo XI, Tiwanaku se debilitó. Muchos investigadores creen que una sequía muy larga fue una de las causas."],
 ["Los señoríos aymaras","Después hubo varios señoríos: pueblos aymaras con sus propios jefes, los mallkus, como los lupacas, pacajes y carangas. Se organizaban en ayllus; varios ayllus formaban una marka. Construyeron chullpares, que son torres para sus muertos, y pucaras, que son fortalezas. Todavía se investiga cómo se relacionan los aymaras con Tiwanaku."]],
 q:[
 ["¿Cerca de qué lago está Tiwanaku?","Del Titicaca",["Del Poopó","Del Coipasa"],"Está en el departamento de La Paz."],
 ["¿Qué era un sukakollo?","Un terreno levantado con canales para cultivar",["Una torre para enterrar a los muertos","Una fortaleza en un cerro"],"El agua de los canales protegía las plantas de la helada."],
 ["¿Para qué servían las caravanas de llamas?","Para llevar productos a otras regiones",["Para arar la tierra de los sukakollos","Para defender las fortalezas"],"Así unían altiplano, valles y costa."],
 ["¿Cuál es un monumento de Tiwanaku?","La Puerta del Sol",["La Casa de Moneda","El Fuerte de Samaipata"],"También están Akapana, Kalasasaya y Puma Punku."],
 ["¿Qué causa del final de Tiwanaku proponen muchos investigadores?","Una sequía muy larga",["La llegada de los españoles","La Guerra del Chaco"],"Los españoles llegaron unos 400 años después."],
 ["¿Qué era un chullpar?","Una torre para los muertos",["Un canal para el riego","Una plaza de mercado"],"Los construyeron los señoríos aymaras."],
 ["¿Qué formaban varios ayllus juntos?","Una marka",["Una pucara","Una caravana"],"El ayllu es la comunidad y la marka reúne a varias."],
 ["¿Qué pasó primero?","Tiwanaku",["Los señoríos aymaras","El imperio inca en el altiplano"],"El orden es Tiwanaku, señoríos aymaras e incas."]]}
],
[
{id:"tawantinsuyu",t:"Incas, amazónicos y guaraníes",plan:"2.º de secundaria · primer trimestre",p:[
 ["El Tawantinsuyu","Significa \"las cuatro partes unidas\". Eran el Chinchaysuyu, el Antisuyu, el Contisuyu y el Collasuyu. Gran parte del occidente de la actual Bolivia estaba en el Collasuyu. La capital era Cusco."],
 ["Un imperio organizado","Una red de caminos, el Qhapaq Ñan, unía todo. Los quipus, cuerdas con nudos, guardaban cuentas. Los mitimaes eran familias trasladadas a otras regiones para trabajar o poblar. La mita era trabajo por turnos para el Estado, y este daba comida y otros bienes a cambio."],
 ["Ingenieros del agua en la Amazonía","En los Llanos de Moxos, en Beni, las sabanas se inundan cada año. Pueblos antiguos construyeron lomas para vivir en alto, terraplenes (caminos elevados), canales y campos elevados. Los estudios recientes muestran que allí hubo sociedades grandes y organizadas."],
 ["Los guaraníes","Llegaron al Chaco en varias migraciones. Una idea muy conocida es Ivy Marei, la \"tierra sin mal\". Los investigadores la interpretan de varias formas. Vivían en comunidades llamadas tenta; varias juntas formaban una tenta guasu. Resistieron primero a los incas y después a los españoles."]],
 q:[
 ["¿Qué significa Tawantinsuyu?","Las cuatro partes unidas",["La tierra sin mal","El camino principal"],"Cada parte se llamaba suyu."],
 ["¿En qué suyu estaba gran parte del occidente de Bolivia?","En el Collasuyu",["En el Chinchaysuyu","En el Contisuyu"],"El Collasuyu iba hacia el sur de Cusco."],
 ["¿Para qué servían los quipus?","Para guardar cuentas con nudos",["Para medir la temperatura","Para cruzar ríos"],"Eran cuerdas de colores con nudos."],
 ["¿Quiénes eran los mitimaes?","Familias trasladadas a otras regiones",["Médicos viajeros del norte de La Paz","Soldados españoles"],"Así el Estado inca poblaba y organizaba su territorio."],
 ["¿Para qué construyeron lomas en Moxos?","Para vivir en alto durante las inundaciones",["Para buscar plata debajo de la tierra","Para defenderse de los españoles"],"Las sabanas de Beni se inundan cada año."],
 ["¿Qué es un terraplén?","Un camino o muro de tierra elevado",["Una casa grande de una comunidad","Una cuerda con nudos de colores"],"Servía para caminar y para manejar el agua."],
 ["¿Qué es Ivy Marei?","La \"tierra sin mal\" de los guaraníes",["La red de caminos de los incas","El canal más grande de Moxos"],"Los investigadores la interpretan de varias formas."],
 ["¿Qué formaban varias tentas juntas?","Una tenta guasu",["Un suyu","Una marka"],"Tenta es la comunidad guaraní."]]},
{id:"potosi",t:"La colonia: encomienda, mita y Potosí",plan:"2.º de secundaria · segundo trimestre",p:[
 ["La conquista","En 1532, Francisco Pizarro capturó al inca Atahuallpa. Los españoles aprovecharon la guerra entre incas y tuvieron aliados indígenas. Después fundaron ciudades para controlar el territorio: La Plata, hoy Sucre, y más tarde La Paz, Cochabamba y otras."],
 ["La encomienda","El rey entregaba un grupo de indígenas a un español, el encomendero. Ellos le pagaban tributo en productos, trabajo o dinero. Él debía protegerlos y enseñarles la religión, pero hubo muchos abusos."],
 ["La mita cambió","En 1545 empezó la explotación de la plata del Cerro Rico de Potosí. En la década de 1570, el virrey Toledo organizó la mita minera: obligó a comunidades de 17 provincias a enviar unos 14.000 trabajadores. La mita inca era por turnos y con reciprocidad; la colonial era trabajo forzado, peligroso y muy mal pagado."],
 ["Plata para el mundo","Con esa plata se hicieron monedas que circularon por Europa y Asia. Potosí llegó a ser una de las ciudades más grandes del mundo. Pero las comunidades perdieron gente: unos morían y otros huían para no ir a la mina. La sociedad se dividió en castas, grupos con derechos distintos según su origen. Esa desigualdad es una raíz del racismo."]],
 q:[
 ["¿Qué recibía un encomendero?","El tributo de un grupo de indígenas",["Un barco para volver a España","El cargo de virrey"],"A cambio debía protegerlos, pero hubo muchos abusos."],
 ["¿Cuándo empezó la explotación del Cerro Rico?","En 1545",["En 1825","En 1492"],"Potosí creció muy rápido por la plata."],
 ["¿Quién organizó la mita minera colonial?","El virrey Toledo",["Atahuallpa","Bartolomé de las Casas"],"Fue en la década de 1570."],
 ["¿Cuál es la gran diferencia entre la mita inca y la colonial?","La colonial era trabajo forzado sin reciprocidad",["La inca se pagaba con monedas de plata","La colonial era voluntaria y mejor pagada"],"En la inca, el Estado devolvía comida y otros bienes."],
 ["¿Qué pasó con muchas comunidades por la mita?","Perdieron población",["Se hicieron muy ricas","Se mudaron a España"],"Unos morían en la mina y otros huían."],
 ["¿Qué eran las castas?","Grupos con derechos distintos según su origen",["Turnos de trabajo dentro de las minas","Pueblos fundados por los misioneros"],"Era una forma legal de desigualdad."],
 ["¿Por qué fue importante la plata de Potosí para el mundo?","Sus monedas circularon por varios continentes",["Se usó para construir las pirámides mayas","Se quedó toda en las comunidades"],"Llegaron a Europa y Asia."],
 ["¿Qué ayudó a los españoles en la conquista?","La guerra entre incas y sus aliados indígenas",["Los barcos que llegaron por el lago Titicaca","El oro que les regalaron los guaraníes"],"No vencieron solos."]]},
{id:"charcas",t:"Charcas, haciendas y misiones",plan:"2.º de secundaria · tercer trimestre",p:[
 ["Quién mandaba","El rey gobernaba desde España con el Consejo de Indias. En América, un virrey mandaba en su nombre. El actual territorio de Bolivia fue parte del virreinato del Perú, y desde 1776, del virreinato del Río de la Plata."],
 ["La Audiencia de Charcas","Una audiencia era un tribunal de justicia que también ayudaba a gobernar. La de Charcas se creó en 1559 y su sede fue La Plata, hoy Sucre. Su territorio es la base de la futura Bolivia. En las ciudades, el cabildo se ocupaba de los asuntos locales."],
 ["Haciendas y ayllus","Las haciendas eran grandes propiedades de españoles y criollos (hijos de españoles nacidos en América). Crecieron ocupando tierras de comunidades. Allí muchos indígenas trabajaban sin salario; ese servicio se llamó pongueaje. Los ayllus siguieron defendiendo sus tierras."],
 ["Misiones y pueblo afroboliviano","En Moxos (Beni) y Chiquitos (Santa Cruz), los jesuitas reunieron a pueblos indígenas en misiones, con iglesias, talleres y música. El rey expulsó a los jesuitas en 1767. También trajeron a la fuerza a personas de África para trabajar como esclavas. Sus descendientes son el pueblo afroboliviano, con mucha presencia en los Yungas. De su cultura viene la saya."]],
 q:[
 ["¿Quién mandaba en América en nombre del rey?","El virrey",["El encomendero","El mallku"],"El Consejo de Indias trabajaba desde España."],
 ["¿Dónde estaba la sede de la Audiencia de Charcas?","En La Plata, hoy Sucre",["En Lima, hoy capital del Perú","En Cusco"],"Se creó en 1559."],
 ["¿Qué era una audiencia?","Un tribunal que también ayudaba a gobernar",["Una tropa que cuidaba los caminos","Una iglesia con escuela y talleres"],"La de Charcas es la base territorial de Bolivia."],
 ["¿A qué virreinato pasó Charcas en 1776?","Al del Río de la Plata",["Al de Nueva España","Al del Perú"],"Antes era parte del virreinato del Perú."],
 ["¿Quiénes eran los criollos?","Hijos de españoles nacidos en América",["Españoles recién llegados a América","Hijos de indígenas y africanos"],"Muchos eran dueños de haciendas."],
 ["¿Qué era el pongueaje?","Trabajo sin salario en la hacienda",["Una danza afroboliviana de los Yungas","Un impuesto a los barcos"],"Era un servicio obligado de los indígenas."],
 ["¿Dónde hubo misiones jesuíticas?","En Moxos y Chiquitos",["En Uyuni y Sajama","En Tiwanaku y Chiripa"],"Hoy son zonas de Beni y Santa Cruz."],
 ["¿Qué expresión viene del pueblo afroboliviano?","La saya",["El quipu","El chullpar"],"Es música y danza, muy presente en los Yungas."]]},
{id:"rebeliones",t:"Las rebeliones de 1780 y 1781",plan:"2.º de secundaria · tercer trimestre",p:[
 ["Por qué se rebelaron","En el siglo XVIII, los reyes Borbones cambiaron el gobierno de las colonias para cobrar más: subieron impuestos y pusieron aduanas. Además, los corregidores obligaban a los indígenas a comprar mercancías caras. A eso se sumaban el tributo y la mita."],
 ["Tomás Katari y Túpac Amaru","En Chayanta, al norte de Potosí, Tomás Katari reclamó por vía legal, incluso viajó a Buenos Aires. Lo mataron en enero de 1781. Cerca de Cusco, José Gabriel Condorcanqui, Túpac Amaru, inició una gran rebelión en noviembre de 1780. Lo ejecutaron en mayo de 1781."],
 ["El cerco a La Paz","Julián Apaza, llamado Túpac Katari, y Bartolina Sisa rodearon La Paz desde marzo de 1781. El primer cerco duró 109 días, y en agosto hubo otro. A él lo ejecutaron en Peñas en noviembre de 1781, y a ella en La Paz, en 1782. Gregoria Apaza, hermana de Katari, también dirigió la lucha."],
 ["Oruro y el recuerdo","El 10 de febrero de 1781 se rebelaron en Oruro criollos, mestizos e indígenas; la alianza duró poco. Las rebeliones fueron derrotadas, pero no se olvidaron. Hoy se recuerda a estos líderes, y el 5 de septiembre, día de la muerte de Bartolina Sisa, es el Día Internacional de la Mujer Indígena."]],
 q:[
 ["¿Cuál fue una causa de las rebeliones?","Los impuestos y los abusos",["La falta de montañas","El voto universal"],"También pesaban la mita, el tributo y las compras obligadas."],
 ["¿Cuál era el verdadero nombre de Túpac Katari?","Julián Apaza",["José Gabriel Condorcanqui","Tomás Katari"],"José Gabriel Condorcanqui era Túpac Amaru."],
 ["¿Qué ciudad rodearon Túpac Katari y Bartolina Sisa?","La Paz",["Oruro","Potosí"],"El primer cerco duró 109 días, en 1781."],
 ["¿Dónde empezó el movimiento de Tomás Katari?","En Chayanta, al norte de Potosí",["En Moxos, en el actual Beni","En Peñas, cerca de La Paz"],"Primero reclamó por vía legal."],
 ["¿Cerca de qué ciudad empezó la rebelión de Túpac Amaru?","Cusco",["Trinidad","Tarija"],"Fue en noviembre de 1780."],
 ["¿Qué pasó en Oruro el 10 de febrero de 1781?","Una rebelión de criollos, mestizos e indígenas",["La firma del Acta de Independencia","La fundación de la ciudad"],"Por eso es el aniversario del departamento."],
 ["¿A quién recuerda el Día Internacional de la Mujer Indígena?","A Bartolina Sisa",["A Juana Azurduy","A Gregoria Apaza"],"Se celebra el 5 de septiembre, día de su muerte."],
 ["¿Qué eran las reformas borbónicas?","Cambios de los reyes para cobrar más",["Repartos de tierras a los campesinos","Fiestas de las misiones"],"Subieron impuestos y pusieron aduanas."]]}
]];
