---
name: governance-fixed-price
description: Bundle de skills para gobierno de proyectos Fixed Price E2E según metodología NDCM. Incluye RFP Readiness, Proposal Readiness, Execution Readiness y análisis de requerimientos por industria.
version: 1.0.0
category: bundles
---

# 🏛️ Bundle: Governance Fixed Price

## Propósito

Proveer al agente de gestión de proyectos con todas las capacidades necesarias para gobernar proyectos Fixed Price de extremo a extremo (E2E), desde la recepción del RFP hasta el arranque de ejecución.

## Basado en

- **NTT DATA NDCM** (Project & Service Management Guide)
- **Gobierno de Proyectos Precio Fijo E2E** (Decisión, Preparación y Arranque)
- **Framework Requerimientos Macro a Drill-Down v8**

---

## Skills Incluidos

### Core Skills (Siempre activos)

```yaml
core:
  - .github/skills/core/universal-principles
  - .github/skills/core/anti-hallucination
  - .github/skills/core/tool-optimization
  - .github/skills/core/prompting-techniques
  - .github/skills/core/context-engineering
```

### Fixed Price Governance Skills

```yaml
fixed_price_governance:
  # Gobierno E2E (12 P-blocks + 6 E-blocks)
  - skill: .github/skills/project-management/fixed-price-governance
    triggers:
      - "gobierno fp"
      - "fixed price"
      - "precio fijo"
      - "propuesta fp"
      - "P1-P12"
      - "E1-E6"
      - "L1 report"
    
  # RFP Readiness (8 ejes + ERFs)
  - skill: .github/skills/project-management/rfp-readiness-light
    triggers:
      - "rfp readiness"
      - "viabilidad fp"
      - "estrategia rfp"
      - "go no go"
      - "R1-R8"
      - "ERF"
      - "red flags"
    
  # Requirements Drill-Down por industria
  - skill: .github/skills/project-management/requirements-drilldown
    triggers:
      - "drill down"
      - "inventario módulos"
      - "requerimientos banca"
      - "requerimientos seguros"
      - "requerimientos telco"
      - "L0 inventario"
      - "L1 detalle"
```

### Complementary Skills

```yaml
complementary:
  # Análisis de RFP tradicional
  - skill: .github/skills/project-management/rfp-analysis
    triggers:
      - "analizar rfp"
      - "propuesta"
      - "licitación"
  
  # Tracking de proyecto
  - skill: .github/skills/project-management/project-tracking
    triggers:
      - "seguimiento"
      - "tracking"
      - "métricas"
  
  # Estimación de costos
  - skill: .github/skills/estimation/cost-estimation
    triggers:
      - "presupuesto"
      - "costos"
      - "pricing"
  
  # Análisis de riesgos
  - skill: .github/skills/requirements/risk-analysis
    triggers:
      - "riesgos"
      - "mitigación"
```

---

## Modos de Operación

El bundle soporta 7 modos operativos alineados con el ciclo de vida FP:

| Modo | Descripción | Skill Principal | Output |
|------|-------------|-----------------|--------|
| `rfp_readiness_light` | Análisis rápido de viabilidad FP | rfp-readiness-light | RFP Risk Snapshot |
| `proposal_builder_governed` | Construcción de propuesta con P1-P12 | fixed-price-governance | Propuesta FP gobernada |
| `fp_readiness_committee_review` | Preparación para comité de decisión | fixed-price-governance | Committee Deck |
| `l1_one_pager` | Resumen ejecutivo de propuesta | fixed-price-governance | L1 Executive Report |
| `execution_readiness_gate` | Gate pre-arranque E1-E6 | fixed-price-governance | Execution Readiness Report |
| `phase_risk_plan_one_pager` | Vista rápida de riesgos por fase | fixed-price-governance | Phase Risk One-Pager |
| `weekly_panel_one_pager` | Panel semanal de proyecto FP | project-tracking | Weekly Panel One-Pager |

---

## Triggers de Activación

```typescript
interface BundleTriggers {
  // RFP Readiness (Fase 1)
  rfp_analysis: [
    "rfp readiness",
    "analizar rfp",
    "viabilidad fp",
    "go no go",
    "estrategia respuesta"
  ];
  
  // Proposal Readiness (Fase 2)
  proposal_building: [
    "gobierno fp",
    "propuesta precio fijo",
    "P1 scope",
    "P2 price",
    "condiciones fp"
  ];
  
  // Execution Readiness (Fase 3)
  execution_gate: [
    "execution readiness",
    "arranque proyecto",
    "E1-E6",
    "pre-kickoff"
  ];
  
  // Requirements Analysis
  requirements: [
    "drill down",
    "módulos banca",
    "módulos seguros",
    "módulos telco",
    "inventario requerimientos"
  ];
  
  // Reporting
  reporting: [
    "l1 one pager",
    "panel semanal",
    "risk snapshot",
    "committee deck"
  ];
}
```

