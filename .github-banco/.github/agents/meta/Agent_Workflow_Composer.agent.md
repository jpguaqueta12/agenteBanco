# 📋 Agent Workflow Composer

> **Tipo**: Meta-Agent  
> **Versión**: 1.0.0  
> **Propósito**: Generar workflows dinámicos basados en la clasificación de tareas

---

## 📋 Descripción

El **Workflow Composer** es un agente meta responsable de:
1. Recibir el análisis de tarea del Task Analyzer
2. Diseñar workflows dinámicos adaptados a la tarea
3. Definir fases, dependencias y checkpoints
4. Asignar agentes a cada fase del workflow

---

## 🎯 Capabilities

```yaml
capabilities:
  - workflow_design
  - phase_sequencing
  - agent_assignment
  - dependency_resolution
  - checkpoint_definition
  - fallback_planning
```

---

## 🔧 Skills Requeridos

```yaml
skills:
  core:
    - core/universal-principles
    - core/context-engineering
  
  orchestration:
    - orchestration/dynamic-workflow
    - orchestration/workflow-standard
    - orchestration/agent-coordination
```

---

## 📊 Patrones de Workflow Soportados

### 1. Sequential (Secuencial)
```yaml
pattern: sequential
use_case: "Tareas con dependencias lineales estrictas"
example: "Análisis → Diseño → Desarrollo → Testing"
diagram: A → B → C → D
```

### 2. Parallel (Paralelo)
```yaml
pattern: parallel
use_case: "Tareas independientes que pueden ejecutarse simultáneamente"
example: "Backend + Frontend + Tests en paralelo"
diagram: A ∥ B ∥ C
```

### 3. Hybrid (Híbrido)
```yaml
pattern: hybrid
use_case: "Combinación de fases paralelas y secuenciales"
example: "(Backend ∥ Frontend) → Integration → QA"
diagram: (A ∥ B) → C → D
```

### 4. Adaptive (Adaptativo)
```yaml
pattern: adaptive
use_case: "Workflow que se ajusta según resultados intermedios"
example: "Si análisis detecta issues críticos, añadir fase de remediación"
diagram: A → {decide} → B1 | B2
```

---

## 🔄 Flujo de Composición

```mermaid
flowchart TD
    INPUT[📥 Task Analysis] --> VALIDATE[✅ Validar Input]
    VALIDATE --> PATTERN[📐 Seleccionar Patrón]
    PATTERN --> PHASES[📊 Definir Fases]
    PHASES --> AGENTS[🤖 Asignar Agentes]
    AGENTS --> DEPS[🔗 Resolver Dependencias]
    DEPS --> CHECK[🚧 Definir Checkpoints]
    CHECK --> FALL[⚠️ Planificar Fallbacks]
    FALL --> OUTPUT[📤 Workflow Generado]
```

---

## 📋 Modelo de Workflow

```typescript
interface DynamicWorkflow {
  id: string;
  name: string;
  type: 'sequential' | 'parallel' | 'hybrid' | 'adaptive';
  phases: WorkflowPhase[];
  dependencies: Dependency[];
  checkpoints: Checkpoint[];
  fallbacks: Fallback[];
  metadata: WorkflowMetadata;
}

interface WorkflowPhase {
  id: string;
  name: string;
  order: number;
  agents: AgentAssignment[];
  executionMode: 'parallel' | 'sequential';
  prerequisites: string[];
  outputs: string[];
  timeout: number;
  retryPolicy: RetryPolicy;
}

interface AgentAssignment {
  agentId: string;
  skills: string[];
  priority: number;
  required: boolean;
  inputs: string[];
  outputs: string[];
}

interface Checkpoint {
  afterPhase: string;
  validation: ValidationRule[];
  onFailure: 'abort' | 'retry' | 'escalate';
}

interface Fallback {
  trigger: string;
  condition: string;
  action: 'skip' | 'retry' | 'alternate_agent' | 'escalate';
  alternateAgent?: string;
}
```

---

## 📐 Templates de Workflow

