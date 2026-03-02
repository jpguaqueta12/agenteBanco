# 🔄 Agent Lifecycle Skill

> **Versión**: 1.0.0  
> **Categoría**: Orchestration  
> **Propósito**: Gestión del ciclo de vida de agentes

---

## 📋 Descripción

Este skill define y gestiona el ciclo de vida completo de los agentes, desde su activación hasta su liberación, incluyendo manejo de estados, carga de recursos y recuperación de errores.

---

## 🎯 Estados del Agente

```mermaid
stateDiagram-v2
    [*] --> Idle: Registrado
    Idle --> Activating: Tarea Asignada
    Activating --> Loading: Iniciar Carga
    Loading --> Ready: Skills Cargados
    Ready --> Executing: Iniciar Ejecución
    Executing --> Processing: Procesar Tarea
    Processing --> Delegating: Delegar Sub-tareas
    Delegating --> Processing: Recibir Resultados
    Processing --> Completing: Tarea Completada
    Completing --> Reporting: Generar Reporte
    Reporting --> Idle: Liberar Agente
    
    Processing --> Error: Error Detectado
    Error --> Recovering: Intentar Recuperación
    Recovering --> Processing: Recuperado
    Recovering --> Escalating: Fallo de Recuperación
    Escalating --> Idle: Escalar al Orquestador
```

---

## 📊 Definición de Estados

### Idle (Inactivo)
```yaml
state: idle
description: "Agente registrado pero sin tarea asignada"
actions_allowed:
  - receive_task_assignment
  - update_skills
  - health_check
resources: minimal
```

### Activating (Activando)
```yaml
state: activating
description: "Agente recibió tarea, preparándose"
actions:
  - validate_task
  - check_prerequisites
  - resolve_dependencies
timeout: 30s
```

### Loading (Cargando)
```yaml
state: loading
description: "Cargando skills e instructions"
actions:
  - load_core_skills
  - load_domain_skills
  - resolve_instructions
  - initialize_tools
timeout: 60s
```

### Ready (Listo)
```yaml
state: ready
description: "Agente listo para ejecutar"
validations:
  - skills_loaded: true
  - context_available: true
  - tools_initialized: true
```

### Executing (Ejecutando)
```yaml
state: executing
description: "Agente ejecutando tarea principal"
monitoring:
  - progress_tracking
  - resource_usage
  - timeout_check
```

### Processing (Procesando)
```yaml
state: processing
description: "Procesando sub-tareas de la tarea principal"
capabilities:
  - parallel_subtasks
  - sequential_subtasks
  - delegation_to_subagents
```

### Delegating (Delegando)
```yaml
state: delegating
description: "Esperando resultados de sub-agentes"
actions:
  - track_delegated_tasks
  - aggregate_results
  - handle_timeouts
```

### Completing (Completando)
```yaml
state: completing
description: "Finalizando tarea, consolidando resultados"
actions:
  - validate_outputs
  - create_artifacts
  - update_context
```

### Reporting (Reportando)
```yaml
state: reporting
description: "Generando reporte final"
outputs:
  - execution_report
  - artifacts
  - metrics
```

### Error (Error)
```yaml
state: error
description: "Error detectado durante ejecución"
capture:
  - error_type
  - error_message
  - stack_trace
  - context_snapshot
```

### Recovering (Recuperando)
```yaml
state: recovering
description: "Intentando recuperación de error"
strategies:
  - retry_with_backoff
  - fallback_approach
  - partial_result
max_attempts: 3
```

### Escalating (Escalando)
```yaml
state: escalating
description: "Escalando al orquestador"
includes:
  - error_details
  - attempted_recoveries
  - partial_results
  - recommendations
```

---

## 🔧 Transiciones de Estado

```yaml
transitions:
  idle_to_activating:
    trigger: task_assignment
    validations:
      - agent_available
      - task_valid
    
  activating_to_loading:
    trigger: prerequisites_met
    actions:
      - resolve_skill_dependencies
      
  loading_to_ready:
    trigger: skills_loaded
    validations:
      - all_skills_valid
      - tools_initialized
      
  ready_to_executing:
    trigger: start_execution
    actions:
      - log_start
      - start_timer
      
  executing_to_processing:
    trigger: automatic
    
  processing_to_delegating:
    trigger: subtask_delegation
    conditions:
      - subtasks_identified
      
  delegating_to_processing:
    trigger: subtask_complete
    actions:
      - aggregate_result
      
  processing_to_completing:
    trigger: all_tasks_done
    
  completing_to_reporting:
    trigger: validation_passed
    
  reporting_to_idle:
    trigger: report_sent
    actions:
      - cleanup_resources
      - update_metrics
      
  # Error handling
  any_to_error:
    trigger: exception_caught
    
  error_to_recovering:
    trigger: automatic
    
  recovering_to_processing:
    trigger: recovery_success
    
  recovering_to_escalating:
    trigger: recovery_failed
    
  escalating_to_idle:
    trigger: escalation_sent
```

---

## 📤 Eventos del Ciclo de Vida

```yaml
lifecycle_events:
  agent_activated:
    data:
      agent_id: string
      task_id: string
      timestamp: datetime
      
  skills_loaded:
    data:
      agent_id: string
      skills: string[]
      load_time_ms: number
      
  execution_started:
    data:
      agent_id: string
      task_id: string
      estimated_duration: string
      
  progress_update:
    data:
      agent_id: string
      task_id: string
      progress_percent: number
      current_step: string
      
  subtask_delegated:
    data:
      from_agent: string
      to_agent: string
      subtask_id: string
      
  execution_completed:
    data:
      agent_id: string
      task_id: string
      duration_ms: number
      status: success | partial | failed
      
  error_occurred:
    data:
      agent_id: string
      error_type: string
      error_message: string
      recoverable: boolean
      
  agent_released:
    data:
      agent_id: string
      final_status: string
      metrics: object
```

---

## 🛡️ Políticas de Recuperación

```yaml
recovery_policies:
  transient_error:
    description: "Errores temporales (network, timeout)"
    strategy: retry
    max_attempts: 3
    backoff: exponential
    initial_delay: 1s
    
  resource_error:
    description: "Recursos no disponibles"
    strategy: wait_and_retry
    wait_time: 30s
    max_attempts: 2
    
  logic_error:
    description: "Errores de lógica de negocio"
    strategy: fallback
    fallback_action: partial_result
    
  critical_error:
    description: "Errores no recuperables"
    strategy: escalate
    include_context: true
```

---

## 📊 Métricas del Ciclo de Vida

```yaml
lifecycle_metrics:
  timing:
    - activation_time_ms
    - loading_time_ms
    - execution_time_ms
    - total_duration_ms
    
  efficiency:
    - skills_loaded_count
    - subtasks_delegated
    - retries_count
    
  health:
    - errors_count
    - recoveries_count
    - escalations_count
    
  resource_usage:
    - memory_peak_mb
    - context_size_kb
```

---

## 🔗 Integración

Este skill se integra con:
- `orchestration/agent-coordination` - Para delegación
- `orchestration/workflow-standard` - Para estándares
- `core/anti-hallucination` - Para validaciones

---

## 📚 Referencias

- [Propuesta Agentic AI](../../../../docs/propuesta-agentic-ai-dinamico.md)
- [Agent Registry](../../../config/agent-registry.yml)
