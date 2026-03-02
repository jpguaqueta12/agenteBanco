---
name: tool-categories
description: Categorización de herramientas MCP por función - Lectura, Búsqueda, Ejecución, Análisis, Web. Guía de selección de herramientas según tarea y contexto de agentes.
version: 3.0.0
priority: 1
degreesOfFreedom: 2
category: core
includesReferences: false
triggers:
  - tool
  - categories
source: nttdata-pe-team-ai/.github-private
---

# Tool Categories Reference

> **Técnica PAL aplicada**: Genera comandos ejecutables → ejecuta con `run_in_terminal` → valida resultados programáticamente.


## Cuándo usar este skill
- Seleccionar herramientas correctas para cada tarea
- Optimizar secuencia de llamadas a herramientas
- Evitar uso innecesario de herramientas
- Entender capacidades disponibles

---

## Categorías de Herramientas

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       Tool Categories Overview                              │
├─────────────────┬───────────────────────────────────────────────────────────┤
│ 📖 LECTURA      │ read_file, list_dir, copilot_getNotebookSummary          │
├─────────────────┼───────────────────────────────────────────────────────────┤
│ 🔍 BÚSQUEDA     │ grep_search, semantic_search, file_search,               │
│                 │ list_code_usages                                          │
├─────────────────┼───────────────────────────────────────────────────────────┤
│ ✏️ EDICIÓN      │ replace_string_in_file, create_file, edit_notebook_file  │
├─────────────────┼───────────────────────────────────────────────────────────┤
│ ▶️ EJECUCIÓN    │ run_in_terminal, run_notebook_cell, runTests             │
├─────────────────┼───────────────────────────────────────────────────────────┤
│ 🔬 ANÁLISIS     │ get_errors, get_changed_files, test_failure              │
├─────────────────┼───────────────────────────────────────────────────────────┤
│ 🌐 WEB          │ fetch_webpage, vscode-websearchforcopilot_webSearch      │
├─────────────────┼───────────────────────────────────────────────────────────┤
│ 🤖 SUBAGENTES   │ runSubagent                                              │
├─────────────────┼───────────────────────────────────────────────────────────┤
│ 📋 GESTIÓN      │ manage_todo_list, memory                                 │
└─────────────────┴───────────────────────────────────────────────────────────┘
```

---

## 1. Herramientas de Lectura

### `read_file`
**Uso**: Leer contenido de archivos con rango de líneas.

```
Cuándo usar:
✅ Necesitas ver código específico
✅ Archivo ya identificado por búsqueda
✅ Leer secciones grandes (50-200 líneas)

Cuándo NO usar:
❌ No sabes qué archivo buscar → usa semantic_search
❌ Buscas patrón en muchos archivos → usa grep_search
❌ Solo necesitas lista de archivos → usa list_dir
```

**Parámetros clave**:
- `startLine`, `endLine`: Especificar rango (1-indexed)
- Preferir rangos amplios para contexto

### `list_dir`
**Uso**: Explorar estructura de directorios.

```
Cuándo usar:
✅ Entender estructura del proyecto
✅ Buscar archivos por convención de nombres
✅ Verificar existencia de carpetas

Cuándo NO usar:
❌ Buscar contenido específico → usa grep_search
❌ Buscar por patrón glob → usa file_search
```

---

## 2. Herramientas de Búsqueda

### `semantic_search`
**Uso**: Búsqueda semántica por significado/concepto.

```
Cuándo usar:
✅ No conoces nombres exactos
✅ Buscar por concepto ("manejo de errores")
✅ Exploración inicial del codebase
✅ Workspace pequeño o mediano

Cuándo NO usar:
❌ Conoces el patrón exacto → usa grep_search
❌ Buscar nombre de archivo → usa file_search
❌ NO ejecutar en paralelo
```

### `grep_search`
**Uso**: Búsqueda exacta de texto/regex.

```
Cuándo usar:
✅ Buscar string exacto o patrón regex
✅ Encontrar todas las ocurrencias
✅ Buscar en archivo específico (includePattern)
✅ Obtener overview de un archivo

Cuándo NO usar:
❌ No sabes qué buscar → usa semantic_search
❌ Buscar archivos por nombre → usa file_search

Tips:
- Usar regex con alternation: 'function|method|procedure'
- Limitar con includePattern cuando sea posible
```

### `file_search`
**Uso**: Encontrar archivos por patrón glob.

```
Cuándo usar:
✅ Buscar archivos por extensión: **/*.ts
✅ Buscar por convención: **/test/**
✅ Encontrar archivos de configuración

Ejemplos:
- **/*.{js,ts} → todos los archivos JS/TS
- src/** → todo bajo src/
- **/foo/**/*.js → JS files bajo cualquier carpeta foo/
```

### `list_code_usages`
**Uso**: Encontrar referencias de símbolos.

```
Cuándo usar:
✅ Ver dónde se usa una función/clase
✅ Antes de renombrar/refactorizar
✅ Entender impacto de cambios

