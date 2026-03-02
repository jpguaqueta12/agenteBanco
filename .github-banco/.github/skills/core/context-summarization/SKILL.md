---
name: context-summarization
description: Técnicas avanzadas de compresión y summarization de contexto para optimizar el uso del context window. Incluye summarization recursiva, jerárquica y context trimming inteligente.
version: 3.0.0
priority: 1
degreesOfFreedom: 2
category: core
includesReferences: false
triggers:
  - context
  - summarization
source: nttdata-pe-team-ai/.github-private
---

# 📦 Context Summarization

> **Técnica PAL aplicada**: Genera comandos ejecutables → ejecuta con `run_in_terminal` → valida resultados programáticamente.


> Basado en estrategias de **Compress Context** de Context Engineering

## Cuándo Usar Este Skill

- Context window cerca del límite
- Conversaciones largas con múltiples tool calls
- Acumulación excesiva de feedback de herramientas
- Long-running tasks que degradan performance
- Necesidad de retener información clave eliminando ruido

---

## 🎯 Estrategias de Compresión

```
┌─────────────────────────────────────────────────────────────┐
│                    COMPRESS CONTEXT                          │
├─────────────────────────────────────────────────────────────┤
│  SUMMARIZATION         │  TRIMMING             │  FILTERING │
│  ──────────────────    │  ──────────────────   │  ───────── │
│  • Recursive           │  • Remove older msgs  │  • Prune   │
│  • Hierarchical        │  • Sliding window     │  • Dedupe  │
│  • Incremental         │  • Priority-based     │  • Compact │
└─────────────────────────────────────────────────────────────┘
```

---

## 1️⃣ Recursive Summarization

Resumen progresivo que comprime contenido manteniendo información esencial.

### Algoritmo

```typescript
async function recursiveSummarize(content: string, targetTokens: number): Promise<string> {
  const currentTokens = estimateTokens(content);
  
  if (currentTokens <= targetTokens) {
    return content;
  }
  
  // Dividir contenido en chunks
  const chunks = splitIntoChunks(content, 3); // 3 chunks
  
  // Resumir cada chunk
  const summaries = await Promise.all(
    chunks.map(chunk => summarizeChunk(chunk))
  );
  
  // Combinar y recursivamente resumir si necesario
  const combined = summaries.join('\n\n');
  
  return recursiveSummarize(combined, targetTokens);
}
```

### Prompt Template para Summarization

```markdown
## Tarea: Resumir Contexto

Eres un experto en compresión de información. Resume el siguiente contenido
manteniendo TODOS los elementos críticos:

**Mantener obligatoriamente**:
- ✅ Decisiones tomadas y su justificación
- ✅ Errores encontrados y soluciones aplicadas
- ✅ Cambios de estado importantes
- ✅ Información de configuración crítica
- ✅ Dependencias y restricciones

**Eliminar**:
- ❌ Explicaciones redundantes
- ❌ Pasos intermedios no relevantes
- ❌ Mensajes de confirmación repetitivos
- ❌ Outputs de herramientas ya procesados

**Formato de salida**: Bullet points concisos

---
CONTENIDO A RESUMIR:
{content}
```

---

## 2️⃣ Hierarchical Summarization

Resumen en múltiples niveles de abstracción.

### Estructura de Niveles

```markdown
┌─────────────────────────────────────────┐
│  NIVEL 3: Executive Summary (50 tokens) │
│  "Migración completada con 3 issues"    │
├─────────────────────────────────────────┤
│  NIVEL 2: Key Points (200 tokens)       │
│  - 5 módulos migrados                   │
│  - 3 vulnerabilidades corregidas        │
│  - Tests pasando al 98%                 │
├─────────────────────────────────────────┤
│  NIVEL 1: Detailed Summary (500 tokens) │
│  - Módulo Auth: migrado de JWT a OAuth2 │
│  - Módulo Payments: ...                 │
│  - Vulnerabilidad SQL Injection en...   │
└─────────────────────────────────────────┘
```

### Implementación

