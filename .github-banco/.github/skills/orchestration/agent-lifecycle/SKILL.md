---
name: agent-lifecycle
description: Gestión del ciclo de vida de agentes — estados, carga de recursos, recuperación de errores. Define transiciones Idle→Activating→Loading→Ready→Executing→Completing→Idle.
version: 1.0.0
priority: 3
degreesOfFreedom: 2
category: orchestration
includesReferences: true
triggers:
  - agent lifecycle
  - agent state
  - agent activation
  - agent recovery
source: nttdata-pe-team-ai/.github-private
---

# 🔄 Agent Lifecycle

Gestión del ciclo de vida completo de agentes en el workflow de Agentic Mode.

> **Implementación completa**: Ver `agent-lifecycle.instructions.md` en este directorio.

## Funciones Principales

```typescript
// Gestión de estados del agente
function activateAgent(agentId: string, task: TaskAssignment): AgentState;
function loadAgentResources(agentId: string, bundles: string[], skills: string[]): LoadResult;
function transitionState(agentId: string, from: AgentState, to: AgentState): boolean;
function releaseAgent(agentId: string, report: AgentReport): void;

// Recuperación de errores
function handleAgentFailure(agentId: string, error: Error): RecoveryAction;
function retryWithBackoff(agentId: string, task: TaskAssignment, attempt: number): AgentState;
```

## Estados

| Estado | Descripción | Transiciones |
|--------|-------------|-------------|
| `Idle` | Registrado, sin tarea | → Activating |
| `Activating` | Tarea asignada | → Loading |
| `Loading` | Cargando skills/bundles | → Ready, → Error |
| `Ready` | Recursos cargados | → Executing |
| `Executing` | Procesando tarea | → Completing, → Delegating |
| `Delegating` | Sub-tareas delegadas | → Executing |
| `Completing` | Generando reporte | → Idle |

## Referencia

- Detalle completo: [`agent-lifecycle.instructions.md`](agent-lifecycle.instructions.md)
- Skill relacionado: [`dynamic-execution`](../dynamic-execution/SKILL.md)
