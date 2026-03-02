---
name: result-aggregation
description: Agregación y consolidación de resultados multi-agente - Merge de hallazgos, deduplicación, priorización unificada. Usar cuando se necesite consolidar resultados de múltiples análisis o agentes.
version: 3.0.0
priority: 3
degreesOfFreedom: 2
category: orchestration
includesReferences: false
triggers:
  - result
  - aggregation
source: nttdata-pe-team-ai/.github-private
---

# Result Aggregation

## Cuándo usar este skill
- Consolidar resultados de múltiples agentes
- Deduplicar hallazgos similares
- Priorizar findings de forma unificada
- Generar reportes ejecutivos consolidados
- Crear dashboards de métricas agregadas

## Template de Reporte Agregado

```markdown
## Consolidated Analysis Report

### Executive Summary
- **Análisis completados**: [N] de [M]
- **Hallazgos totales**: [X] (Critical: [N], High: [N], Medium: [N], Low: [N])
- **Tiempo total**: [MM:SS]
- **Health Score**: [0-100]/100

### Source Agents Status
| Agente | Estado | Duración | Hallazgos |
|--------|--------|----------|-----------|
| Backend | ✅ Completado | 45s | 12 |
| Frontend | ✅ Completado | 38s | 8 |
| Security | ✅ Completado | 62s | 5 |
| Architecture | ✅ Completado | 30s | 3 |

### Critical Findings (Action Required)
| ID | Fuente | Hallazgo | Prioridad | Owner |
|----|--------|----------|-----------|-------|
| SEC-001 | Security | SQL Injection | P0 | Backend |
| ARCH-002 | Architecture | Circular dependency | P0 | Architect |

### Aggregated Recommendations
1. **Security** (5 findings) - 2 critical, 3 medium
2. **Performance** (8 findings) - 3 high, 5 low
3. **Maintainability** (7 findings) - all low
```

## Algoritmo de Deduplicación

```typescript
interface Finding {
  id: string;
  source: string;
  type: string;
  location: string;
  description: string;
  priority: 'P0' | 'P1' | 'P2' | 'P3';
}

function deduplicateFindings(allFindings: Finding[]): Finding[] {
  const grouped = groupBy(allFindings, f => `${f.type}:${f.location}`);
  
  return Object.values(grouped).map(group => {
    if (group.length === 1) return group[0];
    
    // Merge: keep highest priority, combine sources
    return {
      ...group[0],
      source: group.map(f => f.source).join(', '),
      priority: getHighestPriority(group.map(f => f.priority)),
      description: mergeDescriptions(group)
    };
  });
}
```

## Priorización Unificada

```markdown
## Priority Matrix

| Prioridad | Criterio | SLA |
|-----------|----------|-----|
| P0 - Critical | Security vulnerability, Production blocker | 24h |
| P1 - High | Major bug, Performance degradation >50% | 1 week |
| P2 - Medium | Minor bug, Code smell, Tech debt | 2 weeks |
| P3 - Low | Enhancement, Documentation | Backlog |

## Cross-Agent Priority Rules
1. Security findings siempre ≥ P1
2. Architecture blockers = P0
3. Performance >50% degradation = P1
4. Accessibility violations = P2
```

## Dashboard de Métricas

```markdown
## Aggregated Metrics Dashboard

### Code Quality
| Métrica | Backend | Frontend | .NET | Total |
|---------|---------|----------|------|-------|
| Coverage | 85% | 78% | 82% | 82% |
| Duplicación | 3% | 5% | 4% | 4% |
| Complejidad | A | B | A | A |

### Technical Debt
| Área | Horas Estimadas | Trend |
|------|-----------------|-------|
| Refactoring | 120h | ↓ 10% |
| Security | 40h | ↓ 25% |
| Testing | 60h | ↓ 15% |

### Health Score Breakdown
- Security: 85/100
- Performance: 72/100
- Maintainability: 88/100
- Reliability: 90/100
- **Overall: 84/100**
```

## Formato de Exportación

```typescript
interface AggregatedReport {
  summary: {
    totalFindings: number;
    bySeverity: Record<string, number>;
    bySource: Record<string, number>;
    healthScore: number;
  };
  findings: Finding[];
  metrics: MetricsDashboard;
  recommendations: Recommendation[];
  timeline: ExecutionTimeline;
}

// Export formats
export type ExportFormat = 'markdown' | 'json' | 'html' | 'pdf';
```
