# Alaia · Notas de producto

Este documento **complementa** `DESIGN.md`. Alaia usa el mismo sistema visual
global (paleta Crayon, Averia Libre + Nunito, tarjetas de 32 px, bordes de 2 px y
sombras de sticker). Aquí solo se recogen las reglas específicas del espacio
infantil.

## Contexto

- Usuaria principal: Alaia, 1-3 años.
- Uso acompañada de un adulto.
- Objetivo: tocar → ver → comprender, sin menús profundos.
- La imagen, el signo y, en Animales, el sonido son la interfaz; el texto es
  apoyo para el adulto.

## Rutas

| Ruta | Pantalla |
| --- | --- |
| `/alaia` | Launcher de Alaia |
| `/alaia/animales` | Cuadrícula de animales |
| `/alaia/animales/creditos` | Fuentes y licencias de Animales |
| `/alaia/cuerpo` | Cuadrícula de Mi cuerpo |
| `/alaia/cuerpo/juego` | Juego de MrPotato |
| `/alaia/cuerpo/creditos` | Fuentes y licencias de Mi cuerpo |

## Launcher

- Hero con el título “Mundo de Alaia” y el marcador amarillo en “Alaia”.
- Cuadrícula de dos tarjetas grandes, una por app: `Animales` y `Mi cuerpo`.
- Una columna en móvil y dos desde 800 px; el escenario del logo es compacto.
- La tarjeta completa es el enlace; el CTA visual no es un botón anidado.
- Cada app resuelve su logo, su descripción y sus chips desde `alaia-apps.ts`:
  Animales (22 animales, sonidos reales, signos LSE) y Mi cuerpo (14 partes,
  dibujos, signos LSE, juego de MrPotato).
- Fondo `canvas` con doodles suaves; el escenario del logo usa `coral-soft`.

## Cuadrícula de animales

- 2 columnas en móvil, 3 en tablet y 4 en escritorio.
- Tarjeta `paper` con borde `line`, imagen cuadrada con margen interior y badge
  de sonido circular.
- Nombre en Averia 24 px; onomatopeya en chip light rotando
  coral → sol → verde → azul.
- El botón accesible describe la acción: “Escuchar a la vaca”.
- El póster es decorativo (`alt=""`); el nombre accesible está en el botón.

## Cuadrícula de Mi cuerpo

- 2 columnas en móvil, 3 en tablet y 4 en escritorio.
- Tarjeta `paper` con borde `line`, dibujo cuadrado sobre fondo blanco con margen
  interior y nombre en Averia.
- El botón accesible describe la acción: “Ver la nariz” o “Ver los dientes”.
- El dibujo de la tarjeta es decorativo (`alt=""`); el nombre accesible está en
  el botón.
- Orden de aprendizaje de la cabeza a los pies, nunca alfabético.

## Juego de MrPotato

- Tarjeta de invitación al principio de Mi cuerpo, entre el hero y la
  cuadrícula. Toda la tarjeta es un enlace a `/alaia/cuerpo/juego`; el escenario
  muestra a MrPotato completo y el CTA es visual, no un botón anidado.
- MrPotato es una versión propia inspirada en el señor Potato de Toy Story:
  patata marrón redondeada, brazos y piernas fijos, guantes blancos, zapatos
  azules y sombrero negro de copa redonda. La cara se completa con siete piezas:
  orejas rojas, ojos blancos con pupila negra, nariz naranja y bigote negro con
  sonrisa blanca.
- La paleta de la ilustración (marrón patata, negro, rojo, naranja, blanco y
  azul) es local del personaje y no se usa en la interfaz. Referencia visual:
  icono Tango de Mr. Potato Head de Frédéric Bellaiche (GPL, Wikimedia Commons);
  el SVG del juego es propio y no reutiliza el archivo.
- Siete piezas individuales, una cada vez: un ojo, el otro ojo, una oreja, la
  otra oreja, la nariz, la boca y el sombrero. Nunca se muestran todas a la vez.
- El niño o la niña arrastra la pieza con puntero o dedo. La pieza se dibuja sin
  tarjeta blanca ni fondo: solo su forma, para que se vea directamente sobre la
  cara mientras se mueve. La bandeja inferior solo delimita el área de agarre.
- La zona de destino es generosa y el hueco muestra una silueta discontinua de
  la pieza. Alternativa de dos toques: tocar la pieza y tocar su hueco.
- Al acertar, la pieza se queda, aparece la siguiente y el foco pasa a la nueva
  pieza. Si el arrastre termina fuera, la pieza vuelve sin castigo.
- Progreso visible con puntos y contador “N de 7”; sin cronómetro, sin audio,
  sin vídeo y sin estados de error.
