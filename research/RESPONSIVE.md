# Responsive y redimensionado

VERIFICADO. Un viewport y un escenario son unidades diferentes. El viewport usa una altura estable para la composición. Las seis secciones reservan en condiciones normales 360, 380, 420, 520, 480 y 150 svh. Su descendiente sticky reserva 100svh y utiliza overflow para delimitar el encuadre. En la carga de los seis tamaños la anchura del documento coincidió con el viewport.

| Viewport CSS | H1 medido | Cambio relevante |
|---|---|---|
| 1920 × 1080 | 96 px | Caja máxima 1024 px. Cabecera a x384 con máximo 1152 px. |
| 1440 × 900 | 96 px | Hero y objetos centrados, etiquetas laterales. Las escenas narrativas admiten un bloque de texto a la izquierda y objeto a la derecha. |
| 1280 × 720 | 72 px | Cabecera mantiene su máximo, el título ocupa una caja de 768 px. La altura condiciona el tamaño además de la anchura. |
| 768 × 1024 | 72 px | Aparece navegación horizontal; el escenario sigue en la composición de anchura intermedia. |
| 390 × 844 | 48 px | H1 en dos líneas, piezas de arranque recortadas a ambos lados; tras converger se ve un solo marco. Texto bajo la pieza en training, sobre la pieza en social. Carrusel horizontal en Historias. |
| 320 × 720 | 48 px | Caja de texto de 280 px y tres líneas. Cabecera de 296 px con menú. Tarjetas editoriales en una columna. |

La hoja compilada y las clases distinguen sm=640, md=768 y lg=1024 px, más condiciones por altura, entre ellas 700 y 820 px. Por debajo de 1024, ResizeObserver recalcula el encaje del marco y el desplazamiento de fusión en función de las dimensiones disponibles. Probar cambio de altura sin cambiar de breakpoint. La grabación acaba redimensionando la misma pestaña de 1440 a 1280 y la móvil de 390 a 768; journey.json conserva las cajas recalculadas.

**Preferencia de movimiento.** Las muestras tempranas de variants.json pueden preceder al efecto de React. En el sondeo posterior a la hidratación a 1440 × 900, con preferencia reduce, social y download pasaron a 900 px, pero training, ranks, intelligence y library aún medían 3240, 3420, 4680 y 4320 px. El bundle contiene variantes cortas. El contrato DG debe probar la geometría final y que se puede leer cada contenido. La emulación de Chromium no reproduce las barras dinámicas de Safari iOS.

[Variantes](evidence/variants.json) · [Sondeo posterior](evidence/probe.json) · [Móvil](evidence/390x844/contact.jpg)
