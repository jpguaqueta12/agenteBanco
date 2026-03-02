---
name: inter-agent-protocol
description: Protocolo de comunicación entre agentes — formato de mensajes, handoffs, sincronización de contexto. Define TASK_ASSIGNMENT, TASK_RESULT, CONTEXT_QUERY y demás message types.
version: 1.0.0
priority: 3
degreesOfFreedom: 2
category: orchestration
includesReferences: true
triggers:
  - inter-agent
  - agent protocol
  - agent communication
  - handoff
  - context sharing
source: nttdata-pe-team-ai/.github-private
---

# 🔗 Inter-Agent Protocol

Protocolo estándar de comunicación entre agentes en el sistema Agentic Mode.

> **Implementación completa**: Ver `inter-agent-protocol.instructions.md` en este directorio.

## Tipos de Mensaje

```typescript
type MessageType = 
  | 'TASK_ASSIGNMENT'    // orchestrator → agent
  | 'TASK_RESULT'        // agent → orchestrator
  | 'CONTEXT_QUERY'      // agent → agent
  | 'CONTEXT_RESPONSE'   // agent → agent
  | 'STATUS_UPDATE'      // agent → orchestrator
  | 'ERROR_REPORT'       // agent → orchestrator
  | 'HANDOFF'            // agent → agent

interface AgentMessage {
  id: string;
  type: MessageType;
  from: string;           // source agent ID
  to: string;             // target agent ID
  payload: any;
  timestamp: string;
  requires_ack: boolean;
  correlation_id?: string; // para respuestas
}
```

## Funciones Principales

```typescript
function sendMessage(msg: AgentMessage): AckResult;
function receiveMessage(agentId: string, timeout?: number): AgentMessage | null;
function handoff(fromAgent: string, toAgent: string, context: SharedContext): HandoffResult;
function syncContext(agents: string[], sharedData: any): SyncResult;
```

## Referencia

- Detalle completo: [`inter-agent-protocol.instructions.md`](inter-agent-protocol.instructions.md)
- Skill relacionado: [`agent-coordination`](../agent-coordination/SKILL.md)
