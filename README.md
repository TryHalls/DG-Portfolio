# DG-Portfolio · fase 02

Investigación y especificación del portfolio académico de **Dylan Gil**, estudiante de Marketing Digital en Educar Sin Fronteras. Referencia estudiada el **27 de noviembre de 2026** en Chrome Headless Shell 156 con REA 6.9.0, Playwright Core 1.64.1 y CDP. La implementación local contiene una portada con la escena de identidad y la ficha académica de DG. [Portada española investigada](https://symmetry.club/es)

La portada de Symmetry alterna seis escenas fijadas al viewport con dos descansos de lectura. Su giro de dispositivos, el cambio de textos y la progresión de las piezas dependen de la posición dentro de cada escena. En móvil cambia la composición de texto y pieza, y las tarjetas de historias pasan a carrusel. El estudio propone trasladar esa estructura a **identidad DG, Pausa Café y Error 404**, con sonido, vídeo y estrategia como evidencias complementarias.

### Estructura

| Carpeta | Contenido | ¿Público? |
|---|---|---|
| `src/` | Sitio Astro: páginas, componentes, estilos, fichas en `src/content/trabajos/` | Sí (compilado a `dist/`) |
| `public/` | Licencias de fuentes y librerías | Sí |
| `docs/` | Investigación, especificación, verificación, plan maestro y transferencia | No se publica en la web |
| `scripts/` | Verificación, capturas y auditorías con Playwright | No se publica en la web |
| `.github/workflows/deploy.yml` | Compila y publica en GitHub Pages | — |

### Publicación en GitHub Pages

Cada push a `main` compila el sitio y lo publica en https://tryhalls.github.io/DG-Portfolio/. El workflow pasa `SITE_URL` y `BASE_PATH` a Astro; los enlaces internos usan `withBase()` (`src/lib/url.ts`), así que en local el sitio sigue sirviéndose desde la raíz. Para probar la build de Pages en local:

```bash
SITE_URL=https://tryhalls.github.io BASE_PATH=/DG-Portfolio npm run build
```

### Ejecutar la aplicación

Usar Node 24 y npm. En el entorno de la investigación, Node está instalado mediante NVM.

```bash
npm ci
npm run dev -- --host 127.0.0.1 --port 4321
```

La portada está en http://127.0.0.1:4321/ y la ficha en http://127.0.0.1:4321/trabajos/identidad-dg/.

### Compilar y verificar

```bash
npm run check
npm run build
npm run preview -- --host 127.0.0.1 --port 4322
```

En otra terminal, con la compilación servida y el Chromium Headless Shell disponible para Playwright 1.64.1:

```bash
npm run verify
node scripts/compare-phase-02.mjs
```

Si falta el navegador, instalarlo una vez con `npx playwright-core install chromium --only-shell`. `DG_PREVIEW_URL` permite verificar otro puerto. El script de comparación utiliza las capturas de referencia de la fase 01. Las grabaciones y capturas locales permanecen en `verification/evidence/`. La salida lista para servir es `dist/`.

[Resultados y comparaciones de fase 02](docs/verification/PHASE-02.md) · [Transferencia](docs/HANDOFF.md)

### Evidencia de la referencia

| Captura | 1440 × 900 | 390 × 844 |
|---|---|---|
| Encuadres de toda la visita | [Hoja de contacto](docs/research/evidence/1440x900/contact.jpg) | [Hoja de contacto](docs/research/evidence/390x844/contact.jpg) |
| Recorrido con carga, menú, transiciones, inversión y resize | [WebM · 110 s](docs/research/evidence/1440x900/journey.webm) | [WebM · 78.2 s](docs/research/evidence/390x844/journey.webm) |
| Hero asentado | [Escritorio](docs/research/evidence/1440x900/02-hero.jpg) | [Móvil](docs/research/evidence/390x844/02-hero.jpg) |
| 32 muestras por recorrido | [Posiciones y capas](docs/research/evidence/1440x900/journey.json) | [Posiciones y capas](docs/research/evidence/390x844/journey.json) |

La verificación decodificó ambos vídeos y comprobó dimensiones y alineación entre posición de scroll solicitada y observada. Se capturaron 51 imágenes de recorrido, además de hojas de contacto y pruebas específicas. [Verificación](docs/research/evidence/verified.json)

### Investigación

- [Entorno y reproducción](docs/research/ENVIRONMENT.md), [auditoría de la portada](docs/research/REFERENCE-AUDIT.md) y [stack tecnológico](docs/research/TECHNOLOGY-STACK.md).
- [Sistema visual](docs/research/DESIGN-SYSTEM.md), [movimiento](docs/research/MOTION-SYSTEM.md), [interacciones](docs/research/INTERACTIONS.md) y [responsive](docs/research/RESPONSIVE.md).
- [Multimedia](docs/research/ASSETS.md), [rendimiento](docs/research/PERFORMANCE.md) y [limitaciones](docs/research/LIMITATIONS.md).

### Especificación para implementar

- [Alcance](docs/specification/PROJECT-SCOPE.md), [inventario académico](docs/specification/CONTENT-INVENTORY.md), [asignación por sección](docs/specification/CONTENT-MAPPING.md) y [recursos pendientes](docs/specification/ASSETS-REQUIRED.md).
- [Arquitectura estática propuesta](docs/specification/ARCHITECTURE.md), [contrato de reconstrucción](docs/specification/RECONSTRUCTION.md) y [plan de implementación](docs/specification/IMPLEMENTATION-PLAN.md).
- [Informe breve de transferencia](docs/HANDOFF.md) y [reglas permanentes](AGENTS.md).

**VERIFICADO** indica observación directa en navegador, archivo, cabecera o documento. **INFERIDO** indica una conclusión razonada. **DESCONOCIDO** señala una cuestión sin prueba suficiente. Una decisión DG describe el diseño propuesto. Las evidencias de Symmetry y los documentos de revisión son de investigación privada.
