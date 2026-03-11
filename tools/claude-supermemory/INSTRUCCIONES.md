# Instrucciones del Repositorio Raíz (`claude-supermemory`)

Este es el directorio principal del proyecto **claude-supermemory**, un plugin para **Claude Code** (la CLI interactiva de Claude) que proporciona memoria persistente a través de la API de Supermemory.

## ¿Qué hace esta carpeta?
Contiene la configuración general del proyecto (como `package.json`, `biome.json` para el linter), el archivo principal `README.md` original en inglés, y los directorios de código fuente y empaquetamiento.

## ¿Cómo instalar y usar el proyecto?

1. **Instalar dependencias necesarias:**
   Asegúrate de tener Node.js instalado (versión 18 o superior). Abre una terminal aquí y ejecuta:
   ```bash
   npm install
   ```

2. **Compilar el proyecto:**
   Para construir el plugin y generar los archivos listos para usar en la carpeta `plugin/`, ejecuta:
   ```bash
   npm run build
   ```

3. **Configurar la API Key:**
   Necesitarás una API Key de Supermemory. Configúrala en tu sistema así (en PowerShell):
   ```powershell
   $env:SUPERMEMORY_CC_API_KEY="sm_..."
   ```

4. **Instalar en Claude Code:**
   Si usas la consola de Claude Code (CLI), puedes agregar este plugin ejecutando dentro de ella:
   ```bash
   /plugin marketplace add supermemoryai/claude-supermemory
   /plugin install claude-supermemory
   ```
