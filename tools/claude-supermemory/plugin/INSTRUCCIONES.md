# Instrucciones del Directorio `plugin`

Esta carpeta es el **paquete final empaquetado** que sirve como el Plugin de Claude propiamente dicho.

## ¿Qué hace esta carpeta?
Mientras que la carpeta `src/` tiene el código crudo, la carpeta `plugin/` alberga los archivos compilados en el formato específico que requiere la CLI de **Claude Code**.
Sus correspondientes subcarpetas (`commands/`, `hooks/`, `scripts/`, `skills/`) definen los comandos disponibles (v.g. `/claude-supermemory:index`), *hooks* que se activan automáticamente, herramientas que el agente de Claude aprende a usar, etc.

## ¿Cómo instalar/usar lo que hay dentro?
1. **Como consumidor final:** Claude Code carga esta carpeta automáticamente cuando ejecutas el comando de instalación del marketplace:
   ```bash
   /plugin install claude-supermemory
   ```
2. **Sincronización:** Cada vez que ejecutas `npm run build` en el proyecto raíz, los *scripts* correspondientes a este plugin (`scripts/*.cjs` generados a partir de `src/`) se depositan dentro de la subcarpeta `plugin/scripts/`, por lo que esta carpeta siempre debe mantenerse actualizada con los últimos cambios si eres desarrollador.
