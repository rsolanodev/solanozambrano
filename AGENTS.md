# SolanoZambrano · Guía de desarrollo

Guía de referencia para trabajar en **SolanoZambrano**, la web familiar de los Solano Zambrano. Reúne un selector de perfiles y un espacio propio para cada miembro de la familia. El tono es cálido y cuidado; la interfaz es Mobile-First y visual.

Estado actual: el espacio de **Alaia** (`/alaia`) cuenta con **Animales** y **Mi cuerpo**, que incluye el juego de MrPotato, y el espacio de **Rubén** (`/ruben`) cuenta con **Cocina familiar** (`/ruben/cocina`). Los demás perfiles aparecen como “Muy pronto”.

---

## La familia y para quién es cada perfil

| Perfil | Quién es | Estado |
| --- | --- | --- |
| **Albany** | 25 años. Madre de Alaia y Lucía. | Pendiente |
| **Rubén** | 26 años. Padre de Alaia y Lucía. | Activo: `/ruben` |
| **Alaia** | Hija. Es sorda y en casa todos estamos aprendiendo LSE. | Activo: `/alaia` |
| **Lucía** | Hija de Albany y Rubén, hermana de Alaia. | Pendiente |
| **Coco** | El perro de la familia: un cavalier king Charles spaniel. | Pendiente |

Cómo leer la tabla:

- **Albany y Rubén** son las personas adultas que usan la app. Sus espacios deben ser rápidos, legibles y tranquilos; nada infantilizado.
- **Alaia** es la usuaria del espacio infantil. Su sordera no es un detalle: condiciona cómo se presenta cada contenido.
- **Lucía** es hija de Albany y Rubén. Su espacio está por definir; antes de diseñarlo, pregunta qué necesita.
- **Coco** no navega solo. Su perfil es un guiño familiar: trátalo con cariño y humor, sin fingir que es un usuario real.

### Alaia y la Lengua de Signos Española (LSE)

- Alaia es sorda; la LSE es parte central de su espacio, no decoración.
- Cada animal y cada parte del cuerpo incluye el signo de la Fundación CNSE: en Animales se abre con “Ver signo LSE” y en Mi cuerpo alterna con “Ver dibujo”. El juego de MrPotato muestra el signo de la pieza actual bajo demanda; el sombrero es un extra sin signo CNSE.
- Ningún contenido debe depender solo del sonido: si algo se explica con audio, debe tener equivalente visual (imagen, signo, texto o estado visible).
- El audio nunca suena sin un toque. El vídeo va mudo y en bucle. Mi cuerpo no reproduce audio ni vídeo.
- La familia está aprendiendo LSE: mantén el vocabulario visible y correcto, usa “LSE” (no “lenguaje de señas”) y no inventes signos. Si un signo no existe en la fuente CNSE, avisa y propón alternativas.
- Conserva la atribución y la licencia CC BY-NC-SA de los signos en `/alaia/animales/creditos` y `/alaia/cuerpo/creditos`, una ruta por app.

---

## Pruebas (obligatorio)

- Cada funcionalidad nueva lleva prueba unitaria o de integración. Aplica a componentes, estado, validación, catálogo y utilidades.
- Vitest + React Testing Library sobre jsdom. Renderiza con `render` de `@/lib/test-utils` para tener el `MantineProvider`.
- Los mocks globales de `play` / `pause` / `load` y `matchMedia` viven en `src/lib/test-setup.ts`; amplía ahí si hace falta.
- Coloca el test junto al archivo que prueba (`page.test.tsx`, `layout.test.tsx`, `*.test.ts`).
- No cierres una tarea sin `npm test` en verde. Antes de entregar, pasa también `npm run lint`, `npx tsc --noEmit` y `npm run build`.

---

## Diseño

- Lee `DESIGN.md` antes de tocar cualquier pantalla. Es la fuente única del sistema Crayon: paleta, Averia Libre + Nunito, radios, sombras, componentes, movimiento y accesibilidad.
- Para el espacio de Alaia, lee además `DESIGN_ALAIA.md`: reglas de la etapa 1-3 años, launcher, tarjetas, reproductor, signos y créditos.
- No hay temas por perfil: todos comparten el mismo sistema. El perfil solo cambia nombre, icono, acento de la paleta y contenido. No reintroduzcas `data-profile-theme` ni paletas alternativas.
- Mobile-First. Objetivos táctiles de 44 px mínimo (56-64 px en acciones principales), foco visible, contraste AA y respeto a `prefers-reduced-motion`.
- Textos en español de España, tuteo cálido y frases breves. Sin emojis en la UI: usa los doodles del sistema.

---

## Rutas y estado

| Ruta | Pantalla | Estado |
| --- | --- | --- |
| `/` | Selector familiar (5 perfiles) | Activo |
| `/ruben` | Launcher “Espacio de Rubén” (1 app) | Activo |
| `/ruben/cocina` | Cocina familiar (30 platos, 4 bloques, compra y congelador) | Activo |
| `/alaia` | Launcher “Mundo de Alaia” (2 apps) | Activo |
| `/alaia/animales` | Cuadrícula de 22 animales | Activo |
| `/alaia/animales/creditos` | Fuentes y licencias de Animales | Activo |
| `/alaia/cuerpo` | Cuadrícula de 14 partes del cuerpo | Activo |
| `/alaia/cuerpo/juego` | Juego de MrPotato | Activo |
| `/alaia/cuerpo/creditos` | Fuentes y licencias de Mi cuerpo | Activo |

El catálogo de animales tiene 22 animales: 9 de granja, 4 mascotas y 9 salvajes. El catálogo de Mi cuerpo tiene 14 partes, de la cabeza a los pies; `culo`, `pene` y `vulva` quedan fuera de esta entrega.

