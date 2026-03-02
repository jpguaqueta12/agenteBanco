---
name: memory-system
description: Sistema de memoria persistente con búsqueda semántica y tipos de memoria (semantic, episodic, procedural)
version: 3.0.0
priority: 1
degreesOfFreedom: 2
category: core
includesReferences: true
triggers:
  - memoria persistente
  - semantic search
  - búsqueda semántica
  - guardar contexto
  - recordar análisis
source: nttdata-pe-team-ai/.github-private
---

# 🧠 Memory System

## Propósito

Sistema de memoria persistente que permite almacenar, buscar y recuperar conocimiento entre sesiones, soportando búsqueda semántica y tres tipos de memoria especializados.

## Quick Reference

| Tipo de Memoria | TTL Default | Uso Principal |
|-----------------|-------------|---------------|
| **Semantic** | 90 días | Hechos, definiciones, conocimiento técnico |
| **Episodic** | 30 días | Sesiones, análisis específicos, contexto |
| **Procedural** | 180 días | Patrones, procesos, workflows reutilizables |

## Comandos Básicos

```typescript
// CREAR memoria
await memory({
  command: 'create',
  path: '/memories/projects/my-project/analysis.md',
  file_text: '# Análisis...'
});

// LEER memoria
const content = await memory({
  command: 'view',
  path: '/memories/projects/my-project/analysis.md'
});

// BUSCAR semánticamente
const results = await semanticSearchMemory({
  query: "patrones de seguridad SQL injection",
  memoryTypes: ['procedural'],
  threshold: 0.6
});
```

## Estructura de Directorios

```
/memories/
├── global/                    # Conocimiento compartido
│   ├── patterns/              # Patrones reutilizables
│   ├── decisions/             # ADRs globales
│   └── troubleshooting/       # Soluciones conocidas
├── projects/                  # Por proyecto
│   └── {project-name}/
│       ├── analysis/
│       └── decisions/
└── sessions/                  # Contexto temporal
    └── {session-id}/
```

## Triggers de Activación

1. **"buscar en memoria"** → Cargar [semantic-search.md](references/semantic-search.md)
2. **"guardar análisis/decisión"** → Cargar [memory-operations.md](references/memory-operations.md)
3. **"recordar patrones"** → Búsqueda semántica en `procedural`
4. **"contexto proyecto"** → Búsqueda en `/memories/projects/`

## Búsqueda Semántica

```typescript
interface SemanticSearchOptions {
  query: string;                    // Consulta en lenguaje natural
  memoryTypes?: MemoryType[];       // 'semantic' | 'episodic' | 'procedural'
  categories?: string[];            // Filtrar por categoría
  limit?: number;                   // Max resultados (default: 10)
  threshold?: number;               // Umbral relevancia 0-1 (default: 0.5)
}
```

### Ejemplo de Búsqueda

```typescript
// Buscar patrones de seguridad
const patterns = await semanticSearchMemory({
  query: "vulnerabilidades API REST autenticación",
  memoryTypes: ['procedural'],
  categories: ['security'],
  threshold: 0.7
});

// Resultado
[{
  path: '/memories/global/patterns/api-security.md',
  relevanceScore: 0.85,
  memoryType: 'procedural',
  matchedSections: ['JWT Validation', 'Rate Limiting']
}]
```

## Referencias Detalladas

| Archivo | Contenido |
|---------|-----------|
| [semantic-search.md](references/semantic-search.md) | API de búsqueda, SemanticSearchOptions, casos de uso |
| [memory-operations.md](references/memory-operations.md) | CRUD commands, TTL, estructura de directorios, metadata template |

## Integración con Agentes

```typescript
async function loadRelevantContext(task: string) {
  const facts = await semanticSearchMemory({ 
    query: task, 
    memoryTypes: ['semantic'], 
    limit: 5 
  });
  const patterns = await semanticSearchMemory({ 
    query: task, 
    memoryTypes: ['procedural'], 
    limit: 5 
  });
  
  return { facts, patterns };
}
```

## Best Practices

- ✅ Usar categorías claras para facilitar búsquedas
- ✅ Incluir metadata con tipo, fecha y TTL
- ✅ Limpiar memorias expiradas periódicamente
- ✅ Usar `threshold` alto (0.7+) para resultados precisos
- ❌ No almacenar información sensible sin encriptar
- ❌ No exceder límite de 2MB por archivo de memoria
