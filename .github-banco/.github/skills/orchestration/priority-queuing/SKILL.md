---
name: priority-queuing
description: Priorización y encolamiento de tareas - Ordenamiento por urgencia, gestión de colas, scheduling inteligente. Usar cuando se necesite priorizar múltiples tareas o gestionar colas de trabajo.
version: 3.0.0
priority: 3
degreesOfFreedom: 2
category: orchestration
includesReferences: false
triggers:
  - priority
  - queuing
source: nttdata-pe-team-ai/.github-private
---

# Priority Queuing

## Cuándo usar este skill
- Priorizar tareas de análisis
- Gestionar cola de trabajo de agentes
- Ordenar hallazgos por urgencia
- Balancear carga entre agentes
- Scheduling de tareas dependientes

## Matriz de Priorización

```markdown
## Impact vs Effort Matrix

|           | Low Effort | High Effort |
|-----------|------------|-------------|
| **High Impact** | 🔴 P0 - Quick Wins | 🟡 P1 - Major Projects |
| **Low Impact**  | 🟠 P2 - Fill-ins | 🟢 P3 - Avoid |

## Priority Levels

| Level | Nombre | SLA | Descripción |
|-------|--------|-----|-------------|
| P0 | Critical | 24h | Bloqueadores de producción, vulnerabilidades críticas |
| P1 | High | 1 week | Bugs mayores, degradación de performance |
| P2 | Medium | 2 weeks | Bugs menores, deuda técnica |
| P3 | Low | Backlog | Mejoras, documentación |
```

## Algoritmo de Priorización

```typescript
interface Task {
  id: string;
  type: 'security' | 'performance' | 'bug' | 'feature' | 'debt';
  impact: 1 | 2 | 3 | 4 | 5; // 1=bajo, 5=alto
  effort: 1 | 2 | 3 | 4 | 5; // 1=bajo, 5=alto
  dependencies: string[];
  deadline?: Date;
}

function calculatePriority(task: Task): number {
  // Base priority from impact/effort ratio
  let priority = (task.impact * 2) / task.effort;
  
  // Boost for security issues
  if (task.type === 'security') priority *= 1.5;
  
  // Boost for deadline proximity
  if (task.deadline) {
    const daysUntil = daysBetween(new Date(), task.deadline);
    if (daysUntil < 7) priority *= 1.3;
    if (daysUntil < 3) priority *= 1.5;
  }
  
  // Boost for unblocking dependencies
  priority += task.dependencies.length * 0.1;
  
  return priority;
}

function sortByPriority(tasks: Task[]): Task[] {
  return tasks
    .map(t => ({ task: t, score: calculatePriority(t) }))
    .sort((a, b) => b.score - a.score)
    .map(item => item.task);
}
```

## Gestión de Cola

```markdown
## Queue States

| Estado | Descripción | Transiciones |
|--------|-------------|--------------|
| PENDING | En cola, esperando | → RUNNING, BLOCKED |
| BLOCKED | Esperando dependencias | → PENDING |
| RUNNING | En ejecución | → COMPLETED, FAILED |
| COMPLETED | Finalizado exitosamente | (terminal) |
| FAILED | Error en ejecución | → PENDING (retry) |

## Queue Operations

1. **Enqueue**: Agregar tarea con prioridad
2. **Dequeue**: Obtener siguiente tarea prioritaria
3. **Reorder**: Re-priorizar cola
4. **Block/Unblock**: Gestionar dependencias
5. **Cancel**: Remover tarea de cola
```

## Visualización de Cola

```markdown
## Current Queue Status

### Running (2/4 slots)
| Task | Agent | Started | Progress |
|------|-------|---------|----------|
| Backend Analysis | @Agent_Analisis_BackEnd | 2min ago | 45% |
| Security Scan | @Agent_Analisis_Seguridad | 1min ago | 20% |

### Pending (5 tasks)
| # | Task | Priority | Dependencies |
|---|------|----------|--------------|
| 1 | Frontend Analysis | P1 | None |
| 2 | Architecture Review | P1 | Backend, Frontend |
| 3 | RCA Investigation | P2 | Security |
| 4 | Code Review | P2 | Backend |
| 5 | Documentation | P3 | All analyses |

### Blocked (1 task)
| Task | Waiting For |
|------|-------------|
| Integration Tests | Backend, Frontend completion |
```

## Scheduling Inteligente

```typescript
interface SchedulerConfig {
  maxParallel: number;
  priorityWeights: {
    security: number;
    performance: number;
    deadline: number;
  };
}

class TaskScheduler {
  private queue: PriorityQueue<Task>;
  private running: Map<string, Task>;
  
  schedule(): Task | null {
    if (this.running.size >= this.config.maxParallel) {
      return null;
    }
    
    // Get next unblocked task
    const next = this.queue.dequeue(task => 
      !this.isBlocked(task) && 
      !this.hasConflict(task)
    );
    
    if (next) {
      this.running.set(next.id, next);
    }
    
    return next;
  }
  
  private isBlocked(task: Task): boolean {
    return task.dependencies.some(dep => 
      !this.completed.has(dep)
    );
  }
}
```

## Métricas de Cola

```markdown
## Queue Metrics

| Métrica | Valor | Trend |
|---------|-------|-------|
| Tiempo promedio en cola | 2.5 min | ↓ 15% |
| Throughput (tasks/hour) | 12 | ↑ 20% |
| % Blocked time | 8% | ↓ 5% |
| Queue depth promedio | 3.2 | → |
| SLA compliance | 95% | ↑ 3% |
```
