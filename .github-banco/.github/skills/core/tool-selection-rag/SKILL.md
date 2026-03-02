---
name: tool-selection-rag
description: Selección automática de herramientas mediante RAG (Retrieval-Augmented Generation). Usa embeddings semánticos para identificar las herramientas óptimas según el contexto de la tarea.
version: 3.0.0
priority: 1
degreesOfFreedom: 2
category: core
includesReferences: false
triggers:
  - tool
  - selection
  - rag
source: nttdata-pe-team-ai/.github-private
---

# 🔧 Tool Selection RAG

> **Técnica PAL aplicada**: Genera comandos ejecutables → ejecuta con `run_in_terminal` → valida resultados programáticamente.


> Basado en **Select Context → Tools** de Context Engineering (LangChain)
> "Apply RAG to tool descriptions to select the right tools for a given task"

## Cuándo Usar Este Skill

- Múltiples herramientas disponibles para una tarea
- Necesidad de selección automática sin intervención manual
- Optimización del uso de herramientas
- Evitar tool calls innecesarias

---

## 🎯 Arquitectura de Tool Selection

```
┌─────────────────────────────────────────────────────────────┐
│                    TOOL SELECTION RAG                        │
├─────────────────────────────────────────────────────────────┤
│  1. INDEXACIÓN         │  2. RETRIEVAL        │  3. SELECT  │
│  ──────────────────    │  ─────────────────   │  ───────    │
│  • Tool descriptions   │  • Query embedding   │  • Rank     │
│  • Use cases           │  • Semantic search   │  • Filter   │
│  • Capabilities        │  • Top-K retrieval   │  • Execute  │
└─────────────────────────────────────────────────────────────┘
```

---

## 📋 Tool Registry con Embeddings

### Estructura del Registro

```yaml
# .github/config/tool-registry.yml
tools:
  # Búsqueda y Descubrimiento
  - id: semantic_search
    name: "Semantic Search"
    description: "Búsqueda semántica en el codebase usando embeddings"
    capabilities:
      - buscar conceptos abstractos
      - encontrar código relacionado semánticamente
      - descubrir patrones de implementación
    use_cases:
      - "buscar lógica de autenticación"
      - "encontrar manejo de errores"
      - "localizar implementaciones similares"
    constraints:
      - NO usar en paralelo
      - Requiere query descriptiva
    cost: medium
    latency: medium
    
  - id: grep_search
    name: "Grep Search"
    description: "Búsqueda exacta de texto/regex en archivos"
    capabilities:
      - buscar texto exacto
      - buscar patrones regex
      - filtrar por archivo
    use_cases:
      - "encontrar función específica"
      - "buscar imports"
      - "localizar TODOs/FIXMEs"
    constraints:
      - Requiere patrón exacto conocido
    cost: low
    latency: low
    
  - id: file_search
    name: "File Search"
    description: "Buscar archivos por nombre o patrón glob"
    capabilities:
      - localizar archivos por nombre
      - buscar por extensión
      - filtrar por directorio
    use_cases:
      - "encontrar archivo de configuración"
      - "buscar todos los tests"
      - "localizar assets"
    constraints:
      - Solo nombres de archivo, no contenido
    cost: low
    latency: low
    
  # Lectura y Análisis
  - id: read_file
    name: "Read File"
    description: "Leer contenido de archivo con rangos de líneas"
    capabilities:
      - leer archivos completos
      - leer rangos específicos
      - obtener contexto de código
    use_cases:
      - "revisar implementación"
      - "analizar código específico"
      - "obtener contexto"
    constraints:
      - Usar rangos amplios (50-200 líneas)
      - Evitar múltiples lecturas pequeñas
    cost: low
    latency: low
    
  - id: list_dir
    name: "List Directory"
    description: "Listar contenido de directorio"
    capabilities:
      - explorar estructura de proyecto
      - descubrir archivos
      - entender organización
    use_cases:
      - "explorar proyecto nuevo"
      - "encontrar módulos"
      - "verificar estructura"
    cost: low
    latency: low
    
  # Edición
  - id: replace_string_in_file
    name: "Replace String"
    description: "Reemplazar texto exacto en archivo"
    capabilities:
      - editar código existente
      - modificar configuración
      - refactorizar
    use_cases:
      - "cambiar una línea"
      - "renombrar variable"
      - "actualizar import"
    constraints:
      - Requiere contexto de 3-5 líneas antes/después
      - Solo UN reemplazo por llamada
    cost: medium
    latency: low
    
  - id: multi_replace_string_in_file
    name: "Multi Replace"
    description: "Múltiples reemplazos en uno o varios archivos"
    capabilities:
      - ediciones masivas
      - cambios en múltiples archivos
      - refactoring amplio
    use_cases:
      - "cambiar múltiples archivos"
      - "renaming global"
      - "actualización de imports"
    constraints:
      - Usar para 2+ cambios
    cost: medium
    latency: medium
    
  - id: create_file
    name: "Create File"
    description: "Crear nuevo archivo con contenido"
    capabilities:
      - crear archivos nuevos
      - crear directorios automáticamente
      - generar código desde cero
    use_cases:
      - "nuevo componente"
      - "nuevo test"
      - "nueva configuración"
    cost: low
    latency: low
    
  # Ejecución
  - id: run_in_terminal
    name: "Run Terminal"
    description: "Ejecutar comandos en terminal"
    capabilities:
      - ejecutar scripts
      - instalar dependencias
      - ejecutar builds
    use_cases:
      - "npm install"
      - "ejecutar script"
      - "comandos git"
    constraints:
      - NO ejecutar en paralelo
      - Esperar resultado antes de continuar
    cost: high
    latency: high
    
  - id: runTests
    name: "Run Tests"
    description: "Ejecutar tests unitarios"
    capabilities:
      - ejecutar todos los tests
      - ejecutar tests específicos
      - obtener cobertura
    use_cases:
      - "validar cambios"
      - "verificar fix"
      - "obtener coverage"
    cost: high
    latency: high
    
  # Análisis de Código
  - id: list_code_usages
    name: "List Usages"
    description: "Encontrar usos de símbolo (función, clase, variable)"
    capabilities:
      - encontrar referencias
      - analizar dependencias
      - impact analysis
    use_cases:
      - "quién usa esta función"
      - "encontrar implementaciones"
      - "verificar impacto de cambio"
    cost: medium
    latency: medium
    
  - id: get_errors
    name: "Get Errors"
    description: "Obtener errores de compilación/lint"
    capabilities:
      - detectar errores sintácticos
      - validar cambios
      - encontrar problemas
    use_cases:
      - "verificar si compila"
      - "encontrar errores"
      - "validar edición"
    cost: low
    latency: low
```

