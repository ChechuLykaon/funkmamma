/* FunkMamma · Tu diario urbano — datos editables.
   Para añadir una noticia: copia un bloque { ... } de ARTICULOS, pégalo
   al principio de la lista y cambia los campos. Ver plantilla-articulo.md.
   Regla de la casa: nada inventado; si un dato no consta, se omite. */

window.FUNKMAMMA_CATEGORIAS = [
  { id: "hip-hop",            nombre: "Hip Hop",              color: "#0b4da2", texto: "#ffffff", icono: "mic" , subcategorias: ["Rap y subgéneros", "Freestyle y batallas", "DJing y turntablism", "Historia y leyendas"] },
  { id: "reggae",             nombre: "Reggae",               color: "#178a3c", texto: "#ffffff", icono: "guitar" , subcategorias: ["Roots", "Lovers Rock", "Ska/Rocksteady", "New Roots", "Reggae en español"] },
  { id: "dub",                nombre: "Dub",                  color: "#0d3b26", texto: "#ffffff", icono: "speaker" , subcategorias: ["Dub clásico", "Steppers", "Digital Dub", "Productores e ingenieros", "Sound System Culture"] },
  { id: "dancehall",          nombre: "Dancehall",            color: "#f2b705", texto: "#17130c", icono: "horn" , subcategorias: ["Old School", "Modern", "Riddims", "Danza"] },
  { id: "afrobeat",           nombre: "AfroBeat",             color: "#c2510f", texto: "#ffffff", icono: "sun" , subcategorias: ["Afrobeats/Afropop", "Amapiano y electrónica", "Tradicionales y fusión", "Conexión global"] },
  { id: "cultura",            nombre: "Cultura",              color: "#6d2fa0", texto: "#ffffff", icono: "book" , subcategorias: ["Editorial y podcast", "Documentales y reportajes", "Archivo educativo"] },
  { id: "deporte-urbano",     nombre: "Deporte Urbano",       color: "#c1271b", texto: "#ffffff", icono: "court" , subcategorias: ["Sobre ruedas", "Movimiento y fuerza", "Danzas urbanas", "Spots y equipamiento"] },
  { id: "graffiti-arte",      nombre: "Graffiti y Arte Urbano", color: "#d8117d", texto: "#ffffff", icono: "spray" , subcategorias: ["Graffiti tradicional", "Muralismo y street art", "Artistas y colectivos", "Técnicas y materiales"] },
  { id: "moda-urbana",        nombre: "Moda Urbana",          color: "#7cc7e8", texto: "#10222e", icono: "tag" , subcategorias: ["Streetwear", "Sneakers", "Marcas independientes"] },
  { id: "archivo-17",         nombre: "Archivo 17 años",      color: "#d9c39a", texto: "#2a2113", icono: "vinyl" , subcategorias: ["Entrevistas", "Batallas", "Sesiones", "Hitos del medio"] }
];

