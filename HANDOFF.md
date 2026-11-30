# Transferencia · fase 03 (recorrido completo)

**Estado a 30/11/2026:** fase 03 en commit `ea80c7f`, rama `phase-03-motion` (sin push; `main` y `origin` siguen en `9e9abb1`). `check` y `build` pasan. `verify-phase-03.mjs` **falla** (recarga y redimensionado móvil): ver [defectos D1–D3 y V1–V3](verification/PHASE-03.md). Fase 04 detenida hasta que Dylan apruebe el recorrido o confirme qué defectos corregir.

La portada tiene seis escenas fijadas y dos bloques de lectura: Identidad DG, Pausa Café, Error 404, notas, Método, Archivo, catálogo y Perfil. Siete fichas en `src/content/trabajos/`. [Validación](verification/PHASE-03.md) · [Reglas](AGENTS.md) · [Plan maestro](DG_PORTFOLIO_PLAN_MAESTRO.md)

| Archivo | Responsabilidad |
|---|---|
| src/scripts/journey.ts | Controlador único: mide secciones, calcula progreso, restaura posición (recarga, Atrás, resize), Lenis, foco por teclado. |
| src/scripts/identity-scene.ts | Escena de identidad (fase 02). |
| src/scripts/chapter-motion.ts | Estados por capítulo (`pausa-cafe`, `error-404`, `metodo`, `archivo`, `perfil`) y máscara de entrada/salida. |
| src/scripts/progress.ts | clamp, ramp, mix, ease. |
| src/components/Chapter.astro | Sección con altura `--span` y pin sticky. |
| src/components/{Campaign,Story,Method,Archive,Profile,Reading}.astro | Composición de cada capítulo. |
| src/components/Print.astro | Piezas gráficas CSS («maquetas DG») que ocupan el lugar de la evidencia real. |
| src/styles/journey.css, prints.css | Estilos de capítulos y maquetas. |
| scripts/verify-phase-03.mjs | Seis viewports, recarga, resize, Atrás, rueda, tacto, carrusel, anclas, reduce. `--webkit` para WebKit. |

## Siguiente tarea

1. Dylan revisa el recorrido (escritorio y móvil) y aprueba o lista defectos concretos.
2. Fase 04: sustituir las maquetas por evidencia real autorizada. Requiere que Dylan exporte los materiales de Drive/Canva a una carpeta privada (p. ej. `~/Proyectos/DG-Brand-Source/`) y confirme permisos y créditos. Lista exacta en `specification/ASSETS-REQUIRED.md`.
3. Mantener como regresiones: estados .29/.50/1 del hero, inversión, resize durante pin, recarga a mitad, Atrás desde ficha.

Encargo listo para Claude Code: [PROMPT-CLAUDE-CODE.md](PROMPT-CLAUDE-CODE.md).
