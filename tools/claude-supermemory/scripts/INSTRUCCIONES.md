# Instrucciones del Directorio `scripts`

Esta carpeta contiene utilidades y scripts usados internamente por el proyecto durante su desarrollo o construcción.

## ¿Qué hace esta carpeta?
Actualmente, su propósito principal es de automatización. Por ejemplo, incluye el archivo `build.js` que el comando `npm run build` llama para transpilear y empaquetar el código usando **esbuild**. 
Este *script* lee todo el código fuente desde `src/` y lo deposita compilado dentro de la carpeta `plugin/scripts/`.

## ¿Cómo instalar/usar lo que hay dentro?
1. **Ejecución indirecta:** Normalmente, tú **no debes ejecutar** estos scripts de manera manual uno a uno.
2. **Uso mediante comandos npm:** Estos scripts se usan a través del archivo principal `package.json`. Por ejemplo, al correr en la carpeta principal `claude-supermemory`:
   ```bash
   npm run build
   ```
   Lo de arriba internamente ejecuta `node scripts/build.js`.
3. **Modificación:** Si quieres cambiar de qué manera tu plugin se empaqueta o necesitas añadir nuevos pasos a la compilación original de este paquete, editarás los *scripts* correspondientes (como `build.js`) desde esta carpeta.