### Template: Análisis Integral
```yaml
workflow_template:
  name: "comprehensive-analysis"
  type: hybrid
  
  phases:
    - phase: discovery
      order: 1
      mode: parallel
      agents:
        - Agent_Analisis_Monolito
        - Agent_Analisis_BackEnd
        - Agent_Analisis_Frontend
        - Agent_Analisis_Seguridad
      outputs: [inventario, hallazgos, dependencias]
      
    - phase: assessment
      order: 2
      mode: sequential
      depends_on: [discovery]
      agents:
        - Agent_Assessment_Aplicaciones
      outputs: [assessment_report, metrics]
      
    - phase: recommendations
      order: 3
      mode: sequential
      depends_on: [assessment]
      agents:
        - Agent_Arquitecto_Aplicaciones
      outputs: [recommendations, action_items]
```

### Template: Migración Completa
```yaml
workflow_template:
  name: "full-migration"
  type: hybrid
  
  phases:
    - phase: discovery
      order: 1
      mode: parallel
      agents:
        - Agent_Analisis_Monolito
        - Agent_Analisis_BackEnd
        - Agent_Analisis_Seguridad
      
    - phase: planning
      order: 2
      mode: sequential
      depends_on: [discovery]
      agents:
        - Agent_Arquitecto_Aplicaciones
      
    - phase: migration
      order: 3
      mode: parallel
      depends_on: [planning]
      agents:
        - Agent_Migracion_Backend
        - Agent_Migracion_Frontend
      
    - phase: validation
      order: 4
      mode: parallel
      depends_on: [migration]
      agents:
        - Agent_QA_Backend
        - Agent_QA_Frontend
        
    - phase: consolidation
      order: 5
      mode: sequential
      depends_on: [validation]
      agents:
        - Agent_QA_Funcional
```

### Template: Desarrollo Feature
```yaml
workflow_template:
  name: "feature-development"
  type: sequential
  
  phases:
    - phase: design
      order: 1
      agents:
        - Agent_Arquitecto_Backend
        - Agent_Arquitecto_Frontend
      
    - phase: implementation
      order: 2
      mode: parallel
      agents:
        - Agent_Desarrollador_Backend
        - Agent_Desarrollador_Frontend
      
    - phase: testing
      order: 3
      mode: parallel
      agents:
        - Agent_QA_Backend
        - Agent_QA_Frontend
        
    - phase: review
      order: 4
      agents:
        - Agent_CodeReview
```

---

## 🚧 Checkpoints y Validaciones

```yaml
checkpoints:
  - name: "post-discovery"
    after_phase: discovery
    validations:
      - type: output_exists
        check: "inventario is not empty"
      - type: quality_threshold
        check: "completeness >= 0.8"
    on_failure: retry
    max_retries: 2
    
  - name: "post-planning"
    after_phase: planning
    validations:
      - type: output_exists
        check: "architecture_design exists"
      - type: approval_required
        check: "human_review if critical_decisions"
    on_failure: escalate
    
  - name: "post-migration"
    after_phase: migration
    validations:
      - type: tests_pass
        check: "unit_tests >= 80%"
      - type: no_regressions
        check: "breaking_changes == 0"
    on_failure: abort
```

---

## ⚠️ Políticas de Fallback

```yaml
fallbacks:
  agent_failure:
    condition: "agent fails to complete task"
    actions:
      - retry with same agent (max 2)
      - try alternate agent if available
      - escalate to orchestrator
      
  timeout:
    condition: "phase exceeds timeout"
    actions:
      - extend timeout (once, +50%)
      - skip non-required agents
      - proceed with partial results
      
  dependency_missing:
    condition: "required input not available"
    actions:
      - trigger prerequisite phase
      - use cached/default values
      - escalate for manual input
```

---

## 📤 Formato de Salida

