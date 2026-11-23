## Context

Ver `proposal.md` para la motivación y `specs/` para el contrato de comportamiento.

Estado actual relevante:

- `/alaia` es un launcher con una única tarjeta grande de Animales. `src/app/alaia/page.tsx` recorre `alaiaApps`, pero renderiza siempre `<AnimalesLogo />` y escribe a mano la descripción y los chips de Animales.
- `/alaia/animales` mezcla en la página el estado del reproductor (`openIndex`), el historial (`pushState`/`replaceState`/`popstate`), el bloqueo del scroll y la restauración del foco. `AnimalPlayer` contiene la trampa de foco y el manejo de Escape/flechas/Espacio.
- El sistema visual vigente es el Crayon global de `DESIGN.md`. No hay temas por perfil ni `data-profile-theme`; no se reintroducen en este cambio.
- El cambio abierto `add-alaia-animal-sounds` define `alaia-profile` y `alaia-animal-sounds` como deltas. Este cambio modifica solo los requisitos del launcher de `alaia-profile`; el requisito de tema de ese cambio es anterior al sistema global actual y queda fuera de alcance.
- `scripts/build-alaia-media.mjs` ya descarga y procesa medios con `ffmpeg`, sin `sharp` declarado. El nuevo script reutiliza ese mismo enfoque y no añade dependencias de runtime.
- Vitest + React Testing Library sobre jsdom. `src/lib/test-setup.ts` ya mockea `play`/`pause`/`load` y `matchMedia`. La app Animales tiene tests de cuadrícula, reproductor, foco, historial y créditos que sirven de plantilla.

## Goals / Non-Goals

**Goals:**

- Añadir Mi cuerpo como una app de vocabulario visual, sin audio ni vídeo, con 14 partes y signos LSE locales.
- Convertir el launcher en una cuadrícula de dos apps sin perder la claridad para 1-3 años.
- Compartir la lógica de apertura, historial, foco y cierre entre Animales y Mi cuerpo sin acoplar sus vistas.
- Mantener los créditos separados por app y los medios servidos en local.
- Dejar el catálogo data-driven para poder añadir una parte nueva sin reescribir la UI.

**Non-Goals:**

- Voz, TTS de ElevenLabs, audio, vídeo o animaciones de signos.
- Incluir `culo`, `pene` o `vulva` en esta entrega.
- Reordenar, rediseñar o refactorizar visualmente la app Animales más allá de usar los hooks comunes.
- Un reproductor genérico único para las dos apps.
- Backend, analítica, favoritos, progreso persistente o cuentas.
- Cambiar el selector familiar, los perfiles de Albany/Rubén/Lucía/Coco o la página raíz.
- Corregir el requisito de tema del cambio antiguo `add-alaia-animal-sounds`.

## Decisions

### 1. Ruta, nombres y modelo de datos

- Ruta de la app: `/alaia/cuerpo`.
- Ruta de créditos: `/alaia/cuerpo/creditos`.
- Datos: `src/lib/alaia-body.json` + `src/lib/alaia-body.ts` con `BodyPart`, `alaiaBodyParts`, `alaiaBodyPartCount` y `getBodyPart(id)`.
- Componentes: `src/app/alaia/cuerpo/BodyCard.tsx`, `BodyPlayer.tsx`, `CuerpoLogo.tsx` y un CSS Module por pieza.
- Medios: `public/alaia/cuerpo/dibujos/<id>.png` y `public/alaia/cuerpo/signos/<id>.jpg`.

Cada entrada del JSON contiene:

- `id`, `name`, `group`.
- `drawing`, `drawingAlt`.
- `prompt` (por ejemplo, «Ahora, señala tu nariz»).
- `sign.image`, `sign.alt` y `sign.source` con `provider`, `page`, `author`, `license`, `downloadUrl` y `drawingUrl`.