window.FUNKMAMMA_ARTICULOS = [
  {
    slug: "mala-rodriguez-llamame-ibeyi",
    categoria: "hip-hop", subtipo: "Lanzamiento", base: "a", destacada: true,
    artista: "Mala Rodríguez",
    titular: "Mala Rodríguez suelta «Llámame» junto a Ibeyi",
    entradilla: "La jerezana vuelve con tema nuevo y lo hace acompañada: «Llámame», su colaboración con Ibeyi, ya suena en FunkMamma.",
    cuerpo: [
      "Mala Rodríguez ha publicado «Llámame», un tema nuevo en el que se junta con Ibeyi. La pieza ya forma parte de la rotación de FunkMamma, tu diario urbano, con el fragmento oficial del tema sonando en el reel de la casa.",
      "El cruce tiene lógica: Mala lleva más de dos décadas poniendo el rap en español en el mapa, e Ibeyi aporta ese punto de raíz y armonía vocal que convierte una colaboración en algo más que un featuring de trámite.",
      "Escúchalo entero en las plataformas del artista y quédate con la referencia: «Llámame» es el tema que hay que tener en el radar esta semana."
    ],
    datos: [["Artista", "Mala Rodríguez"], ["Colaboración", "Ibeyi"], ["Tema", "«Llámame»"], ["Sección", "Hip Hop · Lanzamiento"]],
    musica: "Mala Rodríguez — «Llámame» (con Ibeyi)",
    menciones: ["malarodriguez", "ibeyiofficial"],
    subcategoria: "Rap y subgéneros", etiquetas: ["lanzamiento", "colaboración", "rap en español"],
    enlaceEscucha: "",
    ciudad: "", agenda: false, fecha: "2026-12-17"
  },
  {
    slug: "vybz-kartel-hard-work",
    categoria: "dancehall", subtipo: "Lanzamiento", base: "a",
    artista: "Vybz Kartel",
    titular: "Vybz Kartel aprieta con «Hard Work»",
    entradilla: "El de Portmore sigue a lo suyo: «Hard Work» es el tema de dancehall que marca la semana en el diario.",
    cuerpo: [
      "Vybz Kartel ha soltado «Hard Work» y en FunkMamma ya lo hemos puesto a sonar. Dancehall directo, sin adornos, de los que se quedan en la cabeza a la primera escucha.",
      "Kartel es una de las voces que definieron el dancehall moderno y cada tema nuevo suyo mueve la escena entera: de Kingston a las pistas de aquí.",
      "La referencia musical de la pieza es el propio «Hard Work»: dale al play en el reel y luego busca el tema completo en las plataformas del artista."
    ],
    datos: [["Artista", "Vybz Kartel"], ["Tema", "«Hard Work»"], ["Sección", "Dancehall · Lanzamiento"]],
    musica: "Vybz Kartel — «Hard Work»",
    menciones: ["vybzkartel"],
    subcategoria: "Modern", etiquetas: ["lanzamiento", "riddim", "bashment"],
    enlaceEscucha: "",
    ciudad: "", agenda: false, fecha: "2026-12-17"
  },
  {
    slug: "sho-hai-loco-co",
    categoria: "hip-hop", subtipo: "Lanzamiento", base: "a",
    artista: "Sho-Hai",
    titular: "Sho-Hai vuelve a lo suyo: «Loco Co»",
    entradilla: "El zaragozano de Violadores del Verso firma «Loco Co», rap de la vieja escuela con la firma de siempre.",
    cuerpo: [
      "Sho-Hai ha publicado «Loco Co» y el tema ya suena en FunkMamma con su fragmento oficial. Uno de los MCs más reconocibles del rap en español, con esa voz y esa forma de rapear que no se confunden con nadie.",
      "Desde Violadores del Verso hasta su carrera en solitario, Sho-Hai es de los nombres que explican cómo suena el hip hop de aquí. Cada tema nuevo suyo es una clase de estilo.",
      "Quédate con la referencia: «Loco Co», para escuchar entero en las plataformas del artista."
    ],
    datos: [["Artista", "Sho-Hai"], ["Tema", "«Loco Co»"], ["Sección", "Hip Hop · Lanzamiento"]],
    musica: "Sho-Hai — «Loco Co»",
    menciones: ["shohai_real"],
    subcategoria: "Rap y subgéneros", etiquetas: ["lanzamiento", "rap en español", "violadores del verso"],
    enlaceEscucha: "",
    ciudad: "", agenda: false, fecha: "2026-12-19"
  },
  {
    slug: "abhir-glasgow",
    categoria: "hip-hop", subtipo: "Lanzamiento", base: "a",
    artista: "ABHIR",
    titular: "ABHIR pone rumbo a «Glasgow»",
    entradilla: "«Glasgow» es el tema con el que ABHIR entra en la rotación del diario esta semana.",
    cuerpo: [
      "ABHIR ha publicado «Glasgow» y en FunkMamma lo hemos recogido como una de las piezas de la semana, con el tema sonando en el reel de la casa.",
      "El artista canario lleva tiempo construyendo un sonido propio entre el rap y lo melódico, y «Glasgow» es otra muestra de esa línea: personal, cuidada y con estribillo que se queda.",
      "La referencia es «Glasgow»: escúchalo completo en las plataformas del artista."
    ],
    datos: [["Artista", "ABHIR"], ["Tema", "«Glasgow»"], ["Sección", "Hip Hop · Lanzamiento"]],
    musica: "ABHIR — «Glasgow»",
    menciones: ["abhir"],
    subcategoria: "Rap y subgéneros", etiquetas: ["lanzamiento", "urbano alternativo", "escena local"],
    enlaceEscucha: "",
    ciudad: "", agenda: false, fecha: "2026-12-18"
  },
  {
    slug: "sr-wilson-chatty-chatty",
    categoria: "dub", subtipo: "Lanzamiento · Soundsystem", base: "a",
    artista: "Sr. Wilson",
    titular: "Sr. Wilson suelta «Chatty Chatty»",
    entradilla: "Dub y soundsystem desde Barcelona: «Chatty Chatty» es el tema de Sr. Wilson que suena en el diario.",
    cuerpo: [
      "Sr. Wilson ha publicado «Chatty Chatty» y la pieza ya está en FunkMamma con el fragmento oficial del tema. Una de las voces del dub y el soundsystem hechos en España, con años de cabina y altavoces a la espalda.",
      "El título ya avisa: «Chatty Chatty» va de los que hablan mucho. Flow, mensaje y ese punto de pista que pide el género.",
      "Referencia musical: «Chatty Chatty», entero en las plataformas del artista."
    ],
    datos: [["Artista", "Sr. Wilson"], ["Tema", "«Chatty Chatty»"], ["Sección", "Dub · Lanzamiento · Soundsystem"]],
    musica: "Sr. Wilson — «Chatty Chatty»",
    menciones: ["srwilsonofficial"],
    subcategoria: "Sound System Culture", etiquetas: ["lanzamiento", "soundsystem", "dub en español"],
    enlaceEscucha: "",
    ciudad: "", agenda: false, fecha: "2026-12-19"
  },
  {
    slug: "fyahbwoy-toledo",
    categoria: "reggae", subtipo: "Agenda", base: "b",
    artista: "Fyahbwoy",
    titular: "Fyahbwoy pasa por Toledo",
    entradilla: "El madrileño lleva su directo a Toledo. Apunta la ciudad y estate atento: en cuanto consten fecha y sala confirmadas, lo verás aquí.",
    cuerpo: [
      "Fyahbwoy tiene parada en Toledo dentro de su ruta de directos. En FunkMamma lo recogemos en la agenda del diario para que no se te escape.",
      "Fyahbwoy es uno de los nombres grandes del reggae en español: directo con banda, repertorio de clásicos y esa energía de soundsystem que llena salas.",
      "Fecha, sala y entradas se publicarán en esta misma ficha en cuanto estén confirmadas por la organización. Mientras tanto, calienta con su música en las plataformas del artista."
    ],
    datos: [["Artista", "Fyahbwoy"], ["Ciudad", "Toledo"], ["Fecha y sala", "Por confirmar"], ["Sección", "Agenda · Reggae"]],
    musica: "Fyahbwoy — escúchalo en sus plataformas oficiales",
    menciones: ["fyahbwoy"],
    subcategoria: "Reggae en español", etiquetas: ["agenda", "directo", "reggae en español"],
    enlaceEscucha: "",
    ciudad: "Toledo", agenda: true, fecha: ""
  },
  {
    slug: "archivo-paulon-chuty-2011",
    categoria: "archivo-17", subtipo: "1/17 · Batallas", archivo: true, base: "c",
    artista: "Paulon vs Chuty",
    titular: "Así sonaba en 2011: Paulon vs Chuty, final en Torrejón",
    entradilla: "Abrimos el Archivo 17 años con la final de la Batalla de Gallos de Torrejón 2011: Paulon contra Chuty, grabado por FunkMamma.",
    cuerpo: [
      "En 2011 FunkMamma ya estaba ahí, cámara en mano. La final de la Batalla de Gallos del Urban Festival de Torrejón enfrentó a Paulon y Chuty, y el vídeo quedó en el archivo de la casa como una de las piezas más vistas de FunkMammaYouTV.",
      "Es la pieza 1/17 de la serie Archivo 17 años, con la que repasamos diecisiete años de cultura urbana contados desde dentro: batallas, entrevistas y sesiones que forman parte de la historia de la escena en España.",
      "El vídeo completo está en el canal FunkMammaYouTV. Esto es memoria de la escena, y se guarda como tal."
    ],
    datos: [["Pieza", "Archivo 17 años · 1/17"], ["Año", "2011"], ["Ciudad", "Torrejón de Ardoz"], ["Evento", "Batalla de Gallos · Urban Festival"]],
    musica: "Archivo FunkMammaYouTV — final Paulon vs Chuty (2011)",
    menciones: [],
    subcategoria: "Batallas", etiquetas: ["archivo", "batallas", "freestyle"],
    enlaceEscucha: "https://www.youtube.com/watch?v=xk-zD5grRe8",
    ciudad: "Torrejón de Ardoz", agenda: false, fecha: "2011"
  },
  {
    slug: "archivo-morodo-entrevista-2015",
    categoria: "reggae", subtipo: "Archivo 17 años · Entrevista", archivo: true, base: "c",
    artista: "Morodo",
    titular: "Del archivo: la entrevista a Morodo (2015)",
    entradilla: "Recuperamos la entrevista que FunkMamma hizo a Morodo en 2015, una de las piezas del archivo de la casa.",
    cuerpo: [
      "En 2015 FunkMamma se sentó con Morodo, una de las voces históricas del reggae en español, y la conversación quedó guardada en el archivo de FunkMammaYouTV.",
      "Forma parte del Archivo 17 años: entrevistas, batallas y sesiones grabadas por la casa desde 2010, cuando el diario urbano empezaba a contar la escena desde dentro.",
      "La entrevista completa se puede ver en el canal FunkMammaYouTV. Si te gusta el reggae de aquí, esta es de las que hay que revisitar."
    ],
    datos: [["Pieza", "Archivo 17 años · Entrevista"], ["Año", "2015"], ["Artista", "Morodo"]],
    musica: "Archivo FunkMammaYouTV — entrevista a Morodo (2015)",
    menciones: [],
    subcategoria: "Reggae en español", etiquetas: ["archivo", "entrevista", "reggae en español"],
    enlaceEscucha: "https://www.youtube.com/watch?v=0l0W8rvxzAU",
    ciudad: "", agenda: false, fecha: "2015"
  }
];

