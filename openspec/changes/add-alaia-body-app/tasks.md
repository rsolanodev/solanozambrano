## 1. Datos y contenido

- [ ] 1.1 Crear `src/lib/alaia-body.json` con las 14 partes (cuerpo, cabeza, pelo, ojo, oreja, nariz, boca, dientes, lengua, brazo, mano, dedo, pierna, pie), su grupo, dibujo, signo, textos alternativos, indicación y créditos.
- [ ] 1.2 Crear `src/lib/alaia-body.ts` con los tipos `BodyPart` y `BodyGroup`, la importación tipada del JSON y los helpers `alaiaBodyParts`, `alaiaBodyPartCount` y `getBodyPart`.
- [ ] 1.3 Verificar una a una las 14 páginas de la Fundación CNSE y registrar URLs explícitas de página, descarga del signo y descarga del dibujo; usar `diente.png` y `diente-dibujo.png` para Dientes.
- [ ] 1.4 Revisar los 14 textos alternativos y las 14 indicaciones para el adulto, respetando singular y plural («Ahora, señala tus dientes»).
- [ ] 1.5 Crear `src/lib/alaia-body.test.ts` con 14 entradas, ids únicos, campos completos, orden no alfabético, ausencia de `culo`, `pene` y `vulva`, y licencia CC BY-NC-SA 3.0 en cada fuente.

## 2. Medios locales

- [ ] 2.1 Crear `scripts/build-alaia-body-media.mjs` para leer el JSON, descargar los 28 originales a `tmp/alaia-body-media/` y normalizarlos con `ffmpeg` a 720×720 con relleno blanco, sin recortar.
- [ ] 2.2 Guardar los dibujos como PNG en `public/alaia/cuerpo/dibujos/` y las fotografías como JPG en `public/alaia/cuerpo/signos/`, con nombres derivados del `id`.
- [ ] 2.3 Añadir al script los modos `--force` y `--only=`, la omisión de archivos existentes y la validación de tamaño (< 300 KB dibujo, < 500 KB signo).
- [ ] 2.4 Generar `public/alaia/cuerpo/CREDITS.md` con las 14 fuentes, autoría y licencia.
- [ ] 2.5 Ejecutar el script, comprobar los 28 assets y revisar visualmente que no se han perdido manos, flechas, marcas de agua ni el encuadre del signo.
- [ ] 2.6 Ampliar `src/lib/alaia-body.test.ts` con existencia, formato, tamaño y rutas locales de los 28 assets.

## 3. Hooks compartidos y Animales

- [ ] 3.1 Crear `src/app/alaia/useAlaiaPlayer.ts` con apertura, cierre, navegación circular, hash, `pushState`/`replaceState`, `popstate`, bloqueo del scroll y restauración del foco.
- [ ] 3.2 Crear `src/app/alaia/useDialogFocus.ts` con foco inicial, trampa de foco, Escape, flechas y callback opcional para Espacio.
- [ ] 3.3 Refactorizar `src/app/alaia/animales/page.tsx` para usar `useAlaiaPlayer`, manteniendo la reproducción de audio dentro del gesto de la persona usuaria.
- [ ] 3.4 Refactorizar `AnimalPlayer.tsx` para usar `useDialogFocus`, conservando vídeo, audio, barras, «Otra vez» y todos los estados existentes.
- [ ] 3.5 Ejecutar los tests actuales de Animales y corregir cualquier regresión de foco, historial, teclado o reproducción.
- [ ] 3.6 Añadir tests de los hooks si la extracción deja comportamiento que no cubran ya los tests de las dos apps.

## 4. Launcher de dos apps

- [ ] 4.1 Ampliar `AlaiaApp` en `src/lib/alaia-apps.ts` con `description`, `logo` y `chips`; añadir la entrada de Mi cuerpo con 14 partes, dibujos y signos LSE.
- [ ] 4.2 Crear `CuerpoLogo.tsx` (o el logo definitivo de Mi cuerpo) con el estilo Crayon y su etapa de color.
- [ ] 4.3 Actualizar `src/app/alaia/page.tsx` para renderizar una cuadrícula de dos tiles, resolver el logo por app y leer descripción y chips de los datos.
- [ ] 4.4 Actualizar `launcher.module.css` para una columna en móvil, dos desde 800 px, escenario de logo más compacto, hover, foco visible y CTA no anidado.
- [ ] 4.5 Ampliar el lead del launcher para cubrir las dos apps sin perder el tono cálido.
- [ ] 4.6 Actualizar `src/app/alaia/page.test.tsx`: dos enlaces, nombres accesibles, rutas, chips de cada app, descripción, enlace de vuelta y ausencia de placeholders.
- [ ] 4.7 Revisar el launcher en móvil y tablet: dos tarjetas apiladas, objetivos táctiles grandes y scroll cómodo.

## 5. Cuadrícula de Mi cuerpo

