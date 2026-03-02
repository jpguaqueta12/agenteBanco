---
name: project-management
description: Bundle completo para gestión de proyectos de software incluyendo análisis de RFPs, estimación de esfuerzo y costos, análisis de requisitos, gestión de riesgos, seguimiento de proyectos y reportes a stakeholders.
version: 1.0.0
category: bundle
extends: bundles/core-foundation
includes:
  # Core foundation skills
  - bundles/core-foundation
  
  # Requirements & Analysis
  - requirements/requirements-analysis
  - requirements/scope-objectives
  - requirements/functional-analysis
  - requirements/risk-analysis
  - requirements/gap-analysis
  - requirements/impact-analysis
  - requirements/traceability-matrix
  
  # Estimation
  - estimation/effort-estimation
  - estimation/cost-estimation
  
  # Project Management
  - project-management/rfp-analysis
  - project-management/project-tracking
  - project-management/fixed-price-governance
  - project-management/requirements-drilldown
  - project-management/rfp-readiness-light
  
  # Architecture & Solution Design
  - architecture/solution-architecture
  - architecture/c4-diagrams
  - architecture/architecture-decision-records
  
  # Documentation
  - documentation/markdown-templates
  - documentation/deliverables
  - documentation/technical-documentation

triggers:
  - project management
  - gestión de proyectos
  - rfp
  - propuesta
  - estimación
  - presupuesto
  - seguimiento
  - project tracking
---

# 📦 Project Management Bundle

> **Técnica PAL aplicada**: Genera código/comandos ejecutables → ejecuta con `run_in_terminal` → valida resultados programáticamente, en lugar de solo razonar textualmente.


## Descripción

Bundle especializado para **Gestores de Proyectos** que integra capacidades completas para:
- Análisis y respuesta a RFPs
- Definición de alcance y objetivos
- Análisis de requisitos funcionales y técnicos
- Estimación de esfuerzo y costos
- Gestión y seguimiento de proyectos
- Análisis y mitigación de riesgos
- Reportes a stakeholders
- Generación de propuestas técnicas y comerciales

## Skills Incluidos

### 📋 Requirements & Analysis (7 skills)
| Skill | Propósito |
|-------|-----------|
| `requirements-analysis` | Análisis exhaustivo de requisitos |
| `scope-objectives` | Definición de alcance y objetivos SMART |
| `functional-analysis` | Análisis de requisitos funcionales |
| `risk-analysis` | Identificación y mitigación de riesgos |
| `gap-analysis` | Análisis de brechas funcionales/técnicas |
| `impact-analysis` | Análisis de impacto de cambios |
| `traceability-matrix` | Matriz de trazabilidad requisitos-solución |

### 📊 Estimation (2 skills)
| Skill | Propósito |
|-------|-----------|
| `effort-estimation` | Story Points, COCOMO, Function Points, PERT |
| `cost-estimation` | Costos de desarrollo, infraestructura, ROI |

### 🎯 Project Management (2 skills)
| Skill | Propósito |
|-------|-----------|
| `rfp-analysis` | Análisis RFP, matriz cumplimiento, Go/No-Go |
| `project-tracking` | Métricas, burndown, velocity, EVM, reporting |

### 🏗️ Architecture & Solution Design (3 skills)
| Skill | Propósito |
|-------|-----------|
| `solution-architecture` | Diseño de arquitectura de solución |
| `c4-diagrams` | Diagramas C4 (Contexto, Contenedores, Componentes) |
| `architecture-decision-records` | ADRs documentados |

### 📝 Documentation (3 skills)
| Skill | Propósito |
|-------|-----------|
| `markdown-templates` | Templates para documentación |
| `deliverables` | Estándares de entregables |
| `technical-documentation` | Documentación técnica completa |

## Capacidades Clave

### 1. Análisis de RFPs y Propuestas
```typescript
// Flujo completo de análisis RFP
analyze_rfp() → {
  // 1. Go/No-Go Decision
  initial_review: {
    strategic_fit: score,
    budget_viability: boolean,
    technical_feasibility: boolean,
    resource_availability: boolean
  },
  
  // 2. Requirements Extraction
  requirements: {
    functional: FunctionalRequirement[],
    non_functional: NonFunctionalRequirement[],
    integrations: Integration[],
    compliance: ComplianceRequirement[]
  },
  
  // 3. Complexity Assessment
  complexity: {
    level: 'low' | 'medium' | 'high' | 'very_high',
    score: number,
    factors: string[]
  },
  
  // 4. Compliance Matrix
  compliance_matrix: {
    must_have: { compliant: number, partial: number, non_compliant: number },
    should_have: { compliant: number, partial: number, non_compliant: number },
    could_have: { compliant: number, partial: number, non_compliant: number }
  },
  
  // 5. Risk Analysis
  risks: Risk[],
  
  // 6. Estimation
  effort_estimate: { hours: number, story_points: number },
  cost_estimate: { development: number, infrastructure: number, total: number },
  
  // 7. Proposal Strategy
  strategy: {
    differentiators: string[],
    value_proposition: string,
    pricing_approach: 'fixed' | 'time_materials' | 'value_based',
    win_themes: string[]
  }
}
```