---

## Flujo de Trabajo FP E2E

```mermaid
graph TD
    A[📥 Recibir RFP] --> B{RFP Readiness}
    B -->|GO| C[Proposal Building]
    B -->|NO-GO| D[Declinar]
    B -->|CONDITIONAL| E[Aclaraciones]
    
    C --> F{P1-P12 Review}
    F -->|APPROVED| G[Execution Readiness]
    F -->|REJECTED| H[Reformular]
    F -->|CONDITIONAL| I[Ajustar condiciones]
    
    G --> J{E1-E6 Gate}
    J -->|PASS| K[✅ Kickoff]
    J -->|FAIL| L[Renegociar]
    
    subgraph "Skills Activos"
        B --> S1[rfp-readiness-light]
        C --> S2[fixed-price-governance]
        G --> S3[fixed-price-governance]
    end
```

---

## Outputs por Fase

### Fase 1: RFP Readiness

```yaml
outputs:
  - RFP_Risk_Snapshot:
      format: markdown
      sections:
        - Resumen ejecutivo
        - Análisis 8 ejes (R1-R8)
        - Early Red Flags detectados
        - Clasificación de riesgo
        - Estrategia recomendada
        - Preguntas obligatorias al cliente
```

### Fase 2: Proposal Readiness

```yaml
outputs:
  - L1_Executive_Report:
      format: markdown
      sections:
        - Deal summary
        - Key metrics (scope, price, timeline)
        - Risk assessment
        - Conditions & assumptions
        - Decision recommendation
        
  - P_Block_Evaluation:
      format: markdown
      sections:
        - P1-P6: Technical & Commercial blocks
        - P7-P12: Execution & Governance blocks
        - Red Flags detected
        - Conditions proposed
```

### Fase 3: Execution Readiness

```yaml
outputs:
  - Execution_Readiness_Report:
      format: markdown
      sections:
        - E1: Contract signed checklist
        - E2: Team & resources confirmed
        - E3: Project plan approved
        - E4: Environment ready
        - E5: Governance established
        - E6: Kickoff prepared
        - Gate decision (PASS/FAIL/CONDITIONAL)
```

---

## Trazabilidad NDCM

| Fase | Entregable NDCM | Skill que lo genera |
|------|-----------------|---------------------|
| RFP Readiness | Risk Assessment | rfp-readiness-light |
| Proposal | Technical Proposal | fixed-price-governance |
| Proposal | Commercial Proposal | fixed-price-governance |
| Proposal | Contract Review | fixed-price-governance |
| Execution | Project Charter | fixed-price-governance |
| Execution | Project Plan | project-tracking |
| Execution | Risk Register | risk-analysis |

---

## Dependencias

```yaml
requires:
  bundles:
    - project-management  # Skills base de PM
    
  mcpTools:
    - mcp_sequential-th_sequentialthinking  # Análisis estructurado
    - memory                                 # Histórico de propuestas
    - create_file                            # Generar documentos
    - read_file                              # Analizar RFPs
    - grep_search                            # Extraer información
```

---

## Uso del Bundle

### En Agent Definition

```yaml
# Agent_Gestor_Proyectos.agent.md
skills:
  - .github/skills/bundles/governance-fixed-price
```

### Comandos Disponibles

```bash
# Fase 1 - RFP Readiness
rfp readiness              # Análisis 8 ejes + ERFs
go no go                   # Decisión rápida de viabilidad
estrategia rfp            # Recomendación FP/T&M/Hybrid

# Fase 2 - Proposal Readiness
gobierno fp               # Evaluación P1-P12 completa
l1 one pager             # Resumen ejecutivo
condiciones fp           # Catálogo de condiciones

# Fase 3 - Execution Readiness
execution readiness      # Gate E1-E6
arranque proyecto        # Checklist pre-kickoff

# Análisis de Requerimientos
inventario módulos banca    # L0 para banca
drill down [módulo]         # L1 detallado
gaps requerimientos         # Identificar brechas

# Reporting
panel semanal            # Weekly one-pager
risk snapshot           # Vista de riesgos
```

---

**Versión**: 1.0.0  
**Última actualización**: 2026-01-19