---

## Arquitectura

- `src/lib/profiles.ts`: fuente de verdad de los perfiles. Añade `href` solo cuando la ruta exista; sin `href`, la tarjeta se muestra deshabilitada como “Muy pronto”.
- `src/lib/ruben-apps.ts`: apps del launcher de Rubén, con logo, descripción y chips por app.
- `src/lib/ruben-cocina.ts` y `src/lib/ruben-cocina-storage.ts`: catálogo de los 30 platos (fuente CSV), 4 bloques de batch cooking, lista de Mercadona Online, guía de congelador y persistencia local (`localStorage` + exportar/importar JSON).
- `src/lib/alaia-apps.ts`: apps del launcher de Alaia, con logo, descripción y chips por app.
- `src/lib/alaia-animals.json`: fuente de verdad de animales, medios y créditos. `alaia-animals.ts` expone los tipos y helpers.
- `src/lib/alaia-body.json`: fuente de verdad de las 14 partes del cuerpo, dibujos, signos y créditos. `alaia-body.ts` expone `BodyPart`, `BodyGroup`, `alaiaBodyParts`, `alaiaBodyPartCount`, `getBodyPart` y `bodyPartActionLabel`.
- `src/lib/alaia-face-game.ts`: fuente de verdad del juego de MrPotato. Define las siete rondas individuales, sus coordenadas, sus zonas de destino, los signos reutilizados y el helper `isDropOnFace`.
- `src/app/alaia/cuerpo/FaceGame.tsx`, `MrPotatoParts.tsx` y `FaceGameCard.tsx`: tablero a pantalla completa, figura completa (patata marrón, brazos, piernas, guantes, zapatos y sombrero), piezas SVG, tarjeta de invitación y ruta `/alaia/cuerpo/juego`. La paleta local de la ilustración (marrón, negro, rojo, naranja, blanco y azul) no se usa en la interfaz; el SVG es propio y toma como referencia visual el icono Tango GPL de Wikimedia Commons.
- `src/app/alaia/useAlaiaPlayer.ts` y `src/app/alaia/useDialogFocus.ts`: apertura, historial, scroll, foco y teclado compartidos por Animales y Mi cuerpo. Las vistas siguen siendo independientes.
- `src/app`: rutas del App Router. Cada pantalla tiene su CSS Module al lado.
- `src/components`: piezas compartidas (`BrandMark`, `BackButton`, `Marker`, `PageDoodles`, `CrayonDoodles`).
- `src/theme.ts` y `src/styles/design-tokens.css`: tema Mantine y tokens CSS. No dupliques valores fuera de ahí.
- `scripts/build-alaia-media.mjs`: genera vídeos, pósters, audios, signos y `CREDITS.md` de Animales a partir del JSON.
- `scripts/build-alaia-body-media.mjs`: descarga, normaliza y verifica los dibujos y signos de Mi cuerpo, y genera su `CREDITS.md`.

### Medios de animales

No edites a mano `public/alaia/animales/**` ni `CREDITS.md`: se regeneran. El flujo completo (fuentes válidas, recorte, normalización, verificación y pruebas) está en la skill `.agents/skills/alaia-animals/SKILL.md`; cárgala siempre que toques animales o medios. Para comprobar el resultado:

```bash
node .agents/skills/alaia-animals/scripts/verify-media.mjs
```

### Medios de Mi cuerpo

No edites a mano `public/alaia/cuerpo/**` ni su `CREDITS.md`: se regeneran. Los 14 dibujos (PNG) y las 14 fotografías de signo (JPG) se normalizan a 720×720 con relleno blanco, sin recortar, y el script falla si un dibujo supera 300 KB o un signo 500 KB.

```bash
FFMPEG=/ruta/a/ffmpeg node scripts/build-alaia-body-media.mjs
FFMPEG=/ruta/a/ffmpeg node scripts/build-alaia-body-media.mjs --force
FFMPEG=/ruta/a/ffmpeg node scripts/build-alaia-body-media.mjs --only=nariz,dientes
```

Los tests de `src/lib/alaia-body.test.ts` verifican que los 28 assets existen, tienen el formato correcto y respetan su tamaño.

El juego de MrPotato no añade medios: reutiliza los signos CNSE de `ojo`, `oreja`, `nariz` y `boca`, y dibuja la figura completa y las siete piezas con SVG. Sus pruebas viven en `src/lib/alaia-face-game.test.ts` y `src/app/alaia/cuerpo/FaceGame.test.tsx`.

---

## Cambios y documentación

- Los cambios de producto se planifican en `openspec/changes/<cambio>/` con `proposal.md`, `design.md` y `tasks.md`; las specs viven en `openspec/specs/`.
- Hay un cambio abierto, `add-alaia-animal-sounds`, con una tarea pendiente de revisión humana del audio (8.7).
- Si añades una pantalla o un perfil, actualiza el mapa de `DESIGN.md` y esta guía.

---

## Comandos

```bash
npm run dev        # Next.js en http://localhost:3000
npm test           # Vitest
npm run lint       # ESLint
npx tsc --noEmit   # TypeScript
npm run build      # Build de producción
```

---

## Estado pendiente

- Activar los espacios de Albany, Lucía y Coco. Cada uno necesita su ruta, su objetivo y sus pruebas antes de añadir `href`.
- Los metadatos raíz (`src/app/layout.tsx` y `src/app/layout.test.tsx`) todavía anuncian “Calendario de Tensión” y embarazo, herencia de la versión anterior. Deben pasar a describir el hub familiar.
- `README.md` está vacío.
