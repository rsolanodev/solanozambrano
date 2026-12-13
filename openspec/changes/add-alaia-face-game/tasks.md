## 1. Datos y contenido

- [x] 1.1 Crear `src/lib/alaia-face-game.ts` con siete rondas individuales, nombres, indicaciones, etiquetas, coordenadas, zonas de destino y signos reutilizados.
- [x] 1.2 Separar los dos ojos y las dos orejas en piezas independientes, con etiquetas “un ojo / el otro ojo” y “una oreja / la otra oreja”.
- [x] 1.3 Enlazar `ojo`, `oreja`, `nariz` y `boca` con `getBodyPart` para no duplicar imágenes, textos alternativos ni créditos.
- [x] 1.4 Dejar el sombrero sin `signPart`, con una nota que avisa de que no tiene signo en el banco CNSE.
- [x] 1.5 Mantener `isDropOnFace` con geometría elíptica en porcentaje y protección para lienzos sin tamaño.
- [x] 1.6 Crear `src/lib/alaia-face-game.test.ts` con siete rondas, individualidad de ojos y orejas, signos, sombrero, coordenadas y casos de destino dentro/fuera.

## 2. MrPotato y tablero

- [x] 2.1 Crear `MrPotatoParts.tsx` con una versión propia del señor Potato: patata marrón redondeada, brazos, piernas, guantes blancos, zapatos azules, orejas rojas, ojos blancos con pupila negra, nariz naranja, bigote negro y sombrero negro. Referencia visual: icono Tango GPL de Wikimedia Commons, sin copiar el SVG.
- [x] 2.2 Reutilizar las mismas formas en la figura, la pieza arrastrable y la silueta de destino.
- [x] 2.3 Dibujar la pieza sin tarjeta blanca ni fondo; solo la forma con sombra. La bandeja solo delimita el área de agarre.
- [x] 2.4 Crear un escenario 2:3 que ocupe el alto disponible en móvil y un escenario grande en escritorio.
- [x] 2.5 Implementar arrastre con Pointer Events, captura, `touch-action: none` y zona elíptica generosa.
- [x] 2.6 Añadir la alternativa de dos toques: seleccionar la pieza y tocar su hueco.
- [x] 2.7 Gestionar foco, anuncio `aria-live`, progreso “N de 7”, reinicio y enlaces de vuelta y créditos.
- [x] 2.8 Crear `FaceGame.module.css` con cabecera compacta, escenario flexible, bandeja inferior, foco visible y `prefers-reduced-motion`.
- [x] 2.9 Mantener la paleta de la ilustración (marrón, negro, rojo, naranja, blanco y azul) aislada de los tokens de interfaz.

## 3. Entrada desde Mi cuerpo

- [x] 3.1 Crear `FaceGameCard.tsx` con MrPotato completo, descripción, CTA visual y enlace a `/alaia/cuerpo/juego`.
- [x] 3.2 Insertar la tarjeta entre el hero y la cuadrícula de `/alaia/cuerpo`.
- [x] 3.3 Actualizar el texto de Mi cuerpo para mencionar a MrPotato.
- [x] 3.4 Añadir el chip “Juego” y la nueva descripción en `alaia-apps.ts`.
- [x] 3.5 Crear `src/app/alaia/cuerpo/juego/page.tsx` con metadatos propios.

## 4. Pruebas

- [x] 4.1 Cubrir en `FaceGame.test.tsx` la primera pieza, las siete rondas, el foco, el signo, el sombrero, los dos toques, el arrastre dentro/fuera, el reinicio y la ausencia de audio/vídeo.
- [x] 4.2 Verificar que las imágenes del juego son locales y que los enlaces de vuelta y créditos son correctos.
- [x] 4.3 Ampliar `cuerpo/page.test.tsx` con el enlace “Jugar con MrPotato”.
- [x] 4.4 Ampliar `alaia/page.test.tsx` con el chip “Juego” y la descripción actualizada.
- [x] 4.5 Verificar que los dos ojos y las dos orejas son rondas distintas con destinos distintos.

## 5. Documentación

- [x] 5.1 Actualizar `DESIGN_ALAIA.md` con la ruta, la tarjeta, MrPotato, las siete piezas individuales, el escenario 2:3, el arrastre sin tarjeta y el sombrero.
- [x] 5.2 Añadir el juego al mapa de pantallas de `DESIGN.md`.
- [x] 5.3 Actualizar `AGENTS.md` con la ruta, los archivos, los datos, los tests y la nota de medios.

## 6. Calidad y validación

- [x] 6.1 Ejecutar `npm test` y dejar los 94 tests en verde.
- [x] 6.2 Ejecutar `npm run lint` sin errores.
- [x] 6.3 Ejecutar `npx tsc --noEmit` sin errores.
- [x] 6.4 Ejecutar `npm run build` y comprobar que `/alaia/cuerpo/juego` se genera.
- [x] 6.5 Revisar el juego en 390×844 y 1280×900 con capturas reales.
- [x] 6.6 Revisar que no hay audio, vídeo, peticiones externas ni autoplay.
- [x] 6.7 Revisar que el arrastre no muestra tarjeta blanca y que la pieza se ve sobre la cara.
- [ ] 6.8 Pedir a la familia que revise el nombre de MrPotato, el parecido con el señor Potato de Toy Story, los brazos y piernas y el sombrero.