/* Línea de tiempo del Archivo 17 años. Solo hitos que constan (plan 2026-12-14). */
window.FUNKMAMMA_LINEA_TIEMPO = [
  { anio: "2010", texto: "Fundación a finales de enero; en febrero FunkMamma ya funciona como medio especializado. Nace tu diario urbano." },
  { anio: "2011", texto: "Material más antiguo del archivo: final de la Batalla de Gallos de Torrejón (Paulon vs Chuty), salas y skate, con la intro clásica «funkmamma.com»." },
  { anio: "2013", texto: "Nueva web en el tercer año del medio y primer Ranking FunkMamma. So Simple Sessions de Tosko." },
  { anio: "2014", texto: "Ranking FunkMamma 2014 y actualización web con 4.000 lectores semanales. Zpu ft. Sho-Hai en Sala Arena." },
  { anio: "2015", texto: "V Aniversario FunkMamma (concurso de diseñadores, 150 camisetas). Entrevistas a Morodo, Fyahbwoy, SFDK y Nach." },
  { anio: "2016", texto: "Nuevas secciones y convocatorias de colaboradores. Rueda de prensa de Kase.O «El Círculo»." },
  { anio: "2027", texto: "17 años: serie Archivo 17 años, 1/17–17/17, una pieza semanal los jueves 19:30 desde el 28 de enero. Avance del archivo, aún sin publicar." }
];

