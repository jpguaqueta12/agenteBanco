---
name: tool-optimization
description: Uso eficiente de herramientas y recursos. Minimizar llamadas redundantes, paralelizar cuando sea posible, y seleccionar la herramienta correcta para cada tarea. Usar para optimizar flujos de trabajo.
version: 3.0.0
priority: 1
degreesOfFreedom: 2
category: core
includesReferences: false
triggers:
  - tool
  - optimization
source: nttdata-pe-team-ai/.github-private
---

# ⚡ Optimización de Herramientas

> **Técnica PAL aplicada**: Genera comandos ejecutables → ejecuta con `run_in_terminal` → valida resultados programáticamente.


## Cuándo usar este skill
- Al planificar secuencias de operaciones
- Para minimizar tiempo de ejecución
- Cuando se trabaje con múltiples herramientas

## Principios de Optimización

### 1. Selección de Herramienta Correcta

| Tarea | Herramienta Óptima |
|-------|-------------------|
| Buscar texto exacto | `grep_search` |
| Buscar concepto/semántica | `semantic_search` |
| Leer archivo conocido | `read_file` (rangos amplios) |
| Listar estructura | `list_dir` |
| Editar archivo | `replace_string_in_file` |
| Múltiples ediciones | `multi_replace_string_in_file` |
| Ejecutar comandos | `run_in_terminal` |
| Ejecutar tests | `runTests` |

### 2. Paralelización
- Ejecutar llamadas independientes en paralelo
- **NO** paralelizar `semantic_search`
- **NO** paralelizar comandos de terminal

### 3. Minimizar Llamadas
```markdown
❌ MALO: Leer líneas 1-10, luego 11-20, luego 21-30
✅ BUENO: Leer líneas 1-100 de una vez

❌ MALO: 5 llamadas a replace_string_in_file
✅ BUENO: 1 llamada a multi_replace_string_in_file
```

### 4. Contexto Eficiente
- Leer contexto suficiente para entender (3-5 líneas antes/después)
- No cargar archivos completos si solo necesitas una sección
- Usar búsqueda antes de leer para localizar

## Flujo de Trabajo Optimizado

```
1. DESCUBRIR: list_dir → entender estructura
2. LOCALIZAR: grep_search/semantic_search → encontrar objetivo
3. LEER: read_file (rango amplio) → obtener contexto
4. ACTUAR: multi_replace/create_file → modificar
5. VALIDAR: runTests/get_errors → confirmar
```

## Patrones de Eficiencia

### Búsqueda
```markdown
# Si conoces el patrón exacto:
grep_search con isRegexp=true

# Si buscas un concepto:
semantic_search (solo 1 llamada)

# Si conoces el archivo:
grep_search con includePattern="path/to/file.ts"
```

### Edición
```markdown
# Múltiples cambios en un archivo:
multi_replace_string_in_file con array de replacements

# Crear archivo nuevo:
create_file (crea directorios automáticamente)
```

## Referencias

- Skill auto-contenido: `.github/skills/core/tool-optimization/`
