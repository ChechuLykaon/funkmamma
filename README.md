# FunkMamma · Tu diario urbano — app web (Fase 1)

PWA estática, móvil primero, sin coste: noticias, lanzamientos, agenda,
las 10 categorías con subcategorías filtrables (Reggae, Dub y Dancehall independientes),
«Música urbana actual» como transversal buscable, Street Map, Radar Underground,
glosario/conexiones/DIY, participación (enviar evento, top semanal, intereses)
y el Archivo 17 años reforzado (joyas con enlace, datos fechados, hitos), con el libro de estilo de la casa
(A diario editorial · B cartelera nocturna · C fanzine vinilo).

URL interina: **https://chechulykaon.github.io/funkmamma/**. Destino decidido
por Chechu (2026-12-20): cuenta GitHub propia de FunkMamma y app en la raíz de
**https://funkmamma.github.io/**; el site usa rutas e identidad relativas
(`./`) para copiarse tal cual al repo `funkmamma.github.io` sin tocar código.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | La app entera: pantallas Hoy · Agenda · Categorías · Archivo · Buscar |
| `articulos.js` | **Los datos editables**: categorías+subcategorías, artículos, transversal, spots, glosario, conexiones, DIY, joyas y línea de tiempo |
| `manifest.webmanifest` | Datos de instalación (nombre, icono = logo sin modificar) |
| `sw.js` | Service worker: caché offline básica |
| `assets/` | Logo PNG original (A claros, B oscuros) y tablero de categorías |
| `plantilla-articulo.md` | Plantilla copiable para el flujo diario |

## Cómo publicar (una sola vez)

El repo público `ChechuLykaon/funkmamma` ya existe (creado por Chechu el 2026-12-20). Publicación:

1. El conector GitHub solo sube texto UTF-8: los archivos de texto van por
   `push-files` a la rama `main`.
2. Los PNG del logo (`assets/LOGO-A_FKM0418.png`, `assets/LOGO-B_FKM0418.png`)
   se suben por navegador con la sesión guardada (Add file → Upload files),
   sin modificarlos.
3. Activar Pages: **Settings → Pages → Branch: main / (root) → Save**.
4. En unos minutos la app queda en https://chechulykaon.github.io/funkmamma/
   Verificar en vivo en móvil y enlazar desde Instagram, Facebook y YouTube
   solo tras el OK de Chechu.

## Cómo añadir un artículo nuevo

1. Abre `articulos.js` y copia un bloque `{ ... }` entero de `FUNKMAMMA_ARTICULOS`.
2. Pégalo **al principio** de la lista (lo más nuevo, arriba) y cambia los campos.
   La plantilla comentada está en `plantilla-articulo.md`.
3. Sube el número de versión en `sw.js` (ahora `funkmamma-v2` → `funkmamma-v3`) para que
   los móviles que ya instalaron la app reciban lo nuevo.
4. Publica a la misma hora que el reel, nunca antes. Caption y story enlazan al
   artículo: `https://chechulykaon.github.io/funkmamma/#/articulo/<slug>`.

Reglas de la casa: nada inventado (si un dato no consta, se omite; fecha/sala de
agenda solo confirmadas), referencia musical y menciones oficiales verificadas en
cada pieza, logo sin modificar, tipografía graffiti nunca como titular.

## Taxonomía y módulos (guía integrada 2026-12-20)

- Subcategorías por categoría en `FUNKMAMMA_CATEGORIAS[].subcategorias`;
  cada artículo lleva `subcategoria`, `etiquetas[]` y `enlaceEscucha`
  (URL real o cadena vacía, nunca inventada).
- «Música urbana actual» = `FUNKMAMMA_TRANSVERSAL`, etiquetas buscables,
  no categoría. Street Map = `FUNKMAMMA_TIPOS_SPOT` + `FUNKMAMMA_SPOTS`
  (vacío hasta que un spot conste verificado; jamás inventar sitios).
- Glosario `FUNKMAMMA_GLOSARIO`, conexiones `FUNKMAMMA_CONEXIONES`,
  DIY `FUNKMAMMA_DIY`, archivo `FUNKMAMMA_ARCHIVO` (datos fechados y joyas
  con enlace). Formularios sin backend: generan texto copiable para enviar
  por Instagram. Intereses, voto semanal y guardados viven en localStorage.

## Checklist de verificación antes de publicar

- [ ] La portada carga en el móvil y se ve la destacada con su etiqueta de color.
- [ ] Navegación inferior: Hoy · Agenda · Categorías · Archivo · Buscar responden.
- [ ] Cada tarjeta abre su artículo con datos, referencia musical y relacionados.
- [ ] Agenda filtra por categoría y ninguna ficha afirma fecha/sala sin confirmar.
- [ ] Buscar encuentra por artista, ciudad y categoría.
- [ ] Guardar un artículo, recargar y comprobar que sigue en Guardados.
- [ ] Compartir abre el menú del móvil o copia el enlace.
- [ ] «Instalar la app» está siempre visible en Hoy y en el pie; al tocarlo
      sale el diálogo nativo de Chrome o las instrucciones en pantalla.
      Identidad relativa: id/scope/start_url `./`, iconos
      `assets/icon-192.png` y `assets/icon-512.png` (logo original escalado).
      Ojo al choque con la app gaming del mismo dominio: cada service
      worker solo borra cachés de su prefijo (`funkmamma-*` aquí).
- [ ] Sin scroll horizontal a 390 px; logo nítido y sin deformar.
- [ ] Subcategorías filtran en cada categoría; etiquetas buscan en Buscar.
- [ ] Archivo: joyas filtran por tipo/año y abren su vídeo; glosario abre.
- [ ] Onboarding, voto y guardados persisten tras recargar.
- [ ] Formularios (evento, maqueta, spot) generan el texto copiable.