```typescript
interface HierarchicalSummary {
  level3_executive: string;  // 50 tokens - headline
  level2_keyPoints: string[]; // 200 tokens - bullet points
  level1_detailed: string;   // 500 tokens - paragraph
  metadata: {
    originalTokens: number;
    compressedTokens: number;
    compressionRatio: number;
    timestamp: string;
  };
}

async function hierarchicalSummarize(
  content: string,
  sessionContext: string
): Promise<HierarchicalSummary> {
  
  // Nivel 1: Resumen detallado
  const level1 = await summarize(content, {
    maxTokens: 500,
    preserveDetails: true,
    focus: ['decisions', 'errors', 'changes']
  });
  
  // Nivel 2: Puntos clave
  const level2 = await extractKeyPoints(level1, {
    maxPoints: 7,
    format: 'bullets'
  });
  
  // Nivel 3: Executive summary
  const level3 = await generateHeadline(level2, {
    maxTokens: 50,
    style: 'executive'
  });
  
  return {
    level3_executive: level3,
    level2_keyPoints: level2,
    level1_detailed: level1,
    metadata: {
      originalTokens: estimateTokens(content),
      compressedTokens: estimateTokens(level1),
      compressionRatio: calculateRatio(content, level1),
      timestamp: new Date().toISOString()
    }
  };
}
```

---

## 3️⃣ Context Trimming Inteligente

Eliminación selectiva de mensajes basada en relevancia y antigüedad.

### Políticas de Retención

```yaml
retention_policies:
  # Por tipo de mensaje
  message_types:
    system_prompt:
      retain: always
      priority: critical
      
    user_request:
      retain: last_3
      priority: high
      summarize_older: true
      
    assistant_response:
      retain: last_2
      priority: medium
      summarize_older: true
      
    tool_call:
      retain: last_5
      priority: low
      compact: true  # Solo mantener resultado, no payload completo
      
    tool_result:
      retain: last_5
      priority: low
      truncate_after: 500  # tokens
      
  # Por antigüedad
  age_based:
    - age: "< 5 min"
      action: retain_full
    - age: "5-30 min"
      action: summarize
    - age: "> 30 min"
      action: extract_key_facts_only
      
  # Por tamaño
  size_limits:
    max_total_tokens: 100000
    target_after_trim: 60000
    min_context_tokens: 10000
```

### Algoritmo de Trimming

```typescript
interface Message {
  role: 'system' | 'user' | 'assistant' | 'tool';
  content: string;
  timestamp: Date;
  tokens: number;
  priority: 'critical' | 'high' | 'medium' | 'low';
}

function intelligentTrim(messages: Message[], targetTokens: number): Message[] {
  const sorted = [...messages].sort((a, b) => {
    // Ordenar por prioridad (critical primero) y luego por recencia
    const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    return b.timestamp.getTime() - a.timestamp.getTime();
  });
  
  const result: Message[] = [];
  let currentTokens = 0;
  
  for (const msg of sorted) {
    if (currentTokens + msg.tokens <= targetTokens) {
      result.push(msg);
      currentTokens += msg.tokens;
    } else if (msg.priority === 'critical') {
      // Siempre incluir críticos, comprimir si necesario
      const compressed = compressMessage(msg, targetTokens - currentTokens);
      result.push(compressed);
      currentTokens += compressed.tokens;
    }
  }
  
  // Reordenar cronológicamente para mantener coherencia
  return result.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
}
```

---

## 4️⃣ Compactación de Tool Results

Reducir outputs de herramientas manteniendo información esencial.

### Reglas de Compactación

```typescript
const COMPACTION_RULES = {
  // Resultados de búsqueda
  'grep_search': {
    maxResults: 10,
    summarize: true,
    template: '📍 {count} matches in {files} files'
  },
  
  // Lectura de archivos
  'read_file': {
    maxLines: 100,
    extractRelevant: true,
    omitComments: false
  },
  
  // Listado de directorios
  'list_dir': {
    maxItems: 30,
    groupByType: true,
    template: '📁 {dirs} dirs, 📄 {files} files'
  },
  
  // Ejecución de terminal
  'run_in_terminal': {
    maxOutputLines: 50,
    preserveErrors: true,
    truncateMiddle: true
  },
  
  // Tests
  'runTests': {
    preserveFailures: true,
    summarizeSuccess: true,
    template: '✅ {passed} passed, ❌ {failed} failed'
  }
};

function compactToolResult(tool: string, result: any): string {
  const rules = COMPACTION_RULES[tool];
  if (!rules) return JSON.stringify(result).slice(0, 1000);
  
  // Aplicar reglas específicas
  return applyCompactionRules(result, rules);
}
```

---

## 5️⃣ Sliding Window con Checkpoints

