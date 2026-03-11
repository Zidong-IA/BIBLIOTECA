# Instrucciones del Directorio `web-app`

Esta carpeta incluye el código fuente de una aplicación interactiva construida con tecnologías modernas para navegar por todas las herramientas del proyecto de forma visual.

## ¿Qué hace esta carpeta?
Es una aplicación **React / Vite** que proporciona:
- Buscador interactivo de *skills* y filtrado.
- Botones de "Copy" para llevarte inmediatamente el *prompt* exacto a tu agente de IA local (Cursor, Claude Code, etc).
- Generador interactivo de *prompts*, que combina un contexto personalizado tuyo con las directrices de la *skill*.

## ¿Cómo instalar/usar lo que hay dentro?

1. **La forma más simple:** Desde la raíz principal de `antigravity-awesome-skills`, ejecuta en Windows el archivo base `START_APP.bat`. Esto debería instalar e iniciar localmente este visor web automáticamente.
2. **Manual:** 
   Ve a la terminal local dentro de este directorio `web-app/`:
   ```bash
   npm install
   ```
   Luego inicia el entorno simulado con:
   ```bash
   npm run process-catalog
   npm run dev
   ```
3. Se abrirá `http://localhost:5173` desde donde podrás examinar visualmente las más de 970 habilidades que existen en vez de buscar archivo por archivo.