/* Archivo 17 años reforzado. Datos del inventario de FunkMammaYouTV
   (2026-12-14): se fechan en la app para no darlos por eternos. */
window.FUNKMAMMA_ARCHIVO = {
  datos: [
    ["Fundación", "Finales de enero de 2010; medio en marcha desde febrero"],
    ["Vídeos en FunkMammaYouTV", "415 (inventario 2026-12-14)"],
    ["Visualizaciones acumuladas", "~1,75 millones (inventario 2026-12-14)"],
    ["Entrevistas", "85"], ["Batallas", "38"],
    ["Serie 17 años", "1/17–17/17 · Jueves 19:30 · Desde 2027-01-28 (avance, sin publicar)"]
  ],
  /* Joyas del archivo con enlace real de YouTube (plan 17 años). */
  joyas: [
    { titulo: "Paulon vs Chuty, final Batalla de Gallos Torrejón", tipo: "Batallas", anio: 2011, vistas: "243.650", url: "https://www.youtube.com/watch?v=xk-zD5grRe8" },
    { titulo: "So Simple Sessions · Tosko «Mama Tierra»", tipo: "Sesiones", anio: 2013, vistas: "171.888", url: "https://www.youtube.com/watch?v=LGn6S9mUzx8" },
    { titulo: "Entrevista Morodo «Reggae Ambassador»", tipo: "Entrevistas", anio: 2015, vistas: "77.052", url: "https://www.youtube.com/watch?v=0l0W8rvxzAU" },
    { titulo: "So Simple Sessions · Tosko «Soñar»", tipo: "Sesiones", anio: 2013, vistas: "76.826", url: "https://www.youtube.com/watch?v=69Ye6Hl996M" },
    { titulo: "So Simple Sessions · Tosko & Nora Norman «La Verdad Absoluta»", tipo: "Sesiones", anio: 2013, vistas: "71.384", url: "https://www.youtube.com/watch?v=-f48jzQPlnE" },
    { titulo: "Zpu ft. Sho-Hai «Dos copas de más» en directo, Sala Arena", tipo: "Sesiones", anio: 2014, vistas: "68.965", url: "https://www.youtube.com/watch?v=uKX3XcDuXic" },
    { titulo: "Entrevista Fyahbwoy", tipo: "Entrevistas", anio: 2015, vistas: "53.337", url: "https://www.youtube.com/watch?v=rQvnT4GQhpM" },
    { titulo: "Entrevista SFDK «Sin Miedo a Vivir»", tipo: "Entrevistas", anio: 2015, vistas: "46.536", url: "https://www.youtube.com/watch?v=XAMswfIKK3Y" },
    { titulo: "#BatallasFunkMamma Expocannabis · Eude ft. Chuty", tipo: "Batallas", anio: 2013, vistas: "35.024", url: "https://www.youtube.com/watch?v=YOUtvtkzLfQ" },
    { titulo: "Entrevista Nach «A través de mí»", tipo: "Entrevistas", anio: 2015, vistas: "21.575", url: "https://www.youtube.com/watch?v=ftmB36Jh9Tc" },
    { titulo: "Rueda de prensa Kase.O «El Círculo» (parte I)", tipo: "Entrevistas", anio: 2016, vistas: "19.712", url: "https://www.youtube.com/watch?v=Ld2Y2mNTPik" }
  ]
};

