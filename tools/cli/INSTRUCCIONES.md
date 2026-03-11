# Instrucciones del Repositorio Raíz (`cli` de Firecrawl)

Esta es la herramienta oficial de línea de comandos (CLI) de **Firecrawl**, diseñada para ayudarte a extraer datos (scraping) o rastrear (crawling) páginas web directamente desde tu terminal y convertirlas en contenido listo para Modelos de Lenguaje Grandes (LLMs).

## ¿Qué hace esta carpeta?
Contiene el código fuente completo del CLI escrito en Node/TypeScript. Permite comandos como leer una web, extraer todos los enlaces de ella, descargarla entera o buscar información usando IA.

## ¿Cómo instalar globalmente en tu sistema?
Ya la he instalado en tu entorno globalmente a través de npm.
Si alguna vez necesitas reinstalarla o actualizarla, puedes ejecutar en tu terminal:
```bash
npm install -g firecrawl-cli
```

## ¿Cómo configurar Firecrawl?
Antes de usar la herramienta, necesitas autenticarte para que se comunique con la API de Firecrawl (o con tu servidor local si lo corres por ti mismo).
En tu terminal, simplemente escribe:
```bash
firecrawl login
```
Te dará a elegir entre abrir tu navegador para loguearte o pegar tu API Key manualmente (que obtienes en [firecrawl.dev](firecrawl.dev)).

También puedes configurar la llave de API para tu sesión actual si la tienes a la mano con PowerShell:
```powershell
$env:FIRECRAWL_API_KEY="tu-api-key-aqui"
```

## Comandos Principales (Ejemplos Rápidos)

Una vez logueado, puedes probar extraer código Markdown limpio de cualquier sitio web:

1. **Scraping básico (Extrae el contenido de una URL y lo limpia):**
   ```bash
   firecrawl scrape https://example.com
   ```
2. **Descargar y Guardar múltiple contenido:**
   ```bash
   firecrawl scrape https://example.com -o archivo_salida.md
   ```
3. **Mapeo (Buscar todas las URLs que tiene un sitio):**
   ```bash
   firecrawl map https://example.com
   ```
4. **Agente IA (Le pides a una Inteligencia de Firecrawl que extraiga algo específico):**
   *(Por ejemplo, buscar precios)*
   ```bash
   firecrawl agent "Encuentra los precios en esta página" --urls https://example.com/precios
   ```

*Para más detalles u opciones extra (como sacar pantallazos en base64, ignorar menús y pies de página), siempre puedes escribir `firecrawl --help`.*
