# Instrucciones del Directorio `scripts`

Esta carpeta contiene la infraestructura de validación, construcción y mantenimiento del catálogo de la colección de habilidades.

## ¿Qué hace esta carpeta?
Aloja diversos *scripts* (Python, Bash y Node) diseñados para:
- Validar rigurosamente (`validate*.py`, `audit*.py`) la calidad de las *skills* de la comunidad (estructura de metadatos, calidad de redacción, etc.).
- Construir herramientas adicionales e indexar el catálogo para la aplicación web interna.

## ¿Cómo usar lo que hay dentro?
1. **Común:** Como usuario, normalmente **no utilizarás o ejecutarás** estas rutinas directamente.
2. **Desarrolladores:** Si quieres aportar al repositorio creando una nueva *skill*, correrás comandos del directorio raíz como `npm run validate`, que indirectamente invocan las reglas ubicadas aquí.
