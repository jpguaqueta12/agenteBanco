---
name: qa-testing
description: Bundle COMPLETO de skills para QA y Testing. Incluye core-foundation + TODOS los skills de testing y QA consolidados.
version: 3.1.0
priority: 3
degreesOfFreedom: 2
category: bundles
includesReferences: false
extends: bundles/core-foundation
includes:
  - qa/test-strategy
  - qa/test-automation
  - qa/coverage-analysis
  - qa/test-reporting
  - qa/defect-management
  - qa/estimation-techniques
  - qa/integration-testing
  - qa/functional-testing
  - qa/test-case-design
  - qa/test-case-templates
  - qa/test-plan-generation
  - qa/test-planning
  - qa/test-strategy-design
  - qa/api-test-automation
  - qa/e2e-test-automation
  - testing/component-testing
  - testing/integration-testing
  - testing/e2e-testing
  - testing/performance-testing
triggers:
  - testing
  - playwright
  - e2e
  - automation
source: nttdata-pe-team-ai/.github-private
includes:
  # Base Bundle
  - bundles/core-foundation
  # Playwright Skills
  - testing/playwright
  - testing/playwright-automation
  # Testing Skills
  - testing/jest-vitest
  - testing/junit
  - testing/api-testing
  - testing/contract-testing
  - testing/load-testing
  - testing/accessibility-testing
  - testing/visual-regression
  - testing/security-testing
  - testing/database-testing
  - testing/frontend-unit-testing
  - testing/backend-unit-testing
  - testing/frontend-integration-testing
  - testing/backend-integration-testing
  - testing/frontend-performance-testing
  - testing/backend-performance-testing
  - testing/cross-browser-testing
  - testing/responsive-testing
  - testing/pom-patterns
  - testing/lighthouse-audits
  # QA Skills
  - qa/test-case-templates
  - qa/defect-management
  - qa/test-planning
  - qa/estimation-techniques
  - qa/functional-testing
---

# 🧪 QA Testing Bundle

## Descripción

Bundle especializado para actividades de **Quality Assurance y Testing**. Proporciona estrategias, patrones y herramientas para todos los niveles de testing.

## Skills Incluidos

### Base (Heredados de `core-foundation`)
- `universal-principles`, `anti-hallucination`, `tool-optimization`
- `prompting-techniques`, `memory-system`, `response-format`

### Específicos de QA/Testing

| Skill | Propósito | Trigger |
|-------|-----------|---------|
| `test-strategy` | Definir estrategia de testing | "estrategia", "plan" |
| `test-automation` | Automatización con frameworks | "automatizar", "CI/CD" |
| `coverage-analysis` | Análisis de cobertura | "cobertura", "coverage" |
| `test-reporting` | Generación de reportes | "reporte", "métricas" |
| `defect-management` | Gestión de defectos | "bug", "defecto" |
| `estimation-techniques` | Técnicas de estimación QA | "estimación", "esfuerzo" |
| `integration-testing` | Tests de integración QA | "integración QA" |
| `functional-testing` | Tests funcionales | "funcional", "caso de prueba" |
| `test-case-design` | Diseño de casos de prueba | "test case", "diseño" |
| `test-case-templates` | Plantillas de test cases | "template", "plantilla" |
| `test-plan-generation` | Generación de planes | "plan de pruebas" |
| `test-planning` | Planificación de testing | "planificación" |
| `test-strategy-design` | Diseño de estrategia | "estrategia QA" |
| `api-test-automation` | Automatización API tests | "API test", "automatizar API" |
| `e2e-test-automation` | Automatización E2E | "e2e automatización" |
| `component-testing` | Tests unitarios componentes | "unit test", "jest" |
| `integration-testing` | Tests de integración | "integración", "API test" |
| `e2e-testing` | Tests end-to-end | "e2e", "playwright" |
| `performance-testing` | Tests de rendimiento | "load test", "stress" |

## Testing Pyramid

```
                    ┌─────────┐
                    │   E2E   │ 10% - Validación flujos críticos
                   ─┴─────────┴─
                  ┌─────────────┐
                  │ Integration │ 20% - Contratos API, DB
                 ─┴─────────────┴─
                ┌─────────────────┐
                │   Component     │ 30% - UI Components
               ─┴─────────────────┴─
              ┌─────────────────────┐
              │      Unit Tests     │ 40% - Lógica de negocio
             ─┴─────────────────────┴─
```

## Testing Tools Matrix

