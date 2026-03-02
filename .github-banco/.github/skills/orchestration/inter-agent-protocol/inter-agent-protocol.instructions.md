# 🔗 Inter-Agent Protocol Skill

> **Versión**: 1.0.0  
> **Categoría**: Orchestration  
> **Propósito**: Protocolo de comunicación entre agentes

---

## 📋 Descripción

Este skill define el protocolo de comunicación estándar para la interacción entre agentes, incluyendo formato de mensajes, handoffs, y sincronización de contexto.

---

## 📨 Tipos de Mensajes

```yaml
message_types:
  TASK_ASSIGNMENT:
    description: "Asignación de tarea a un agente"
    direction: orchestrator → agent
    requires_ack: true
    
  TASK_RESULT:
    description: "Resultado de ejecución de tarea"
    direction: agent → orchestrator
    requires_ack: true
    
  CONTEXT_QUERY:
    description: "Consulta de contexto compartido"
    direction: any → any
    requires_ack: true
    
  CONTEXT_UPDATE:
    description: "Actualización de contexto compartido"
    direction: any → all
    broadcast: true
    
  ERROR_REPORT:
    description: "Reporte de error"
    direction: agent → orchestrator
    priority: high
    
  CHECKPOINT:
    description: "Notificación de checkpoint alcanzado"
    direction: agent → orchestrator
    
  HANDOFF:
    description: "Transferencia de tarea a otro agente"
    direction: agent → agent
    requires_context: true
    
  PROGRESS:
    description: "Actualización de progreso"
    direction: agent → orchestrator
    
  ABORT:
    description: "Señal de aborto de tarea"
    direction: orchestrator → agent
    priority: critical
```

---

## 📊 Estructura de Mensajes

### Mensaje Base
```typescript
interface AgentMessage {
  // Identificación
  id: string;              // UUID único del mensaje
  correlationId: string;   // ID para tracking de conversación
  
  // Routing
  from: AgentId;           // Agente emisor
  to: AgentId | 'broadcast'; // Agente receptor o broadcast
  
  // Contenido
  type: MessageType;       // Tipo de mensaje
  payload: any;            // Contenido específico
  
  // Contexto
  context: {
    taskId: string;
    workflowId: string;
    phase: string;
  };
  
  // Metadatos
  metadata: {
    timestamp: Date;
    priority: 'low' | 'normal' | 'high' | 'critical';
    ttl?: number;          // Time to live en segundos
    requiresAck: boolean;
  };
}
```

### Payload: TASK_ASSIGNMENT
```yaml
payload:
  task:
    id: string
    description: string
    type: analysis | development | testing | migration
    priority: number
    
  requirements:
    inputs: string[]
    expected_outputs: string[]
    timeout: number
    
  context:
    project: object
    previous_results: object[]
    constraints: string[]
    
  skills_hint: string[]
```

### Payload: TASK_RESULT
```yaml
payload:
  task_id: string
  
  status: success | partial | failed
  
  result:
    findings: Finding[]
    artifacts: Artifact[]
    metrics: Metrics
    
  continuation:
    requires_followup: boolean
    suggested_next: string[]
    
  metadata:
    execution_time_ms: number
    tools_used: string[]
    skills_used: string[]
```

### Payload: HANDOFF
```yaml
payload:
  task:
    id: string
    description: string
    remaining_work: string[]
    
  context:
    completed_work: object
    findings_so_far: Finding[]
    state: object
    
  reason: string
  urgency: normal | high | critical
```

### Payload: ERROR_REPORT
```yaml
payload:
  error:
    type: string
    message: string
    code: string
    
  context:
    task_id: string
    step: string
    state_snapshot: object
    
  recovery:
    attempted: boolean
    strategies_tried: string[]
    recoverable: boolean
    
  recommendation: string
```

---

## 🔄 Patrones de Comunicación

