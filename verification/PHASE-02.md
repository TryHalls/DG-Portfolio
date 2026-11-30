# Verificación del primer incremento

**Alcance.** Portada, escena de identidad, transición al acceso académico y ficha de Identidad DG. El contraste con Symmetry usa las capturas y grabaciones fechadas en fase 01. El navegador de comprobación es Chromium Headless Shell 156.0.8078.4 bajo Linux, con DPR 1 y emulación táctil a 390 × 844.

## Evidencias locales

| Escena | 1440 × 900 | 390 × 844 |
|---|---|---|
| Portada | [Inicio](evidence/1440x900/hero-0.jpg) · [Fusión](evidence/1440x900/hero-0.29.jpg) | [Inicio](evidence/390x844/hero-0.jpg) · [Fusión](evidence/390x844/hero-0.29.jpg) |
| Transición y ficha | [Transición](evidence/1440x900/transicion.jpg) · [Ficha](evidence/1440x900/ficha.jpg) | [Transición](evidence/390x844/transicion.jpg) · [Ficha](evidence/390x844/ficha.jpg) |
| Comparación con Symmetry | [Tres estados](evidence/1440x900/comparacion.jpg) | [Tres estados](evidence/390x844/comparacion.jpg) |
| Recorrido con giro, fusión, inversión y navegación | [WebM](evidence/1440x900/recorrido.webm) | [WebM](evidence/390x844/recorrido.webm) |

[Resultados y cajas medidas](evidence/resultados.json). Las grabaciones se decodificaron en Chromium. Las muestras a 0, .14, .29, .50, .66 y 1 comprueban que las láminas permanecen en el DOM y que la delantera sigue en el viewport. Las cajas y opacidades a .50 coinciden al llegar desde ambos sentidos. El registro conserva muestras durante un avance de 4,4 s y un retroceso de 350 ms. La cadencia de capturas headless con codificación de vídeo varía en este contenedor.

## Comparación

| Estado | Referencia observada | Implementación DG |
|---|---|---|
| Cabecera | Píldora de 1152 px con ancla y16 en escritorio. Píldora con márgenes de 12 px en móvil. | Mismos anclajes de cabecera. Menú disclosure con teclado y tacto. |
| Inicio | Titular de 96 px a y96 en escritorio. En móvil, 48 px en dos líneas. Dos objetos inclinados se recortan en el borde inferior. | Titular de 96 px a y98 en escritorio. En 390 px, el concepto DG ocupa cuatro líneas a 40 px. Las dos láminas originales mantienen la entrada bajo el texto y el recorte inferior. |
| Fusión | Las piezas convergen hasta p=.29. A mitad de recorrido hay un objeto centrado, anotaciones laterales en escritorio y lectura inferior en móvil. | Las láminas convergen en p=.29. El monograma conserva la cara frontal y la lámina de paleta queda como canto. Los dos acentos de marca ocupan los laterales en escritorio. En móvil, la lámina central queda a y108 y el texto va debajo. |
| Salida | Último estado fijado y salida con máscara, radio y atenuación. | Recorte de 0 a 7%, radio de 0 a 56 px y atenuación al retirar el pin. El acceso al trabajo entra desde el flujo, con su fondo visible durante el relevo. |

El objeto DG es una lámina editorial con una proporción de 1:1,82. La marca oficial mantiene la misma proporción que el PNG fuente de 1020 × 846. Se optimizó a WebP de 680 × 564, con alfa. Se deriva del miembro 02 del paquete de identidad corregido aportado para el proyecto. Las paredes del objeto, la retícula y los colores se componen con CSS. Publicar un único derivado de la identidad dentro del build permite mantener privados el paquete original y las piezas con permisos de difusión pendientes.

## Estado

| Característica | Estado | Comprobación |
|---|---|---|
| Astro estático, TypeScript, CSS y colección tipada | Implementada y verificada | Build y comprobación de tipos. Portada y ficha directa cargadas desde la vista previa del build. |
| Cabecera, enlaces, menú móvil y teclado | Implementada y verificada | Apertura por Enter y tacto, Tab, Escape, devolución de foco y retorno. |
| Fusión y salida | Implementadas y verificadas | Seis resoluciones, muestras entre estados, inversión, resize, recarga a mitad, gesto táctil y rueda. |
| Movimiento reducido y lectura sin JS | Implementados y verificados | Preferencia inicial y cambio en sesión, navegación HTML y ajuste de anchura equivalente a 200%. |
| Datos y archivos privados | Verificado | Sin rutas de Drive/Canva ni material de estudio, ZIP, PDF o WebM en dist. Sin errores de página, consola ni recursos fallidos en los recorridos. |
| Pausa Café, Error 404 y complementos | Fuera del incremento | El despliegue de esos materiales depende de la selección y los permisos documentados. |
| Hardware físico y lectores de pantalla | Pendientes | Las pruebas de esta fase fueron de navegador emulado y teclado. |

## Dependencias

Astro 7.4.13, licencia MIT, construye HTML estático a partir de la colección. Lenis 1.3.26, MIT, se limita a la rueda con puntero fino y usa el lerp .085 observado. El controlador calcula las transformaciones de manera determinista y CSS compone las capas. Las fuentes variables locales DM Sans e Inter vienen de Fontsource 5.3.0 y usan SIL Open Font License 1.1. TypeScript, Astro Check y Playwright Core se usan en desarrollo y verificación. [Colecciones de Astro](https://docs.astro.build/en/guides/content-collections/) · [Lenis](https://github.com/darkroomengineering/lenis)
