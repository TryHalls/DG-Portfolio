# Encargo para Claude Code · cierre de fase 03 y fase 04

**Modelo recomendado:** `claude-sonnet-5-5` (Sonnet 5.5) con esfuerzo alto. La fase 04 es integración de contenido sobre una arquitectura ya resuelta y una especificación detallada; no necesita el modelo más caro.
**Escalar a `claude-opus-5-5` (Opus 5.5)** solo si aparece una regresión de movimiento o un problema de arquitectura en `journey.ts`, y para las auditorías de fases 05 y 07 (revisión visual e independiente).

Abrir la sesión en `~/Proyectos/DG-Portfolio` y pegar lo siguiente:

---

Trabajas en DG-Portfolio, el portfolio académico de Dylan Gil (Marketing Digital, Educar Sin Fronteras). Astro 7 estático, TypeScript, CSS y Lenis. Responde y documenta en español.

## Lee primero (no repitas investigación)

CLAUDE.md, AGENTS.md, HANDOFF.md, verification/PHASE-03.md, DG_PORTFOLIO_PLAN_MAESTRO.md (secciones 11–13), specification/CONTENT-MAPPING.md, specification/ASSETS-REQUIRED.md, specification/CONTENT-INVENTORY.md.

## Paso 0 · punto de restauración

1. `git status --short --branch` y `git log -1 --oneline`. HEAD debería ser `9e9abb1` con la fase 03 sin commit.
2. Si es así: `git switch -c phase-03-motion`, añade los cambios (sin `research/evidence/` ni `verification/evidence/`, ya ignorados) y haz commit «Implementa el recorrido completo de fase 03». No hagas push ni merge a main.
3. `npm ci && npm run check && npm run build`. Si algo falla, reproduce y encuentra la causa antes de tocar código.

## Paso 1 · confirma la aprobación visual

No continúes con la fase 04 hasta que Dylan diga que aprueba el recorrido de fase 03 o te dé una lista de defectos. Si da defectos: reprodúcelos con captura y posición de scroll, corrige solo esos y vuelve a ejecutar `node scripts/verify-phase-03.mjs` con el preview en 4322.

## Paso 2 · fase 04, integración académica

Objetivo: sustituir las «maquetas DG» (src/components/Print.astro) por evidencia real autorizada, sin cambiar el movimiento aprobado. Rama: `phase-04-content` desde `phase-03-motion`.

1. Pide a Dylan la carpeta privada con los materiales exportados (propuesta: `~/Proyectos/DG-Brand-Source/`). Nunca copies originales al repositorio; genera derivados optimizados (WebP/AVIF con tamaño explícito, MP4 con póster, MP3) solo de los aprobados.
2. Crea `specification/ASSET-REGISTER.md`: por recurso, origen, autoría, permiso, clasificación (original/derivado/ilustrativo/temporal), ubicación, formato y estado de publicación. Lo que no esté autorizado se queda fuera o sigue como maqueta etiquetada.
3. Orden: Pausa Café (logo + cartel) → Error 404 (tres planos reales de storyboard con su número de plano y guion) → Calculated Motion (reproductor solo al pulsar, crédito Gemini, descripción textual) → Videocurrículum (vídeo nativo, póster, subtítulos, sin autoplay) → Estrategia (tabla HTML etiquetada «simulación académica») → bolígrafos y masterclass solo con evidencia y contribución de Dylan delimitada.
4. Amplía el esquema de `src/content.config.ts` con campos para contexto, reto, contribución, entregables, aprendizajes, créditos y medios con alt. No inventes fechas, métricas ni resultados.
5. Unifica el orden del menú móvil con el de escritorio (Inicio, Trabajo, Método, Perfil).
6. Verifica: `npm run check`, `npm run build`, `node scripts/verify-phase-03.mjs` (Chromium y `--webkit`), seis tamaños, teclado, tacto, movimiento reducido, sin JS. Comprueba que `dist/` no contiene originales, rutas de Drive/Canva, datos de compañeros ni proyectos excluidos (NutriTracks, CursosAI, Aprendo IA, Umbral).
7. Entrega `verification/PHASE-04.md`, `HANDOFF.md` actualizado y commits pequeños en la rama.

## Reglas

- Marca hechos como VERIFICADO / INFERIDO / DESCONOCIDO.
- No modifiques la dirección artística aprobada ni añadas dependencias sin necesidad demostrada.
- No hagas push, no publiques, no despliegues ni gastes créditos externos sin autorización explícita de Dylan.
- Valida visualmente con capturas a 1440 × 900 y 390 × 844 antes de dar algo por terminado.
