# Arquitectura propuesta tras la auditoría

**Decisión: Astro en salida estática, colecciones de contenido tipadas, TypeScript de cliente y CSS.** Se elige por el HTML ya visible en la referencia, la naturaleza documental de los casos, las rutas estables y el reducido número de interacciones reales. El pin, la perspectiva y la mayoría de transiciones se resuelven en el navegador sobre HTML. Astro genera las páginas de casos desde los contenidos en build y el hosting sirve el directorio estático dist. [Renderizado en Astro](https://docs.astro.build/en/guides/on-demand-rendering/) · [Colecciones de contenido](https://docs.astro.build/en/guides/content-collections/)

| Parte prevista | Responsabilidad |
|---|---|
| src/content/trabajos y esquema de colección | Slug, título, resumen, clase de trabajo, contexto, contribución de Dylan, aprendizaje, pruebas y derivados aprobados con alt/crédito. Un borrador privado nunca entra en la colección pública. |
| src/data/portada | Orden, referencia al slug, mensajes por fase, anclajes y selección de medios. Compartir una sola ficha cuando Pausa Café aparezca también en la masterclass. |
| src/pages/index.astro y trabajos/[slug].astro | Emitir HTML semántico, metadatos, navegación por fragmentos y ruta directa. El botón Atrás del navegador conserva su función. |
| Componentes Header, Scene, EvidencePlate, CaseCard, MediaPlayer y Footer | Separar estructura común de las composiciones propias de cada capítulo. Scene define viewport y pin; EvidencePlate representa una evidencia, título y crédito. |
| src/scripts/motion y CSS de escena | Un controlador por portada con mapa declarativo de posiciones por capítulo. Calcular progreso desde scroll y cajas almacenadas. Animar transform/opacity; usar Web Animations o transiciones CSS para eventos discretos. Limpiar observers y listeners al desmontar. |
| Entrada y accesibilidad | Lenis para rueda de puntero fino, partiendo del lerp observado .085. Dejar el tacto nativo, respetar controles y scroll horizontal anidado. Preservar teclado, anclas y restauración. Activar la mejora del pin solo cuando el controlador esté listo; retirar con reduce. |
| Recursos, build y entrega | Derivados seleccionados con tamaño explícito, srcset y póster. Cargar audio/vídeo por intención. Solo los recursos DG aprobados en el árbol publicable. Servir dist con hosting estático. |

No hacen falta cuentas, base de datos, API, gestión de sesiones, estados persistentes de visitante ni un servicio generativo para la secuencia de IA. Si falta JavaScript o una imagen, el documento conserva sus textos, leyendas, enlaces y su orden. Si el usuario cambia reduce durante la sesión, desactivar la mejora sobre la marcha y conservar el capítulo que estaba leyendo.

Antes de congelar las dependencias de fase 02, verificar la licencia de las versiones elegidas de Lenis, Astro y las fuentes. El controlador se escribe a partir de las observaciones y parámetros de esta especificación. Los módulos de Symmetry no entran en el proyecto.
