---
name: agent-coordination
description: Coordinación multi-agente - Delegación de tareas, comunicación inter-agente, sincronización de flujos. Usar cuando se necesite delegar tareas a agentes especializados o coordinar análisis paralelos.
version: 3.0.0
priority: 3
degreesOfFreedom: 2
category: orchestration
includesReferences: false
triggers:
  - agent
  - coordination
source: nttdata-pe-team-ai/.github-private
---

# Agent Coordination

## Cuándo usar este skill
- Delegar tareas a agentes especializados
- Coordinar análisis paralelos
- Sincronizar resultados entre agentes
- Gestionar dependencias entre tareas
- Resolver conflictos entre recomendaciones

## Matriz de Delegación

```markdown
## Agent Selection Matrix

| Dominio | Agente Primario | Alternativa | ¿Paralelo? |
|---------|-----------------|-------------|------------|
| Backend Code | Agent_Analisis_BackEnd | Agent_Desarrollador_Backend | ✅ Sí |
| Frontend Code | Agent_Analisis_Frontend | Agent_Desarrollador_Frontend | ✅ Sí |
| Security | Agent_Analisis_Seguridad | Agent_Resolutor_Vulnerabilidades | ✅ Sí |
| Architecture | Agent_Arquitecto_Aplicaciones | Agent_Analisis_Monolito | ❌ No |
| .NET Code | Agent_Analisis_NET | Agent_Desarrollador_NET | ✅ Sí |
| Requirements | Agent_Analisis_Funcional | - | ✅ Sí |
| RCA | Agent_Analisis_RCA | - | ❌ No |
| Testing | Agent_QA_TestPlan | Agent_QA_Automatizador | ✅ Sí |
| Migration | Agent_Migracion_* | Agent_Arquitecto_Backend | ❌ No |
```

## Workflow de Delegación

```typescript
// 1. Analizar tipo de tarea
const taskType = analyzeTaskType(request);

// 2. Seleccionar agente apropiado
const agent = selectAgent(taskType, availableAgents);

// 3. Preparar contexto para delegación
const context = prepareContext({
  task: request,
  constraints: getConstraints(),
  expectedOutput: defineExpectedOutput()
});

// 4. Delegar con runSubagent
const result = await runSubagent({
  agentName: agent.name,
  prompt: formatDelegationPrompt(context),
  description: `${taskType} analysis`
});

// 5. Validar y procesar resultado
return processAgentResult(result);
```

## Comunicación Inter-Agente

```markdown
## Protocolo de Comunicación

### Formato de Request a Subagente
- **Contexto**: Resumen del proyecto/sistema
- **Tarea específica**: Qué se espera del agente
- **Scope**: Archivos/módulos a analizar
- **Formato de respuesta**: Estructura esperada
- **Constraints**: Limitaciones o requisitos

### Formato de Response
- **Status**: success | partial | failed
- **Findings**: Lista estructurada de hallazgos
- **Recommendations**: Acciones recomendadas
- **Artifacts**: Archivos generados (si aplica)
- **NextSteps**: Siguientes pasos sugeridos
```

## Gestión de Dependencias

```mermaid
graph TD
    A[Analysis Request] --> B{Requires Architecture?}
    B -->|Yes| C[Wait for Architect]
    B -->|No| D[Parallel Analysis]
    
    C --> E[Backend Analysis]
    C --> F[Frontend Analysis]
    C --> G[Security Analysis]
    
    D --> E
    D --> F
    D --> G
    
    E --> H[Aggregation]
    F --> H
    G --> H
```

## Resolución de Conflictos

```markdown
## Prioridad de Recomendaciones

1. **Security** - Siempre tiene prioridad máxima
2. **Architecture** - Decisiones estructurales son autoritativas
3. **Performance** - Balancear con mantenibilidad
4. **Maintainability** - Considerar deuda técnica

## Reglas de Conflicto
- Si Security contradice Performance → Security gana
- Si Architecture contradice Backend → Architecture gana
- Si hay overlap entre agentes → Agregar y deduplicar
```

## Template de Delegación

```markdown
## Delegation Request

**Task**: [Descripción clara de la tarea]
**Agent**: @[Agent_Nombre]
**Context**: 
- Project: [nombre/tipo]
- Scope: [archivos/módulos]
- Priority: [P0-P3]

**Expected Output**:
- [Lista de entregables esperados]

**Constraints**:
- [Limitaciones de tiempo/scope]
```