Parámetros:
- symbolName: Nombre del símbolo a buscar
- filePaths: (opcional) Archivos donde buscar definición
```

---

## 3. Herramientas de Edición

### `replace_string_in_file`
**Uso**: Reemplazar texto exacto en archivo.

```
REGLAS CRÍTICAS:
1. oldString debe ser ÚNICO en el archivo
2. Incluir 3+ líneas de contexto antes y después
3. Preservar whitespace exacto
4. Una ocurrencia por llamada

Cuándo usar:
✅ Modificaciones pequeñas y precisas
✅ Refactorings puntuales
✅ Corrección de bugs específicos

Cuándo NO usar:
❌ Crear archivo nuevo → usa create_file
❌ Múltiples cambios → usa multi_replace_string_in_file
```

### `multi_replace_string_in_file`
**Uso**: Múltiples reemplazos en una llamada.

```
Cuándo usar:
✅ Varios cambios relacionados
✅ Cambios en múltiples archivos
✅ Refactoring amplio

Más eficiente que múltiples replace_string_in_file
```

### `create_file`
**Uso**: Crear archivos nuevos.

```
Cuándo usar:
✅ Archivo no existe
✅ Generar código nuevo
✅ Crear documentación

NUNCA usar para editar archivos existentes
```

---

## 4. Herramientas de Ejecución

### `run_in_terminal`
**Uso**: Ejecutar comandos de terminal.

```
Cuándo usar:
✅ Ejecutar builds, tests, scripts
✅ Instalar dependencias
✅ Git operations
✅ Cualquier comando CLI

Reglas:
- NO ejecutar en paralelo
- Usar isBackground: true para servers
- Usar rutas absolutas
```

### `runTests`
**Uso**: Ejecutar tests unitarios.

```
Cuándo usar:
✅ Validar cambios
✅ Verificar implementación
✅ Obtener coverage (mode: "coverage")

Preferir sobre run_in_terminal para tests
```

### `run_notebook_cell`
**Uso**: Ejecutar celdas de Jupyter notebooks.

---

## 5. Herramientas de Análisis

### `get_errors`
**Uso**: Obtener errores de compilación/lint.

```
Cuándo usar:
✅ Después de editar código
✅ Validar sintaxis
✅ Ver problemas del workspace

Puede llamarse sin parámetros para todos los errores
```

### `get_changed_files`
**Uso**: Ver cambios git pendientes.

```
Cuándo usar:
✅ Antes de commit
✅ Revisar trabajo en progreso
✅ Generar resumen de cambios
```

### `test_failure`
**Uso**: Obtener información de tests fallidos.

---

## 6. Herramientas Web

### `fetch_webpage`
**Uso**: Obtener contenido de páginas web.

```
Cuándo usar:
✅ Consultar documentación externa
✅ Obtener información actualizada
✅ Verificar APIs externas
```

### `vscode-websearchforcopilot_webSearch`
**Uso**: Buscar en web información actualizada.

---

## 7. Herramientas de Gestión

### `manage_todo_list`
**Uso**: Gestionar lista de tareas.

```
Cuándo usar:
✅ Tareas complejas multi-paso
✅ Dar visibilidad al usuario
✅ Tracking de progreso

Reglas:
- Marcar UN todo como in-progress a la vez
- Marcar completado INMEDIATAMENTE al terminar
```

### `runSubagent`
**Uso**: Delegar a agentes especializados.

```
Cuándo usar:
✅ Tarea compleja que requiere especialización
✅ Investigación que requiere múltiples pasos
✅ Usuario solicita agente específico

Agentes NO corren en background - esperar resultado
```

---

## Flujo de Selección de Herramientas

```
¿Qué necesito hacer?
│
├── Entender código existente
│   ├── ¿Sé qué buscar exactamente? → grep_search
│   ├── ¿Busco por concepto? → semantic_search
│   ├── ¿Necesito estructura? → list_dir
│   └── ¿Necesito leer archivo? → read_file
│
├── Modificar código
│   ├── ¿Archivo nuevo? → create_file
│   ├── ¿Un cambio? → replace_string_in_file
│   └── ¿Múltiples cambios? → multi_replace_string_in_file
│
├── Validar cambios
│   ├── ¿Errores de sintaxis? → get_errors
│   ├── ¿Tests pasan? → runTests
│   └── ¿Qué cambié? → get_changed_files
│
├── Ejecutar comandos
│   ├── ¿Tests? → runTests (preferido)
│   └── ¿Otro comando? → run_in_terminal
│
└── Obtener información externa
    ├── ¿Web específica? → fetch_webpage
    └── ¿Buscar en web? → webSearch
```

---

## Optimización de Llamadas

### Llamadas Paralelas (cuando no hay dependencias)
```
✅ Buscar en múltiples archivos con grep_search
✅ Leer múltiples archivos con read_file
✅ Crear múltiples archivos con create_file
```

### Llamadas Secuenciales (cuando hay dependencias)
```
❌ NO semantic_search en paralelo
❌ NO run_in_terminal en paralelo
❌ Esperar resultado antes de editar archivo encontrado
```

---

## Referencias

- Ver workflow estándar: `#skill:workflow-patterns`
- Ver MCP tools: `#skill:mcp-tools`