**Por qué:** el JSON es la única fuente para la UI, los tests y el script de medios. Las URLs de descarga son explícitas, no derivadas del `id`, porque la fuente no es regular: `dientes` descarga `diente.png` y `diente-dibujo.png`, y algunas imágenes tienen proporciones distintas.

**Alternativas descartadas:** un array TS con las rutas (duplica datos y créditos); un modelo genérico compartido con Animales (los campos de audio/vídeo no aplican y llenaría el tipo de opcionales).

### 2. Curación de contenido y orden

Las 14 partes, en este orden:

1. Cuerpo
2. Cabeza
3. Pelo
4. Ojo
5. Oreja
6. Nariz
7. Boca
8. Dientes
9. Lengua
10. Brazo
11. Mano
12. Dedo
13. Pierna
14. Pie

El orden va de la cabeza a los pies; no es alfabético. Las indicaciones se guardan una a una para respetar singular/plural: «Ahora, señala tus dientes» frente a «Ahora, señala tu nariz».

Se excluyen `culo`, `pene` y `vulva`. La fuente los ofrece, pero para 1-3 años y para esta primera entrega no aportan al objetivo; si la familia quiere tratarlos, será una decisión de contenido aparte, con su propio texto y revisión.

**Por qué:** el orden y los textos son contenido editorial, no lógica. Guardarlos en el JSON evita condicionales de gramática y permite revisarlos sin tocar componentes.

**Alternativas descartadas:** generar la indicación con una plantilla `tu/tus` (falla con plurales y con «cuerpo»); ordenar alfabéticamente (peor para aprender y para la cuadrícula).

### 3. Fuente y pipeline de medios

La fuente es el banco de la Fundación CNSE, categoría Cuerpo (`https://www.fundacioncnse.org/educa/bancolse/cuerpo-bis.php`). Cada parte tiene:

- Un dibujo infantil del signo (`<archivo>-dibujo.png`).
- Una fotografía real de la persona signando (`<archivo>.png`).
- Página de detalle `cuerpo-<parte>.php`.
- Licencia CC BY-NC-SA 3.0.

`scripts/build-alaia-body-media.mjs`:

1. Lee `src/lib/alaia-body.json`.
2. Descarga el dibujo y la fotografía a `tmp/alaia-body-media/` con un `User-Agent` de navegador.
3. Normaliza con `ffmpeg`:
   - Dibujo: escala a 720×720 con `force_original_aspect_ratio=decrease`, relleno blanco y PNG.
   - Signo: misma escala y relleno, salida JPG de calidad alta.
4. No recorta: las flechas, manos y marcas de agua forman parte del signo y de la atribución.
5. Escribe en `public/alaia/cuerpo/` y genera `public/alaia/cuerpo/CREDITS.md`.
6. Verifica los límites (< 300 KB dibujo, < 500 KB signo) y falla si se superan.
7. Es idempotente: omite archivos existentes salvo `--force`; acepta `--only=` para regenerar un subconjunto.

**Por qué:** los originales de 945×945 pesan hasta ~900 KB y no deben servirse tal cual. `ffmpeg` ya es el procesador del script de animales; no se añade `sharp` ni otra dependencia. El relleno blanco conserva el encuadre completo del signo, a diferencia de un recorte cuadrado.

**Alternativas descartadas:** usar las URLs de CNSE en runtime (dependencia externa, latencia y licencia mal atribuida); recortar a cuadrado (pierde manos o flechas); WebP (válido, pero innecesario para 28 imágenes y añade un formato más al proyecto).

### 4. Cuadrícula y detalle

