# Tecnologías y atribución

| Clasificación | Tecnología o comportamiento | Prueba y alcance |
|---|---|---|
| VERIFICADO | React y React DOM 18.3.1 | Créditos y versión del módulo principal. El arranque elige hidratación tras precargar la página declarada si coinciden ruta y HTML. La rama alternativa monta una raíz de cliente. |
| VERIFICADO | React Router 6.30.1, @remix-run/router 1.23.0 | Créditos en el módulo principal. La navegación a /es/quienes-somos conservó performance.timeOrigin; Atrás volvió a /es. |
| VERIFICADO | Salida de Vite, módulos ES y precarga | Helper __vite__mapDeps, script type=module, hojas CSS, modulepreload y nombres de chunk con hash. La raíz declara /es y CinematicHomePage.tsx. Versión de compilador DESCONOCIDA. |
| VERIFICADO | Lenis 1.3.26 | window.lenisVersion en ambos viajes; raíz con clase lenis. Su integración configura lerp 0.085, rueda suavizada, anclas y scroll anidado. En el sondeo de movimiento reducido no se inicializó. |
| VERIFICADO | Familia Motion / Framer Motion | Módulos públicos con MotionHandoffAnimation, data-framer-portal-id, valores animados, springs, variantes, proyecciones, lectura de scroll y suscripciones. DESCONOCIDO el nombre de importación original y la versión exacta. |
| VERIFICADO | Utilidades generadas de la familia Tailwind e iconos Lucide React 0.344.0 | Reglas --tw-*, variantes responsive y valores arbitrarios compilados, créditos Lucide en chunks de iconos. Configuración/versión exacta de Tailwind DESCONOCIDA. |
| VERIFICADO | HTML, SVG y composición CSS 3D | Recuento de SVG inline, imágenes SVG por URL, transformaciones en capas DOM, perspectiva y caras del dispositivo. Las instantáneas de portada no contienen nodos canvas ni video. |
| DESCONOCIDO | Infraestructura original de prerender y dependencias privadas | El documento público demuestra prerender. El repositorio, la herramienta exacta de generación y las dependencias de otras rutas quedan fuera de esa evidencia. |

No se identificó una necesidad de GSAP, Three.js, un framebuffer WebGL, una secuencia de vídeo o un backend para explicar estas escenas. La arquitectura observable organiza portada, pie, componentes de rango y botones en módulos; parte del estado se deriva continuamente del scroll y parte cambia al cruzar umbrales discretos. Los textos y assets de la aplicación deportiva son específicos de aquella marca.

[Huella, tamaño y marcadores de cada módulo](evidence/public-build.json) · [Inspección REA](evidence/rea-page.json) · [Ruta y retorno](evidence/navigation.json) · [Estado hidratado](evidence/probe.json)
