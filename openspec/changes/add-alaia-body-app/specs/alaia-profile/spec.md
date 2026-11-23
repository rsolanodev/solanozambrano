## MODIFIED Requirements

### Requirement: Launcher "Mundo de Alaia"
El launcher de Alaia SHALL mostrar las apps disponibles como tarjetas grandes y accesibles; en esta entrega, Animales y Mi cuerpo. Cada tarjeta MUST incluir nombre, logo, descripción y chips propios, y MUST navegar a su ruta. El launcher MUST ofrecer un enlace de vuelta al selector familiar.

#### Scenario: Abrir la app Animales
- **WHEN** la persona usuaria activa la tarjeta "Animales"
- **THEN** el sistema navega a `/alaia/animales`
- **AND** la tarjeta muestra el número de animales, los sonidos reales y los signos LSE

#### Scenario: Abrir la app Mi cuerpo
- **WHEN** la persona usuaria activa la tarjeta "Mi cuerpo"
- **THEN** el sistema navega a `/alaia/cuerpo`
- **AND** la tarjeta muestra el número de partes y los signos LSE

#### Scenario: Volver al selector familiar
- **WHEN** la persona usuaria activa el enlace de vuelta
- **THEN** el sistema navega a `/`

### Requirement: Launcher adecuado para 1-3 años
El launcher SHALL usar objetivos táctiles grandes, texto mínimo y una jerarquía visual en la que las tarjetas de las apps sean el elemento principal; MUST NOT mostrar placeholders de apps no disponibles ni enlaces externos en el flujo principal.

#### Scenario: Solo apps disponibles
- **WHEN** se renderiza el launcher
- **THEN** aparecen Animales y Mi cuerpo como apps disponibles
- **AND** no aparece ningún placeholder de app no disponible

#### Scenario: Dos apps en móvil
- **WHEN** el launcher se muestra en un móvil
- **THEN** las dos tarjetas se apilan
- **AND** cada tarjeta sigue siendo un objetivo táctil grande
- **AND** la acción principal de cada tarjeta es entrar en su app