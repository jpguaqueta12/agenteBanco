---
name: core-essential
description: Bundle ESENCIAL mínimo con los skills fundamentales para TODOS los agentes. Versión ligera de core-foundation para reducir presión de contexto del LLM.
version: 1.0.0
category: bundle
source: nttdata-pe-team-ai/.github-private
metadata:
  skills:
    core:
    - core/anti-hallucination
    - core/context-engineering
    - core/context-summarization
    - core/tool-selection-rag
    - core/memory-system
    - core/prompting-techniques
    - core/response-format
    - core/subagent-delegation
    - core/universal-principles
    - core/workflow-patterns
    orchestration:
    - orchestration/dispatch-table
    - orchestration/bundle-loader
    - orchestration/skill-activation
    - orchestration/task-analysis
    - orchestration/dynamic-execution
    - orchestration/consolidation
triggers:
  - cualquier tarea
  - iniciar análisis
  - comenzar desarrollo
---
# 🎯 Core Essential Bundle

## Descripción

Bundle **mínimo** de skills fundamentales (~16 skills) para todos los agentes. Reduce presión de contexto del LLM al cargar solo los skills esenciales. Para el bundle completo con documentation, RCA, requirements y code-review, usar `core-foundation`.

## Skills Incluidos

| Categoría    | Skills | Propósito                                                          |
| ------------- | ------ | ------------------------------------------------------------------- |
| Core          | 10     | Anti-alucinación, context engineering, memoria, prompting, formato |
| Orchestration | 6      | Dispatch, bundles, skills, analysis, execution, consolidation       |

## Cuándo Usar

- **`core-essential`**: Cuando el agente es un especialista que solo necesita las bases (la mayoría de los casos)
- **`core-foundation`**: Cuando se necesita el paquete completo (documentation, RCA, requirements, code-review)

## Uso

```yaml
skills:
  - .github/skills/bundles/core-essential    # Versión ligera (~16 skills)
  - .github/skills/domain/specific-skill     # Skills de dominio
```
