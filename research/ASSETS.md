# Recursos y composición multimedia

VERIFICADO. El HTML anunció 12 modulepreload, un módulo de entrada y una hoja de estilos. El inventario de build registra URL relativa, bytes decodificados, SHA-256 y marcadores. Las imágenes pequeñas se repiten en nodos distintos con URLs compartidas. El inventario por nodo conserva tamaño intrínseco, src resuelto, loading y decoding. Las escenas usan imágenes con lazy y decoding async, assets de primer plano y fuentes WOFF2 locales. content-visibility:auto y tamaño intrínseco de reserva aparecen en los capítulos largos.

| Muestra de la referencia | Dimensiones naturales | Bytes | Técnica |
|---|---:|---:|---|
| Emblema symmetric | 384 × 327 | 43 944 | WebP VP8 con bloque ALPH |
| Portada cuadrada de entrenamiento | 480 × 480 | 21 652 | WebP VP8 sin alfa |
| Foto del ejercicio guiado | 360 × 405 | 6 338 | WebP VP8 sin alfa |
| Logotipo horizontal | 283 × 49 | 1 526 | WebP VP8 con alfa |
| Miniaturas de ejercicios | 76 × 76 | Variable | Se reutilizan en filas HTML |
| Insignias de descarga | SVG 120 × 40 y PNG 646 × 192 | Variable | Gráficos separados, ajustados al botón |

En escritorio se observaron 65 respuestas WebP, 39 SVG, un PNG y siete WOFF2 en el viaje completo. Encabezados CDP consignan compresión Brotli donde se declaró; el detalle por recurso queda en network.json. En los dos viajes no hubo peticiones de vídeo. La profundidad surge de transformar contenedores y planos HTML, combinar ilustraciones, marcos y gradientes y animar texto e iconos. No se identificó una secuencia de imágenes a fotograma completo. Los WebM de evidencia son grabaciones del navegador.

**Equivalentes DG.** Componer los dos originales de Pausa Café como piezas editoriales con dimensiones reservadas. Usar recortes propios del cuento y del storyboard como páginas y tiras, exportar a WebP con alfa solo donde sea necesario. Reservar HTML para títulos, subtítulos y anotaciones. Póster estático y reproducción a demanda para MP4 y MP3. Conservar máster, créditos, origen y derivados en la ficha privada de cada trabajo. El monograma oficial extraído queda disponible en investigación. [Marca DG](evidence/dg/monograma-oficial.png)

[Metadatos WebP](evidence/webp-samples.json) · [Imágenes reales del DOM](evidence/1440x900/images.json) · [Peticiones durante el viaje](evidence/1440x900/network.json) · [Materiales académicos necesarios](../specification/ASSETS-REQUIRED.md)