| Nivel | JavaScript/TS | Java | .NET | Python |
|-------|---------------|------|------|--------|
| **Unit** | Jest, Vitest | JUnit 5 | xUnit, NUnit | pytest |
| **Component** | Testing Library | - | bUnit | - |
| **Integration** | Supertest | TestContainers | WebApplicationFactory | pytest + httpx |
| **E2E** | Playwright, Cypress | Selenium | Playwright | Playwright |
| **Performance** | k6, Artillery | JMeter, Gatling | NBomber | Locust |

## Test Strategy Template

```typescript
interface TestStrategy {
  // 1. Scope
  scope: {
    inScope: string[];
    outOfScope: string[];
    assumptions: string[];
  };
  
  // 2. Levels
  levels: {
    unit: {
      coverage: 80,
      frameworks: ['Jest'],
      patterns: ['AAA', 'Given-When-Then']
    },
    integration: {
      coverage: 70,
      frameworks: ['Supertest'],
      mocking: 'TestContainers'
    },
    e2e: {
      criticalPaths: string[],
      framework: 'Playwright',
      browsers: ['chromium', 'firefox']
    }
  };
  
  // 3. Automation
  automation: {
    ciPipeline: 'GitHub Actions',
    triggers: ['push', 'PR'],
    parallelization: true
  };
  
  // 4. Reporting
  reporting: {
    format: 'JUnit XML + HTML',
    coverage: 'lcov + Codecov',
    notifications: 'Slack'
  };
}
```

## Test Case Format (Gherkin)

```gherkin
Feature: [Nombre del Feature]
  
  Background:
    Given [Setup común]

  @smoke @critical
  Scenario: [Nombre descriptivo]
    Given [Precondición]
    And [Contexto adicional]
    When [Acción del usuario]
    And [Acción complementaria]
    Then [Resultado esperado]
    And [Validación adicional]

  @regression
  Scenario Outline: [Nombre con datos variables]
    Given un usuario con rol "<role>"
    When intenta acceder a "<resource>"
    Then debería ver "<result>"

    Examples:
      | role    | resource | result  |
      | admin   | /admin   | success |
      | user    | /admin   | denied  |
```

## Workflow de QA

```mermaid
graph TD
    A[Requerimiento] --> B[Test Strategy]
    B --> C[Test Plan]
    C --> D{Nivel?}
    D -->|Unit| E[Unit Tests]
    D -->|Integration| F[Integration Tests]
    D -->|E2E| G[E2E Tests]
    E --> H[Coverage Report]
    F --> H
    G --> H
    H --> I{Coverage >= 80%?}
    I -->|No| J[Identificar Gaps]
    J --> D
    I -->|Yes| K[Test Report]
    K --> L[Sign-off]
```

## Formato de Reporte

```markdown
# 📊 Test Report - [Sprint/Release]

## Resumen Ejecutivo

| Métrica | Valor | Target | Estado |
|---------|-------|--------|--------|
| Test Cases Total | 150 | - | - |
| Passed | 142 | - | ✅ |
| Failed | 5 | 0 | ⚠️ |
| Skipped | 3 | - | - |
| Coverage | 82% | 80% | ✅ |

## Tests Fallidos

| Test | Error | Prioridad | Asignado |
|------|-------|-----------|----------|
| Login.spec.ts:45 | Timeout | Alta | @dev1 |
| Cart.e2e.ts:120 | Element not found | Media | @dev2 |

## Cobertura por Módulo

| Módulo | Statements | Branches | Functions |
|--------|------------|----------|-----------|
| Auth | 95% | 88% | 100% |
| Cart | 78% | 72% | 85% |
| Checkout | 65% | 55% | 70% |

## Tendencia

```
Week 1: ████████░░ 80%
Week 2: █████████░ 82%
Week 3: █████████░ 85%
Week 4: █████████░ 87%
```

## Recomendaciones

1. **Aumentar cobertura en Checkout** - Gap de 15%
2. **Estabilizar test de Login** - Flaky test
3. **Agregar tests de performance** - No cubierto

## Próximos Pasos

- [ ] Corregir 5 tests fallidos
- [ ] Agregar tests para módulo Checkout
- [ ] Implementar test de carga
```

## Uso

### En `.agent.md`

```yaml
skills:
  - .github/skills/bundles/qa-testing
```

### En `_core.instructions.md`

```markdown
---
skills:
  - bundles/qa-testing
---

# Agent_QA_Backend - Core

> Skills de testing cargados desde bundle.
```

## Agentes que Usan este Bundle

- `Agent_QA_Backend`
- `Agent_QA_Frontend`
- `Agent_QA_Funcional`
- `Agent_QA_Automatizador`
- `Agent_QA_TestPlan`
