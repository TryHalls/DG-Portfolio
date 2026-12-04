# Entorno y reproducción

VERIFICADO · 27/11/2026, Europe/Madrid. Debian GNU/Linux 13.5 (trixie), x86_64, contenedor Linux de ChromeOS; kernel 6.6.119. Node 24.22.3 desde NVM en ~/.config/nvm/versions/node/v24.22.3/bin. REA npm **6.9.0** y playwright-core **1.64.1** ya instalados. Se leyeron el README del paquete y la guía de observación de la habilidad instalada. Los números de versión de la habilidad y del paquete son independientes. [Documentación del proyecto REA](https://github.com/morluto/rea)

CLI rea y rea-agents, npm, Python 3, curl y unzip. MCP REA expone list_browser_targets, inspect_web_page, capture_browser_scenario, capture_web_screenshot, inspect_web_event_listeners e inspect_playwright_trace, entre otras operaciones. Se ejecutaron las dos primeras contra un perfil temporal nuevo, con CDP en loopback y puerto efímero. La captura registra el agente de usuario, el proveedor, las limitaciones y el ID de evidencia. [Resultado REA](evidence/rea-page.json)

Chromium no tenía ejecutable local ni caché Playwright. Se añadió Chrome Headless Shell 156.0.8078.4 (revisión Playwright 1248) y el FFmpeg de Playwright (1013) mediante la CLI ya instalada, sin reinstalar Node, REA ni Playwright. CDP 1.3 funciona. El host comunicó ausencia de dispositivo VA-API. Los ensayos móviles son emulación Chromium con entrada táctil y DPR 1. Las grabaciones usan contextos temporales vacíos con idioma es-ES, sin sesión personal.

Desde la raíz del proyecto, con espacio para los vídeos, ejecutar por orden. Se regeneran los archivos con el mismo nombre. Para comparar fechas, ejecutar en una copia de esta carpeta.

```bash
export PATH="$HOME/.config/nvm/versions/node/v24.22.3/bin:$PATH"
python3 scripts/static.py
node scripts/capture.cjs 1440x900 390x844
node scripts/variants.cjs
node scripts/probe.cjs
node scripts/gestures.cjs
node scripts/transitions.cjs
python3 scripts/media.py
node scripts/variants.cjs perf
node scripts/contact.cjs 1440x900 390x844
node scripts/verify.cjs
```

Para repetir el adjunto REA, abrir chrome-headless-shell en un perfil creado con mktemp -d, con --remote-debugging-address=127.0.0.1 y --remote-debugging-port=0 y la URL de referencia. Leer el puerto de DevToolsActivePort dentro de ese perfil. Llamar a list_browser_targets con dicho endpoint, elegir el target de /es y pasar su ID a inspect_web_page con allowed_origins igual a la lista que contiene https://symmetry.club, observation_ms 850 e include_accessibility_text true. Cerrar esa instancia al terminar. El adjunto tardío describe la página montada. Los viajes Playwright activan Network antes de navegar para medir desde la primera petición.
