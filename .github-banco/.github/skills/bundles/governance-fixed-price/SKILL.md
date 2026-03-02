---
name: governance-fixed-price
description: Bundle de skills para gobierno de proyectos Fixed Price E2E según metodología NDCM. Incluye RFP Readiness, Proposal Readiness, Execution Readiness y análisis de requerimientos por industria.
---

# 🏛️ Governance Fixed Price Bundle

## Descripción

Bundle especializado para **gobierno de proyectos Fixed Price E2E** según metodología NDCM (NTT DATA Capability Model). Provee capacidades completas desde recepción del RFP hasta arranque de ejecución.

## Skills Incluidos

### Core (P-blocks y E-blocks)
- **Fixed Price Governance**: 12 P-blocks + 6 E-blocks para ciclo de vida completo
- **RFP Readiness Light**: 8 ejes de análisis + ERFs para viabilidad
- **Requirements Drilldown**: Inventario L0/L1 por industria (banca, seguros, telco)

### Complementarios
- RFP Analysis tradicional
- Project Tracking
- Cost Estimation
- Risk Analysis

## Modos de Operación

| Modo | Output |
|------|--------|
| `rfp_readiness_light` | RFP Risk Snapshot |
| `proposal_builder_governed` | Propuesta FP gobernada |
| `fp_readiness_committee_review` | Committee Deck |
| `l1_one_pager` | L1 Executive Report |
| `execution_readiness_gate` | Execution Readiness Report |
| `phase_risk_plan_one_pager` | Phase Risk One-Pager |
| `weekly_panel_one_pager` | Weekly Panel One-Pager |

## Uso

```markdown
@Gestor_Proyectos analiza este RFP con rfp_readiness_light
@Gestor_Proyectos prepara propuesta FP con gobierno P1-P12
@Gestor_Proyectos verifica execution readiness E1-E6
```