### Request-Response
```yaml
pattern: request_response
flow:
  1. Agent A sends TASK_ASSIGNMENT to Agent B
  2. Agent B sends ACK
  3. Agent B processes task
  4. Agent B sends TASK_RESULT to Agent A
  5. Agent A sends ACK
  
diagram: |
  A ──TASK──> B
  A <──ACK─── B
  A <─RESULT─ B
  A ──ACK──> B
```

### Publish-Subscribe
```yaml
pattern: pub_sub
flow:
  1. Agent updates shared context
  2. CONTEXT_UPDATE broadcast to all subscribed agents
  3. Each agent updates local context
  
diagram: |
  A ──UPDATE──> [Context]
  [Context] ──> B, C, D
```

### Chain of Responsibility
```yaml
pattern: chain
flow:
  1. Orchestrator assigns to Agent A
  2. Agent A completes part, HANDOFFs to Agent B
  3. Agent B completes part, HANDOFFs to Agent C
  4. Agent C completes, sends final RESULT
  
diagram: |
  O ──> A ──handoff──> B ──handoff──> C ──result──> O
```

---

## 🤝 Protocolo de Handoff

```yaml
handoff_protocol:
  initiation:
    - Source agent identifies need for handoff
    - Source prepares context package
    - Source sends HANDOFF message
    
  context_package:
    required:
      - task_description
      - work_completed
      - remaining_work
      - relevant_findings
    optional:
      - tool_states
      - cached_data
      - preferences
      
  acceptance:
    - Target agent receives HANDOFF
    - Target validates capability
    - Target sends ACK or REJECT
    
  completion:
    - Target loads context
    - Target continues work
    - Target reports to orchestrator
```

---

## 📋 Sincronización de Contexto

```yaml
context_sync:
  shared_context:
    structure:
      project: object
      task: object
      findings: Finding[]
      decisions: Decision[]
      artifacts: Artifact[]
      
  update_rules:
    - Append-only for findings
    - Latest-wins for decisions
    - Merge for artifacts
    
  conflict_resolution:
    strategy: last_write_wins
    with_audit_trail: true
    
  query_protocol:
    request:
      type: CONTEXT_QUERY
      query:
        scope: project | task | finding
        filter: object
    response:
      data: object
      freshness: timestamp
```

---

## ⚠️ Manejo de Errores de Comunicación

```yaml
error_handling:
  message_timeout:
    detection: no ACK within timeout
    action:
      - retry with backoff
      - max 3 retries
      - escalate if failed
      
  invalid_message:
    detection: validation failed
    action:
      - log error
      - send NACK with reason
      - request retry
      
  agent_unavailable:
    detection: agent not responding
    action:
      - check agent health
      - notify orchestrator
      - reassign if needed
      
  context_conflict:
    detection: inconsistent context
    action:
      - use canonical source
      - log discrepancy
      - reconcile
```

---

## 📊 Métricas de Comunicación

```yaml
communication_metrics:
  latency:
    - message_round_trip_ms
    - handoff_duration_ms
    - context_sync_time_ms
    
  reliability:
    - messages_sent
    - messages_delivered
    - retries_count
    - failures_count
    
  volume:
    - messages_per_task
    - context_updates_per_task
    - handoffs_per_workflow
```

---

## 🔒 Seguridad

```yaml
security:
  authentication:
    - Agent identity verified via registry
    - Message signing optional
    
  authorization:
    - Agents can only message allowed peers
    - Context access controlled by scope
    
  integrity:
    - Message checksums
    - Correlation ID tracking
```

---

## 🔗 Integración

Este skill se integra con:
- `orchestration/agent-coordination` - Para coordinación
- `orchestration/agent-lifecycle` - Para estados
- `core/context-engineering` - Para contexto

---

## 📚 Referencias

- [Propuesta Agentic AI](../../../../docs/propuesta-agentic-ai-dinamico.md)
- [Orquestadores](../../../agents/orchestrators/)
