---
name: context-engineering
description: Framework completo de Context Engineering basado en LangChain. Incluye las 4 estrategias clave - Write, Select, Compress, Isolate Context.
version: 3.0.0
priority: 1
degreesOfFreedom: 2
category: core
includesReferences: false
triggers:
  - context
  - engineering
source: nttdata-pe-team-ai/.github-private
---

# 🧠 Context Engineering

> **Context Engineering** es el proceso de decidir qué información alimentar al context window del LLM para guiar su output. Va más allá del prompt engineering incorporando **Instructions**, **Knowledge** y **Tools**.

## Cuándo Usar Este Skill

- Diseñar flujos de contexto para agentes
- Optimizar uso del context window
- Implementar memoria persistente
- Gestionar long-running tasks
- Evitar problemas de tokens y costos

---

## 📊 Las 4 Estrategias de Context Engineering

```
┌─────────────────────────────────────────────────────────────────────┐
│                    CONTEXT ENGINEERING FRAMEWORK                     │
├─────────────────────────────────────────────────────────────────────┤
│  1. WRITE CONTEXT   │  2. SELECT CONTEXT  │  3. COMPRESS CONTEXT   │
│  ─────────────────  │  ─────────────────  │  ────────────────────  │
│  • Scratchpads      │  • Scratchpads      │  • Recursive Summary   │
│  • Memories         │  • Memories         │  • Hierarchical        │
│  • Tool Call        │  • Tools (RAG)      │  • Context Trimming    │
│  • State            │  • Knowledge        │  • Remove older msgs   │
├─────────────────────────────────────────────────────────────────────┤
│  4. ISOLATE CONTEXT                                                  │
│  ─────────────────────────────────────────────────────────────────  │
│  • Multi-agent isolation (each agent = own instructions + tools)    │
│  • Context Isolation with Environments                               │
│  • State management per session                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 1️⃣ Write Context (Guardar Contexto)

Guardar contexto fuera del context window para uso futuro.

### Scratchpads (Corto Plazo)

```typescript
// Memoria dentro de la sesión/thread
interface Scratchpad {
  toolCallNotes: string[];  // Notas de tool calls
  runtimeState: object;     // Estado en tiempo de ejecución
}

// Ejemplo: guardar nota de tool call
scratchpad.toolCallNotes.push({
  tool: 'grep_search',
  query: 'authentication',
  result: '15 matches in 5 files',
  timestamp: Date.now()
});
```

### Memories (Largo Plazo)

```typescript
// Memoria persistente entre sesiones
// Usar tool: memory

// Guardar memoria semántica
await memory({
  command: 'create',
  path: '/memories/project-context.md',
  file_text: `
# Proyecto: MyApp
- Framework: Spring Boot 3.2
- Database: PostgreSQL 14
- Tests: JUnit 5 + Mockito
  `
});
```

### Tipos de Memoria

| Tipo | Descripción | Ejemplo |
|------|-------------|---------|
| **Semantic** | Hechos objetivos | "Proyecto usa Java 17" |
| **Episodic** | Acciones pasadas | "Análisis del 2026-01-12 encontró 5 CVEs" |
| **Procedural** | Preferencias/patrones | "Usuario prefiere tests con BDD" |

---

## 2️⃣ Select Context (Seleccionar Contexto)

Cargar solo el contexto necesario en el context window.

### Fuentes de Selección

```yaml
sources:
  scratchpads:
    - tool_call_history
    - current_state
    
  memories:
    - semantic: "hechos del proyecto"
    - episodic: "análisis previos"
    - procedural: "preferencias"
    
  tools:
    method: RAG
    description: "Aplicar RAG a descripciones de tools para seleccionar las correctas"
    
  knowledge:
    method: RAG
    sources:
      - skills/
      - bundles/
      - instructions/
