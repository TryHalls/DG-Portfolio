# Transferencia · incremento técnico de fase 02

La portada y /trabajos/identidad-dg/ se generan con Astro estático. La ficha de Identidad DG se edita en src/content/trabajos/identidad-dg.md. Los dos mensajes del hero y la paleta están en src/data/home.ts. La evidencia local de verificación y los originales privados se conservan fuera de Git y de la salida de Astro. [Reglas del proyecto](AGENTS.md) · [Instrucciones de ejecución](README.md)

| Archivo | Responsabilidad |
|---|---|
| src/components/Scene.astro | Contenedor y viewport de la escena fijada. |
| src/components/IdentityPlates.astro | Dos láminas persistentes. La lámina frontal contiene el único monograma del escenario. El objeto posterior aporta el canto champán cuando converge. |
| src/scripts/identity-scene.ts | Medición, progreso, fusión, cambio de mensajes y salida. Aplica los estados en función de scrollY y conserva la fracción durante resize. Lenis suaviza la rueda con puntero fino. |
| src/styles/identity-scene.css | Composición, escalas, capas visuales y lectura sin pin. |
| src/components/Header.astro | Navegación por enlaces y menús disclosure accesibles. |
| scripts/verify-phase-02.mjs | Pruebas de seis viewports, rutas, retorno, teclado, tacto, movimiento reducido y grabaciones. |

Para continuar, partir del mismo patrón de sección y construir la escena de Pausa Café cuando sus derivados y atribución estén aprobados. La transición actual desemboca en el acceso a Identidad DG, que sirve como destino funcional de este incremento. La siguiente escena debe preservar el ritmo de salida y entrada medido. Usar un controlador para la escena activa y sus adyacentes al incorporar más capítulos. [Asignación editorial](specification/CONTENT-MAPPING.md) · [Movimiento de la referencia](research/MOTION-SYSTEM.md)

Las comparaciones lado a lado documentan la escala y los anclajes de DG. Mantener como regresiones los estados de .29, .50 y 1, la inversión, el resize durante el pin y la navegación al fragmento desde la ficha. En fase 02 se probó con Chromium headless. El rendimiento físico, Safari iOS y tecnologías asistivas reales quedan por validar. [Validación del incremento](verification/PHASE-02.md)
