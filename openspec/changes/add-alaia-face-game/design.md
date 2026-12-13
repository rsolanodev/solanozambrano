## Context

Ver `proposal.md` para la motivación.

Estado actual relevante:

- `/alaia/cuerpo` es una cuadrícula data-driven de 14 partes con detalle a pantalla completa. No reproduce audio ni vídeo.
- Los signos CNSE viven en `src/lib/alaia-body.json` y se sirven en local desde `public/alaia/cuerpo/signos/`.
- El sistema visual es el Crayon global de `DESIGN.md`; las reglas infantiles están en `DESIGN_ALAIA.md`.
- Vitest + React Testing Library sobre jsdom. Los tests de Mi cuerpo y de los hooks compartidos sirven de plantilla.
- No hay dependencias de arrastre ni de animación; el juego debe resolverse con React, SVG y Pointer Events.

## Goals / Non-Goals

**Goals:**

- Dar a Alaia una actividad de 1-2 minutos con un personaje grande y reconocible en móvil.
- Trabajar la simetría facial con piezas individuales: dos ojos y dos orejas separados.
- Permitir que el arrastre muestre la pieza real sobre la cara, sin una tarjeta blanca que oculte el resultado.
- Mantener una sola pieza visible cada vez y una sola acción principal.
- Funcionar con dedo, ratón y teclado sin depender de HTML5 Drag and Drop.
- Reutilizar los signos y créditos existentes, sin nuevos medios.

**Non-Goals:**

- Audio, voz, vídeo, animaciones de signos o gamificación con puntos persistentes.
- Guardar progreso, cuentas, rankings o analítica.
- Añadir partes íntimas o un catálogo nuevo.
- Validar el cuerpo real de la niña con cámara o sensores.
- Copiar un asset oficial de Toy Story; la figura es una interpretación propia.

## Decisions

### 1. Ruta propia y tarjeta de invitación

El juego vive en `/alaia/cuerpo/juego` y se descubre con una tarjeta en `/alaia/cuerpo`. La tarjeta completa es un enlace; el CTA “Jugar” es visual.

**Por qué:** una ruta propia evita duplicar la lógica de historial, foco y bloqueo de scroll de los overlays, permite enlazar el juego directamente y deja el catálogo intacto.

**Alternativa descartada:** un overlay con `useAlaiaPlayer` y un ítem ficticio. Añadiría estado de historial y foco para una pantalla que no necesita diálogo modal.

### 2. MrPotato, una versión propia del señor Potato de Toy Story

La figura es una patata marrón redondeada con brazos, piernas, guantes blancos, zapatos azules y sombrero negro de copa redonda. La cara se completa con orejas rojas, ojos blancos con pupila negra, nariz naranja y bigote negro con sonrisa blanca, todo en SVG. La referencia visual es el icono Tango de Mr. Potato Head de Frédéric Bellaiche (GPL, Wikimedia Commons), pero el dibujo, el nombre y los assets del juego son propios. La paleta del personaje es local de la ilustración y no se usa en la interfaz.

**Por qué:** el usuario reconoce el personaje y el juego gana personalidad. El SVG escala sin pérdida, permite reutilizar las formas en la figura y en la pieza, y no añade imágenes ni licencias nuevas. El sombrero y las extremidades son parte de la silueta fija, no piezas que haya que colocar.

**Alternativa descartada:** usar una imagen oficial o copiar el SVG GPL de referencia. Añadiría obligaciones de licencia, peso y una copia innecesaria; además, el juego necesita formas separadas para las piezas.

### 3. Siete rondas individuales

Orden: un ojo, el otro ojo, una oreja, la otra oreja, la nariz, la boca y el sombrero. Los dos ojos y las dos orejas son piezas independientes, con su propia zona y su propio turno.

**Por qué:** colocar un par de golpe no trabaja la simetría ni la atención. Las etiquetas “un ojo / el otro ojo” y “una oreja / la otra oreja” evitan izquierda/derecha, que a los dos años todavía confunde. El sombrero cierra el juego como sorpresa.

**Alternativa descartada:** dos ojos y dos orejas como una sola pieza. Es más rápido, pero el usuario pidió expresamente que cada par fuera individual.

### 4. Arrastre sin tarjeta blanca y dos toques

La pieza se mueve con `pointerdown` / `pointermove` / `pointerup`, captura de puntero y `touch-action: none`. La pieza se dibuja sola, sin fondo ni tarjeta, con una sombra suave. La bandeja inferior solo delimita la zona de agarre. Al soltar, se compara el centro de la pieza con una zona elíptica generosa. Si cae dentro, se coloca; si no, vuelve. Tocar la pieza la selecciona y tocar su hueco también la coloca.

