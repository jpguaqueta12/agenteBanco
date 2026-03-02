---
name: migration-standard
description: Bundle COMPLETO de skills para migración. Incluye TODOS los skills de migration/ - COBOL, .NET, Frontend, Backend, patrones de migración.
version: 3.0.0
priority: 3
degreesOfFreedom: 2
category: bundles
includesReferences: false
triggers:
  - migration
  - standard
source: nttdata-pe-team-ai/.github-private
---

# 🔄 Migration Standard Bundle

## Descripción

Bundle especializado en **migración de aplicaciones legacy**. Proporciona patrones, estrategias y herramientas para modernizar sistemas heredados de manera incremental y segura.

## Skills Incluidos

### Base (Heredados de `core-foundation`)
- `universal-principles`, `anti-hallucination`, `tool-optimization`
- `prompting-techniques`, `memory-system`, `response-format`

### Específicos de Migración

| Skill | Propósito | Trigger |
|-------|-----------|---------|
| `strangler-fig-pattern` | Migración incremental | "strangler", "incremental" |
| `feature-flags` | Toggle de funcionalidades | "feature flag", "toggle" |
| `data-migration` | Migración de datos | "data sync", "ETL" |
| `legacy-analysis` | Análisis de código legacy | "legacy", "análisis" |
| `modernization-patterns` | Patrones de modernización | "modernizar", "refactor" |
| `coexistence-strategy` | Estrategia de coexistencia | "híbrido", "parallel" |
| `validation-testing` | Validación funcional | "comparar", "validar" |
| `cobol/cobol-patterns` | Patrones COBOL | "cobol", "mainframe" |

## Migration Strategies

```
┌─────────────────────────────────────────────────────────┐
│                  MIGRATION STRATEGIES                    │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐ │
│  │  REHOST     │    │  REFACTOR   │    │  REBUILD    │ │
│  │  (Lift&Shift)│    │ (Strangler) │    │  (Rewrite)  │ │
│  │             │    │             │    │             │ │
│  │  Riesgo: ↓  │    │  Riesgo: →  │    │  Riesgo: ↑  │ │
│  │  Valor: ↓   │    │  Valor: →   │    │  Valor: ↑   │ │
│  │  Tiempo: ↓  │    │  Tiempo: →  │    │  Tiempo: ↑  │ │
│  └─────────────┘    └─────────────┘    └─────────────┘ │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## Strangler Fig Pattern

```mermaid
graph LR
    subgraph "Fase 1: Coexistencia"
        A[Cliente] --> B[Proxy/Gateway]
        B --> C[Legacy 100%]
        B -.-> D[Nuevo 0%]
    end
    
    subgraph "Fase 2: Migración Gradual"
        E[Cliente] --> F[Proxy/Gateway]
        F --> G[Legacy 60%]
        F --> H[Nuevo 40%]
    end
    
    subgraph "Fase 3: Completado"
        I[Cliente] --> J[Proxy/Gateway]
        J -.-> K[Legacy 0%]
        J --> L[Nuevo 100%]
    end
```

## Migration Checklist

### Pre-Migración

```typescript
interface PreMigrationChecklist {
  // 1. Análisis
  codeAnalysis: {
    linesOfCode: number;
    modules: string[];
    dependencies: Dependency[];
    complexity: 'Low' | 'Medium' | 'High';
  };
  
  // 2. Inventario
  inventory: {
    databases: Database[];
    apis: API[];
    integrations: Integration[];
    users: number;
  };
  
  // 3. Priorización
  prioritization: {
    businessValue: 1 | 2 | 3 | 4 | 5;
    technicalDebt: 1 | 2 | 3 | 4 | 5;
    migrationRisk: 1 | 2 | 3 | 4 | 5;
  };
  
  // 4. Dependencias
  dependencies: {
    blockers: string[];
    readyAfter: string[];
  };
}
```

### Durante Migración

```typescript
interface MigrationPhase {
  // Feature Flags
  featureFlags: {
    enabled: boolean;
    rolloutPercentage: number;
    rollbackReady: boolean;
  };
  