- La cuadrícula reutiliza el patrón visual de Animales: `SimpleGrid` de 2 columnas en móvil, 3 en tablet y 4 en escritorio, tarjetas `paper` con borde `line`, dibujo cuadrado y nombre en Averia.
- El botón accesible es «Ver la nariz» / «Ver los dientes»; el dibujo de la tarjeta va con `alt=""` porque el nombre está en el botón.
- El detalle es un overlay a pantalla completa con `role="dialog"`, `aria-modal="true"` y `aria-labelledby` del nombre.
- Contenido del detalle: cerrar 48 px, contador «N de 14» en pill sol, marco `paper` con el dibujo o el signo, nombre en display, indicación para el adulto, botón «Ver signo LSE» / «Ver dibujo» y flechas anterior/siguiente de 56 px.
- El botón de signo es la acción principal y usa `sky-soft` con `HandIcon`, como en Animales. Lleva `aria-pressed` y un `aria-label` explícito.
- No hay botón «Otra vez», ni barras de sonido, ni estados de audio.
- En móvil, el marco de medios usa `min(52vh, 360px)` y el diálogo permite scroll interno si la altura es menor de 844 px. El objetivo es que quepa sin scroll en un iPhone 844 px, pero sin recortar contenido en pantallas pequeñas.
- La transición de entrada es la misma de 200 ms; se desactiva con `prefers-reduced-motion`.

**Por qué:** la coherencia con Animales reduce la carga cognitiva; el detalle distinto evita que Mi cuerpo parezca una copia con otro catálogo. El dibujo es más cercano para la niña y la fotografía es la referencia clara del signo para el adulto.

**Alternativas descartadas:** mapa corporal con hotspots (más costoso, más frágil en móvil y la fuente ya ofrece dibujos contextualizados); dos vistas separadas dibujo/signo en paralelo (duplica el marco y satura en móvil).

### 5. Hooks compartidos, no un reproductor genérico

Se extraen dos hooks:

- `src/app/alaia/useAlaiaPlayer.ts`: estado de apertura, índice actual, navegación circular, hash e historial, bloqueo del scroll, restauración del foco y `popstate`. Recibe la lista de elementos y el `id` de cada uno; no conoce audio, vídeo ni signos.
- `src/app/alaia/useDialogFocus.ts`: foco inicial, trampa de foco, Escape y flechas. Acepta callbacks opcionales (`onClose`, `onPrevious`, `onNext`, `onSpace`); el Espacio solo se usa en Animales.

`AnimalsPage` y `AnimalPlayer` pasan a usar estos hooks. `AnimalPlayer` conserva su vista, su audio, su vídeo y sus barras. `BodyPage` y `BodyPlayer` los usan con su propia vista.

**Por qué:** el historial, el foco y el scroll son exactamente la lógica que no queremos que diverja entre apps, y es donde están los fallos de accesibilidad. Un componente de reproductor único obligaría a props opcionales para vídeo, audio, reproducción, error y signo, y haría más difícil entender cada app.

**Alternativas descartadas:** duplicar la lógica en Mi cuerpo (deuda y divergencia); extraer un `AlaiaPlayer` genérico con slots (más abstracción de la necesaria para dos apps).

**Riesgo controlado:** tocar Animales puede introducir regresiones. Los tests actuales de cuadrícula, reproductor, foco, historial y créditos se mantienen sin cambios y deben pasar en verde antes de dar el cambio por cerrado.

### 6. Launcher de dos apps

`src/lib/alaia-apps.ts` pasa a:

```ts
type AlaiaApp = {
  key: string;
  name: string;
  href: string;
  description: string;
  logo: "animales" | "cuerpo";
  chips: Array<{ label: string; color: "coral" | "sun" | "grass" | "sky" }>;
};
```

- Animales: 22 animales, sonidos reales, signos LSE.
- Mi cuerpo: 14 partes, dibujos, signos LSE.

El launcher renderiza una `SimpleGrid` de una columna en móvil y dos desde 800 px. Cada tile es un `Card component={Link}` completo; el CTA es un `span`, no un botón anidado. El logo se resuelve con un mapa `logo → componente` en el launcher, no dentro del archivo de datos.

Se mantiene el hero, el badge de contexto y el enlace de vuelta. El lead se amplía para cubrir las dos apps: «Animales, cuerpo y signos para tocar, mirar y aprender».

