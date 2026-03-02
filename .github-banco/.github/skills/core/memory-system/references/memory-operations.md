# Memory Operations & TTL

## Comandos de Memoria

```typescript
// GUARDAR memoria
await memory({
  command: 'create',
  path: '/memories/projects/my-project/analysis.md',
  file_text: `# Análisis
  
  ## Resumen
  - Fecha: ${new Date().toISOString()}
  - Tipo: semantic
  - TTL: 30 días
  
  ## Contenido
  ...`
});

// LEER memoria
const content = await memory({
  command: 'view',
  path: '/memories/projects/my-project/analysis.md'
});

// ACTUALIZAR memoria
await memory({
  command: 'str_replace',
  path: '/memories/projects/my-project/analysis.md',
  old_str: '## Resumen\n- Estado: pendiente',
  new_str: '## Resumen\n- Estado: completado'
});

// LISTAR memorias
const listing = await memory({
  command: 'view',
  path: '/memories/projects/'
});

// ELIMINAR memoria
await memory({
  command: 'delete',
  path: '/memories/projects/old-project/'
});
```

## Estructura de Directorios

```
/memories/
├── global/                    # Memoria global compartida
│   ├── patterns/              # Patrones reutilizables
│   ├── decisions/             # ADRs globales
│   └── troubleshooting/       # Soluciones conocidas
├── projects/                  # Por proyecto
│   └── {project-name}/
│       ├── analysis/          # Análisis
│       ├── history/           # Sesiones episódicas
│       └── decisions/         # ADRs del proyecto
└── sessions/                  # Sesiones temporales
    └── {session-id}/
```

## TTL por Tipo de Memoria

| Tipo | TTL Default | Descripción |
|------|-------------|-------------|
| **Semantic** | 90 días | Hechos, definiciones, conocimiento |
| **Episodic** | 30 días | Sesiones, análisis específicos |
| **Procedural** | 180 días | Patrones, procesos reutilizables |
| **Session** | 7 días | Contexto temporal de sesión |

## Limpieza Automática

```typescript
async function cleanupExpiredMemories() {
  const ttlConfig: Record<MemoryType, number> = {
    semantic: 90,
    episodic: 30,
    procedural: 180,
    session: 7
  };
  
  const now = new Date();
  const memories = await listAllMemories();
  
  for (const mem of memories) {
    const ttlDays = ttlConfig[mem.type];
    const expiryDate = new Date(mem.created);
    expiryDate.setDate(expiryDate.getDate() + ttlDays);
    
    if (now > expiryDate) {
      await memory({ command: 'delete', path: mem.path });
    }
  }
}
```

## Metadata Template

```markdown
---
type: semantic | episodic | procedural
created: 2025-01-26T10:00:00Z
updated: 2025-01-26T10:00:00Z
ttl: 90
category: analysis | patterns | decisions
project: project-name
agent: agent-name
tags: [tag1, tag2]
---

# Título de la Memoria

## Contenido...
```