/* «Música urbana actual» (guía): sección transversal buscable, NO categoría.
   Así no se diluye la identidad FunkMamma; vive en etiquetas y en Buscar. */
window.FUNKMAMMA_TRANSVERSAL = {
  nombre: "Música urbana actual",
  descripcion: "Reggaetón, dembow, R&B y urbano alternativo, escena underground y lanzamientos: transversal a todo el diario, buscable por etiqueta.",
  etiquetas: ["reggaetón", "dembow", "R&B contemporáneo", "urbano alternativo",
              "underground", "escena local", "lanzamiento", "crítica"]
};

/* Street Map: tipos de spot y lista de spots reales.
   Regla: ningún spot, dirección o local inventado. La lista nace vacía y
   solo entra un spot cuando consta real y verificado; mientras, la app
   muestra «próximamente / aporta un spot». */
window.FUNKMAMMA_TIPOS_SPOT = [
  "Muros legales y murales", "Skateparks y canchas", "Calistenia y parkour",
  "Tiendas de vinilos", "Tiendas de sprays", "Estudios",
  "Sesiones soundsystem y open mics"
];
window.FUNKMAMMA_SPOTS = [
  /* { nombre: "", tipo: "Muros legales y murales", ciudad: "", detalle: "", enlace: "" } */
];

