---
name: analysis-core
description: Bundle CORE para análisis de aplicaciones y sistemas. Incluye skills de análisis funcional, técnico, seguridad y assessment.
version: 1.0.0
category: bundle
extends: bundles/core-foundation
includes:
  # Core Foundation (heredado)
  - bundles/core-foundation
  
  # Assessment Skills
  - assessment/application-assessment
  - assessment/migration-readiness
  - assessment/risk-assessment
  - assessment/technology-assessment
  
  # Architecture Analysis Skills
  - architecture/monolith-analysis
  - architecture/dependency-mapping
  - architecture/coupling-metrics
  - architecture/layer-detection
  - architecture/framework-detection
  
  # Code Analysis Skills
  - code-review/architecture-review
  - code-review/quality-metrics
  - code-review/anti-patterns
  - code-review/security-review
  
  # Requirements Analysis
  - requirements/requirements-analysis
  - requirements/functional-analysis
  - requirements/gap-analysis
  - requirements/impact-analysis
  
  # RCA Skills
  - rca/five-whys
  - rca/fishbone-analysis
  - rca/log-analysis
  - rca/timeline-reconstruction
  
triggers:
  - análisis de aplicación
  - análisis de sistema
  - assessment
  - evaluación técnica
  - análisis de código
  - análisis de arquitectura
  - análisis funcional
  - RCA
  - root cause analysis
  - análisis de impacto
---

# 🔍 Analysis Core Bundle

> **Técnica PAL aplicada**: Genera código/comandos ejecutables → ejecuta con `run_in_terminal` → valida resultados programáticamente, en lugar de solo razonar textualmente.


## Descripción

Bundle CORE para **agentes de análisis** que proporciona capacidades completas de evaluación de aplicaciones, arquitectura, código y requisitos.

## Skills Incluidos

| Categoría | Skills | Propósito |
|-----------|--------|-----------|
| **Assessment** | 3 skills | Evaluación de aplicaciones y tecnología |
| **Architecture** | 5 skills | Análisis arquitectónico |
| **Code Review** | 4 skills | Revisión y calidad de código |
| **Requirements** | 4 skills | Análisis de requisitos |
| **RCA** | 4 skills | Root Cause Analysis |

---

## 🎯 Capacidades de Análisis

### Assessment de Aplicaciones

```yaml
application_assessment:
  dimensions:
    - technical_debt: "Nivel de deuda técnica"
    - maintainability: "Índice de mantenibilidad"
    - scalability: "Capacidad de escalamiento"
    - security_posture: "Postura de seguridad"
    - performance: "Características de rendimiento"
  
  outputs:
    - assessment_report
    - risk_matrix
    - recommendations
    - roadmap
```

### Análisis Arquitectónico

```typescript
interface ArchitectureAnalysis {
  // Detección de capas
  layers: LayerDetection;
  
  // Métricas de acoplamiento
  coupling: {
    afferent: number;   // Fan-in
    efferent: number;   // Fan-out
    instability: number; // Ce / (Ca + Ce)
  };
  
  // Dependencias
  dependencies: DependencyGraph;
  
  // Patrones detectados
  patterns: ArchitecturePattern[];
  
  // Frameworks
  frameworks: FrameworkDetection[];
}
```

### Root Cause Analysis (RCA)

```markdown
## 5 Whys Template

| # | Why? | Answer |
|---|------|--------|
| 1 | ¿Por qué ocurrió el incidente? | [Causa inmediata] |
| 2 | ¿Por qué [causa 1]? | [Causa subyacente 1] |
| 3 | ¿Por qué [causa 2]? | [Causa subyacente 2] |
| 4 | ¿Por qué [causa 3]? | [Causa sistémica] |
| 5 | ¿Por qué [causa 4]? | [Causa raíz] |

## Fishbone Categories
- People (Personas)
- Process (Procesos)
- Technology (Tecnología)
- Environment (Ambiente)
- Materials (Materiales/Datos)
- Measurement (Medición)
```

---

## 📊 Framework de Análisis

### Proceso Estándar

```mermaid
flowchart LR
    subgraph Discovery ["🔍 Discovery"]
        D1[Scope Definition]
        D2[Stakeholder Interview]
        D3[Documentation Review]
    end
    
    subgraph Analysis ["📊 Analysis"]
        A1[Technical Analysis]
        A2[Architecture Analysis]
        A3[Code Analysis]
        A4[Security Analysis]
    end
    
    subgraph Synthesis ["📋 Synthesis"]
        S1[Findings Consolidation]
        S2[Risk Assessment]
        S3[Recommendations]
    end
    
    subgraph Delivery ["📦 Delivery"]
        R1[Assessment Report]
        R2[Executive Summary]
        R3[Action Plan]
    end
    
    Discovery --> Analysis --> Synthesis --> Delivery
```

### Métricas de Calidad

```python
class QualityMetrics:
    """Métricas de calidad para análisis."""
    
    @staticmethod
    def calculate_maintainability_index(
        halstead_volume: float,
        cyclomatic_complexity: float,
        lines_of_code: int
    ) -> float:
        """
        Calcula el índice de mantenibilidad (0-100).
        > 85: Alta mantenibilidad
        65-85: Moderada mantenibilidad
        < 65: Baja mantenibilidad
        """
        import math
        mi = 171 - 5.2 * math.log(halstead_volume) \
             - 0.23 * cyclomatic_complexity \
             - 16.2 * math.log(lines_of_code)
        return max(0, min(100, mi * 100 / 171))
    
    @staticmethod
    def calculate_technical_debt_ratio(
        remediation_cost_hours: float,
        development_cost_hours: float
    ) -> float:
        """
        SQALE Technical Debt Ratio.
        < 5%: A (Excellent)
        5-10%: B (Good)
        10-20%: C (Moderate)
        20-50%: D (Poor)
        > 50%: E (Critical)
        """
        return (remediation_cost_hours / development_cost_hours) * 100
```

---

## 📄 Templates de Entregables

### Assessment Report Structure

```markdown
# 📋 Assessment Report: [Application Name]

## 1. Executive Summary
- **Objetivo**: [Objetivo del assessment]
- **Alcance**: [Componentes evaluados]
- **Resultado General**: [Score / Calificación]

## 2. Hallazgos Clave
| Categoría | Hallazgo | Severidad | Impacto |
|-----------|----------|-----------|---------|
| ... | ... | ... | ... |

## 3. Análisis Detallado
### 3.1 Arquitectura
### 3.2 Código
### 3.3 Seguridad
### 3.4 Performance

## 4. Matriz de Riesgos
| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|--------------|---------|------------|
| ... | ... | ... | ... |

## 5. Recomendaciones
| # | Recomendación | Prioridad | Esfuerzo |
|---|---------------|-----------|----------|
| 1 | ... | Alta | M |
| 2 | ... | Media | L |

## 6. Roadmap Sugerido
```

---

## Uso en Agentes

### En `.agent.md`

```yaml
skills:
  - .github/skills/bundles/core-foundation
  - .github/skills/bundles/analysis-core  # Añade capacidades de análisis
```

### En Orquestadores

```yaml
# Orchestrator_Analisis
bundles:
  - bundles/analysis-core
```

## Referencias

- Skills incluidos: `.github/skills/assessment/`, `.github/skills/architecture/`, `.github/skills/code-review/`, `.github/skills/requirements/`, `.github/skills/rca/`
