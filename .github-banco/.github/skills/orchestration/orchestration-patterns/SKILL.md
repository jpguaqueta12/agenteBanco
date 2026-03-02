---
name: orchestration-patterns
description: Patrones de orquestación multi-agente - Workflow coordination, task delegation, result aggregation, parallel execution. Usar cuando se solicite coordinar múltiples agentes, diseñar workflows o agregar resultados.
version: 3.0.0
priority: 3
degreesOfFreedom: 2
category: orchestration
includesReferences: false
triggers:
  - orchestration
  - patterns
source: nttdata-pe-team-ai/.github-private
---

# Orchestration Patterns

## Cuándo usar este skill
- Coordinar múltiples agentes especializados
- Diseñar workflows complejos
- Agregar resultados de múltiples fuentes
- Implementar ejecución paralela
- Manejar dependencias entre tareas

## Workflow de Análisis Completo

```markdown
## Orchestration Flow

```mermaid
graph TD
    A[Request] --> B{Analyze Type}
    B -->|Code Analysis| C[Code Analyzer Agent]
    B -->|Security| D[Security Agent]
    B -->|Architecture| E[Architecture Agent]
    
    C --> F[Result Aggregator]
    D --> F
    E --> F
    
    F --> G{Conflicts?}
    G -->|Yes| H[Resolution Agent]
    G -->|No| I[Final Report]
    H --> I
```
```

## Task Delegation Strategy

```markdown
## Agent Selection Matrix

| Task Type | Primary Agent | Fallback | Parallel OK |
|-----------|---------------|----------|-------------|
| Code Review | CodeReview | Backend/Frontend | Yes |
| Security Scan | Security | CodeReview | Yes |
| Architecture | Architect | Monolith | No |
| Testing | QA_TestPlan | QA_Automatizador | Yes |
| Migration | Migration | Architect | No |
| RCA | RCA | Security | No |

## Delegation Rules

1. **Specificity First**
   - Match task to most specialized agent
   - Use fallback only if primary unavailable

2. **Parallel When Possible**
   - Independent analyses can run in parallel
   - Architecture decisions block other agents

3. **Conflict Resolution**
   - Security findings override performance
   - Architecture decisions are authoritative
   - Aggregate overlapping recommendations
```

## Result Aggregation Template

```markdown
## Aggregated Analysis Report

### Source Agents
| Agent | Status | Duration | Findings |
|-------|--------|----------|----------|
| Backend | ✅ Complete | 45s | 12 |
| Frontend | ✅ Complete | 38s | 8 |
| Security | ✅ Complete | 62s | 5 |
| Architecture | ⏳ Running | - | - |

### Consolidated Findings

#### Critical (Immediate Action)
| ID | Source | Finding | Priority |
|----|--------|---------|----------|
| SEC-001 | Security | SQL Injection in UserController | P0 |
| ARCH-002 | Architecture | Circular dependency detected | P0 |

#### High Priority
| ID | Source | Finding | Priority |
|----|--------|---------|----------|
| BE-003 | Backend | N+1 query in OrderService | P1 |
| FE-004 | Frontend | Missing error boundaries | P1 |

#### Recommendations Summary
1. **Security**: 5 findings - 2 critical, 3 medium
2. **Performance**: 8 findings - 3 high, 5 low
3. **Maintainability**: 7 findings - all low

### Cross-Cutting Concerns
- Logging: Inconsistent across services
- Error handling: Needs standardization
- Configuration: Move to centralized config
```

## Parallel Execution Pattern

```markdown
## Parallel Analysis Plan

### Phase 1: Independent Analyses (Parallel)
```mermaid
gantt
    title Parallel Analysis Timeline
    dateFormat HH:mm
    
    section Phase 1
    Code Analysis    :a1, 00:00, 5m
    Security Scan    :a2, 00:00, 8m
    Dependency Check :a3, 00:00, 3m
    
    section Phase 2
    Architecture Review :a4, after a1, 10m
    
    section Phase 3
    Aggregation     :a5, after a2 a4, 5m
```

### Execution Rules
- Phase 1: All can run simultaneously
- Phase 2: Requires Phase 1 code analysis
- Phase 3: Waits for all previous phases
```

## Conflict Resolution

```markdown
## Conflict Resolution Protocol

### Scenario: Conflicting Recommendations

**Agent A (Performance):** 
"Use in-memory caching for user sessions"

**Agent B (Security):**
"Store session data in encrypted database only"

### Resolution Process

1. **Identify Conflict Type**
   - Performance vs Security → Security wins
   - Readability vs Performance → Context-dependent
   - Architecture vs Implementation → Architecture wins

2. **Apply Priority Rules**
   ```
   Security > Correctness > Architecture > Performance > Readability
   ```

3. **Generate Compromise**
   - "Use encrypted in-memory cache with TTL"
   - "Implement secure session storage with Redis + encryption"

4. **Document Decision**
   | Decision | Rationale | Trade-offs |
   |----------|-----------|------------|
   | Redis + encryption | Balances performance and security | Added complexity |
```

## Workflow State Management

```markdown
## Workflow State Tracking

### State Machine
```mermaid
stateDiagram-v2
    [*] --> Initialized
    Initialized --> Analyzing: Start
    Analyzing --> WaitingForAgents: Dispatch
    WaitingForAgents --> Aggregating: All Complete
    WaitingForAgents --> PartialResult: Timeout
    Aggregating --> ResolvingConflicts: Conflicts Found
    Aggregating --> Completed: No Conflicts
    ResolvingConflicts --> Completed: Resolved
    PartialResult --> Completed: User Accept
    Completed --> [*]
```

### Checkpoint Data
```json
{
  "workflowId": "analysis-2024-001",
  "state": "WaitingForAgents",
  "startedAt": "2024-01-15T10:00:00Z",
  "agents": {
    "backend": { "status": "complete", "duration": 45 },
    "frontend": { "status": "complete", "duration": 38 },
    "security": { "status": "running", "progress": 75 }
  },
  "partialResults": {
    "findings": 20,
    "criticalCount": 2
  }
}
```
```

## Output esperado

```markdown
## 🎯 Orchestration Summary

### Workflow Execution
| Phase | Agents | Duration | Status |
|-------|--------|----------|--------|
| Analysis | 4 | 2m 15s | ✅ |
| Aggregation | 1 | 30s | ✅ |
| Resolution | 1 | 45s | ✅ |

### Agent Performance
| Agent | Tasks | Success | Avg Time |
|-------|-------|---------|----------|
| Backend Analyzer | 3 | 100% | 45s |
| Security Scanner | 2 | 100% | 62s |
| Architecture | 1 | 100% | 90s |

### Consolidated Results
- Total Findings: 25
- Critical: 2
- Conflicts Resolved: 3
- Report Generated: ✅

### Next Actions
1. Address SEC-001 immediately
2. Review ARCH-002 with team
3. Schedule BE-003 for next sprint
```

## Referencias
- [Saga Pattern](https://microservices.io/patterns/data/saga.html)
- [Choreography vs Orchestration](https://temporal.io/blog/orchestration-vs-choreography)
- [Workflow Engines](https://www.temporal.io/)
