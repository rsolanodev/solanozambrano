## Purpose

Define el catálogo de partes del cuerpo de Alaia, su cuadrícula, el detalle visual con dibujo y signo LSE, la navegación accesible y los créditos de la app Mi cuerpo.

## ADDED Requirements

### Requirement: Catálogo de catorce partes del cuerpo
El sistema SHALL definir un catálogo de 14 partes del cuerpo con identificador único, nombre en español, grupo, dibujo local, fotografía local del signo, texto alternativo del signo, indicación para el adulto y créditos de la fuente. El catálogo MUST NOT incluir `culo`, `pene` ni `vulva` en esta entrega.

#### Scenario: Catálogo completo
- **WHEN** se carga el catálogo de Mi cuerpo
- **THEN** contiene exactamente 14 partes
- **AND** todos los identificadores son únicos
- **AND** cada parte tiene nombre, grupo, dibujo, signo, texto alternativo, indicación y créditos

#### Scenario: Orden de aprendizaje
- **WHEN** se muestra la cuadrícula
- **THEN** las partes aparecen en el orden definido por el catálogo, de la cabeza a los pies
- **AND** el orden no es alfabético

#### Scenario: Partes íntimas fuera de la entrega
- **WHEN** se valida el catálogo
- **THEN** no contiene las partes `culo`, `pene` ni `vulva`

### Requirement: Medios locales y optimizados
Cada parte SHALL tener un dibujo y una fotografía del signo servidos desde rutas locales bajo `/alaia/cuerpo/`. La app MUST NOT solicitar dibujos ni signos a la Fundación CNSE ni a ningún otro dominio en runtime. Cada dibujo MUST pesar menos de 300 KB y cada fotografía de signo menos de 500 KB.

#### Scenario: Assets presentes y válidos
- **WHEN** se valida el catálogo
- **THEN** existen 14 dibujos y 14 fotografías de signo en `public/alaia/cuerpo/`
- **AND** cada dibujo y cada signo respeta su límite de tamaño
- **AND** todas las rutas son locales

#### Scenario: Sin peticiones externas de medios
- **WHEN** se abre la cuadrícula o el detalle
- **THEN** las rutas de dibujos y signos son locales
- **AND** no se solicita ningún medio a un dominio externo

### Requirement: Cuadrícula de partes
La cuadrícula SHALL mostrar las 14 partes como botones grandes con el dibujo, el nombre y un nombre accesible que describa la acción. Cada botón MUST ser operable con teclado y MUST usar objetivos táctiles de al menos 44 px.

#### Scenario: Render de la cuadrícula
- **WHEN** se abre `/alaia/cuerpo`
- **THEN** se muestran 14 tarjetas
- **AND** cada tarjeta muestra el dibujo y el nombre de la parte
- **AND** cada tarjeta tiene un nombre accesible como "Ver la nariz" o "Ver los dientes"

#### Scenario: Navegación por teclado
- **WHEN** la persona usuaria recorre la cuadrícula con Tab
- **THEN** cada tarjeta recibe foco visible
- **AND** Enter o Espacio abre el detalle de la parte enfocada

#### Scenario: Diseño adaptable
- **WHEN** la cuadrícula se muestra en un móvil
- **THEN** usa 2 columnas
- **WHEN** se muestra en una tablet o pantalla ancha
- **THEN** usa 3 o 4 columnas
- **AND** las tarjetas mantienen objetivos táctiles grandes

### Requirement: Detalle visual de la parte
Al seleccionar una tarjeta, el sistema SHALL abrir un detalle a pantalla completa con el dibujo grande, el nombre de la parte, una indicación breve para el adulto y un botón para ver el signo LSE. El detalle MUST NOT reproducir audio ni vídeo.

#### Scenario: Abrir una parte
- **WHEN** la persona usuaria toca la tarjeta de Nariz
- **THEN** se abre el detalle con el nombre "Nariz" y su dibujo
- **AND** se muestra la indicación "Ahora, señala tu nariz"
- **AND** el contador muestra la posición de Nariz en el catálogo
- **AND** no se reproduce ningún sonido

