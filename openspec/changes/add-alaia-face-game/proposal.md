## Why

Alaia tiene dos años y está aprendiendo las partes de la cara en LSE. Ya puede tocar los dibujos y ver los signos de Mi cuerpo, pero falta una actividad corta, visual y repetible que una el vocabulario con el juego motor de arrastrar. Necesita un personaje grande y reconocible en el móvil, piezas que se puedan coger sin que un fondo blanco tape la cara y una sola pieza cada vez para no perderse.

## What Changes

- Añadir el juego de MrPotato en `/alaia/cuerpo/juego`: una versión propia del señor Potato de Toy Story, con cuerpo de patata, brazos, piernas, zapatos y sombrero oscuro.
- Siete piezas individuales, una a una: un ojo, el otro ojo, una oreja, la otra oreja, la nariz, la boca y el sombrero. Ningún par se coloca de golpe.
- Añadir una tarjeta de invitación al principio de `/alaia/cuerpo` que enlaza al juego.
- Poner al personaje en un escenario 2:3 que ocupa el alto disponible en móvil, con una cabecera compacta y la bandeja de la pieza abajo. En escritorio, escenario grande a la izquierda y controles a la derecha.
- Quitar la tarjeta blanca de la pieza: el arrastre muestra solo la forma de la pieza sobre la cara. La bandeja solo delimita la zona de agarre.
- Mantener la zona de destino generosa, la silueta discontinua y la alternativa de dos toques. Al acertar, la pieza se queda, aparece la siguiente y el foco pasa a ella.
- Reutilizar los signos CNSE de `ojo`, `oreja`, `nariz` y `boca` bajo demanda. Los dos ojos comparten el signo de ojo, las dos orejas el de oreja y el sombrero es un extra sin signo en el banco CNSE.
- Mostrar progreso “N de 7”, celebrar a MrPotato completo y permitir reiniciar.
- Sin audio, sin vídeo, sin backend y sin enlaces externos en el flujo principal. La atribución sigue en `/alaia/cuerpo/creditos`.
- Actualizar pruebas y documentación.

## Capabilities

### New Capabilities

- `alaia-face-game`: juego de siete rondas individuales, personaje de cuerpo completo, arrastre sin tarjeta, dos toques, signos LSE bajo demanda, progreso, final y reinicio.

### Modified Capabilities

- `alaia-body`: la cuadrícula incorpora la tarjeta de invitación al juego; el juego reutiliza el catálogo y los signos de Mi cuerpo sin duplicar medios.

## Impact

- Ruta nueva: `/alaia/cuerpo/juego`.
- Código: `src/lib/alaia-face-game.ts`, `src/app/alaia/cuerpo/FaceGame.tsx`, `MrPotatoParts.tsx`, `FaceGameCard.tsx`, `src/app/alaia/cuerpo/juego/page.tsx` y sus CSS Modules.
- Datos: no se añaden ni modifican medios; se reutilizan 4 signos CNSE de `public/alaia/cuerpo/signos/`.
- Documentación: `DESIGN_ALAIA.md`, `DESIGN.md` y `AGENTS.md`.
- Tests: `src/lib/alaia-face-game.test.ts`, `src/app/alaia/cuerpo/FaceGame.test.tsx`, `src/app/alaia/cuerpo/page.test.tsx` y `src/app/alaia/page.test.tsx`.
- Sin cambios de API, backend, base de datos ni dependencias de runtime.