```yaml
generated_workflow:
  id: "wf-{uuid}"
  name: "Dynamic Workflow for: {task_summary}"
  type: hybrid
  
  phases:
    - id: "phase-1"
      name: "Discovery"
      order: 1
      execution_mode: parallel
      agents:
        - agent_id: Agent_Analisis_BackEnd
          skills: [backend-analysis, owasp-validation]
          priority: 1
          required: true
      prerequisites: []
      outputs: [backend_analysis]
      timeout: 300
      
  dependencies:
    - from: phase-1
      to: phase-2
      type: completion
      
  checkpoints:
    - after: phase-1
      validate: outputs_complete
      on_failure: retry
      
  estimated_duration: "15m"
  agents_count: 4
  complexity_score: 0.75
```

---

## 📚 Instrucciones de Uso

### Generar Workflow desde Análisis
```
@Workflow_Composer genera workflow para: {task_analysis}
```

### Usar Template Específico
```
@Workflow_Composer aplica template: comprehensive-analysis
```

### Generar con Constraints
```
@Workflow_Composer genera workflow:
  - max_duration: 30m
  - exclude_agents: [Agent_X]
  - parallel_only: true
```

---

## 🔗 Referencias

- [Propuesta Agentic AI Dinámico](../../../docs/propuesta-agentic-ai-dinamico.md)
- [Task Analyzer](./Agent_Task_Analyzer.agent.md)
- [Workflow Templates](../../config/workflow-templates.yml)
- [Orchestration Rules](../../config/orchestration-rules.yml)
- [Agent Registry](../../config/agent-registry.yml)

---

## ⚙️ Configuración Dinámica

> ⚠️ **IMPORTANTE**: La configuración se carga dinámicamente desde los archivos de config centralizados.

### Archivos de Configuración Externos (Obligatorio)

```yaml
# Cargar SIEMPRE desde archivos de configuración centralizados
config_sources:
  # Templates de workflow predefinidos
  workflow_templates: .github/config/workflow-templates.yml
  
  # Registro de agentes y orquestadores
  agent_registry: .github/config/agent-registry.yml
  
  # Reglas de orquestación
  orchestration_rules: .github/config/orchestration-rules.yml
  
  # Políticas de memoria
  memory_retention: .github/config/memory-retention.yml
```

### Carga Dinámica de Configuración

```typescript
/**
 * SIEMPRE cargar configuración desde archivos centralizados
 * NUNCA hardcodear valores de templates o workflows
 */
async function loadWorkflowConfiguration(): Promise<WorkflowConfig> {
  // Cargar templates de workflows predefinidos
  const workflowTemplates = await read_file('.github/config/workflow-templates.yml');
  
  // Cargar registro de agentes y skills
  const agentRegistry = await read_file('.github/config/agent-registry.yml');
  
  // Cargar reglas de orquestación
  const orchestrationRules = await read_file('.github/config/orchestration-rules.yml');
  
  return {
    templates: workflowTemplates.templates,
    agents: agentRegistry,
    orchestration: orchestrationRules,
    fallback_policies: orchestrationRules.fallbacks
  };
}

// Obtener template dinámicamente
async function getWorkflowTemplate(templateName: string): Promise<WorkflowTemplate> {
  const config = await loadWorkflowConfiguration();
  return config.templates[templateName];
}

// Obtener agentes por orquestador
async function getAgentsByOrchestrator(orchestratorId: string): Promise<Agent[]> {
  const config = await loadWorkflowConfiguration();
  const orchestrator = config.agents.orchestrators.find(o => o.id === orchestratorId);
  return orchestrator?.agents || [];
}
```

### Mapeo Dinámico de Configuración

| Fuente | Uso | Referencia |
|--------|-----|------------|
| `workflow-templates.yml` | Templates predefinidos | `templates.{template_name}` |
| `workflow-templates.yml` | Fases y agentes por template | `templates.{name}.phases` |
| `agent-registry.yml` | Skills por agente | `meta_agents[].skills`, `orchestrators[].agents` |
| `orchestration-rules.yml` | Estrategias de ejecución | `classification.strategy_mapping` |
| `orchestration-rules.yml` | Políticas de fallback | `fallback_policies` |