/* Archivo educativo: glosario urbano breve (contenido editorial propio). */
window.FUNKMAMMA_GLOSARIO = [
  { termino: "Dubplate", categoria: "dub", definicion: "Grabación exclusiva que un artista hace para un soundsystem o DJ concreto, a menudo nombrándolo. En una clash, un dubplate fuerte puede decidir la noche." },
  { termino: "Riddim", categoria: "dancehall", definicion: "La base instrumental sobre la que cantan varios artistas de dancehall/reggae. Un mismo riddim puede tener decenas de versiones." },
  { termino: "One drop", categoria: "reggae", definicion: "El patrón de batería clásico del reggae roots: bombo y caja caen juntos en el tercer tiempo, dejando aire al skank de la guitarra." },
  { termino: "Skank", categoria: "reggae", definicion: "El acorde cortado de guitarra o teclado a contratiempo que marca el pulso del reggae y el ska. Si lo oyes, estás en casa." },
  { termino: "Selector", categoria: "dub", definicion: "Quien elige y pone los temas en un soundsystem, leyendo la pista y decidiendo el orden. No es «el DJ»: es el que manda en la sesión." },
  { termino: "Soundsystem", categoria: "dub", definicion: "Equipo de sonido artesanal y la cultura que lo rodea: altavoces construidos a mano, sesiones en la calle y comunidad. Nació en Jamaica y cambió la música." },
  { termino: "Cypher", categoria: "hip-hop", definicion: "Círculo de MCs, bailarines o beatboxers improvisando por turnos. La escuela original del freestyle y del breaking." },
  { termino: "Throw-up", categoria: "graffiti-arte", definicion: "Pieza rápida de graffiti, letras burbuja con relleno y contorno, pensada para pintarse en minutos y verse de lejos." },
  { termino: "Wildstyle", categoria: "graffiti-arte", definicion: "Estilo de letras entrelazadas y flechas tan complejo que solo lo lee quien está dentro de la cultura. Virtuosismo puro." },
  { termino: "Bombing", categoria: "graffiti-arte", definicion: "Pintar mucho y rápido por toda la ciudad: tags y throw-ups en cantidad. Presencia antes que detalle." },
  { termino: "Toprock", categoria: "deporte-urbano", definicion: "El baile de pie con el que un breaker abre su ronda antes de bajar al suelo. Actitud y ritmo antes que acrobacia." },
  { termino: "Afrobeat clásico vs Afrobeats", categoria: "afrobeat", definicion: "Afrobeat (singular) es el género de Fela Kuti: funk, jazz y percusión yoruba en temas largos. Afrobeats (plural) es el pop africano actual de Nigeria y Ghana. Parecidos en el nombre, distintos en la pista." }
];

/* Conexiones históricas (fichas breves, archivo educativo). */
window.FUNKMAMMA_CONEXIONES = [
  { titulo: "Del soundsystem jamaicano al hip hop del Bronx",
    texto: "DJ Kool Herc llegó de Kingston al Bronx con la cultura del soundsystem en la cabeza: altavoces grandes, fiesta en la calle y alargar el break para que la gente bailara. De ahí salen el DJing, el MC y buena parte del hip hop." },
  { titulo: "El dub inventó la remezcla",
    texto: "En los estudios de Kingston, ingenieros como King Tubby empezaron a quitar la voz, subir el bajo y jugar con eco y reverb en la mesa. Esa idea —la mesa como instrumento— es la raíz del remix, del hip hop y de la electrónica." },
  { titulo: "Ritmos africanos en la música urbana actual",
    texto: "Del Afrobeat de Fela Kuti al Afrobeats y el amapiano de hoy: percusiones, coros y patrones africanos sostienen buena parte del pop urbano global, del dancehall al reggaetón." }
];

/* Recursos DIY: fichas prácticas propias, breves y seguras. */
window.FUNKMAMMA_DIY = [
  { titulo: "Beatmaking: tu primer loop", categoria: "hip-hop",
    texto: "Elige un break que te guste, córtalo en 1 o 2 compases y hazlo sonar en bucle. Añade bombo y caja encima sin tapar el groove original. Si el loop aguanta 5 minutos sin aburrir, tienes beat: lo demás es arreglar, no amontonar." },
  { titulo: "Spray y caps: control antes que velocidad", categoria: "graffiti-arte",
    texto: "Practica en muro legal: trazo lento y constante, distancia fija y caps finas para contorno, gruesas para relleno. Agita, purga la válvula al terminar y nunca pintes sin permiso: el respeto al spot es parte del oficio." },
  { titulo: "Cuidado de vinilos", categoria: "cultura",
    texto: "Guárdalos verticales, lejos del calor y del sol. Funda interior antiestática, cepillo de carbono antes de pinchar y nada de dedos en los surcos. Un disco bien cuidado suena igual dentro de 30 años." },
  { titulo: "Calistenia y breaking: base sin lesionarte", categoria: "deporte-urbano",
    texto: "Empieza por dominadas asistidas, fondos y plancha; en breaking, toprock y pasos básicos con calentamiento de muñecas y cuello. Progresión pequeña y constante: la calle premia la constancia, no el salto de nivel." }
];
