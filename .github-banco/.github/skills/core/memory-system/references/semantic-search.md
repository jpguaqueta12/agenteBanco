# Semantic Memory Search

## API de Búsqueda Semántica

```typescript
interface SemanticSearchOptions {
  query: string;                    // Consulta en lenguaje natural
  memoryTypes?: MemoryType[];       // 'semantic' | 'episodic' | 'procedural'
  categories?: string[];            // Categorías específicas
  limit?: number;                   // Máximo resultados (default: 10)
  threshold?: number;               // Umbral relevancia (0-1, default: 0.5)
  timeRange?: { from?: Date; to?: Date };
}

interface SemanticSearchResult {
  path: string;
  content: string;
  relevanceScore: number;           // 0-1
  memoryType: MemoryType;
  category: string;
  matchedSections: string[];
}
```

## Función Principal

```typescript
async function semanticSearchMemory(options: SemanticSearchOptions): Promise<SemanticSearchResult[]> {
  const { query, memoryTypes = ['semantic', 'episodic', 'procedural'], limit = 10, threshold = 0.5 } = options;
  
  // 1. Obtener índice de memorias
  const memoryIndex = await loadMemoryIndex();
  
  // 2. Filtrar por tipo y categoría
  const candidates = memoryIndex.filter(mem => memoryTypes.includes(mem.type));
  
  // 3. Calcular similitud semántica
  const scoredResults: SemanticSearchResult[] = [];
  for (const memEntry of candidates) {
    const content = await memory({ command: 'view', path: memEntry.path });
    const similarity = await calculateSemanticSimilarity(query, content);
    
    if (similarity >= threshold) {
      scoredResults.push({
        path: memEntry.path,
        content,
        relevanceScore: similarity,
        memoryType: memEntry.type,
        category: memEntry.category,
        matchedSections: extractRelevantSections(content, query)
      });
    }
  }
  
  return scoredResults.sort((a, b) => b.relevanceScore - a.relevanceScore).slice(0, limit);
}
```

## Casos de Uso

### Buscar patrones de seguridad
```typescript
const securityPatterns = await semanticSearchMemory({
  query: "vulnerabilidades SQL injection en APIs REST",
  memoryTypes: ['procedural'],
  categories: ['security'],
  threshold: 0.6
});
```

### Encontrar análisis previos
```typescript
const previousAnalysis = await semanticSearchMemory({
  query: "análisis de microservicios con alto acoplamiento",
  memoryTypes: ['episodic'],
  timeRange: { from: new Date('2025-01-01') }
});
```

### Recuperar decisiones arquitectónicas
```typescript
const adrs = await semanticSearchMemory({
  query: "migración monolito a microservicios strangler fig",
  memoryTypes: ['semantic'],
  categories: ['decisions'],
  threshold: 0.7
});
```

## Integración con Workflows

```typescript
async function loadRelevantContext(task: string) {
  const facts = await semanticSearchMemory({ query: task, memoryTypes: ['semantic'], limit: 5 });
  const experiences = await semanticSearchMemory({ query: task, memoryTypes: ['episodic'], limit: 3 });
  const patterns = await semanticSearchMemory({ query: task, memoryTypes: ['procedural'], limit: 5 });
  
  return { facts, experiences, patterns, hasContext: facts.length + experiences.length + patterns.length > 0 };
}
```