```

### Lazy Loading

```typescript
// ✅ PATRÓN CORRECTO: Carga progresiva
async function lazyLoadContext(task: string) {
  // 1. Cargar solo lo esencial primero
  const entryPoint = await read_file("src/index.ts", {
    startLine: 1, 
    endLine: 50
  });
  
  // 2. Extraer dependencias
  const imports = extractImports(entryPoint);
  
  // 3. Cargar solo lo relevante para la tarea
  const relevantFiles = imports.filter(imp => 
    isRelevantToTask(imp, task)
  );
  
  // 4. Cargar en paralelo
  return Promise.all(
    relevantFiles.map(f => read_file(f, {startLine: 1, endLine: 100}))
  );
}
```

### Búsqueda Inteligente

| Necesidad | Herramienta | Ejemplo |
|-----------|-------------|---------|
| Concepto abstracto | `semantic_search` | "lógica de autenticación" |
| Patrón exacto | `grep_search` | `"function authenticate"` |
| Archivo específico | `file_search` | `"**/auth/*.ts"` |
| Usos de símbolo | `list_code_usages` | Encontrar referencias |

---

## 3️⃣ Compress Context (Comprimir Contexto)

Retener solo los tokens necesarios para la tarea.

### Context Limits por Tipo de Tarea

```typescript
const CONTEXT_LIMITS = {
  simple_query: 500,      // líneas máx
  code_review: 1000,      // líneas máx  
  architecture: 2000,     // líneas máx
  migration: 3000         // líneas máx
};
```

### Estrategias de Compresión

```yaml
compression_strategies:
  context_summarization:
    - recursive: "Resumir progresivamente hasta target"
    - hierarchical: "3 niveles: executive → key points → detailed"
    
  context_trimming:
    - remove_older: "Eliminar mensajes antiguos"
    - sliding_window: "Mantener últimos N mensajes"
    - priority_based: "Mantener por prioridad"
    
  tool_compaction:
    - summarize_results: "Resumir outputs grandes"
    - extract_key_info: "Solo datos esenciales"
```

### Priorización de Retención

```markdown
1. 🔴 CRITICAL: System prompt, errores activos
2. 🟠 HIGH: Última request usuario, decisiones clave
3. 🟡 MEDIUM: Tool results recientes
4. 🟢 LOW: Mensajes antiguos, confirmaciones
```

---

## 4️⃣ Isolate Context (Aislar Contexto)

Dividir contexto para ayudar a agentes específicos.

### Multi-Agent Isolation

```yaml
# Cada agente tiene su propio contexto aislado
agents:
  Agent_Analisis_Backend:
    instructions: backend-specific
    tools: [grep_search, read_file, semantic_search]
    context_window: dedicated
    
  Agent_Arquitecto_Aplicaciones:
    instructions: architecture-specific
    tools: [mermaid, create_file, semantic_search]
    context_window: dedicated
```

### Context Isolation with Environments

```typescript
interface AgentEnvironment {
  agentId: string;
  sessionId: string;
  
  // Contexto aislado
  instructions: string[];
  skills: string[];
  tools: string[];
  
  // Estado propio
  state: {
    currentTask: string;
    findings: any[];
    decisions: any[];
  };
}
```

### State Management

```yaml
# Por sesión
sessions/{session-id}/
  ├── task.yml        # Tarea actual
  ├── progress.yml    # Progreso
  ├── state.json      # Estado del agente
  └── artifacts/      # Artefactos generados
```

---

## ⚠️ Pain Points que Resuelve

| Problema | Síntoma | Solución |
|----------|---------|----------|
| **Token overflow** | Excede context window | Compress Context |
| **Costos altos** | Facturación excesiva | Select Context + Trim |
| **Performance degradada** | Respuestas lentas/imprecisas | Isolate Context |
| **Pérdida de contexto** | Olvida información clave | Write Context |

---

## 🔗 Skills Relacionados

| Skill | Propósito |
|-------|-----------|
| `context-summarization` | Técnicas de compresión detalladas |
| `tool-selection-rag` | Selección automática de herramientas |
| `memory-system` | Sistema de memoria persistente |
| `tool-optimization` | Uso eficiente de herramientas |

---

## 📚 Referencias

- [Context Engineering for Agents - LangChain](https://blog.langchain.com/context-engineering-for-agents/)
- Skill auto-contenido: `.github/skills/core/context-engineering/`
