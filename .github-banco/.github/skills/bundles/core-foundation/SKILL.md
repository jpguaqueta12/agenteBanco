---
name: core-foundation
description: Bundle COMPLETO de skills fundamentales para TODOS los agentes. Incluye TODOS los skills de core/, documentation/, orchestration/ y RCA. Implementa Context Engineering completo.
version: 3.0.0
category: bundle
source: https://blog.langchain.com/context-engineering-for-agents/
metadata:
  skills:
    core:
      - agent-boilerplate
      - anti-hallucination
      - context-engineering        # Framework principal
      - context-summarization      # Compress Context (NEW)
      - tool-selection-rag         # Select Context - Tools RAG (NEW)
      - mcp-tools
      - memory-system              # Write Context + TTL configurable
      - prompting-techniques
      - response-format
      - subagent-delegation        # Isolate Context
      - tool-categories
      - tool-optimization
      - universal-principles
      - workflow-patterns
      - mcp-playwright
      - mcp-figma
      - mcp-chrome
      - agent-helpers
      - mermaid-validation
      - office-document-analysis
    scripts:
      - large-analysis-chunking
    documentation:
      - deliverables
      - diagram-templates
      - document-analysis
      - document-conversion
      - flow-diagrams
      - generation
      - markdown-templates
      - office-analysis
      - report-generation
      - reporting-patterns
      - response-templates
      - technical-specs
      - document-generator
      - technical-documentation
      - office-templates
    orchestration:
      - agent-coordination
      - priority-queuing
      - result-aggregation
      - orchestration-patterns
      - workflow-standard
      - consolidation
      - dispatch-table
      - bundle-loader
      - skill-activation
      - task-analysis
      - dynamic-execution
      - agent-lifecycle
      - dynamic-workflow
      - execution-tracer
      - inter-agent-protocol
      - plan-integration
    rca:
      - fishbone-analysis
      - fishbone-diagram
      - five-whys
      - five-whys-analysis
      - git-forensics
      - git-history
      - log-analysis
      - post-mortem
      - postmortem-generation
      - timeline-reconstruction
    requirements:
      - acceptance-criteria-validation
      - backlog-prioritization
      - complexity-estimation
      - definition-of-ready
      - dependencies-conflicts
      - document-extraction
      - functional-analysis
      - gap-analysis
      - impact-analysis
      - prioritization-moscow-rice
      - requirements-analysis
      - risk-analysis
      - scope-objectives
      - solution-proposals
      - traceability-matrix
      - user-stories
      - user-stories-generation
      - document-analysis
      - document-conversion
      - flow-diagrams
      - report-generation
      - technical-specs
    code-review:
      - anti-patterns
      - anti-patterns-catalog
      - architecture-review
      - clean-code
      - clean-code-principles
      - multi-pass-review
      - performance-review
      - quality-metrics
      - refactoring-patterns
      - refactoring-strategies
      - security-review
      - testing-review
    ai:
      - generative-ai
    skill-management:
      - core/skill-creator
triggers:
  - cualquier tarea
  - iniciar análisis
  - comenzar desarrollo
  - documentación
  - RCA
  - post-mortem
  - requirements
  - code review
---

# 🎯 Core Foundation Bundle

## Descripción

Bundle de skills fundamentales que proporciona las capacidades base para **TODOS** los agentes. Se carga automáticamente al inicio de cada sesión.

> **⚡ Alternativa ligera**: Para reducir presión de contexto del LLM, usar `bundles/core-essential` (~16 skills esenciales) en vez de este bundle completo (~100+ skills). `core-essential` incluye solo core/ + orchestration/.

## Skills Incluidos

| Skill | Propósito | Cuándo se Activa |
|-------|-----------|------------------|
| `universal-principles` | Comportamiento base | Siempre |
| `anti-hallucination` | Precisión y verificación | Al generar respuestas |
| `tool-optimization` | Uso eficiente de herramientas | Al planificar acciones |
| `prompting-techniques` | CoT, ReAct, PAL, Reflexion, RAG | Al razonar |
| `memory-system` | Persistencia de contexto | Al inicio/fin de sesión |
| `response-format` | Formato estándar de salida | Al responder |

## Workflow Estándar Auto-Ejecutado

```typescript
// 1. INICIO: Cargar contexto
const context = await loadSessionMemory(projectName);
const similar = await findSimilarInMemory(taskType, framework);

// 2. RAZONAMIENTO: Aplicar técnica apropiada
await think({
  technique: selectTechnique(taskType), // CoT, ReAct, PAL, etc.
  thought: "Paso 1: ... → Paso 2: ... → Paso N: ...",
  thoughtNumber: 1,
  totalThoughts: N,
  nextThoughtNeeded: true
});

// 3. EJECUCIÓN: Usar herramientas óptimamente
// - Paralelizar llamadas independientes
// - Leer rangos amplios
// - Usar multi_replace para ediciones múltiples

// 4. VALIDACIÓN: Anti-alucinación
// - Verificar hechos con herramientas
// - Citar fuentes específicas
// - Distinguir hechos de inferencias

// 5. RESPUESTA: Formato estándar
"✅ **Estado**: [Completado/En Progreso/Bloqueado]
📄 **Entregable**: [Descripción]
💡 **Próximo paso**: [Recomendación]"

// 6. FIN: Guardar aprendizajes
await saveSessionLearnings(projectName, insights);
await storePattern(category, pattern, recommendation);
```

## Selección Automática de Técnica

| Tipo de Tarea | Técnica | Razón |
|---------------|---------|-------|
| Análisis | CoT → RAG | Razonamiento secuencial |
| Desarrollo | PAL → ReAct | Código ejecutable + iteración |
| Debugging | ReAct → CoT | Observar-Actuar-Evaluar |
| Diseño | Self-Consistency → CoT | Múltiples alternativas |
| Review | Reflexion → CoT | Auto-evaluación |

## Uso en Agentes

### En `.agent.md`

```yaml
skills:
  - .github/skills/bundles/core-foundation  # Reemplaza 6 skills individuales
  - .github/skills/domain/specific-skill    # Skills de dominio
```

### En `_core.instructions.md`

```markdown
---
description: Core del agente (Skills-First)
skills:
  - bundles/core-foundation
---

# Agente X - Core

> **Skills activos**: `core-foundation` bundle cargado automáticamente.
> No duplicar contenido de skills aquí.

## Lógica Específica

[SOLO contenido único de este agente]
```

## Beneficios

| Aspecto | Sin Bundle | Con Bundle |
|---------|------------|------------|
| Líneas en `.agent.md` | 12+ skills | 1 bundle |
| Duplicación | Alta | Ninguna |
| Mantenimiento | 6 archivos | 1 archivo |
| Consistencia | Variable | Garantizada |

## Referencias

- Ver skills individuales en `.github/skills/core/`
