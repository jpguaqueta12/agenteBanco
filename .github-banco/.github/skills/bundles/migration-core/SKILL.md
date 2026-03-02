---
name: migration-core
description: Bundle CORE para orquestación de migración. Extiende migration-standard con capacidades de orquestación y coordinación de agentes de migración.
version: 1.0.0
category: bundle
extends: bundles/migration-standard
includes:
  # Migration Standard (heredado - incluye todos los 51 skills de migración)
  - bundles/migration-standard
  
  # Orchestration Skills
  - orchestration/agent-coordination
  - orchestration/result-aggregation
  - orchestration/workflow-standard
  - orchestration/parallel-analysis
  - orchestration/sequential-analysis
  
  # Architecture Skills para diseño de migración
  - architecture/monolith-decomposition
  - architecture/microservices-design
  - architecture/clean-architecture
  - architecture/hexagonal-architecture
  
  # Quality Skills para validación post-migración
  - qa/test-strategy
  - qa/integration-testing
  - qa/functional-testing

triggers:
  - migración
  - modernización
  - orquestador migración
  - coordinación migración
  - strangler fig
  - decomposition
  - legacy modernization
---

# 🎯 Migration Core Bundle

## Descripción

Bundle CORE para el **Orquestador de Migración** (`Orchestrator_Migracion`). Extiende `migration-standard` añadiendo capacidades de orquestación, coordinación de agentes y validación integral.

## Jerarquía de Herencia

```
┌─────────────────────────────────────────────────────────────────────┐
│                       migration-core                                 │
│                    (Orchestrator Bundle)                             │
├─────────────────────────────────────────────────────────────────────┤
│  Extends: migration-standard                                         │
│  ├── Includes: 51 skills de migración                               │
│  └── Extends: core-foundation                                        │
│       └── Includes: universal-principles, anti-hallucination, etc.  │
├─────────────────────────────────────────────────────────────────────┤
│  Adds:                                                               │
│  ├── orchestration/* - Coordinación de agentes                      │
│  ├── architecture/* - Diseño de arquitectura target                 │
│  └── qa/* - Validación post-migración                               │
└─────────────────────────────────────────────────────────────────────┘
```

## Skills Incluidos

### De migration-standard (51 skills)
| Categoría | Cantidad | Descripción |
|-----------|----------|-------------|
| COBOL Migration | 11 | Migración de mainframe COBOL |
| .NET Migration | 10 | VB6, .NET Framework → .NET Core |
| Frontend Migration | 8 | Angular, React, Vue migrations |
| Backend Migration | 6 | Java, Node.js, Python |
| Patterns | 16 | Strangler Fig, Feature Flags, etc. |

### Adicionales para Orquestación (13 skills)
| Skill | Propósito |
|-------|-----------|
| `agent-coordination` | Coordinación de agentes de migración |
| `result-aggregation` | Consolidación de resultados |
| `workflow-standard` | Flujos de trabajo estándar |
| `parallel-analysis` | Análisis paralelo multi-agente |
| `sequential-analysis` | Análisis secuencial ordenado |
| `monolith-decomposition` | Descomposición de monolitos |
| `microservices-design` | Diseño de microservicios |
| `clean-architecture` | Arquitectura limpia |
| `hexagonal-architecture` | Puertos y adaptadores |
| `test-strategy` | Estrategia de testing |
| `integration-testing` | Tests de integración |
| `functional-testing` | Tests funcionales |

## Workflows Soportados

### 1. Monolith to Microservices
```yaml
workflow: monolith-to-microservices
phases:
  - discovery: Análisis de dependencias y bounded contexts
  - planning: Diseño de arquitectura target
  - migration: Migración incremental (Strangler Fig)
  - validation: Testing de paridad funcional
```

### 2. Legacy .NET Migration
```yaml
workflow: dotnet-legacy-migration
phases:
  - assessment: Análisis de compatibilidad
  - conversion: .NET Framework → .NET 8+
  - modernization: Refactoring y Clean Architecture
  - validation: Testing integral
```

### 3. COBOL Modernization
```yaml
workflow: cobol-modernization
phases:
  - extraction: Extracción de lógica de negocio
  - mapping: Mapeo de datos COPYBOOKS
  - migration: Generación de código Java/.NET
  - validation: Testing de paridad
```

## Uso en Agentes

```yaml
# En Orchestrator_Migracion.agent.md
skills:
  bundles:
    - bundles/migration-core
```

## Agentes Coordinados

| Agente | Rol |
|--------|-----|
| `Agent_Migracion_Backend` | Migración de código backend |
| `Agent_Migracion_Frontend` | Migración de código frontend |
| `Agent_Migracion_NET` | Migración específica .NET |
| `Agent_Migracion_Cobol` | Migración COBOL mainframe |
| `Agent_Resolutor_Deuda_Tecnica` | Resolución post-migración |
| `Agent_Resolutor_Vulnerabilidades` | Seguridad post-migración |