### 2. Estimación Integral
```python
# Estimación multi-método
estimate_project() -> {
    # Esfuerzo
    "effort": {
        "story_points": calculate_story_points(),
        "function_points": calculate_function_points(),
        "cocomo": calculate_cocomo(),
        "pert": calculate_three_point_estimate(),
        "recommended": apply_triangulation()
    },
    
    # Costos
    "cost": {
        "development": calculate_dev_cost(),
        "infrastructure": calculate_infra_cost(),
        "licenses": calculate_license_cost(),
        "overhead": calculate_overhead(),
        "contingency": apply_risk_buffer(),
        "total": sum_all_costs(),
        "pricing": {
            "fixed_price": apply_profit_margin(0.25),
            "time_materials": hourly_rates,
            "value_based": calculate_value_pricing()
        }
    },
    
    # ROI & Viabilidad
    "roi_analysis": {
        "npv": calculate_npv(),
        "irr": calculate_irr(),
        "payback_period": calculate_payback(),
        "recommendation": assess_viability()
    }
}
```

### 3. Seguimiento y Control
```yaml
Track Project:
  Daily:
    - Update task board
    - Track blockers
    - Update burndown chart
    - Monitor WIP limits
  
  Weekly:
    - Calculate velocity
    - Review CFD
    - Update risk register
    - Generate status report
  
  Sprint/Iteration:
    - Sprint retrospective
    - Sprint planning
    - Demo to stakeholders
    - Update forecast
  
  Monthly:
    - Calculate EVM (PV, EV, AC, CPI, SPI)
    - Executive status report
    - Budget reconciliation
    - Team health check

Metrics Dashboard:
  schedule:
    - SPI (Schedule Performance Index)
    - Velocity trend
    - Burndown health
  
  budget:
    - CPI (Cost Performance Index)
    - Budget variance
    - Forecasted EAC
  
  quality:
    - Test coverage
    - Defect density
    - Technical debt
  
  team:
    - Utilization
    - Morale
    - Velocity stability
  
  risks:
    - Open high/critical risks
    - Mitigation progress
```

### 4. Gestión de Stakeholders
```markdown
## Communication Matrix

| Stakeholder | Frequency | Format | Content |
|-------------|-----------|--------|---------|
| **Sponsor** | Weekly | Email + Bi-weekly meeting | Executive summary, key decisions needed |
| **Steering Committee** | Monthly | Presentation | Health score, milestones, budget, risks |
| **Product Owner** | Daily | Standup + Ad-hoc | Priorities, blockers, clarifications |
| **Development Team** | Daily | Standup | Tasks, progress, impediments |
| **QA Team** | Daily | Standup + Weekly sync | Defects, test coverage, quality metrics |
| **End Users** | Sprint demo | Live demo | Features completed, feedback session |
| **Vendors** | As needed | Email/Meeting | SLA compliance, issues, roadmap |

## Reporting Structure
- **Daily**: Burndown update, blockers log
- **Weekly**: Status report (1-pager)
- **Sprint**: Demo + retrospective
- **Monthly**: Executive dashboard
- **Quarterly**: Comprehensive review
```

## Workflow Típico

```mermaid
graph TD
    A[RFP Received] --> B{Go/No-Go Analysis}
    B -->|GO| C[Analyze Requirements]
    B -->|NO-GO| Z[Decline]
    
    C --> D[Estimate Effort & Cost]
    D --> E[Identify Risks]
    E --> F[Design Solution Architecture]
    F --> G[Prepare Proposal]
    
    G --> H{Proposal Accepted?}
    H -->|Yes| I[Project Kickoff]
    H -->|No| Z
    
    I --> J[Define Scope & Objectives]
    J --> K[Create Project Plan]
    K --> L[Sprint Planning]
    
    L --> M[Development Sprint]
    M --> N[Track Progress]
    N --> O[Generate Status Report]
    O --> P{Sprint Complete?}
    
    P -->|No| M
    P -->|Yes| Q{Project Complete?}
    
    Q -->|No| L
    Q -->|Yes| R[Project Closure]
    
    N --> S[Risk Management]
    S --> T[Update Risk Register]
    T --> N
```