- En móvil el juego es prácticamente a pantalla completa: cabecera compacta con
  volver y progreso, título breve, escenario flexible con proporción 2:3 que
  ocupa el alto disponible y bandeja inferior. El personaje llena el escenario.
- En escritorio, el escenario grande queda a la izquierda y los controles
  (pieza, indicación y signo) a la derecha.
- Cada ronda muestra el nombre y una indicación breve. El signo LSE de ojo se
  usa para los dos ojos, el de oreja para las dos orejas, y también hay nariz y
  boca. Se abre con “Ver signo LSE” y se cierra al cambiar de pieza. El sombrero
  es un extra sin signo en el banco CNSE y se avisa.
- Al completar: “¡Muy bien, Alaia!”, MrPotato completo, “Jugar otra vez” como
  acción principal y un enlace para ver todas las partes.
- Objetivos táctiles de 44 px mínimo; la pieza mide 92 px en móvil y 112 px en
  escritorio. Respeta `prefers-reduced-motion`.
- Los signos del juego comparten la atribución de `/alaia/cuerpo/creditos`.

## Detalle de Mi cuerpo

- Overlay fijo a pantalla completa, fondo `canvas` con halos suaves.
- Marco de medios `paper` con borde 2 px y radio 40 px; interior 30 px.
- Cabecera: cerrar 48 px + contador “6 de 14” en pill sol.
- Nombre en display y una indicación breve para el adulto (“Ahora, señala tu
  nariz”).
- “Ver signo LSE” en azul suave alterna el dibujo por la fotografía del signo;
  el botón cambia a “Ver dibujo” y usa `aria-pressed`.
- Flechas anterior/siguiente de 56 px con navegación circular.
- Sin botón “Otra vez”, sin barras de sonido y sin estados de audio.
- El detalle atrapa el foco, cierra con Escape, navega con flechas, cierra con
  el botón atrás y restaura el foco a la tarjeta de origen.
- En móvil debe caber sin scroll en un viewport de 844 px de alto y permitir
  scroll interno en pantallas más bajas.

## Reproductor

- Overlay fijo a pantalla completa, fondo `canvas` con halos suaves.
- Marco de medios `paper` con borde 2 px y radio 40 px; interior 30 px.
- Cabecera: cerrar 48 px + contador “1 de 22” en pill sol.
- Nombre en display; onomatopeya con marcador amarillo.
- Controles: “Ver signo LSE” en azul suave, “Otra vez” coral 64 px y flechas de
  56 px.
- El vídeo va mudo y en loop; el audio solo suena tras un toque.
- El reproductor atrapa el foco, cierra con Escape, navega con flechas y restaura
  el foco al cerrar.
- En móvil debe caber sin scroll en un viewport de 844 px de alto.

## Lengua de Signos Española

- Cada animal y cada parte del cuerpo incluye una imagen del signo de la
  Fundación CNSE.
- En Animales el signo es una vista secundaria del vídeo: se abre con “Ver
  signo LSE” y se vuelve con “Ver el animal”.
- En Mi cuerpo el dibujo es la vista principal y el signo se abre con “Ver
  signo LSE”; se vuelve con “Ver dibujo”.
- En el juego de MrPotato el signo de la pieza actual se abre bajo demanda; los
  dos ojos comparten el signo de ojo, las dos orejas el de oreja, y el sombrero
  es un extra lúdico sin signo CNSE.
- No se anima ni se reproduce solo.
- La atribución y la licencia viven en `/alaia/animales/creditos` y
  `/alaia/cuerpo/creditos`, una ruta por app.
- Mantener fondo blanco y alto contraste para que manos y flechas se lean.

## Reglas para 1-3 años

- Objetivos táctiles mínimos de 44 px; principales de 56-64 px.
- Una sola acción principal por pantalla.
- Sin anuncios, analítica, formularios ni menús complejos.
- Sin enlaces externos en el flujo principal.
- Sin parpadeos, cambios bruscos ni animaciones rápidas.
- Respetar `prefers-reduced-motion`: sin animación de entrada, sin barras
  animadas y póster estático en lugar de vídeo.
- Mostrar un estado claro si el audio o el vídeo fallan.

## Créditos

- Grid de 2 columnas desde 768 px.
- Tarjeta con borde superior de 8 px en el tono de la fila.
- En Animales, badges `dt` para Video (coral), Audio (verde) y Signo LSE (azul).
- En Mi cuerpo, un `dt` “Dibujo y signo LSE” (azul) por cada una de las 14
  partes, con enlace a la Fundación CNSE, autoría y licencia CC BY-NC-SA 3.0.
- Enlaces externos con `target="_blank"` y `rel="noreferrer"`, y un nombre
  accesible que avisa de que abren fuera.
- Cada app conserva su propia ruta de créditos.