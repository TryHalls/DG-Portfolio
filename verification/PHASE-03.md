# Verificación de fase 03 · recorrido completo

**Estado:** en commit `ea80c7f` (rama `phase-03-motion`, sin push). Pendiente de aprobación visual de Dylan. **La reverificación del 30/11/2026 falla**: ver la última sección; las tablas anteriores a ella son el informe original.

## Qué contiene

La portada recorre seis escenas fijadas y dos bloques de lectura, según `specification/CONTENT-MAPPING.md`:

| Orden | Sección | Componente | Mecanismo |
|---|---|---|---|
| 1 | Identidad DG (`.scene`) | Scene + IdentityPlates | Fusión de láminas, dos mensajes, salida con máscara (fase 02) |
| 2 | Pausa Café (`#pausa-cafe`) | Campaign | Tres estados Idea → Identidad → Cartel, halo cálido, nombre de fase en gran cuerpo |
| 3 | Error 404 (`#error-404`) | Story | Lámina vertical que bascula, tira de tres planos, notas periféricas, «Ver nota de montaje» |
| 4 | Lectura · notas (`#notas`) | Reading notes | Tres tarjetas; carrusel con scroll-snap en móvil |
| 5 | Método (`#metodo`) | Method | Brief → espera → revisión humana → aplicación, texto escrito por progreso |
| 6 | Archivo (`#archivo`) | Archive | Mosaico que se abre sobre una pieza central con accesos a fichas |
| 7 | Lectura · catálogo (`#trabajo`) | Reading | Tres casos principales |
| 8 | Perfil (`#perfil`) | Profile | Órbita de piezas alrededor del monograma, CTA al videocurrículum |

Un único controlador (`src/scripts/journey.ts`) mide las secciones, calcula el progreso por escena y delega en `identity-scene.ts` y `chapter-motion.ts`. Lenis solo con puntero fino; tacto nativo.

Fichas generadas: identidad-dg, pausa-cafe, error-404, calculated-motion, videocurriculum, estrategia, anuncio-de-boligrafos.

## Evidencias

| Prueba | Resultado | Fuente |
|---|---|---|
| Recorrido en 6 tamaños (Chromium 156) | 0 errores de página/consola | `evidence/phase-03/chromium.json` (30/11/2026 09:11 UTC) |
| WebKit 27.2 en 1440 y 390 | 0 errores | `evidence/phase-03/webkit.json` (09:15 UTC) |
| Recarga a mitad de escena | Progreso 0,61 → 0,61 | chromium.json |
| Resize durante pin | 0,61 → 0,61 | chromium.json |
| Atrás desde ficha | Vuelve a 0,50 | chromium.json |
| Movimiento reducido | Lectura en flujo | chromium.json |
| Capturas por escena y estado | 1440 × 900 y 390 × 844 | `evidence/phase-03/{1440x900,390x844}/` |
| `npm run check` / `npm run build` | 0 errores, 8 páginas (re-ejecutado el 30/11/2026 14:25 UTC, Node 22, en una copia del árbol) | salida de comandos |
| Revisión visual de 8 secciones × 3 posiciones | Sin solapes, sin overflow horizontal (scrollWidth = viewport), sin errores de consola | capturas de revisión de Claude, 14:30 UTC |
| Contenido de `dist/` | Sin referencias a Drive, Canva ni proyectos excluidos; 564 KB | grep sobre dist |

## Diferencias y limitaciones conocidas

- **Todas las piezas de Pausa Café, Error 404, archivo y perfil son composiciones CSS propias etiquetadas «maqueta DG».** No hay evidencia académica real todavía: depende de exportar y autorizar los materiales (fase 04).
- El menú móvil ordena Inicio, Método, Perfil, Trabajo; el de escritorio, Inicio, Trabajo, Método, Perfil. Menor; unificar en fase 04/06.
- Rendimiento del recorrido completo no comparado aún con fase 02 en condiciones equivalentes (`scripts/measure-phase-03.mjs` existe; resultados no registrados).
- Safari iOS físico, dispositivos reales y lectores de pantalla: sin probar.
- La fidelidad visual frente a Symmetry no se deduce de las pruebas: requiere revisión de Dylan.

## Reverificación sobre `ea80c7f` (30/11/2026, tarde)

Entorno: Debian 13, Node 24.22.3, Chromium headless shell 156.0.8078.4. `npm ci`, `npm run check` (0 errores) y `npm run build` (8 páginas) correctos. WebKit no instalado: sin ejecutar.

`node scripts/verify-phase-03.mjs` **falla** en la recarga. La evidencia previa (`chromium-previo-20261130T0911.json`) no contiene las claves `traversal`, `beforeCase` ni `returnState` que escribe el script actual: se generó con otra versión del script (VERIFICADO; motivo DESCONOCIDO).