## Formato de Salida

### Para Propuestas
```markdown
✅ **Propuesta Generada** | 💰 **Budget**: $XXX | 📅 **Timeline**: X meses | 🎯 **Compliance**: XX%
📊 **Riesgos**: X identificados | 💡 **Recomendación**: [GO/NO-GO] | 📄 **Doc**: `propuesta-[cliente].md`
```

### Para Seguimiento
```markdown
🎯 **Project Health**: [GREEN/YELLOW/RED] XX/100 | 📈 **Progress**: XX% | 📅 **SPI**: X.XX | 💰 **CPI**: X.XX
⚡ **Velocity**: XX SP | 🚨 **Blockers**: X | ⚠️ **High Risks**: X | 📄 **Report**: `status-report-YYYY-MM-DD.md`
```

### Para Estimaciones
```markdown
📊 **Estimación Completada** | ⏱️ **Esfuerzo**: XXX horas | 💰 **Costo**: $XXX | 📈 **ROI**: XX% @ 3 años
🎯 **Story Points**: XXX | 🗓️ **Duración**: X sprints | ⚠️ **Riesgos**: X identificados | 📄 **Doc**: `estimacion-[proyecto].md`
```

## Herramientas MCP Recomendadas

```yaml
mcpTools:
  # Razonamiento estructurado
  - mcp_sequential-th_sequentialthinking
  
  # Análisis de proyectos
  - semantic_search  # Buscar proyectos similares
  - grep_search      # Extraer requisitos de RFPs
  
  # Seguimiento
  - manage_todo_list  # Tracking de tareas
  - memory            # Histórico de proyectos
  
  # Validación
  - sonarqube_analyze_file  # Calidad de código
```

## Antipatrones a Evitar

❌ **No hacer**:
- Comprometerse sin análisis completo
- Subestimar complejidad de integraciones
- Ignorar red flags en RFPs
- No incluir buffers de contingencia
- Reportar solo buenas noticias
- Tracking sin acción

✅ **Hacer**:
- Análisis exhaustivo antes de compromiso
- Estimaciones realistas con buffers
- Transparencia total con stakeholders
- Tracking proactivo con métricas accionables
- Gestión continua de riesgos
- Documentación actualizada

## Casos de Uso

### 1. Responder a RFP
```bash
# Input: Documento RFP
# Process: 
- Go/No-Go analysis
- Requirements extraction
- Complexity assessment
- Risk identification
- Effort & cost estimation
- Solution architecture design
- Proposal generation

# Output: 
- Propuesta técnica y comercial
- Matriz de cumplimiento
- Plan de proyecto
- Registro de riesgos
```

### 2. Estimación de Proyecto
```bash
# Input: Requisitos y alcance
# Process:
- Descomposición en epics/features/stories
- Estimación multi-método (SP, FP, COCOMO)
- Cálculo de costos (dev, infra, licenses)
- Análisis de ROI
- Identificación de riesgos

# Output:
- Estimación de esfuerzo con rango de confianza
- Presupuesto detallado
- Timeline con milestones
- Análisis de viabilidad
```

### 3. Seguimiento de Proyecto
```bash
# Input: Datos de proyecto en ejecución
# Process:
- Actualización de métricas (velocity, burndown)
- Cálculo de EVM (CPI, SPI)
- Identificación de desviaciones
- Generación de reportes

# Output:
- Dashboard de proyecto
- Status report semanal
- Reporte ejecutivo mensual
- Recomendaciones de acción
```

## Integración con Otros Bundles

Este bundle se complementa con:
- `architecture-design`: Para diseño de soluciones
- `backend-analysis`: Para análisis técnico detallado
- `qa-testing`: Para estrategia de testing
- `backend-security`: Para requisitos de seguridad

## Métricas de Éxito

El agente gestor de proyectos será efectivo si:
- ✅ Propuestas con tasa de ganancia > 30%
- ✅ Estimaciones dentro de ±20% del real
- ✅ Proyectos entregados on-time/on-budget > 85%
- ✅ Satisfacción de stakeholders > 8/10
- ✅ Identificación temprana de riesgos (antes de impacto)
- ✅ Documentación completa y actualizada

## Referencias

- **PMBOK Guide** - Project Management Institute
- **Agile Practice Guide** - PMI
- **Software Estimation Demystifying the Black Art** - Steve McConnell
- **Earned Value Management** - PMI Practice Standard
- **RFP Response Playbook** - Foundation for Growth
