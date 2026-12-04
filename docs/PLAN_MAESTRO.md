# DG Portfolio — Plan maestro de desarrollo

**Proyecto:** DG — Dylan Gil · Portfolio académico de Marketing Digital  
**Centro formativo:** Educar Sin Fronteras  
**Fecha de consolidación:** 30 de noviembre de 2026  
**Estado:** fases 01 y 02 completadas según los informes de Codex; fase 03 preparada, pendiente de confirmación de ejecución.  
**Repositorio local:** `DG-Portfolio`  
**Último commit confirmado por el informe de Codex:** `9e9abb1` en `main`  
**Referencia principal:** https://symmetry.club/es  
**Herramienta de ingeniería inversa:** https://github.com/morluto/rea

> Este documento sustituye el planteamiento inicial centrado en proyectos personales. Consolida las decisiones y los informes compartidos hasta el momento. No sustituye las especificaciones técnicas ni las evidencias del repositorio. Los resultados de Codex se recogen como resultados reportados, no como una auditoría independiente realizada por ChatGPT.

## Índice

1. [Objetivo y alcance](#1-objetivo-y-alcance)
2. [Identidad y posicionamiento](#2-identidad-y-posicionamiento)
3. [Inventario documental y editorial](#3-inventario-documental-y-editorial)
4. [Referencia y criterios de fidelidad](#4-referencia-y-criterios-de-fidelidad)
5. [Resultados de la ingeniería inversa](#5-resultados-de-la-ingeniería-inversa)
6. [Arquitectura técnica](#6-arquitectura-técnica)
7. [Experiencia y correspondencia editorial](#7-experiencia-y-correspondencia-editorial)
8. [Responsabilidades y modelos](#8-responsabilidades-y-modelos)
9. [Hoja de ruta completa](#9-hoja-de-ruta-completa)
10. [Fases completadas y evidencias](#10-fases-completadas-y-evidencias)
11. [Encargo operativo actual: fase 03](#11-encargo-operativo-actual-fase-03)
12. [Encargos de las fases posteriores](#12-encargos-de-las-fases-posteriores)
13. [Validación y criterios de calidad](#13-validación-y-criterios-de-calidad)
14. [Organización del repositorio y flujo de trabajo](#14-organización-del-repositorio-y-flujo-de-trabajo)
15. [Riesgos, bloqueos y decisiones pendientes](#15-riesgos-bloqueos-y-decisiones-pendientes)
16. [Definición de terminado](#16-definición-de-terminado)
17. [Siguiente acción](#17-siguiente-acción)

---

## 1. Objetivo y alcance

Construir un portfolio académico completo, funcional, responsive y publicable de la marca personal DG, dedicado a los trabajos realizados durante el curso actual de Marketing Digital.

La estrategia consiste en utilizar Symmetry como referencia técnica y visual, investigar sus comportamientos con REA y herramientas de navegador, y reconstruirlos de forma independiente con materiales académicos propios o autorizados. Se busca alta fidelidad en composición, movimiento, ritmo, navegación y acabado, no reproducir literalmente los contenidos de una aplicación de entrenamiento.

### Objetivos

- Presentar los trabajos del curso con una narrativa visual coherente y un acabado profesional.
- Reducir el tiempo dedicado a explorar direcciones artísticas y evitar ciclos de rediseño innecesarios.
- Mostrar competencias mediante entregables, procesos y evidencias reales.
- Construir un sistema de movimiento continuo, reproducible y mantenible.
- Conseguir una versión publicable que funcione en escritorio y móvil, incluso con movimiento reducido o sin JavaScript para la lectura y navegación esenciales.
- Facilitar la incorporación de nuevos trabajos académicos sin reconstruir el sistema de presentación.

### Fuera de alcance

- NutriTracks, CursosAI, Aprendo IA y cualquier otro proyecto personal de software.
- Umbral como caso de estudio o base del nuevo desarrollo.
- Demostraciones funcionales de aplicaciones personales, sus interfaces, logotipos o capturas.
- Experiencia profesional, clientes, testimonios, resultados comerciales o métricas inventados.
- Autenticación, cuentas, bases de datos y backend complejo, salvo necesidad futura expresamente justificada y aprobada.
- Reutilización no autorizada de código, recursos, tipografías o identidad de Symmetry.

Los proyectos personales y sus archivos se conservan intactos. Se admite una mención secundaria de la condición de desarrollador autodidacta en el perfil personal; no debe dominar la presentación. Error 404 y Calculated Motion se incluyen únicamente en la medida en que sus materiales correspondan al curso.

## 2. Identidad y posicionamiento

- **Marca:** DG — Dylan Gil.
- **Perfil:** estudiante de Marketing Digital interesado en creatividad, comunicación audiovisual, branding, tecnología y herramientas digitales.
- **Concepto:** «Aprendo, construyo y comparto el proceso».
- **Valores:** curiosidad, creatividad, honestidad, autenticidad, aprendizaje continuo e innovación.
- **Público orientativo:** docentes, compañeros, agencias, responsables de selección y posibles colaboradores.
- **Idioma inicial:** español.
- **Tono:** claro, natural y profesional; distinguir aprendizaje de experiencia comercial.

### Identidad visual existente

| Token | Valor de origen |
|---|---|
| Fondo | `#0C1115` |
| Superficies | `#182128` |
| Texto | `#F1F0EA` |
| Champán | `#D2AD7B` |
| Verde | `#6DB59D` |
| Titulares anteriores | Georgia |
| Texto anterior | Inter |
| Logotipo | Monograma DG oficial: D dorada, G verde y diagonal inspirada en la firma |

Estos valores proceden del sistema anterior de DG. Son referencias de identidad, no una obligación de replicar todas las decisiones tipográficas del portfolio antiguo. El sistema visual implementado debe estar justificado por la investigación y respetar la marca. Utilizar el monograma oficial, no recreaciones aproximadas.

## 3. Inventario documental y editorial

**Fuente principal:** [DG — Marca personal de Dylan Gil](https://drive.google.com/drive/folders/1rjGsFhbY-qexQdl9_hMQ4jmelX-_01Lw).

El inventario inicial de Drive localizó 29 archivos: una ficha general y 28 archivos en cinco carpetas. El listado refleja la revisión realizada en la conversación, no una sincronización actual del Drive.

| Carpeta | Archivos inventariados | Función |
|---|---:|---|
| [01 Construcción e identidad](https://drive.google.com/drive/folders/1vXbUeZe0XJh2F3xAKdcq7FdrthpFRSnl) | 8 | Identidad, logotipos y posicionamiento |
| [02 Portfolio y proyectos](https://drive.google.com/drive/folders/1mKNmvnI1hSEgxNIhvuB2ZOJ9es3w3e38) | 5 | Portfolio anterior y referencias de contenido; filtrar proyectos excluidos |
| [03 Storytelling y vídeo](https://drive.google.com/drive/folders/1PuzAolS4nQDf_uv8Us7PKWApF_fVM-GV) | 8 | Error 404, vídeo y narrativa |
| [04 Branding sonoro](https://drive.google.com/drive/folders/1e2PvTkJTr-N_RjwICTsTZbaxL3mzCn3_) | 3 | Identidad musical |
| [05 Estrategia y actividades](https://drive.google.com/drive/folders/1IYjeZd5SErnHOHRmsMhrEobyQs-oaWir) | 4 | Estrategia, posicionamiento, pricing y ROI |
| [Ficha general de marca](https://docs.google.com/document/d/1Hh-rmqc4Zp3TBod3BcaRdj7L9kq810NZ/edit) | 1 | Contexto de marca; sus referencias a software no forman parte del alcance actual |

### Casos principales

| Caso | Competencias | Evidencias y tratamiento |
|---|---|---|
| Identidad DG | Branding, identidad visual, posicionamiento | Monograma oficial recuperado, paleta, reflexión y propuesta de valor. Ficha ya implementada en fase 02. |
| Pausa Café | Branding, publicidad, comunicación | Cafetería ficticia. Codex reporta haber comprobado dos páginas originales de Canva: logotipo y cartel. Distinguir estas piezas de las portadas conceptuales. |
| Error 404 | Storytelling y narrativa audiovisual | Storybook, cuento ilustrado, dossier y storyboards localizados. Mostrar el proceso y los entregables académicos; distinguir pruebas audiovisuales y másteres. |

### Casos complementarios

| Caso | Enfoque | Condición de publicación |
|---|---|---|
| Anuncio de bolígrafos | Publicidad para TikTok con recursos limitados | Máster independiente pendiente; usar solo evidencia auténtica y autorizada. |
| IA aplicada al marketing | Masterclass y comunicación grupal | Delimitar contribución individual y créditos; autorización cuando corresponda. |
| Videocurrículum | Guion, locución, edición y marca personal | MP4 y guion disponibles; comprobar derechos y datos personales antes de publicar. |
| Calculated Motion | Branding sonoro | MP3 generado con Gemini, no con Suno. Verificar condiciones de uso y procedencia antes de publicar. |
| Marketing del futuro | Comunicación editorial para LinkedIn | Publicación original pendiente de recuperación; no atribuir métricas ni una publicación no verificada. |
| Estrategia y posicionamiento | Océanos Azules, pricing, ROI y planificación | Presentar las cifras y propuestas como ejercicios o simulaciones académicas, no resultados comerciales. |

### Archivos de referencia prioritarios

- [Identidad_Dylan_Gil_DG_OPCION1_CORREGIDA.zip](https://drive.google.com/file/d/1xbRKyvIItdhfLDXs-4nzLOXOi0SCgN6w/view)
- [02_Monograma_DG_color_transparente.png](https://drive.google.com/file/d/1q7QBRgl7pRhfftWbMfjrxjnvC1FSn4bX/view)
- [Portfolio_Dylan_Gil_REDISENO_PROFESIONAL.pptx](https://docs.google.com/presentation/d/1FvBJQwbtAK577SaafTVVfgxhR-Q6R29o/edit) — fuente documental previa; no copiar los casos personales.
- [Portfolio_Dylan_Gil_WEB_RESPONSIVE.zip](https://drive.google.com/file/d/1vOzwumlgAmRqpSPkCVoN-Iw7fgA5X4Hf/view) — referencia histórica de contenido, no base de desarrollo.
- [01_Storybook_DG_TRABAJO_COMPLETO.pdf](https://drive.google.com/file/d/1Yup-NyDKo1ATGcNPSvJ4wTmDJHDtZskN/view)
- [02_Cuento_Ilustrado_Error404_DG.pdf](https://drive.google.com/file/d/1qcEAYvPbL95nVdnar4sbVtfdc-Yt_6AC/view)
- [02_Dossier_Storytelling_DG_COMPLETO.pdf](https://drive.google.com/file/d/13QPFsFt_0JWPDMJhUtGFG_gHRIeGOOyT/view)
- [03_Storyboards_9_columnas_3_versiones.pdf](https://drive.google.com/file/d/18hORYMLCpx92XdaBACPK7D4qUYMRRafL/view)
- [Calculated_Motion.mp3](https://drive.google.com/file/d/1S7F7y6kvNUqmj-zUqwgocVTc-6AhJUFP/view)
- [VideoCV_Dylan_Gil_Londono_Final.mp4](https://drive.google.com/file/d/1BlrdpGywIGZ8U5NFVbnjJXHuMT0Zfrz-/view)

### Reglas editoriales

Cada ficha debe identificar el contexto, reto, contribución, decisiones, ejecución, entregables, aprendizajes y evidencia disponible. Usar fechas, herramientas y resultados únicamente cuando estén respaldados. No forzar métricas para completar una plantilla.

Preparar un registro de recursos con origen, autoría, permiso, clasificación (original, derivado, ilustrativo, temporal), ubicación, formato y estado de publicación. Mantener los originales y materiales privados fuera del build. Si un recurso no está autorizado, omitirlo o sustituirlo por una composición propia claramente identificada, sin fingir que es evidencia original.

No convertir la portada en una lista exhaustiva de ejercicios. Priorizar los tres casos principales y organizar los complementarios en un mosaico o galería navegable.

## 4. Referencia y criterios de fidelidad

- Web seleccionada: https://symmetry.club/es
- REA: https://github.com/morluto/rea
- Guía de navegador: https://rea.tools/es/guides/browser/

La referencia gobierna la estructura, proporciones, jerarquía, distribución espacial, perspectiva, comportamiento del scroll, transiciones, estados intermedios, ritmo y adaptación móvil.

**Alta fidelidad no significa clon literal.** La comparación debe evaluar equivalencia de mecanismos y acabado, no identidad de píxeles entre composiciones con contenidos diferentes. Crear una identidad propia diferenciada y revisar el riesgo de similitud excesiva en el conjunto final. No utilizar código ni activos propietarios sin permiso; no eludir controles de acceso.

No tomar capturas estáticas como única evidencia. Utilizar grabaciones, posiciones de scroll y estados reproducibles. Conservar la versión de referencia capturada durante la fase 01 para evitar que cambios posteriores del sitio alteren el objetivo sin control.

## 5. Resultados de la ingeniería inversa

### Hallazgos reportados por Astra — fase 01

- La portada española alterna seis escenas fijadas al viewport y dos bloques de lectura.
- Los teléfonos son composiciones HTML con perspectiva CSS, imágenes y SVG; no se identificó necesidad de un motor 3D para reproducir estas composiciones.
- El desplazamiento gobierna fusión de piezas, giros, cambios de texto y apertura de mosaico.
- En móvil se redistribuyen objetos y textos; las tarjetas pasan a carrusel táctil.
- Los umbrales, curvas y estados fueron registrados en la especificación de movimiento.

| Tecnología observada | Resultado reportado |
|---|---|
| React / React DOM | 18.3.1 |
| React Router | 6.30.1 |
| Lenis | 1.3.26 |
| Vite | Salida compilada detectada |
| Tailwind | Utilidades detectadas; versión exacta no determinada |
| Motion / Framer Motion | Mecanismos detectados; versión exacta no determinada |
| REA | 6.9.0, utilizado en la investigación |
| Playwright Core | 1.64.1, utilizado en la investigación |
| CDP | Utilizado para inspección |
| Chromium headless y FFmpeg | Añadidos al entorno por Codex para las capturas |

Las versiones de referencia no son una obligación de dependencias para DG. No asumir GSAP, Three.js, WebGL u otras tecnologías sin evidencia.

### Alcance de las mediciones

- Escritorio 1440 × 900: recorrido completo de 110 s.
- Móvil emulado 390 × 844: recorrido completo de 78,2 s.
- 51 capturas y 32 posiciones verificadas por resolución, según el informe.
- Se probaron otros cuatro tamaños, menús, clic, gestos, inversión de scroll, redimensionado y movimiento reducido.
- En seis cargas de laboratorio, mediana de LCP reportada: 1,72 s escritorio y 1,27 s móvil emulado.
- No extrapolar estos resultados a dispositivos físicos ni confundir duraciones de las grabaciones con duraciones de las animaciones.

## 6. Arquitectura técnica

### Base implementada en fase 02

| Capa | Decisión |
|---|---|
| Aplicación | Astro estático |
| Interacciones | TypeScript en cliente donde sea necesario |
| Presentación | CSS para layout, perspectiva, composición y transformaciones |
| Desplazamiento | Lenis para rueda con puntero fino; desplazamiento táctil nativo |
| Vectorial | SVG y recursos originales autorizados |
| Contenido | Separado de la lógica de presentación |
| Validación | Playwright, build de producción y evidencias de navegador |
| Investigación puntual | REA y CDP |

Motion u otras dependencias son opcionales: incorporarlas únicamente si existe una necesidad demostrada. Conservar la arquitectura actual mientras no se identifique una limitación real.

### Principios del movimiento

- El estado visual debe ser una función determinista de la posición/progreso de scroll y de las dimensiones relevantes.
- Una misma posición, con las mismas condiciones, debe producir una pose equivalente independientemente de la dirección de llegada.
- Conservar en el DOM los objetos que realmente participan en transiciones continuas, sin imponer persistencia global innecesaria.
- Un único mecanismo debe controlar cada propiedad animada; evitar conflictos de interpolación.
- Recalcular geometría tras cambios de tamaño, orientación y carga de recursos sin provocar saltos injustificados.
- Evitar duplicaciones perceptibles, destellos, fotogramas vacíos, reinicios o cambios bruscos de perspectiva.
- Respetar `prefers-reduced-motion` y mantener navegación, contenido y fichas accesibles sin JavaScript.
- Mantener scroll táctil nativo salvo evidencia de una necesidad diferente.

### Diagrama conceptual

```mermaid
flowchart TD
  A[Contenido académico y recursos autorizados] --> B[Astro: rutas y contenido estático]
  B --> C[Componentes de portada y fichas]
  C --> D[CSS: layout y perspectiva]
  E[Scroll nativo o Lenis según entrada] --> F[Controlador TypeScript de progreso]
  F --> D
  G[Movimiento reducido o JS desactivado] --> H[Lectura continua y navegación]
  C --> I[Pruebas de navegador y build]
  D --> I
```

La estructura exacta de módulos y nombres debe seguir lo ya implementado y `specification/ARCHITECTURE.md`; este diagrama no prescribe un refactor.

## 7. Experiencia y correspondencia editorial

### Recorrido principal

El recorrido debe reconstruir los seis mecanismos de escena y dos bloques de lectura observados en la fase 01, o una correspondencia académica justificada y documentada.

La asignación exacta de escenas, orden, umbrales y curvas corresponde a `specification/CONTENT-MAPPING.md` y `research/MOTION-SYSTEM.md`. Este documento no inventa esos detalles ni sustituye las mediciones locales.

| Función de la referencia | Equivalente DG |
|---|---|
| Hero / presentación de producto | Identidad y presentación de DG |
| Fusión de objetos | Lámina de paleta y lámina del monograma, formando una sola pieza visual |
| Demostraciones de funcionalidades | Presentación dinámica de trabajos académicos, especialmente Pausa Café y Error 404 |
| Progreso y cambios de estado | Evolución del aprendizaje, procesos y decisiones creativas |
| Biblioteca / mosaico | Galería de trabajos académicos y acceso a sus fichas |
| Experiencia social | Colaboraciones académicas y contribuciones delimitadas |
| Llamadas a la acción | Ver trabajos, videocurrículum y contacto |

La propuesta anterior basada en NutriTracks y CursosAI queda anulada.

### Fichas académicas

- Ruta ya reportada: `/trabajos/identidad-dg/`.
- Las siguientes rutas deben seguir las convenciones del proyecto, con slugs estables, enlaces directos y retorno a portada.
- Cada caso debe poder comprenderse sin depender de una animación.
- Las piezas multimedia deben contar con controles adecuados, alternativas textuales y, cuando proceda, subtítulos o transcripción.
- No reproducir audio automáticamente con sonido.

## 8. Responsabilidades y modelos

| Responsable | Función |
|---|---|
| Dylan | Aprobar dirección visual, revisar evidencias, aportar recursos y autorizar publicación |
| ChatGPT | Dirección técnica, evaluación de informes, preparación de encargos y revisión de decisiones |
| Codex | Inspeccionar archivos, implementar, probar, documentar y resolver problemas |
| REA | Investigación técnica puntual respaldada por evidencia |
| Google Drive | Fuente documental y audiovisual |

### Distribución de modelos acordada

| Modelo / denominación usada en el proyecto | Función |
|---|---|
| GPT-6.2 Astra | Ingeniería inversa, arquitectura, movimiento complejo, causa raíz y auditoría independiente |
| GPT-6.2 Sol | Desarrollo principal, integración editorial, pruebas y despliegue |
| GPT-6.1 Terra | Revisión visual, comparación de capturas y grabaciones |
| GPT-6 Luna | Auxiliar opcional para tareas mecánicas y clasificación |

**Nota de disponibilidad:** estos nombres y niveles son los acordados en la conversación y no han sido verificados nuevamente al crear este archivo. Comprobar el selector de Codex CLI. Si no existen con esos nombres, seleccionar el modelo de razonamiento más capaz disponible para las tareas complejas, un modelo de código equilibrado para implementación y un modelo con capacidad visual para revisión. No asumir disponibilidad por plan.

Utilizar una implementación única y transferencias mediante `HANDOFF.md`. Evitar varios agentes compitiendo por construir la misma web. Reservar el máximo razonamiento para tareas que lo justifiquen.

## 9. Hoja de ruta completa

| Fase | Trabajo | Modelo recomendado | Esfuerzo | Estado al consolidar |
|---|---|---|---|---|
| 00 | Definición, alcance e inventario | Sol | Medium | Completada |
| 01 | Ingeniería inversa y especificación | Astra | Extra High | Completada según informe |
| 02 | Primer incremento funcional | Sol | High | Completada según informe; revisión visual pendiente |
| 03 | Recorrido completo y sistema de movimiento | Astra | Extra High | Siguiente; encargo preparado |
| 04 | Integración académica definitiva | Sol | High | Pendiente |
| 05 | Auditoría visual | Terra | High | Pendiente |
| 06 | Correcciones y optimización | Sol; Astra para causas complejas | High | Pendiente |
| 07 | Auditoría final independiente | Astra | Extra High | Pendiente |
| 08 | Publicación y documentación | Sol | Medium | Pendiente |

### Puertas de aceptación

- 01 → 02: investigación reproducible y arquitectura justificada.
- 02 → 03: primer incremento funcional; auditoría visual breve al inicio de fase 03.
- 03 → 04: recorrido completo navegable, continuo y revisable; aprobación de dirección visual antes de integrar la rama en `main`.
- 04 → 05: casos académicos definitivos, recursos autorizados y navegación completa.
- 05 → 06: defectos visuales reproducibles y priorizados, sin rediseños arbitrarios.
- 06 → 07: correcciones verificadas y ausencia de regresiones críticas.
- 07 → 08: revisión independiente y aprobación de publicación.
- 08 → cierre: URL pública comprobada, build reproducible y documentación final.

Las fases posteriores son entregables propuestos. No se declaran realizadas hasta disponer de sus informes y evidencias.

## 10. Fases completadas y evidencias

### Fase 00 — definición e inventario

- Se eligió Symmetry como referencia única principal, REA para ingeniería inversa y un proyecto nuevo independiente.
- Se redefinió el alcance: exclusivamente curso actual de Marketing Digital.
- Se identificó la estructura de Drive y se seleccionaron casos principales y complementarios.
- Se acordó preservar Umbral y los proyectos personales.

### Fase 01 — ingeniería inversa

Modelo utilizado según la conversación: Astra, Extra High.

Entregables reportados: investigación técnica, evidencias de escritorio y móvil, inventario de contenido, especificación de reconstrucción, arquitectura recomendada y plan de implementación. La aplicación definitiva no se construyó en esta fase.

Rutas relativas a `DG-Portfolio/`:

| Archivo | Función |
|---|---|
| `README.md` | Índice e instrucciones |
| `HANDOFF.md` | Transferencia entre agentes |
| `research/REFERENCE-AUDIT.md` | Auditoría de referencia |
| `research/TECHNOLOGY-STACK.md` | Tecnologías y pruebas |
| `research/ENVIRONMENT.md` | Entorno reproducible |
| `research/DESIGN-SYSTEM.md` | Sistema visual según el encargo |
| `research/MOTION-SYSTEM.md` | Escenas, curvas y estados |
| `research/RESPONSIVE.md` | Responsive |
| `research/PERFORMANCE.md` | Mediciones |
| `research/LIMITATIONS.md` | Limitaciones |
| `specification/CONTENT-INVENTORY.md` | Inventario académico |
| `specification/CONTENT-MAPPING.md` | Asignación por sección |
| `specification/ASSETS-REQUIRED.md` | Recursos pendientes |
| `specification/ARCHITECTURE.md` | Arquitectura |
| `specification/IMPLEMENTATION-PLAN.md` | Plan técnico |
| `specification/RECONSTRUCTION.md` | Criterios de comparación |

Confirmar en el árbol local las rutas solicitadas que no aparezcan explícitamente en el informe. No recrear documentos por suposición.

| Resolución | Grabación | Hoja de contacto |
|---|---|---|
| 1440 × 900 | `research/evidence/1440x900/journey.webm` | `research/evidence/1440x900/contact.jpg` |
| 390 × 844 | `research/evidence/390x844/journey.webm` | `research/evidence/390x844/contact.jpg` |

### Fase 02 — primer incremento

Modelo recomendado/utilizado según el flujo acordado: Sol, High.

- Commit reportado: `9e9abb1` en `main`, árbol limpio en el momento del informe.
- Vista previa de producción reportada: `http://127.0.0.1:4322/`.
- Ficha académica: `http://127.0.0.1:4322/trabajos/identidad-dg/`.
- Las direcciones son locales al entorno de Codex; no son URLs públicas y su disponibilidad actual debe comprobarse.

| Característica | Resultado reportado |
|---|---|
| Astro, TypeScript, CSS y contenido separado | `npm run check` y `npm run build` correctos |
| Cabecera, navegación y ficha de Identidad DG | Teclado, tacto, enlaces directos y retorno verificados |
| Hero, fusión y primera transición | Verificados en seis resoluciones y con scroll lento, rápido e inverso |
| Continuidad | Ambas láminas permanecen en el DOM; mismas posiciones y opacidades al llegar desde ambos sentidos |
| Redimensionado | Progreso conservado en 0,50 durante la prueba reportada |
| Recarga a mitad de escena | Verificada |
| Movimiento reducido y sin JavaScript | Lectura continua y ficha accesible |
| Móvil | Frase DG distribuida en cuatro líneas a 40 px según el informe |
| Recursos con permisos pendientes | Excluidos del build |
| Pausa Café, Error 404 y complementarios | Reservados para incrementos posteriores |
| Safari iOS, dispositivos físicos y lectores de pantalla | Pendientes |
| Fidelidad visual | Pendiente de revisión directa; no se deduce de las pruebas automatizadas |

Evidencias:

| Resolución | Captura | Grabación | Comparación |
|---|---|---|---|
| 1440 × 900 | `verification/evidence/1440x900/hero-0.jpg` | `verification/evidence/1440x900/recorrido.webm` | `verification/evidence/1440x900/comparacion.jpg` |
| 390 × 844 | `verification/evidence/390x844/hero-0.jpg` | `verification/evidence/390x844/recorrido.webm` | `verification/evidence/390x844/comparacion.jpg` |

Informe: `verification/PHASE-02.md`. Transferencia: `HANDOFF.md`.

---

## 11. Encargo operativo actual: fase 03

**Modelo:** Astra · Extra High.  
**Sesión:** nueva, abierta en `DG-Portfolio`.  
**Base:** `9e9abb1` en `main`, si se confirma que sigue siendo el estado correcto.  
**Rama propuesta:** `phase-03-motion`.

El siguiente texto puede utilizarse como encargo para Codex. Debe ejecutar la implementación, no limitarse a planificarla.

### Misión

Extender la fase 02 hasta completar el recorrido de seis escenas fijadas al viewport y dos bloques de lectura, o su correspondencia académica justificada. Mantener alta fidelidad a las técnicas y al comportamiento de Symmetry, empleando código independiente y recursos propios o autorizados.

### Tareas

- [ ] Inspeccionar Git, el árbol de trabajo y la implementación existente; preservar los cambios del usuario.
- [ ] Leer `AGENTS.md`, `README.md`, `HANDOFF.md`, `verification/PHASE-02.md` y las especificaciones de investigación, arquitectura, movimiento, responsive, rendimiento, contenido, recursos y reconstrucción.
- [ ] Revisar las grabaciones y comparaciones de las fases 01 y 02; consultar REA solo para dudas concretas.
- [ ] Ejecutar el build y reproducir el hero. Comparar proporciones, perspectiva, ritmo y poses intermedias. Corregir únicamente desviaciones demostradas.
- [ ] Crear o reutilizar de forma segura la rama `phase-03-motion`, preservando el commit de partida.
- [ ] Implementar el resto de escenas y bloques según `CONTENT-MAPPING.md` y `MOTION-SYSTEM.md`.
- [ ] Para cada escena, identificar mecanismo, contenido asignado, estados, entrada, salida, comportamiento móvil y diferencias respecto a la referencia.
- [ ] Implementar secciones sticky, perspectiva CSS, giros, escalas, profundidad, cambios de texto, apertura de mosaico y carrusel táctil donde corresponda.
- [ ] Conectar transiciones, asegurando continuidad de objetos y poses deterministas.
- [ ] Extender el sistema existente sin refactor general salvo evidencia que lo justifique.
- [ ] Utilizar Identidad DG, Pausa Café y Error 404 como casos principales y reservar los recursos complementarios pendientes de derechos.
- [ ] Mantener lectura continua, teclado, tacto y movimiento reducido.
- [ ] Ejecutar pruebas de escritorio y móvil, cruces entre escenas, scroll inverso, recarga, redimensionado y carga de recursos.
- [ ] Medir rendimiento comparando con fase 02 y referencia, indicando condiciones y diferencias de entorno.
- [ ] Generar grabaciones completas, capturas, comparaciones y evidencias de estados intermedios.
- [ ] Actualizar `HANDOFF.md` y crear `verification/PHASE-03.md`.
- [ ] Entregar build de producción, instrucciones, estado de Git, commit(s), limitaciones y resultados de pruebas.

### Restricciones

- No modificar Umbral ni otros proyectos.
- No repetir la investigación general ni abrir nuevas direcciones artísticas.
- No sustituir mecanismos complejos por entradas genéricas sin justificación.
- No incorporar proyectos personales ni materiales de terceros sin autorización.
- No bloquear el sistema de movimiento por un recurso complementario pendiente; permitir composiciones temporales originales e identificadas, sin publicarlas como evidencia auténtica.
- No introducir dependencias innecesarias, cambios especulativos ni múltiples controladores de una misma propiedad.
- No integrar `phase-03-motion` en `main` antes de revisar el resultado y recibir aprobación.

### Aceptación de la fase 03

El resultado debe permitir recorrer toda la portada de principio a fin en escritorio y móvil. Las transiciones deben funcionar en ambos sentidos, sin destellos, duplicaciones o saltos perceptibles. Los contenidos deben seguir siendo accesibles. Se deben comparar los mecanismos implementados con las evidencias de Symmetry y documentar las diferencias justificadas.

La aprobación técnica no sustituye la aprobación visual. Si no se alcanza el acabado esperado, aislar el defecto y corregirlo con evidencia antes de multiplicar iteraciones.

## 12. Encargos de las fases posteriores

Las siguientes instrucciones son el plan operativo para continuar tras la fase 03. Deben ajustarse a los informes y al estado real de Git cuando se inicien, sin inventar commits o ramas existentes.

### Fase 04 — integración académica definitiva

**Modelo:** Sol · High.

**Objetivo:** convertir el recorrido completo en un portfolio con contenido académico definitivo y fichas navegables.

- [ ] Leer el informe de fase 03, el inventario, la asignación editorial y los recursos pendientes.
- [ ] Partir del recorrido aprobado y preservar su movimiento; trabajar en una rama de integración acordada.
- [ ] Completar Identidad DG, Pausa Café y Error 404 utilizando los materiales reales disponibles.
- [ ] Incorporar Calculated Motion, videocurrículum, masterclass y actividades de estrategia en formatos adecuados.
- [ ] Incorporar anuncio de bolígrafos y Marketing del futuro solo con evidencia suficiente; omitir o marcar claramente lo pendiente si procede.
- [ ] Delimitar autoría y contribución grupal. Etiquetar simulaciones académicas.
- [ ] Revisar textos, fechas, enlaces, recursos multimedia, licencias y permisos.
- [ ] Sustituir composiciones temporales que no deban formar parte del resultado público.
- [ ] Optimizar imágenes y vídeo sin degradación visual injustificada; mantener originales fuera del build.
- [ ] Completar las fichas, sus enlaces directos, retorno, teclado y experiencia sin JavaScript.
- [ ] Validar que el sitio público no muestra los proyectos personales excluidos ni datos privados.
- [ ] Entregar informe `verification/PHASE-04.md`, inventario de recursos publicables y `HANDOFF.md` actualizado.

**Aceptación:** contenido coherente, verificable, navegable, autorizado y visualmente integrado; sin regresiones del movimiento aprobado.

### Fase 05 — auditoría visual

**Modelo:** Terra · High, o modelo visual disponible.

**Objetivo:** evaluar la experiencia contra Symmetry y el sistema visual de DG, sin abrir otra exploración de diseño.

- [ ] Revisar las grabaciones completas de referencia y DG a velocidad normal y por estados intermedios.
- [ ] Comparar encuadres equivalentes de escritorio y móvil.
- [ ] Evaluar jerarquía, composición, proporciones, profundidad, coherencia, legibilidad, movimiento y continuidad.
- [ ] Distinguir desviaciones reales de diferencias necesarias por contenido e identidad propia.
- [ ] Evaluar el ritmo de la narrativa y si la portada orienta al visitante hacia los trabajos.
- [ ] Registrar defectos con captura o vídeo, resolución, posición de scroll, resultado esperado/observado y gravedad.
- [ ] Clasificar hallazgos como bloqueantes, importantes o menores; evitar preferencias estéticas sin justificación.
- [ ] Entregar `verification/PHASE-05.md` y una lista priorizada de correcciones.

**Aceptación:** informe visual reproducible que permita corregir sin adivinar. La auditoría no debe modificar indiscriminadamente el código.

### Fase 06 — corrección y optimización

**Modelo:** Sol · High. Escalar a Astra · High/Extra High únicamente para problemas de arquitectura o movimiento complejos.

**Objetivo:** resolver los defectos confirmados y optimizar sin perder fidelidad ni accesibilidad.

- [ ] Reproducir cada defecto y confirmar su causa antes de modificar código.
- [ ] Aplicar correcciones acotadas, acompañadas de pruebas de regresión.
- [ ] Optimizar recursos, precarga, decodificación, tareas largas y coste de animación cuando las mediciones lo indiquen.
- [ ] Evitar cambios estéticos que no respondan al informe de auditoría o a una aprobación explícita.
- [ ] Verificar los seis tamaños, entradas de usuario, movimiento reducido, navegación y build.
- [ ] Ejecutar WebKit si el entorno lo permite; distinguirlo de Safari iOS físico.
- [ ] Revisar métricas antes/después en condiciones comparables.
- [ ] Entregar `verification/PHASE-06.md`, evidencias de corrección y `HANDOFF.md` actualizado.

**Aceptación:** no quedan defectos bloqueantes conocidos; las correcciones se demuestran y los problemas residuales quedan documentados.

### Fase 07 — auditoría independiente final

**Modelo:** Astra · Extra High, en una sesión nueva.

**Objetivo:** revisar el candidato a publicación de manera independiente, sin asumir que todos los informes previos son correctos.

- [ ] Inspeccionar el candidato, arquitectura, dependencias, cambios y evidencias.
- [ ] Ejecutar comprobaciones y build desde un entorno reproducible.
- [ ] Revisar continuidad de movimiento, responsive, navegación, teclado, contraste y preferencias de movimiento.
- [ ] Comprobar errores de consola, enlaces rotos, rutas directas y estados de recursos.
- [ ] Revisar rendimiento, seguridad de una web estática, dependencias, exposición de secretos y contenido del build.
- [ ] Confirmar que no se publican evidencias de investigación de terceros, documentos privados, proyectos excluidos ni recursos sin permiso.
- [ ] Verificar textos, créditos, contacto y clasificación académica de los casos.
- [ ] Documentar limitaciones de dispositivos físicos, Safari y tecnologías de asistencia si siguen sin poder probarse.
- [ ] Emitir decisión de salida: aprobado, aprobado con limitaciones explícitas o no aprobado, con evidencias.
- [ ] Entregar `verification/PHASE-07.md` y actualizar la transferencia.

**Aceptación:** candidato técnicamente sólido, visualmente aprobado por el usuario y sin bloqueos de publicación.

### Fase 08 — publicación y documentación

**Modelo:** Sol · Medium (High si aparecen problemas de despliegue).

**Objetivo:** publicar la versión aprobada y dejar una base mantenible.

- [ ] Proponer y confirmar plataforma de alojamiento, dominio, costes y permisos. No asumir proveedor contratado.
- [ ] Preparar build estático, configuración de rutas, metadatos SEO y vista de enlaces sociales.
- [ ] Comprobar `lang`, títulos, descripciones, favicon, enlaces y accesibilidad básica.
- [ ] Verificar el inventario final de recursos y excluir datos privados, originales y evidencias de terceros.
- [ ] Integrar ramas aprobadas en `main` siguiendo el flujo Git acordado.
- [ ] Desplegar únicamente con acceso y autorización adecuados.
- [ ] Verificar URL pública, HTTPS, navegación, rutas directas, assets, móvil y ausencia de errores en producción.
- [ ] Documentar comandos, arquitectura, mantenimiento, actualización de casos y procedimiento de rollback.
- [ ] Etiquetar la versión de lanzamiento si procede y conservar un commit de restauración.
- [ ] Entregar URL pública verificada, informe `verification/PHASE-08.md` y documentación final.

**Aceptación:** web pública comprobada, versión reproducible y documentación suficiente para mantenerla.

## 13. Validación y criterios de calidad

### Matriz de resoluciones

| Resolución | Prioridad |
|---|---|
| 1440 × 900 | Principal escritorio |
| 390 × 844 | Principal móvil |
| 1920 × 1080 | Adicional escritorio |
| 1280 × 720 | Adicional escritorio |
| 768 × 1024 | Adicional tablet |
| 320 × 720 | Adicional móvil estrecho |

### Pruebas obligatorias

| Área | Comprobación | Evidencia esperada |
|---|---|---|
| Build | `npm run check` y `npm run build` | Salida real de comandos |
| Composición | Comparación de escenas y estados equivalentes | Capturas y grabaciones |
| Movimiento | Scroll lento, rápido, inverso y cambios de dirección | Poses comparables y vídeo |
| Continuidad | Cruces de escenas, ausencia de saltos, destellos y duplicaciones | Capturas intermedias y recorrido |
| Geometría | Recarga a mitad, resize, cambio de orientación cuando sea posible | Progreso y posiciones registrados |
| Responsive | Seis tamaños, legibilidad, ausencia de overflow no intencionado | Pruebas y capturas |
| Interacciones | Ratón, tacto, teclado, navegación y carrusel | Pruebas Playwright y manuales cuando corresponda |
| Accesibilidad | Foco visible, semántica, contraste, alternativas de medios | Revisión y pruebas reproducibles |
| Degradación | Movimiento reducido y lectura/navegación esencial sin JS | Capturas y navegación |
| Compatibilidad | Chromium; WebKit si disponible; Safari iOS físico y lectores de pantalla si se dispone de ellos | Entorno exacto y resultado |
| Rendimiento | Carga, LCP, tiempos de fotograma, tareas largas y recursos | Mediciones comparables |
| Contenido | Autoría, permisos, enlaces, exclusiones y fidelidad de los hechos | Inventario y revisión editorial |
| Producción | Rutas directas, assets, consola y despliegue | Verificación del build y URL final |

### Rendimiento

Las mediciones de referencia de fase 01 son comparativas, no garantías. Registrar versión de navegador, viewport, dispositivo/emulación, caché y condiciones de red y CPU. Evitar comparar directamente equipos o condiciones incompatibles. Establecer presupuestos realistas después de medir el recorrido completo y documentar cualquier regresión significativa. No inventar FPS, LCP ni tiempos de decodificación.

### Clasificación de hallazgos

- **VERIFICADO:** evidencia directa y reproducible.
- **INFERIDO:** conclusión razonada, con indicación de sus límites.
- **DESCONOCIDO:** evidencia insuficiente.

Para cada defecto: pasos de reproducción, entorno, esperado, observado, evidencia, causa (confirmada o hipótesis), solución y prueba de regresión.

### Criterio visual

No aprobar una animación porque compile o supere pruebas geométricas. Revisar la composición a velocidad normal y los estados intermedios. El usuario aprueba el acabado visual; los agentes aportan evidencia y recomendaciones.

## 14. Organización del repositorio y flujo de trabajo

### Estructura documental esperada

```text
DG-Portfolio/
├── AGENTS.md
├── README.md
├── HANDOFF.md
├── research/
│   ├── ENVIRONMENT.md
│   ├── REFERENCE-AUDIT.md
│   ├── TECHNOLOGY-STACK.md
│   ├── DESIGN-SYSTEM.md
│   ├── MOTION-SYSTEM.md
│   ├── INTERACTIONS.md
│   ├── RESPONSIVE.md
│   ├── ASSETS.md
│   ├── PERFORMANCE.md
│   ├── LIMITATIONS.md
│   └── evidence/
├── specification/
│   ├── PROJECT-SCOPE.md
│   ├── CONTENT-INVENTORY.md
│   ├── CONTENT-MAPPING.md
│   ├── RECONSTRUCTION.md
│   ├── ASSETS-REQUIRED.md
│   ├── ARCHITECTURE.md
│   └── IMPLEMENTATION-PLAN.md
├── verification/
│   ├── PHASE-02.md
│   ├── PHASE-03.md                 # previsto
│   ├── PHASE-04.md ... PHASE-08.md  # previstos
│   └── evidence/
├── scripts/
└── [aplicación Astro existente]
```

La estructura recoge rutas reportadas y otras previstas en los encargos. Verificar el árbol real antes de reorganizarlo. Se recomienda guardar este archivo como `DG_PORTFOLIO_PLAN_MAESTRO.md` en la raíz o como `specification/PLAN-MAESTRO.md`, sin sobrescribir especificaciones existentes.

### Materiales locales

```text
~/
├── DG-Portfolio/         # nuevo proyecto
├── DG-Brand-Source/      # propuesta de carpeta privada para originales
└── Umbral_SOL-D_Vista/   # proyecto anterior, no modificar
```

No confirmar la existencia de `DG-Brand-Source` sin inspección local. Si Drive no está accesible desde Codex, registrar recursos necesarios y continuar con tareas que no dependan de ellos.

### Git y transferencia entre agentes

1. Inspeccionar rama, commit y cambios antes de trabajar. No descartar modificaciones ajenas.
2. Utilizar ramas coherentes y preservar los puntos de restauración.
3. Realizar commits pequeños o por incrementos funcionales, con mensajes descriptivos.
4. No integrar cambios visuales no aprobados ni publicar sin autorización.
5. Mantener evidencias pesadas o de terceros fuera del build y de cualquier repositorio público. Revisar `.gitignore` y el historial antes de publicar.
6. Actualizar `HANDOFF.md` al final de cada fase con objetivo, estado, commit, comandos, hallazgos, decisiones, pruebas, limitaciones, pendientes y siguiente tarea.
7. El modelo siguiente lee la transferencia y las especificaciones pertinentes. No repite la investigación salvo incertidumbre concreta.

### Comandos de referencia

```bash
# Desde el repositorio correcto
git status --short --branch
git log -1 --oneline
npm run check
npm run build
```

Consultar `README.md` y `package.json` para los comandos reales de instalación, desarrollo, preview y pruebas. No inventar scripts no comprobados. Antes de crear una rama, comprobar que no existe y que el commit base sigue siendo el adecuado.

## 15. Riesgos, bloqueos y decisiones pendientes

| Riesgo o pendiente | Tratamiento |
|---|---|
| Fidelidad visual de fase 02 no aprobada directamente | Revisar capturas y grabaciones al inicio de fase 03 |
| Falta de continuidad al ampliar escenas | Validar límites, poses y regresiones antes de integrar |
| Máster independiente del anuncio de bolígrafos | Recuperar o limitar el caso a evidencia comprobada |
| Publicación original de Marketing del futuro | Recuperar o presentar solo el ejercicio documentado |
| Crédito grupal de la masterclass | Delimitar contribución y autorización |
| Derechos de derivados, música, vídeo y recursos Canva | Revisar permisos antes de publicar |
| Exceso de similitud con Symmetry | Implementación independiente y adaptación editorial/visual propia; revisión final |
| Safari iOS, dispositivos físicos y lectores de pantalla | Validación pendiente; no declarar compatibilidad sin pruebas |
| Coste de recursos multimedia | Medir y optimizar con presupuesto de rendimiento justificado |
| Modelo no disponible en Codex | Seleccionar sustituto según capacidades, sin asumir nombres o acceso |
| Plataforma de despliegue y dominio | Decidir en fase 08, confirmar costes y acceso |
| Evidencias privadas o de terceros en Git | Revisar exclusiones y contenido de `dist` antes de publicar |

No bloquear toda la web por recursos complementarios pendientes. Los permisos, la exposición de datos privados, los defectos críticos de navegación y las regresiones graves de movimiento sí deben impedir la publicación de las partes afectadas o del candidato completo, según su gravedad.

## 16. Definición de terminado

- [ ] Recorrido completo implementado y aprobado visualmente.
- [ ] Secciones y transiciones equivalentes a la referencia en comportamiento y calidad, adaptadas a DG.
- [ ] Identidad DG, Pausa Café y Error 404 integrados con evidencias auténticas.
- [ ] Trabajos complementarios seleccionados y correctamente etiquetados.
- [ ] Ningún proyecto personal de software incluido.
- [ ] Fichas accesibles, navegación, retorno y enlaces directos correctos.
- [ ] Responsive, teclado, tacto, movimiento reducido y lectura esencial sin JavaScript comprobados.
- [ ] No quedan errores bloqueantes ni regresiones críticas conocidas.
- [ ] Rendimiento medido y limitaciones registradas.
- [ ] Recursos, créditos, datos personales y permisos revisados.
- [ ] Build de producción correcto y evidencia de verificación.
- [ ] Auditoría final independiente y aprobación del usuario.
- [ ] URL pública verificada, si se autoriza el despliegue.
- [ ] Documentación, mantenimiento y rollback disponibles.
- [ ] Umbral y los demás proyectos conservados intactos.

## 17. Siguiente acción

1. Confirmar que `DG-Portfolio` conserva el estado reportado de fase 02 y que no existe ya una implementación posterior no recogida en este documento.
2. Abrir una sesión nueva de Codex con Astra · Extra High (o el equivalente disponible).
3. Proporcionar el encargo de la sección 11 y el acceso al repositorio local.
4. Ejecutar la fase 03 y obtener el recorrido completo, comparaciones, pruebas, commit y transferencia.
5. Revisar las evidencias de escritorio y móvil antes de aprobar la integración y pasar a fase 04.

**Principio rector:** no volver a diseñar desde cero. Investigar solo las incertidumbres que quedan, implementar sobre evidencia, revisar el resultado real y avanzar hacia la publicación.

---

### Nota de trazabilidad

Este plan fue consolidado a partir de las decisiones de la conversación, la revisión documental previa de Drive y los informes de Codex de las fases 01 y 02. No se ha accedido al repositorio local ni reproducido sus archivos durante la creación de este Markdown. Los encargos de fases 04–08, las puertas de aceptación detalladas y la organización adicional de informes son propuestas de planificación, no resultados realizados ni decisiones de despliegue aprobadas.
