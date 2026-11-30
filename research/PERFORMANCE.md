# Rendimiento medido en el contenedor

VERIFICADO · Tres cargas por tamaño en contextos Chromium nuevos, mismo navegador de laboratorio, sin grabar vídeo y sin throttling explícito de CPU o red. Se leyó Navigation Timing, Resource Timing y PerformanceObserver 2.2 s después de load, antes de cerrar el consentimiento. Después se midieron los intervalos entre callbacks requestAnimationFrame durante unos tres segundos de scroll programado sobre la primera escena. Son tiempos del entorno Linux headless; no son datos de campo ni una medición del refresco físico del panel.

| Viewport / pasada | TTFB ms | DOMContentLoaded ms | Load ms | FCP / último LCP ms | CLS inicial | Tareas largas / máxima ms | Bytes iniciales¹ | RAF efectivo por s / p95 del intervalo ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1440 × 900 · 1 | 388 | 2247 | 2301 | 1780 / 1780 | .0121 | 11 / 528 | 524284 | 8.8 / 183.3 |
| 1440 × 900 · 2 | 763 | 2457 | 2477 | 1716 / 1716 | .0114 | 11 / 413 | 524114 | 9.3 / 216.6 |
| 1440 × 900 · 3 | 196 | 1634 | 1635 | 1100 / 1100 | .0121 | 9 / 389 | 524006 | 6.2 / 400.0 |
| 390 × 844 · 1 | 380 | 1632 | 1635 | 1272 / 1272 | 0 | 9 / 450 | 518766 | 20.4 / 166.8 |
| 390 × 844 · 2 | 311 | 1607 | 1608 | 1212 / 1212 | 0 | 9 / 265 | 518799 | 18.7 / 183.3 |
| 390 × 844 · 3 | 473 | 1601 | 1676 | 1460 / 1460 | 0 | 9 / 253 | 518874 | 23.9 / 166.7 |

¹ Suma de transferSize de navegación y recursos terminados en la ventana inicial. La caché compartida de servicios externos, DNS y la variación de red no se controlaron. CLS inicial usa el máximo de las ventanas de cambios sin interacción (separación inferior a 1 s y ventana inferior a 5 s). El elemento LCP observado en las seis pasadas fue H1. La mediana de LCP fue 1.716 s en escritorio y 1.272 s en móvil emulado. Ningún dato permite atribuir las tareas largas a una biblioteca concreta.

En los **viajes completos con grabación**, Network.loadingFinished sumó 1 100 986 bytes en 130 respuestas para escritorio y 1 050 325 bytes en 124 para móvil. Las dos listas terminaron sin requestfailed ni pageerror registrados. Estas cifras cubren la navegación de prueba y la carga diferida hasta el pie; los bytes de Resource Timing y de CDP tienen definiciones y ventanas diferentes. El DPR móvil fue 1.

**Consecuencia para DG.** Conservar HTML prerenderizado y reservar ancho/alto para cada imagen. Concentrar la actualización por frame en la escena activa; comprobar coste de filtros y capas grandes antes de multiplicarlos. Comparar trazas DG y referencia sobre el mismo dispositivo y medir también en móvil físico antes de aceptar fluidez. Una meta de 60 fps requeriría cerca de 16.7 ms por cuadro y no quedó demostrada por estas pruebas.

[Seis registros y duraciones por frame](evidence/performance.json) · [Red escritorio](evidence/1440x900/network.json) · [Red móvil](evidence/390x844/network.json)
