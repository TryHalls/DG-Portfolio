# Encargo para Claude Code · cierre de fase 03 y fase 04

**Modelo recomendado:** `claude-sonnet-5-5` (Sonnet 5.5) con esfuerzo alto. La fase 04 es integración de contenido sobre una arquitectura ya resuelta y una especificación detallada; no necesita el modelo más caro.
**Escalar a `claude-opus-5-5` (Opus 5.5)** solo si aparece una regresión de movimiento o un problema de arquitectura en `journey.ts`, y para las auditorías de fases 05 y 07 (revisión visual e independiente).

Abrir la sesión en `~/Proyectos/DG-Portfolio` y pegar lo siguiente:

---

Trabajas en DG-Portfolio, el portfolio académico de Dylan Gil (Marketing Digital, Educar Sin Fronteras). Astro 7 estático, TypeScript, CSS y Lenis. Responde y documenta en español.

## Lee primero (no repitas investigación)

CLAUDE.md, AGENTS.md, HANDOFF.md, verification/PHASE-03.md, specification/ASSET-REGISTER.md, DG_PORTFOLIO_PLAN_MAESTRO.md (secciones 11–13), specification/CONTENT-MAPPING.md, specification/ASSETS-REQUIRED.md, specification/CONTENT-INVENTORY.md.

## Paso 0 · punto de restauración

1. `git status --short --branch` y `git log -1 --oneline`. HEAD debería ser `9e9abb1` con la fase 03 sin commit.
2. Si es así: `git switch -c phase-03-motion`, añade los cambios (sin `research/evidence/` ni `verification/evidence/`, ya ignorados) y haz commit «Implementa el recorrido completo de fase 03». No hagas push ni merge a main.
3. `npm ci && npm run check && npm run build`. Si algo falla, reproduce y encuentra la causa antes de tocar código.

## Paso 1 · aprobación visual

Dylan aprobó el recorrido de fase 03 el 30/11/2026 (tras corregir D1, D2 y V1; commit `7fc8743`; V2 se queda como está). Puedes empezar la fase 04. Sus respuestas sobre derechos y créditos están en la sección «Decisiones de Dylan» de `specification/ASSET-REGISTER.md`; síguelas. Si aparece un defecto nuevo en fase 03: Si da defectos: reprodúcelos con captura y posición de scroll, corrige solo esos y vuelve a ejecutar `node scripts/verify-phase-03.mjs` con el preview en 4322.

## Paso 2 · fase 04, integración académica

Objetivo: sustituir las «maquetas DG» (src/components/Print.astro) por evidencia real, sin cambiar el movimiento aprobado. Rama: `phase-04-content` desde `phase-03-motion`.

Los materiales están en `~/Proyectos/DG-Brand-Source/` (privada, nunca dentro del repo). **Lee `specification/ASSET-REGISTER.md`**: ahí está cada archivo, su clase y su estado. Usa solo lo marcado «Publicable» o «Publicable con condición» (y ajustado por la sección «Decisiones de Dylan»); lo «Bloqueado», «Excluir» o «Decide Dylan» se queda fuera o como maqueta etiquetada hasta que Dylan responda. Ignora `90_Referencias_privadas/`, los `*_v2.png` y `09_Otros_candidatos_academicos/`.

1. Comprueba herramientas: `node -v` (≥ 24), `ffmpeg -version`, `pdfimages -v` (poppler-utils). Si falta alguna, dile a Dylan el comando de instalación y sigue con lo que no dependa de ella.
2. Genera derivados en `src/assets/trabajos/<slug>/` con tamaño explícito (WebP/AVIF; vídeo H.264 + póster; ≤ 2 MB por imagen grande, ≤ 6 MB por vídeo). Registra cada derivado en ASSET-REGISTER.md (fuente, transformación, ruta).
3. Orden de trabajo:
   - **Pausa Café**: `02_Pausa_Cafe/recursos_extraidos/1.png` (logo) y `2.png` (cartel) sustituyen las dos láminas del capítulo `#pausa-cafe`; en la ficha, añade una captura de la landing `Pausa_Cafe/` (ejecútala en local para capturarla) con crédito de equipo.
   - **Error 404**: extrae las ilustraciones del cuento (`pdfimages -j 05_Error_404/02_Cuento_Ilustrado_Error404_DG.pdf`) y elige 3 que correspondan a 3 planos reales del storyboard (T01…); sustituyen la tira de planos del capítulo `#error-404`, con número de plano, texto de guion y alt.
   - **Calculated Motion**: MP3 con reproductor que solo suena al pulsar, crédito «Gemini» y descripción textual. Un solo reproductor activo en la página.
   - **Anuncio de bolígrafos**: comprime `Anuncio Boligrafo.mp4`, extrae 3 fotogramas propios, vídeo con póster y controles nativos, sin autoplay.
   - **Estrategia**: tabla HTML de un ejercicio de pricing/ROI tomada de los DOCX, etiquetada «simulación académica», sin presentarla como resultado real.
   - **Identidad DG**: añade el favicon oficial (`05_Favicon_DG_*.png`).
   - **Perfil**: foto personal autorizada y contacto (correo y LinkedIn) de «Decisiones de Dylan».
   - **Masterclass**: vídeo grupal comprimido (consentimiento confirmado); texto limitado a que Dylan explicó el uso correcto de la IA.
   - **Videocurrículum**: bloqueado hasta aclarar el corte (ver registro). La ficha del videocurrículum se queda con texto y los fotogramas 01 y 03; nunca el fotograma 02 ni el MP4 actual.
4. Amplía el esquema de `src/content.config.ts` con contexto, reto, contribución, entregables, aprendizajes, créditos y medios con alt. Redacta con la voz de Dylan a partir de los DOCX; no inventes fechas, métricas ni resultados.
5. Unifica el orden del menú móvil con el de escritorio (Inicio, Trabajo, Método, Perfil).
6. Verifica: `npm run check`, `npm run build`, `node scripts/verify-phase-03.mjs` (Chromium y `--webkit`), seis tamaños, teclado, tacto, movimiento reducido y sin JS. Haz capturas de cada capítulo a 1440 × 900 y 390 × 844 y míralas. Comprueba que `dist/` no contiene originales, PDFs, rutas de Drive/Canva, datos de compañeros ni NutriTracks, CursosAI, Aprendo IA o Umbral (`grep -riE` sobre dist) y anota su peso total.
7. Entrega `verification/PHASE-04.md`, `HANDOFF.md` actualizado, la lista de preguntas pendientes para Dylan y commits pequeños en la rama.

## Reglas

- Marca hechos como VERIFICADO / INFERIDO / DESCONOCIDO.
- No modifiques la dirección artística aprobada ni añadas dependencias sin necesidad demostrada.
- No hagas push, no publiques, no despliegues ni gastes créditos externos sin autorización explícita de Dylan.
- Valida visualmente con capturas a 1440 × 900 y 390 × 844 antes de dar algo por terminado.