  // Validación
  validation: {
    functionalParity: boolean;
    performanceBaseline: boolean;
    dataIntegrity: boolean;
  };
  
  // Monitoreo
  monitoring: {
    errorRate: number;
    latency: number;
    conversionRate: number;
  };
}
```

### Post-Migración

```typescript
interface PostMigrationChecklist {
  // Decommission
  legacyShutdown: {
    trafficZero: boolean;
    dataArchived: boolean;
    resourcesReleased: boolean;
  };
  
  // Documentation
  documentation: {
    architectureUpdated: boolean;
    runbooksCreated: boolean;
    knowledgeTransfer: boolean;
  };
  
  // Retrospective
  retrospective: {
    lessonsLearned: string[];
    metricsAchieved: boolean;
    nextMigration: string;
  };
}
```

## Language-Specific Migrations

| De | A | Estrategia | Herramientas |
|----|---|------------|--------------|
| **COBOL** | Java/.NET | Rewrite + Business Rules | OpenLegacy, Micro Focus |
| **VB6** | .NET 8 | Upgrade + Refactor | VB6 Analyzer, .NET Upgrade Assistant |
| **.NET Framework** | .NET 8 | Incremental | .NET Upgrade Assistant |
| **Monolith** | Microservices | Strangler Fig | API Gateway, Feature Flags |
| **On-Premise** | Cloud | Lift & Shift → Refactor | Azure Migrate, AWS MGN |

## Formato de Plan de Migración

```markdown
# 📋 Plan de Migración - [Sistema]

## Resumen Ejecutivo

| Aspecto | Valor |
|---------|-------|
| **Sistema Origen** | [Legacy System] |
| **Sistema Destino** | [Target Platform] |
| **Estrategia** | Strangler Fig |
| **Duración Estimada** | 6 meses |
| **Equipo** | 5 personas |

## Fases

### Fase 1: Análisis (2 semanas)
- [ ] Inventario de módulos
- [ ] Mapeo de dependencias
- [ ] Análisis de riesgos
- [ ] Definición de scope

### Fase 2: Foundation (4 semanas)
- [ ] Setup nuevo stack
- [ ] API Gateway/Proxy
- [ ] Feature flags
- [ ] Monitoring

### Fase 3: Migración Incremental (16 semanas)
| Sprint | Módulo | Cobertura | Estado |
|--------|--------|-----------|--------|
| S1-S2 | Auth | 5% | 🟡 En progreso |
| S3-S4 | Users | 15% | ⚪ Pendiente |
| S5-S6 | Products | 35% | ⚪ Pendiente |
| S7-S8 | Orders | 60% | ⚪ Pendiente |
| S9-S10 | Payments | 80% | ⚪ Pendiente |
| S11-S12 | Reports | 100% | ⚪ Pendiente |

### Fase 4: Decommission (2 semanas)
- [ ] Traffic cutover 100%
- [ ] Data archiving
- [ ] Legacy shutdown
- [ ] Documentation update

## Riesgos y Mitigaciones

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|--------------|---------|------------|
| Data loss | Baja | Crítico | Dual-write + validation |
| Performance degradation | Media | Alto | Performance testing |
| Business disruption | Media | Crítico | Feature flags + rollback |

## Métricas de Éxito

- ✅ 100% funcionalidad migrada
- ✅ 0 defectos críticos
- ✅ Latencia P99 < 200ms
- ✅ Downtime < 1 hora total
```

## Uso

### En `.agent.md`

```yaml
skills:
  - .github/skills/bundles/migration-standard
```

## Agentes que Usan este Bundle

- `Agent_Migracion_Backend`
- `Agent_Migracion_Frontend`
- `Agent_Migracion_NET`
- `Agent_Migracion_Cobol`
- `Agent_Analisis_Monolito`
