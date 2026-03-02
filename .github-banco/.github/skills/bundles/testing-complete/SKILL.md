---
name: testing-complete
description: Bundle completo de testing - unit, integration, e2e, API testing, performance testing, test automation, test planning, coverage analysis, visual regression, accessibility testing.
version: 3.0.0
priority: 2
degreesOfFreedom: 2
category: bundles
includesReferences: false
triggers:
  - testing
  - test
  - qa
  - automation
  - coverage
source: nttdata-pe-team-ai/.github-private
---

# 🧪 Testing Complete Bundle

Bundle integral para testing y QA. Cubre todos los tipos de testing desde unit hasta E2E y performance.

## 🎯 Skills Incluidos

### Unit & Integration Testing
- `testing/unit-testing` - Unit testing patterns
- `testing/unit-test-generation` - Generación unit tests
- `testing/backend-unit-testing` - Unit testing backend
- `testing/frontend-unit-testing` - Unit testing frontend
- `testing/integration-testing` - Integration testing
- `testing/integration-test-patterns` - Patrones integration
- `testing/backend-integration-testing` - Integration backend
- `testing/backend-integration-testing-v2` - Integration backend v2
- `testing/frontend-integration-testing` - Integration frontend

### E2E & Functional Testing
- `testing/e2e-testing` - E2E testing patterns
- `testing/functional-testing` - Functional testing
- `testing/component-testing` - Component testing
- `testing/playwright` - Playwright framework
- `testing/page-object-model` - Page Object Model
- `testing/pom-patterns` - Patrones POM

### API Testing
- `testing/api-testing` - API testing
- `testing/api-load-testing` - API load testing
- `testing/postman-newman` - Postman/Newman
- `testing/contract-testing` - Contract testing

### Performance & Load Testing
- `testing/performance-testing` - Performance testing
- `testing/load-testing` - Load testing
- `testing/backend-performance-testing` - Performance backend
- `testing/frontend-performance-testing` - Performance frontend

### Test Automation
- `testing/test-automation` - Test automation patterns
- `testing/automation-frameworks` - Frameworks automation
- `testing/automation-patterns` - Patrones automation
- `testing/jest-vitest` - Jest/Vitest
- `testing/junit` - JUnit

### Coverage & Quality
- `testing/coverage-analysis` - Análisis de cobertura
- `testing/test-coverage-improvement` - Mejora cobertura
- `testing/regression-test-generation` - Tests de regresión

### Specialized Testing
- `testing/database-testing` - Testing de BD
- `testing/security-testing` - Security testing
- `testing/accessibility-testing` - Accessibility testing
- `testing/visual-regression` - Visual regression
- `testing/responsive-testing` - Responsive testing
- `testing/cross-browser-testing` - Cross-browser testing
- `testing/cross-browser` - Cross-browser patterns
- `testing/migration-testing` - Testing de migraciones

### Test Planning & Strategy
- `testing/test-planning` - Planificación de tests
- `testing/test-strategy` - Estrategia de testing
- `testing/test-case-design` - Diseño test cases
- `testing/test-case-templates` - Templates test cases
- `testing/test-data-generation` - Generación test data

### Mocking & Patterns
- `testing/mocking-patterns` - Patrones de mocking
- `testing/lighthouse-audits` - Lighthouse audits
- `testing/storybook-testing` - Storybook testing
- `testing/code-examples` - Code examples
- `testing/developer-workflow` - Developer workflow

## 🤖 Agentes que usan este bundle

- `Agent_QA_TestPlan` - Planificación de tests
- `Agent_QA_Backend` - Testing backend
- `Agent_QA_Frontend` - Testing frontend
- `Agent_QA_Funcional` - Testing funcional
- `Agent_QA_Automatizador` - Automatización

## 📋 Uso en Dispatch Table

```typescript
'testing': {
  bundles: ['bundles/qa-testing', 'bundles/testing-complete'],
  agents: ['Agent_QA_TestPlan', 'Agent_QA_Backend', 'Agent_QA_Frontend']
}
```

## 🎯 Contexto de Activación

Este bundle se carga automáticamente cuando:
- Request menciona: test, testing, QA, coverage
- Request menciona: unit test, integration test, E2E
- Request menciona: Playwright, Jest, Vitest, JUnit
- Fase de testing o validación

## 📊 Estimación de Tokens

~30,000 tokens (45 skills × ~667 tokens promedio)
