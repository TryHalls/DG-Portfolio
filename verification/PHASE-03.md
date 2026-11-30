# Verificación de fase 03 · recorrido completo

**Estado:** implementada en el árbol de trabajo, **sin commit** (HEAD sigue en `9e9abb1`, rama `main`). Pendiente de aprobación visual de Dylan antes de integrarla.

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
