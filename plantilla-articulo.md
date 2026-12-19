# Plantilla de artículo — flujo diario FunkMamma

Copia este bloque, pégalo **al principio** de `FUNKMAMMA_ARTICULOS` en
`articulos.js` y rellena. Publica a la misma hora que el reel, nunca antes.
Enlace para caption/story: `https://funkmamma.github.io/#/articulo/<slug>` (interino: `https://chechulykaon.github.io/funkmamma/#/articulo/<slug>`)

```js
{
  slug: "artista-tema",              // minúsculas y guiones, único, sin acentos
  categoria: "hip-hop",              // hip-hop | reggae | dub | dancehall | afrobeat |
                                     // cultura | deporte-urbano | graffiti-arte |
                                     // moda-urbana | archivo-17
  subtipo: "Lanzamiento",            // Lanzamiento | Agenda | Entrevista | Cultura…
  subcategoria: "Rap y subgéneros",  // de la lista de su categoría (ver abajo)
  etiquetas: ["lanzamiento"],        // buscables; transversal: reggaetón, dembow,
                                     // R&B contemporáneo, urbano alternativo,
                                     // underground, escena local, crítica
  enlaceEscucha: "",                 // URL real para escuchar/ver o "" si no consta
  base: "a",                         // a = diario · b = agenda · c = archivo/cultura
  destacada: false,                  // true solo en la noticia principal del día
  artista: "Nombre del artista",
  titular: "Titular claro y con gancho, sin inventar nada",
  entradilla: "Una o dos frases que resumen la noticia.",
  cuerpo: [
    "Qué ha pasado, con los datos verificados.",
    "Contexto del artista y por qué importa en la escena.",
    "Cierre útil: dónde escucharlo / cómo ir / qué mirar."
  ],
  datos: [["Artista", "…"], ["Tema", "«…»"], ["Sección", "Hip Hop · Lanzamiento"]],
                                     // agenda: añadir ["Ciudad","…"] y fecha/sala
                                     // SOLO si constan confirmadas
  musica: "Artista — «Tema»",        // referencia musical, siempre
  menciones: ["cuentaoficial"],      // handles oficiales verificados, sin @
  ciudad: "",                        // solo si la pieza es de una ciudad
  agenda: false,                     // true = sale también en Agenda con ticket
  fecha: "2026-12-20"                // fecha de la pieza; "" si no consta
},
```

## Reggae, Dub y Dancehall: se clasifica por la pieza, no por el artista

- **Reggae**: canción cantada con banda, roots/one drop, skank y mensaje.
- **Dub**: mesa como instrumento, versión instrumental, bajo, eco/reverb, soundsystem/steppers.
- **Dancehall**: riddim digital, deejay/toasting, bashment.
En híbridas manda el formato de la noticia y el matiz va como subtipo
(ej. `categoria: "dub", subtipo: "Lanzamiento · Soundsystem"`).
Piezas de archivo con categoría propia: añade `archivo: true` para que
salgan también en Archivo 17 años.

## Subcategorías por categoría (guía integrada 2026-12-20)

- hip-hop: Rap y subgéneros · Freestyle y batallas · DJing y turntablism · Historia y leyendas
- reggae: Roots · Lovers Rock · Ska/Rocksteady · New Roots · Reggae en español
- dub: Dub clásico · Steppers · Digital Dub · Productores e ingenieros · Sound System Culture
- dancehall: Old School · Modern · Riddims · Danza
- afrobeat: Afrobeats/Afropop · Amapiano y electrónica · Tradicionales y fusión · Conexión global
- cultura: Editorial y podcast · Documentales y reportajes · Archivo educativo
- deporte-urbano: Sobre ruedas · Movimiento y fuerza · Danzas urbanas · Spots y equipamiento
- graffiti-arte: Graffiti tradicional · Muralismo y street art · Artistas y colectivos · Técnicas y materiales
- moda-urbana: Streetwear · Sneakers · Marcas independientes
- archivo-17: Entrevistas · Batallas · Sesiones · Hitos del medio

«Música urbana actual» no es categoría: entra por `etiquetas` (transversal
buscable). Spots del Street Map: solo en `FUNKMAMMA_SPOTS` cuando consten
reales y verificados, nunca inventados.

## Antes de publicar, comprueba

- [ ] Nada inventado: cada dato consta; lo que no consta, fuera.
- [ ] Referencia musical presente y menciones oficiales verificadas (y seguidas).
- [ ] Categoría y subtipo correctos según el libro de estilo.
- [ ] Si es agenda: fecha, sala y entradas solo con confirmación de la organización.
- [ ] Versión de caché subida en `sw.js` (`funkmamma-vN` → `vN+1`).
- [ ] Artículo abierto en el móvil: titular, datos y relacionados se leen bien.
