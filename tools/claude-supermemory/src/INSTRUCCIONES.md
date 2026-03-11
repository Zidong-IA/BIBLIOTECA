# Instrucciones del Directorio `src`

Esta carpeta contiene el código fuente principal de **claude-supermemory**, escrito en JavaScript.

## ¿Qué hace esta carpeta?
Aquí reside toda la lógica del plugin antes de ser empaquetada o transpilada para que Claude pueda usarla nativamente. Incluye:
- **Archivos principales:** `add-memory.js`, `search-memory.js`, `context-hook.js`, `summary-hook.js`, `save-project-memory.js` (son las herramientas y *hooks* que definen las habilidades del agente).
- **lib/:** Contiene bibliotecas y funciones internas compartidas (como utilidades de red o procesamiento).
- **templates/:** Posibles plantillas de texto o prompts usadas durante las interacciones del agente.

## ¿Cómo instalar/usar lo que hay dentro?
1. **No se ejecuta directamente:** Normalmente, no necesitas manipular o ejecutar los archivos de esta carpeta si solo quieres usar el plugin.
2. **Modificar el código:** Si quieres hacer cambios al plugin (como agregar un nuevo comando o alterar cómo se guardan las memorias), modificarás los archivos JS dentro de `src/`.
3. **Recompilar después de cambios:** Si realizas cambios en el código dentro de `src/`, debes volver a empaquetarlo (construirlo) ejecutando `npm run build` en la carpeta principal (`claude-supermemory`). Esto tomará el código de `src/` y actualizará la carpeta `plugin/` con los scripts listos para producción.
