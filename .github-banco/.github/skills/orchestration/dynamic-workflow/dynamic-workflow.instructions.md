# 🔄 Dynamic Workflow Skill

> **Versión**: 1.0.0  
> **Categoría**: Orchestration  
> **Propósito**: Generación y gestión de workflows dinámicos

---

## 📋 Descripción

Este skill proporciona capacidades para generar, ejecutar y gestionar workflows dinámicos que se adaptan a la naturaleza de cada tarea.

---

## 🎯 Capacidades

1. **Workflow Generation**: Crear workflows basados en análisis de tarea
2. **Pattern Selection**: Seleccionar patrón óptimo (sequential, parallel, hybrid, adaptive)
3. **Phase Definition**: Definir fases con dependencias
4. **Runtime Adaptation**: Adaptar workflow durante ejecución

---

## 📐 Patrones Soportados

### Sequential
```yaml
pattern: sequential
characteristics:
  - Fases ejecutan una tras otra
  - Cada fase depende de la anterior
  - Control estricto del flujo
  
use_when:
  - Dependencias lineales
  - Orden crítico
  - Resultados acumulativos
```

### Parallel
```yaml
pattern: parallel
characteristics:
  - Fases ejecutan simultáneamente
  - Sin dependencias entre sí
  - Máxima velocidad
  
use_when:
  - Tareas independientes
  - Tiempo crítico
  - Recursos disponibles
```

### Hybrid
```yaml
pattern: hybrid
characteristics:
  - Combinación de paralelo y secuencial
  - Grupos paralelos conectados secuencialmente
  - Balance entre velocidad y control
  
use_when:
  - Algunas dependencias
  - Optimización de tiempo
  - Flujos complejos
```

### Adaptive
```yaml
pattern: adaptive
characteristics:
  - Se ajusta en runtime
  - Decisiones basadas en resultados
  - Branching condicional
  
use_when:
  - Resultados inciertos
  - Múltiples caminos posibles
  - Flexibilidad requerida
```

---

## 📊 Modelo de Workflow

```yaml
workflow:
  id: "wf-{uuid}"
  name: string
  type: sequential | parallel | hybrid | adaptive
  
  phases:
    - id: "phase-1"
      name: string
      order: number
      execution_mode: parallel | sequential
      
      agents:
        - agent_id: string
          skills: string[]
          priority: number
          required: boolean
          
      prerequisites: string[]  # IDs de fases previas
      outputs: string[]        # Artefactos producidos
      timeout: number          # Segundos
      
      retry_policy:
        max_attempts: number
        backoff: exponential | linear
        
  dependencies:
    - from: "phase-1"
      to: "phase-2"
      type: completion | partial | any
      
  checkpoints:
    - after: "phase-1"
      validations: string[]
      on_failure: abort | retry | skip
      
  fallbacks:
    - trigger: string
      condition: string
      action: skip | retry | alternate | escalate
```

---

## 🔧 Instrucciones de Generación

### 1. Analizar Requerimientos
```
Al recibir una tarea:
1. Identificar dominios involucrados
2. Estimar complejidad
3. Detectar dependencias
4. Evaluar paralelismo posible
```

### 2. Seleccionar Patrón
```
Criterios de selección:
- Si dependencias_lineales > 80% → sequential
- Si tareas_independientes > 80% → parallel
- Si mezcla de ambos → hybrid
- Si resultados_inciertos → adaptive
```

### 3. Definir Fases
```
Para cada fase:
1. Asignar agentes según dominio
2. Definir outputs esperados
3. Establecer timeout razonable
4. Configurar retry policy
```

### 4. Establecer Checkpoints
```
Checkpoints obligatorios:
- Después de fases críticas
- Antes de fases destructivas
- En puntos de decisión
```

---

## 📤 Formato de Salida

```yaml
generated_workflow:
  # Metadatos
  metadata:
    generated_at: timestamp
    generator: Workflow_Composer
    task_id: string
    estimated_duration: "Xm"
    
  # Workflow completo
  workflow:
    id: "wf-..."
    name: "Workflow for: {task_summary}"
    type: hybrid
    phases: [...]
    dependencies: [...]
    checkpoints: [...]
    fallbacks: [...]
    
  # Resumen de ejecución
  execution_plan:
    total_phases: N
    parallel_groups: N
    estimated_agents: N
    critical_path: ["phase-1", "phase-3", "phase-5"]
```

---

## 🔗 Integración

Este skill se integra con:
- `orchestration/agent-coordination` - Para asignación de agentes
- `orchestration/result-aggregation` - Para consolidación de resultados
- `orchestration/workflow-standard` - Para estándares de ejecución

---

## 📚 Referencias

- [Propuesta Agentic AI](../../../../docs/propuesta-agentic-ai-dinamico.md)
- [Agent Workflow Composer](../../../agents/meta/Agent_Workflow_Composer.agent.md)