---

## 🔍 Algoritmo de Selección RAG

```typescript
interface Tool {
  id: string;
  name: string;
  description: string;
  capabilities: string[];
  useCases: string[];
  constraints: string[];
  cost: 'low' | 'medium' | 'high';
  latency: 'low' | 'medium' | 'high';
}

interface TaskContext {
  userQuery: string;
  currentFile?: string;
  recentActions: string[];
  projectType: string;
}

async function selectTools(
  context: TaskContext,
  availableTools: Tool[],
  maxTools: number = 3
): Promise<Tool[]> {
  
  // 1. Generar embedding de la query
  const queryEmbedding = await embed(context.userQuery);
  
  // 2. Calcular similitud con cada herramienta
  const scores = await Promise.all(
    availableTools.map(async (tool) => {
      const toolText = [
        tool.description,
        ...tool.capabilities,
        ...tool.useCases
      ].join(' ');
      
      const toolEmbedding = await embed(toolText);
      const similarity = cosineSimilarity(queryEmbedding, toolEmbedding);
      
      return { tool, similarity };
    })
  );
  
  // 3. Ordenar por similitud
  const ranked = scores.sort((a, b) => b.similarity - a.similarity);
  
  // 4. Aplicar filtros de contexto
  const filtered = ranked.filter(({ tool }) => {
    // Verificar constraints
    if (context.recentActions.includes(tool.id) && tool.id === 'semantic_search') {
      return false; // No repetir semantic_search
    }
    return true;
  });
  
  // 5. Retornar top-K
  return filtered.slice(0, maxTools).map(({ tool }) => tool);
}
```

---

## 📊 Matriz de Decisión por Tarea

### Tabla de Lookup Rápido

| Tarea | Herramienta 1 | Herramienta 2 | Herramienta 3 |
|-------|--------------|---------------|---------------|
| Buscar concepto | `semantic_search` | - | - |
| Buscar texto exacto | `grep_search` | - | - |
| Buscar archivo | `file_search` | `list_dir` | - |
| Leer código | `read_file` | - | - |
| Editar 1 lugar | `replace_string_in_file` | `get_errors` | - |
| Editar N lugares | `multi_replace_string_in_file` | `get_errors` | - |
| Crear archivo | `create_file` | - | - |
| Ejecutar comando | `run_in_terminal` | - | - |
| Ejecutar tests | `runTests` | - | - |
| Encontrar usos | `list_code_usages` | - | - |
| Verificar errores | `get_errors` | - | - |
| Explorar proyecto | `list_dir` | `read_file` | - |
| Refactoring amplio | `grep_search` → `multi_replace_string_in_file` | `runTests` | - |

