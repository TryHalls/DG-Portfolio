# Contrato de reconstrucción independiente

1. Dibujar primero el orden semántico de capítulos, títulos, piezas y enlaces. Con JavaScript desactivado debe poder leerse la introducción, abrir un caso y reproducir material aprobado.
2. Implementar el escenario como sección con altura de recorrido y un hijo sticky top 0 de 100svh. Separar capa de texto, capa de pieza y capa ambiental. Aplicar overflow al escenario interior. Evitar un ancestro con overflow que impida el pin de toda la sección.
3. Calcular progreso medido sobre el documento para la escena activa y las adyacentes; recalcular cajas con ResizeObserver y tras cargar tipografía. Derivar entradas/salidas y estados discretos desde ese valor. Los puntos de control se especifican en [Movimiento](../research/MOTION-SYSTEM.md). Reservar las animaciones temporales para entrada, texto y respuestas deliberadas del usuario.
4. Construir láminas y marcos propios. Implementar transform y opacity con CSS y valores por frame. Conservar objetos recortados en los extremos cuando así lo muestre la captura; evitar overflow horizontal del documento. Entre escenas, aplicar el recorte y la atenuación compartidos.
5. Implementar navegación, enlaces de caso y reproducción como controles reales. Dar a la maqueta su nombre accesible y excluir del foco las capas decorativas/inactivas. En reduce, desactivar pin prolongado, parallax, inercia y animación por caracteres y listar los estados editoriales en orden.
6. Comparar vistas por composición, geometría y secuencia. Superponer solo contornos o guías sobre capturas de uso interno. El texto, el color de identidad y los objetos son propios, por lo que un umbral global de píxeles idénticos sería engañoso.

| Punto de aceptación de fase 02 | Evidencia que debe producir |
|---|---|
| Hero, .50 y salida de cada escena en los dos viewports principales | Captura DG junto a su homóloga del mismo nombre. Guías de centro, línea base, márgenes y correspondencia de pieza. Tolerancia propuesta de ±8 px para anclajes equivalentes y ±.03 para cambio de estado. |
| Scroll rápido, inversión, recarga a mitad y resize sin reinicio | Vídeo corto; mismo estado a la misma posición tras estabilizarse. El contenido sigue en orden y ningún control queda atrapado bajo la cabecera. |
| Móvil 320, 390, tableta 768 y escritorio 1280–1920 | Ausencia de desbordamiento de documento. Encaje de pieza y títulos con zoom 200%. Carrusel manual con entrada y salida claras. |
| Modo reducido, teclado y lectura asistida | Recorrido completo sin barreras, textos únicos, subtítulos y controles con nombre. Eliminar duración de recorrido decorativa. |
| Integridad de contenidos | Cada imagen con fuente, autoría y estado de permiso; cada simulación etiquetada. Build con solo los derivados aprobados. |
