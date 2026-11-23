## Why

Alaia ya tiene animales, pero su vocabulario necesita crecer hacia campos que usa todos los días. Las partes del cuerpo son el siguiente paso natural: se nombran al lavarse, vestirse, comer o jugar, y la familia las necesita en LSE para acompañar a Alaia. El banco de la Fundación CNSE ofrece dibujos y fotografías de signos del cuerpo con licencia CC BY-NC-SA 3.0, así que la app puede ser 100 % visual, sin voz ni vídeo.

## What Changes

- Añadir la app "Mi cuerpo" en `/alaia/cuerpo` con 14 partes: cuerpo, cabeza, pelo, ojo, oreja, nariz, boca, dientes, lengua, brazo, mano, dedo, pierna y pie.
- Crear una cuadrícula de tarjetas grandes con el dibujo CNSE de cada signo y un detalle a pantalla completa con el dibujo, el nombre, una indicación para el adulto y el cambio a la fotografía real del signo.
- Servir los 28 medios (14 dibujos y 14 fotografías) en local desde `public/alaia/cuerpo/`, optimizados y con créditos por app en `/alaia/cuerpo/creditos`.
- Evolucionar el launcher de Alaia de una tarjeta única a una cuadrícula de dos apps, con logo, descripción y chips por app.
- Extraer la lógica común de apertura, historial, bloqueo de scroll, foco y cierre para que Animales y Mi cuerpo la compartan, sin convertir el reproductor de animales en un componente genérico.
- Añadir pruebas de catálogo, assets, cuadrícula, detalle, accesibilidad, créditos y launcher.
- Actualizar `DESIGN_ALAIA.md`, `DESIGN.md` y `AGENTS.md` con la nueva ruta y app.

No se añade voz, vídeo, analítica, backend ni enlaces externos en el flujo infantil. Las tres partes íntimas que aparecen en la fuente CNSE (culo, pene, vulva) quedan fuera de esta entrega.

## Capabilities

### New Capabilities

- `alaia-body`: catálogo de 14 partes del cuerpo, cuadrícula, detalle visual con dibujo y signo LSE, navegación, accesibilidad, medios locales y créditos.

### Modified Capabilities

- `alaia-profile`: el launcher deja de mostrar una única app y pasa a mostrar dos apps disponibles con su propio logo, descripción y chips, manteniendo el enlace de vuelta al selector familiar.

## Impact

- Rutas nuevas: `/alaia/cuerpo`, `/alaia/cuerpo/creditos`.
- Código: `src/lib/alaia-body.json`, `src/lib/alaia-body.ts`, `src/lib/alaia-apps.ts`, `src/app/alaia/page.tsx` y su test, `src/app/alaia/cuerpo/**`, hooks compartidos bajo `src/app/alaia/`.
- Medios: 14 dibujos y 14 fotografías en `public/alaia/cuerpo/{dibujos,signos}/` (~2-3 MB), más `scripts/build-alaia-body-media.mjs` y `CREDITS.md`.
- Documentación: `DESIGN_ALAIA.md`, `DESIGN.md` (mapa de pantallas), `AGENTS.md` (rutas y comandos).
- Tests: catálogo y assets, cuadrícula, detalle, foco, historial, créditos, launcher y hooks compartidos.
- Sin cambios de API, backend, base de datos ni dependencias de runtime. Los medios se sirven estáticos desde `public/`.