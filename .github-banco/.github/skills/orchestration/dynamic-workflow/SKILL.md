````skill
---
name: dynamic-workflow
description: Generación y gestión de workflows dinámicos - selección de patrones (sequential, parallel, hybrid, adaptive), definición de fases con dependencias, checkpoints y fallbacks. Usado por Agentic_Mode paso 2-3.
version: 3.0.0
priority: 2
degreesOfFreedom: 3
category: orchestration
includesReferences: false
triggers:
  - workflow dinámico
  - generar workflow
  - patrón de ejecución
  - fases de ejecución
  - workflow adaptativo
source: nttdata-pe-team-ai/.github-private
---

# 🔄 Dynamic Workflow Skill

Generación, ejecución y gestión de workflows dinámicos que se adaptan a la naturaleza de cada tarea. Selecciona patrón óptimo y define fases con dependencias, checkpoints y fallbacks.

---

## 📐 Patrones Soportados

```typescript
type WorkflowPattern = 'sequential' | 'parallel' | 'hybrid' | 'adaptive';

function selectPattern(analysis: TaskAnalysis): WorkflowPattern {
  const { dependencies, independentTasks, uncertainResults } = analysis;
  
  if (uncertainResults > 0.5) return 'adaptive';
  if (dependencies.linear > 0.8) return 'sequential';
  if (independentTasks > 0.8) return 'parallel';
  return 'hybrid';
}
```

| Patrón | Cuándo Usar | Característica |
|--------|-------------|----------------|
| `sequential` | Dependencias lineales >80% | Fases una tras otra, control estricto |
| `parallel` | Tareas independientes >80% | Ejecución simultánea, máxima velocidad |
| `hybrid` | Mezcla de dependencias | Grupos paralelos conectados secuencialmente |
| `adaptive` | Resultados inciertos | Ajuste en runtime, branching condicional |

---

## 📊 Modelo de Workflow

```typescript
interface DynamicWorkflow {
  id: string;           // "wf-{uuid}"
  name: string;
  type: WorkflowPattern;
  phases: WorkflowPhase[];
  dependencies: PhaseDependency[];
  checkpoints: Checkpoint[];
  fallbacks: FallbackRule[];
}

interface WorkflowPhase {
  id: string;
  name: string;
  order: number;
  execution_mode: 'parallel' | 'sequential';
  agents: PhaseAgent[];
  prerequisites: string[];   // IDs de fases previas
  outputs: string[];          // Artefactos producidos
  timeout: number;            // Segundos
  success_criteria?: string;
  retry_policy: {
    max_attempts: number;
    backoff: 'exponential' | 'linear';
  };
}

interface PhaseDependency {
  from: string;
  to: string;
  type: 'completion' | 'partial' | 'any';
}

interface Checkpoint {
  after: string;
  validations: string[];
  on_failure: 'abort' | 'retry' | 'skip';
}

interface FallbackRule {
  trigger: string;
  condition: string;
  action: 'skip' | 'retry' | 'alternate' | 'escalate';
}
```

---

## 🔧 Generación de Workflow

```typescript
function generateWorkflow(task: TaskAnalysis, domains: string[]): DynamicWorkflow {
  const pattern = selectPattern(task);
  
  // 1. Crear fases basadas en dominios detectados
  const phases: WorkflowPhase[] = domains.map((domain, i) => ({
    id: `phase-${i + 1}`,
    name: `${domain}-execution`,
    order: i + 1,
    execution_mode: pattern === 'parallel' ? 'parallel' : 'sequential',
    agents: getAgentsForDomain(domain),
    prerequisites: pattern === 'sequential' && i > 0 ? [`phase-${i}`] : [],
    outputs: [`${domain}_artifacts`],
    timeout: estimateTimeout(task.complexity),
    retry_policy: { max_attempts: 2, backoff: 'exponential' }
  }));
  
  // 2. Definir dependencias
  const dependencies: PhaseDependency[] = pattern === 'sequential'
    ? phases.slice(1).map((p, i) => ({ from: `phase-${i + 1}`, to: p.id, type: 'completion' as const }))
    : [];
  
  // 3. Checkpoints obligatorios
  const checkpoints: Checkpoint[] = phases
    .filter((_, i) => i === Math.floor(phases.length / 2) || i === phases.length - 1)
    .map(p => ({
      after: p.id,
      validations: ['outputs_complete', 'quality_threshold'],
      on_failure: 'retry' as const
    }));
  
  // 4. Fallbacks
  const fallbacks: FallbackRule[] = [
    { trigger: 'agent_timeout', condition: 'timeout > phase.timeout', action: 'retry' },
    { trigger: 'agent_failure', condition: 'status === "failed"', action: 'alternate' },
    { trigger: 'quality_below_threshold', condition: 'score < 0.7', action: 'escalate' }
  ];
  
  return {
    id: `wf-${Date.now()}`,
    name: `Workflow: ${task.summary}`,
    type: pattern,
    phases, dependencies, checkpoints, fallbacks
  };
}
```

---

## 📤 Formato de Salida

```yaml
generated_workflow:
  metadata:
    generated_at: timestamp
    generator: dynamic-workflow
    task_id: string
    estimated_duration: "Xm"
  workflow:
    id: "wf-..."
    name: "Workflow for: {task_summary}"
    type: hybrid
    phases: [...]
    dependencies: [...]
    checkpoints: [...]
    fallbacks: [...]
  execution_plan:
    total_phases: N
    parallel_groups: N
    estimated_agents: N
    critical_path: ["phase-1", "phase-3", "phase-5"]
```

---

## 🔗 Integración

- Consumido por: `Agentic_Mode` PASO 2 (planificación) y PASO 3 (ejecución)
- Complementa: `orchestration/agent-coordination`, `orchestration/workflow-standard`
- Produce: Workflows tipados para `dynamic-execution`

````