#### Scenario: Ver el signo LSE
- **WHEN** la persona usuaria pulsa "Ver signo LSE"
- **THEN** el detalle muestra la fotografía del signo de Nariz
- **AND** la imagen tiene un texto alternativo que describe el signo
- **AND** el botón cambia a "Ver dibujo"
- **WHEN** pulsa "Ver dibujo"
- **THEN** vuelve a mostrarse el dibujo

#### Scenario: Indicaciones revisadas
- **WHEN** se valida el catálogo
- **THEN** cada indicación usa el posesivo correcto en singular o plural
- **AND** la indicación de Dientes dice "Ahora, señala tus dientes"

### Requirement: Navegación, cierre y foco
El detalle SHALL permitir ir a la parte anterior y a la siguiente con navegación circular, cerrarse con un botón grande, con Escape y con el botón atrás del navegador, y MUST devolver el foco a la tarjeta que lo abrió. Mientras está abierto MUST atrapar el foco, marcar el fondo como inerte y bloquear el scroll de la página.

#### Scenario: Siguiente y anterior
- **WHEN** la persona usuaria pulsa "Siguiente"
- **THEN** se muestra la parte siguiente del catálogo
- **WHEN** pulsa "Anterior"
- **THEN** se muestra la parte anterior

#### Scenario: Navegación circular
- **WHEN** está en la última parte y pulsa "Siguiente"
- **THEN** se muestra la primera parte
- **WHEN** está en la primera parte y pulsa "Anterior"
- **THEN** se muestra la última parte

#### Scenario: Cerrar con el botón
- **WHEN** la persona usuaria pulsa el botón de cerrar
- **THEN** el detalle desaparece
- **AND** el foco vuelve a la tarjeta de la parte

#### Scenario: Cerrar con Escape
- **WHEN** el detalle está abierto y la persona usuaria pulsa Escape
- **THEN** el detalle se cierra
- **AND** el foco vuelve a la tarjeta de la parte

#### Scenario: Cerrar con el botón atrás
- **WHEN** el detalle está abierto y la persona usuaria usa el botón atrás del navegador
- **THEN** el detalle se cierra sin abandonar `/alaia/cuerpo`

### Requirement: Sin audio ni vídeo
La app MUST ser completamente visual: no SHALL incluir elementos `<audio>` ni `<video>`, no SHALL reproducir sonido y no SHALL depender de voz sintetizada ni de archivos de audio.

#### Scenario: Ningún medio sonoro
- **WHEN** se carga o se usa `/alaia/cuerpo`
- **THEN** la página no contiene elementos de audio ni de vídeo
- **AND** no se solicita ningún archivo de audio o vídeo

### Requirement: Créditos de la app
La app SHALL ofrecer una página de créditos propia en `/alaia/cuerpo/creditos` con las 14 fuentes de la Fundación CNSE, su autoría y la licencia CC BY-NC-SA 3.0. Los enlaces externos MUST abrirse en una pestaña nueva con `rel="noreferrer"` y MUST incluir un nombre accesible que indique que abren fuera.

#### Scenario: Créditos completos
- **WHEN** se abre `/alaia/cuerpo/creditos`
- **THEN** se listan las 14 partes con su enlace a la Fundación CNSE
- **AND** se muestra la licencia CC BY-NC-SA 3.0
- **AND** todos los enlaces externos tienen `target="_blank"` y `rel="noreferrer"`

#### Scenario: Volver a Mi cuerpo
- **WHEN** la persona usuaria pulsa el enlace de vuelta
- **THEN** el sistema navega a `/alaia/cuerpo`

### Requirement: Launcher con acceso a Mi cuerpo
El launcher de Alaia SHALL presentar Mi cuerpo como una app disponible más, con su propia tarjeta, logo, descripción y chips, y MUST navegar a `/alaia/cuerpo` al activarla.

#### Scenario: Abrir Mi cuerpo desde el launcher
- **WHEN** la persona usuaria activa la tarjeta "Mi cuerpo" en `/alaia`
- **THEN** el sistema navega a `/alaia/cuerpo`
- **AND** la tarjeta muestra el número de partes y la presencia de signos LSE