---

## 🧠 Heurísticas de Selección

```typescript
const SELECTION_HEURISTICS = {
  // Si el usuario menciona...
  patterns: [
    {
      triggers: ['buscar', 'encontrar', 'dónde está'],
      decide: (query: string) => {
        if (hasExactPattern(query)) return ['grep_search'];
        if (hasConceptualQuery(query)) return ['semantic_search'];
        if (hasFileName(query)) return ['file_search'];
        return ['semantic_search'];
      }
    },
    {
      triggers: ['cambiar', 'modificar', 'actualizar', 'editar'],
      decide: (query: string) => {
        const fileCount = estimateAffectedFiles(query);
        if (fileCount > 1) return ['multi_replace_string_in_file'];
        return ['replace_string_in_file'];
      }
    },
    {
      triggers: ['crear', 'generar', 'nuevo'],
      decide: () => ['create_file']
    },
    {
      triggers: ['ejecutar', 'correr', 'run'],
      decide: (query: string) => {
        if (query.includes('test')) return ['runTests'];
        return ['run_in_terminal'];
      }
    },
    {
      triggers: ['error', 'problema', 'falla'],
      decide: () => ['get_errors', 'read_file']
    },
    {
      triggers: ['quién usa', 'referencias', 'dependencias'],
      decide: () => ['list_code_usages']
    }
  ]
};

function selectByHeuristics(query: string): string[] {
  const normalizedQuery = query.toLowerCase();
  
  for (const { triggers, decide } of SELECTION_HEURISTICS.patterns) {
    if (triggers.some(t => normalizedQuery.includes(t))) {
      return decide(query);
    }
  }
  
  // Default: exploración
  return ['semantic_search'];
}
```

---

## ⚡ Optimización de Cadenas de Herramientas

### Workflows Comunes Pre-computados

```yaml
workflows:
  # Análisis de código
  analyze_code:
    steps:
      - tool: semantic_search
        purpose: "Localizar área relevante"
      - tool: read_file
        purpose: "Obtener contexto completo"
      - tool: list_code_usages
        purpose: "Entender impacto"
        
  # Edición segura
  safe_edit:
    steps:
      - tool: read_file
        purpose: "Verificar estado actual"
      - tool: replace_string_in_file
        purpose: "Aplicar cambio"
      - tool: get_errors
        purpose: "Validar cambio"
        
  # Refactoring
  refactor:
    steps:
      - tool: grep_search
        purpose: "Encontrar todas las ocurrencias"
      - tool: multi_replace_string_in_file
        purpose: "Aplicar cambios"
      - tool: runTests
        purpose: "Validar refactoring"
        
  # Exploración
  explore:
    steps:
      - tool: list_dir
        purpose: "Entender estructura"
      - tool: file_search
        purpose: "Localizar archivos clave"
      - tool: read_file
        purpose: "Leer entrypoints"
```

---

## 📈 Métricas de Selección

```typescript
interface SelectionMetrics {
  toolsConsidered: number;
  toolsSelected: number;
  selectionTime: number;
  confidenceScore: number;
  selectionMethod: 'rag' | 'heuristic' | 'hybrid';
}

function logToolSelection(
  query: string,
  selected: Tool[],
  metrics: SelectionMetrics
): void {
  console.log(`
🔧 **Tool Selection**
├── Query: "${query.slice(0, 50)}..."
├── Method: ${metrics.selectionMethod}
├── Considered: ${metrics.toolsConsidered} tools
├── Selected: ${selected.map(t => t.id).join(', ')}
├── Confidence: ${(metrics.confidenceScore * 100).toFixed(0)}%
└── Time: ${metrics.selectionTime}ms
  `);
}
```

---

## ✅ Checklist de Uso

- [ ] Usar heurísticas primero para casos comunes
- [ ] Aplicar RAG solo cuando heurísticas no aplican
- [ ] Respetar constraints de herramientas
- [ ] Validar con `get_errors` después de ediciones
- [ ] No paralelizar herramientas con restricciones
- [ ] Preferir `multi_replace` sobre múltiples `replace`

---

## 📚 Referencias

- [Context Engineering for Agents - LangChain](https://blog.langchain.com/context-engineering-for-agents/)
- Skill relacionado: `.github/skills/core/tool-optimization/`
- Skill auto-contenido: `.github/skills/core/tool-selection-rag/`