Mantener ventana deslizante con puntos de guardado.

### Implementación

```typescript
interface Checkpoint {
  id: string;
  summary: string;
  keyFacts: string[];
  decisions: string[];
  timestamp: Date;
}

class SlidingWindowContext {
  private windowSize: number = 50000; // tokens
  private messages: Message[] = [];
  private checkpoints: Checkpoint[] = [];
  
  async addMessage(msg: Message) {
    this.messages.push(msg);
    
    const totalTokens = this.calculateTokens();
    
    if (totalTokens > this.windowSize * 0.8) {
      await this.createCheckpoint();
      this.trimOldMessages();
    }
  }
  
  private async createCheckpoint(): Promise<Checkpoint> {
    // Obtener mensajes a archivar (más antiguos de la ventana)
    const toArchive = this.messages.slice(0, Math.floor(this.messages.length / 2));
    
    // Crear resumen jerárquico
    const summary = await hierarchicalSummarize(
      toArchive.map(m => m.content).join('\n'),
      this.getCurrentContext()
    );
    
    const checkpoint: Checkpoint = {
      id: `cp_${Date.now()}`,
      summary: summary.level2_keyPoints.join('\n'),
      keyFacts: this.extractFacts(toArchive),
      decisions: this.extractDecisions(toArchive),
      timestamp: new Date()
    };
    
    this.checkpoints.push(checkpoint);
    
    // Guardar en memoria persistente
    await memory({
      command: 'create',
      path: `/memories/sessions/checkpoint-${checkpoint.id}.md`,
      file_text: this.formatCheckpoint(checkpoint)
    });
    
    return checkpoint;
  }
  
  getContext(): string {
    // Incluir último checkpoint + mensajes recientes
    const lastCheckpoint = this.checkpoints[this.checkpoints.length - 1];
    const recentMessages = this.messages.slice(-20);
    
    return `
## Contexto Previo (Checkpoint)
${lastCheckpoint?.summary || 'N/A'}

## Decisiones Tomadas
${lastCheckpoint?.decisions.join('\n') || 'N/A'}

## Conversación Reciente
${recentMessages.map(m => `[${m.role}]: ${m.content}`).join('\n')}
    `;
  }
}
```

---

## 📊 Métricas de Compresión

```typescript
interface CompressionMetrics {
  originalTokens: number;
  compressedTokens: number;
  compressionRatio: number;
  informationRetention: number; // 0-1, estimado por similitud semántica
  processingTime: number; // ms
}

function reportCompressionMetrics(metrics: CompressionMetrics): string {
  return `
📦 **Context Compression Report**
├── 📊 Original: ${metrics.originalTokens.toLocaleString()} tokens
├── 📉 Compressed: ${metrics.compressedTokens.toLocaleString()} tokens
├── 🎯 Ratio: ${(metrics.compressionRatio * 100).toFixed(1)}% reduction
├── 💾 Retention: ${(metrics.informationRetention * 100).toFixed(1)}% info preserved
└── ⏱️ Time: ${metrics.processingTime}ms
  `;
}
```

---

## 🔧 Configuración

```yaml
# config/context-summarization.yml
summarization:
  recursive:
    enabled: true
    target_reduction: 0.5  # 50% reduction per pass
    max_iterations: 3
    
  hierarchical:
    enabled: true
    levels: 3
    level_tokens: [500, 200, 50]
    
  trimming:
    enabled: true
    strategy: priority_then_age
    target_tokens: 60000
    
  sliding_window:
    enabled: true
    window_size: 50000
    checkpoint_threshold: 0.8
    
  tool_compaction:
    enabled: true
    max_result_tokens: 500
```

---

## ✅ Checklist de Uso

- [ ] Monitorear uso de tokens en conversación
- [ ] Aplicar compactación a tool results grandes
- [ ] Crear checkpoints antes de alcanzar límites
- [ ] Usar summarization jerárquica para contexto largo
- [ ] Mantener siempre: system prompt, últimas 3 interacciones usuario
- [ ] Guardar summaries en memoria persistente

---

## 📚 Referencias

- [Context Engineering for Agents - LangChain](https://blog.langchain.com/context-engineering-for-agents/)
- [Managing Long Conversations - OpenAI](https://cookbook.openai.com/examples/how_to_handle_long_conversations)
- Skill auto-contenido: `.github/skills/core/context-summarization/`