- [ ] 5.1 Crear `src/app/alaia/cuerpo/page.tsx` como client component con topbar, hero, cuadrícula, pie con créditos y estado del detalle mediante `useAlaiaPlayer`.
- [ ] 5.2 Crear `BodyCard.tsx` y `BodyCard.module.css` con dibujo cuadrado, nombre, etiqueta accesible «Ver la nariz» / «Ver los dientes», foco visible y hover del sistema.
- [ ] 5.3 Aplicar el layout responsive de 2 columnas en móvil, 3 en tablet y 4 en escritorio, con áreas seguras y objetivos de 44 px mínimo.
- [ ] 5.4 Crear `src/app/alaia/cuerpo/page.test.tsx` con 14 tarjetas, etiquetas accesibles, apertura del detalle y ausencia de `<audio>` y `<video>`.
- [ ] 5.5 Comprobar que el orden de la cuadrícula es el del catálogo y no el alfabético.

## 6. Detalle y signo

- [ ] 6.1 Crear `BodyPlayer.tsx` y `BodyPlayer.module.css` con diálogo, cerrar 48 px, contador «N de 14», marco de medios, nombre, indicación y flechas 56 px.
- [ ] 6.2 Implementar el cambio dibujo/signo con `aria-pressed`, etiquetas «Ver signo LSE» / «Ver dibujo» y texto alternativo descriptivo del signo.
- [ ] 6.3 Integrar `useDialogFocus` y el historial de `useAlaiaPlayer`: foco inicial en cerrar, trampa de foco, Escape, flechas, botón atrás, `inert` en el fondo y bloqueo del scroll.
- [ ] 6.4 Implementar la restauración del foco a la tarjeta de origen al cerrar.
- [ ] 6.5 Añadir tests de detalle: abrir Nariz, indicación, contador, cambio a signo y vuelta, siguiente/anterior circular, cerrar, Escape, atrás, foco y trampa de foco.
- [ ] 6.6 Verificar que no existe ningún elemento de audio o vídeo y que no se solicita ningún archivo sonoro.
- [ ] 6.7 Ajustar el detalle para que quepa sin scroll en 844 px de alto y permita scroll interno en viewports más bajos.
- [ ] 6.8 Revisar `prefers-reduced-motion`: sin animación de entrada ni transiciones no esenciales.

## 7. Créditos de Mi cuerpo

- [ ] 7.1 Crear `src/app/alaia/cuerpo/creditos/page.tsx` y su CSS Module con topbar, hero, 14 tarjetas de fuente, autoría, licencia y enlace de vuelta a `/alaia/cuerpo`.
- [ ] 7.2 Añadir el enlace «Créditos y fuentes» al pie de la cuadrícula de Mi cuerpo.
- [ ] 7.3 Crear `src/app/alaia/cuerpo/creditos/page.test.tsx` con 14 fuentes, enlaces externos (`target="_blank"`, `rel="noreferrer"`), nombres accesibles, licencia y enlace de vuelta.
- [ ] 7.4 Confirmar que `/alaia/animales/creditos` sigue intacta y que cada app conserva su propia ruta de créditos.

## 8. Documentación

- [ ] 8.1 Actualizar `DESIGN_ALAIA.md` con la ruta `/alaia/cuerpo`, la cuadrícula, el detalle, el cambio dibujo/signo, la ausencia de audio y los créditos.
- [ ] 8.2 Actualizar la sección «App tile (Alaia)» y el mapa de pantallas de `DESIGN.md` para el launcher de dos apps.
- [ ] 8.3 Actualizar `AGENTS.md` con la nueva ruta, los archivos de datos y medios, el script y el estado de la app.

## 9. Calidad y validación

- [ ] 9.1 Ejecutar `npm test` y dejar todos los tests en verde.
- [ ] 9.2 Ejecutar `npm run lint` y corregir avisos o errores.
- [ ] 9.3 Ejecutar `npx tsc --noEmit` y corregir los errores de tipos.
- [ ] 9.4 Ejecutar `npm run build` y verificar que `/alaia/cuerpo` y `/alaia/cuerpo/creditos` se generan correctamente.
- [ ] 9.5 Levantar el servidor de desarrollo y probar `/`, `/alaia`, `/alaia/cuerpo`, las 14 partes, el cambio de signo, siguiente/anterior, cerrar, créditos y viewport móvil.
- [ ] 9.6 Verificar en la pestaña Network que no se solicita ningún medio a un dominio externo y que no hay peticiones de audio o vídeo.
- [ ] 9.7 Revisar foco, teclado, lector de pantalla, contraste y objetivos táctiles en las rutas nuevas.
- [ ] 9.8 Confirmar que no se ha reintroducido `data-profile-theme` ni ningún tema por perfil.
- [ ] 9.9 Pedir a la familia que revise los 14 dibujos, signos e indicaciones antes de cerrar el cambio.