| ID | Defecto | Reproducción | Causa | Estado |
|---|---|---|---|---|
| D1 | Recargar vuelve al inicio de la portada | `#metodo` a 0,61 (1440: y=13492; 390: y=12562) y recargar: y=0. 10/10 | VERIFICADO: `history.replaceState` en `pagehide` (`journey.ts:112`) no persiste tras recarga en este Chromium; ocurre también en una página mínima. Atrás sí restaura. Navegador real: DESCONOCIDO | Sin corregir; **Corregido 30/11 15:45 UTC**: la posición se guarda además en `sessionStorage` (debounce 200 ms y `pagehide`) y se lee en recargas. Comprobado: 0,610 → 0,610 en 1440 y 390 |
| D2 | Cambiar el ancho en emulación móvil pierde la posición | 390×844 → 768×748: 0,61 → 0,9998. → 844×390: acaba en -4,13. 3/3. Puntero fino 390→768 correcto | VERIFICADO: el navegador mueve `scrollY` antes de que el controlador restaure; `layout()` (`journey.ts:74`) lo toma como scroll del usuario y `configure()` calcula la posición con medidas antiguas. No es scroll anchoring (`overflow-anchor:none` no cambia). Dispositivo físico: DESCONOCIDO | Sin corregir; **Corregido**: `configure()` ancla en la última posición pintada, y `layout()` restaura salvo que hubiera entrada del usuario (rueda, tacto, teclado, puntero) tras el cambio. Comprobado en emulación táctil con 768×748, 844×390, 390×844 y 1024×768: la fracción se mantiene (0,61; 0,59 tras pasar por el modo apaisado, donde el movimiento se desactiva por `min-height:540px`) |
| D3 | `journey-ready` seguía activo 250 ms tras activar movimiento reducido | 1 fallo en la secuencia completa a 1440; no reproducido en ejecuciones posteriores | DESCONOCIDO | Intermitente |
| V1 | Antetítulo de Método ilegible | y=13076 (1440): 12 px × 0,46 ≈ 5,5 px. 390: ≈ 8 px | VERIFICADO: `.method-title` escala todo el bloque (`journey.css:115`, `:151`) | Decide Dylan; **Corregido**: el antetítulo se contra-escala (`journey.css`), tamaño efectivo 12,1 px en 1440 y 390 en todos los estados |
| V2 | Dos textos superpuestos si el scroll se detiene en un cambio | Hero 0,65–0,68 (1440 y=1544); Pausa Café (y=5357) y Error 404: franjas de unos 70–90 px | VERIFICADO: fundido cruzado ligado al scroll. Si es intencionado, DESCONOCIDO | Decide Dylan |
| V3 | El disco tapa «Calculated Motion» en la carátula | Archivo a 0,50 (1440 y=17576; 390 y=16393) | VERIFICADO en captura; composición de maqueta | Decide Dylan |

Resto de comprobaciones: con una copia temporal del script que guarda la posición antes de recargar y solo registra D2, los seis tamaños pasan en dos ejecuciones (Atrás, rueda, tacto, carrusel, anclas, movimiento reducido, sin JS, contenido público).

Capturas y scripts de reproducción: `evidence/phase-03-aprobacion/`.



## Revisión tras correcciones (30/11/2026 15:50 UTC)

- Cambios solo en `src/scripts/journey.ts` y `src/styles/journey.css`.
- `npm run check`: 0 errores. `npm run build`: 8 páginas.
- `scripts/verify-phase-03.mjs` sin modificar, Chromium (`/opt/pw-browsers/chromium`, Node 22): 6 tamaños OK, incluida la recarga.
- Capturas nuevas en `verification/evidence/phase-03-correccion/` (45 por tamaño). Las de `phase-03` y `phase-03-aprobacion` no se han tocado. Sin la hoja de comparación con Symmetry: faltaba `research/evidence` en el entorno de prueba.
- **No verificado:** WebKit (no se pudo descargar en el entorno remoto; falta ejecutarlo en tu equipo), D3 (intermitente, no reproducido), navegador y móvil reales.
- V2 y V3 siguen abiertos por decisión de Dylan.

## Defecto D4 (30/11/2026, al iniciar la fase 04)

Entorno: Debian 13, Node 24.22.3, Chromium headless shell 156.0.8078.4. `verify-phase-03.mjs` sin modificar fallaba en `535a8b6` (progreso 0,61 → 1,69 tras recargar).

- **Reproducción:** reposar en `#archivo`, saltar a `#metodo` 0,61 (1440: y=13492; 390: y=12562) y recargar antes de 200 ms: se vuelve a `#archivo` (1440: y=17576; 390: y=16393). 5 de 6 ejecuciones. Capturas en `evidence/phase-04/d4/`.
- **Causa (VERIFICADO):** el `replaceState` de `pagehide` no persiste en la recarga, así que `history.state` conserva el último reposo y tenía prioridad sobre `sessionStorage`, que sí recibe la posición final.
- **Corrección:** en recargas manda `sessionStorage`; Atrás sigue usando `history.state` (`journey.ts`).
- **Regresión:** 12 de 12 recargas correctas; `verify-phase-03.mjs` pasa en los seis tamaños.