**Por qué:** el launcher ya estaba pensado para crecer; el problema es que la descripción, los chips y el logo estaban cableados a Animales. Moverlos a datos evita condicionales por app y deja la tercera app casi gratis.

**Alternativas descartadas:** dos bloques de JSX a mano (duplicación y chips inconsistentes); un menú o tabs (demasiada navegación para 1-3 años).

### 7. Créditos por app

- `/alaia/animales/creditos` se mantiene como está.
- `/alaia/cuerpo/creditos` es una página propia con 14 tarjetas, una por parte.
- Cada tarjeta muestra el nombre, un `dt` «Dibujo y signo LSE» y un `dd` con el enlace a la Fundación CNSE, autoría y licencia.
- Los enlaces externos usan `target="_blank"`, `rel="noreferrer"` y un `aria-label` que avisa de que abren fuera.
- La página reutiliza el patrón visual de créditos, no el componente de Animales (que tiene tres tipos de fuente: vídeo, audio y signo).

**Por qué:** una ruta por app mantiene la organización y permite atribuir correctamente cada conjunto de medios sin mezclar fuentes.

### 8. Accesibilidad y movimiento

- Un solo `h1` por pantalla.
- Tarjetas con foco visible de 3 px `coral-strong` y offset 4 px.
- Diálogo con foco inicial en cerrar, trampa de foco, Escape, flechas, `inert` en el fondo y bloqueo del scroll.
- Restauración del foco a la tarjeta de origen.
- Textos alternativos del signo descriptivos; el dibujo de la tarjeta es decorativo.
- Objetivos táctiles de 44 px mínimo; cerrar 48 px y flechas 56 px.
- Sin audio, sin autoplay y sin animaciones rápidas.
- `prefers-reduced-motion`: sin animación de entrada y sin transiciones no esenciales.

## Risks / Trade-offs

- **La fuente CNSE puede cambiar o retirar una imagen** → Las URLs quedan registradas por item, los medios se descargan a local y el script verifica tamaño y formato. Si una fuente desaparece, el catálogo mantiene el asset local y los créditos.
- **Las fotografías de signo pesan mucho** → Normalización a 720 px y JPG de calidad alta; el script falla si una imagen supera 500 KB.
- **El relleno blanco puede dejar mucho aire en imágenes no cuadradas** → Es preferible a recortar manos o flechas; el marco del detalle usa `object-contain` y fondo blanco.
- **Tocar Animales para extraer los hooks puede romper foco o historial** → Los tests existentes cubren esos flujos y se ejecutan antes y después del cambio. Si aparece una regresión, se puede mantener la lógica antigua en Animales y usar los hooks solo en Mi cuerpo, aunque no sería lo deseado.
- **Dos tarjetas en móvil alargan el launcher** → Se reduce la altura del escenario del logo y se mantiene una sola acción por tarjeta; el scroll vertical es aceptable.
- **El contenido íntimo queda fuera y alguien puede echarlo en falta** → Se documenta como decisión de esta entrega; se puede añadir después como conjunto revisado, no como una tarjeta suelta.
- **La spec `alaia-profile` del cambio abierto tiene un requisito de tema obsoleto** → Este cambio no lo reutiliza ni reintroduce `data-profile-theme`; la corrección de ese requisito pertenece al cambio que lo originó.

## Migration Plan

No hay migración de datos ni cambios de API. El cambio es aditivo: nuevas rutas, nuevos medios y una evolución del launcher. Rollback: eliminar la entrada de Mi cuerpo de `alaiaApps`, las rutas nuevas y los assets; Animales sigue funcionando con los hooks compartidos.

## Open Questions

- Si más adelante se quiere una voz opcional, se añadirá como acción secundaria y nunca como requisito; no cambia el diseño actual.
- Si se quiere un modo «señala en tu cuerpo» con validación, necesitará una decisión de producto y un diseño de interacción propios; la v1 solo muestra la indicación para el adulto.