**Por qué:** el usuario quiere que Alaia vea cómo queda la pieza sobre la cara; una tarjeta blanca tapa el resultado y ocupa espacio. HTML5 Drag and Drop no funciona bien en móvil. Una zona generosa y una silueta visible compensan la precisión de una niña de dos años.

**Alternativas descartadas:** mantener la tarjeta blanca (tapa la cara); exigir precisión pixel-perfect (frustrante); colocar automáticamente al tocar la pieza (elimina la elección de dónde va); usar una librería de DnD (dependencia innecesaria).

### 5. Signos bajo demanda y el sombrero como extra

Cada ronda muestra el nombre y una indicación breve. Los dos ojos usan el signo CNSE de `ojo`; las dos orejas, el de `oreja`; también hay `nariz` y `boca`. El botón “Ver signo LSE” abre la fotografía y se cierra al cambiar de pieza. El sombrero no tiene botón de signo y muestra una nota para el adulto.

**Por qué:** el signo es una referencia para el adulto que acompaña, no un autoplay. Mantener el patrón de Mi cuerpo y no inventar un signo para el sombrero respeta la fuente y la licencia.

### 6. Escenario grande en móvil y dos columnas en escritorio

En móvil, la página es prácticamente a pantalla completa: cabecera compacta con volver y progreso, título breve, escenario 2:3 con `height: min(56vh, 480px, calc((100vw - 32px) * 1.5))`, y bandeja inferior. En escritorio, el escenario grande queda a la izquierda y la columna de controles a la derecha.

**Por qué:** el usuario veía al personaje demasiado pequeño en el móvil. La proporción 2:3 coincide con el viewBox de la figura y permite que ocupe casi todo el alto disponible sin recortar brazos, piernas ni sombrero. La fórmula con `min()` evita que el escenario sea más ancho que la pantalla.

**Alternativa descartada:** mantener una tarjeta de tablero con hero grande y escenario cuadrado. Desperdicia alto y reduce el personaje.

### 7. Feedback inmediato, foco y anuncio

Al colocar una pieza, se queda en la figura, aparece la siguiente y el foco pasa a la nueva pieza. Un `aria-live` anuncia “¡Muy bien! Ahora, el otro ojo.” El progreso se muestra con siete puntos y “N de 7”. Al completar, el foco va a “Jugar otra vez”.

**Por qué:** la causa-efecto debe ser inmediata para 2 años. El cambio de foco mantiene el juego usable con teclado y lector de pantalla; el anuncio evita depender solo del cambio visual.

**Alternativa descartada:** esperar 1 segundo antes de avanzar. Añade temporizadores y puede duplicar el avance si se toca dos veces; la pieza colocada ya da el feedback visual.

### 8. Accesibilidad y pruebas

- Objetivos táctiles de 44 px mínimo; pieza de 92 px en móvil y 112 px en escritorio.
- Silueta discontinua, borde de foco de 3 px y etiquetas explícitas (“Coger un ojo”, “Poner un ojo en la cara”).
- Un solo `h1`; el progreso visible no depende solo del color.
- `prefers-reduced-motion`: sin pulso del destino, sin animación de pieza y sin vuelta animada.
- Sin audio, sin vídeo, sin enlaces externos en el flujo principal.
- Tests de datos, geometría, siete rondas, piezas individuales, signos, sombrero, dos toques, arrastre dentro/fuera, reinicio, ausencia de medios y enlaces.

## Risks / Trade-offs

- **La referencia a Toy Story puede llevar a copiar el personaje** → Se dibuja una versión propia con la paleta Crayon y sin assets oficiales. La familia debe revisar el resultado.
- **El escenario 2:3 puede no caber en pantallas muy bajas** → La altura usa `min()` con `vh` y ancho disponible; si el contenido crece (signo abierto), la página permite scroll.
- **La pieza arrastrada es algo mayor que la pieza final** → La animación de colocación y la silueta guían el encaje; la pieza se puede ajustar en el futuro.
- **El sombrero no es una parte del cuerpo** → Es el cierre sorpresa y se presenta como extra; no se le atribuye un signo inexistente.
- **Las extremidades fijas no se colocan** → Forman parte de la silueta del muñeco, no del juego de vocabulario. Si se quieren convertir en rondas, el modelo de datos ya admite piezas individuales.

## Migration Plan

Cambio aditivo. No hay migración de datos. Rollback: eliminar la ruta, la tarjeta de `/alaia/cuerpo`, el chip “Juego” y los archivos del juego; el catálogo y los signos siguen funcionando.

## Open Questions

- ¿La familia quiere que los brazos y las piernas también se coloquen como piezas?
- ¿El sombrero debe ser este bolero oscuro u otro modelo?
- ¿Quiere añadir más piezas (pelo, dientes) en una segunda ronda?