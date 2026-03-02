---
name: consolidation
description: Skill para consolidation
version: 3.0.0
priority: 3
degreesOfFreedom: 2
category: orchestration
includesReferences: false
triggers:
  - consolidation
source: nttdata-pe-team-ai/.github-private
---

# 🔄 Skill: Consolidación de Resultados

> Versión: 3.0.0 | Categoría: orchestration

---

## 📋 Descripción

Skill para consolidar resultados de múltiples análisis en un documento unificado y coherente. Incluye Quality Gate con auto-refinamiento iterativo.

---

## 🎯 Objetivos de la Consolidación

1. **Unificar** resultados de múltiples fuentes
2. **Eliminar** redundancias y duplicados
3. **Priorizar** hallazgos por importancia
4. **Estructurar** información coherentemente
5. **Sintetizar** para diferentes audiencias

---

## 🏗️ Proceso de Consolidación

```mermaid
graph TD
    A[Resultados de Análisis] --> B[Recopilación]
    B --> C[Clasificación]
    C --> D[Deduplicación]
    D --> E[Priorización]
    E --> F[Estructuración]
    F --> G[Documento Consolidado]
    
    H[Análisis 1] --> A
    I[Análisis 2] --> A
    J[Análisis N] --> A
```

---

## 📊 Template de Consolidación

> Template base para reportes. Adaptar según dominio detectado en `evaluateQuality()`.

```markdown
# Reporte Consolidado: [Nombre del Análisis]

## 📋 Resumen Ejecutivo
- **Componentes Analizados**: [Lista]
- **Agentes Utilizados**: [Lista]
- **Quality Score**: [Score]/100

## 🔴 Hallazgos Críticos
1. [Hallazgo] — Fuente: [Agente] — Recomendación: [Acción]

## 🟡 Hallazgos Importantes
1. [Hallazgo] — Recomendación: [Acción]

## 🎯 Plan de Acción
| Prioridad | Acción | Plazo |
|-----------|--------|-------|
| Crítica | [Acción] | 0-2 semanas |
| Alta | [Acción] | 1-3 meses |
```

### Estrategias de Consolidación

- **Por Prioridad**: 🔴 Crítico (seguridad, producción, compliance) → 🟡 Importante (deuda técnica, performance) → 🟢 Menor (estilo, docs)
- **Por Área**: Agrupar hallazgos de todos los análisis por Arquitectura/Código/Seguridad/Performance/Testing
- **Resolución de conflictos**: Análisis especializado > general, más reciente > anterior, más contexto > superficial

### Checklist

- [ ] Todos los análisis recopilados
- [ ] Hallazgos clasificados por prioridad
- [ ] Duplicados eliminados
- [ ] Plan de acción definido
- [ ] Estructura coherente aplicada
- [ ] Resumen ejecutivo creado
- [ ] Plan de acción definido
- [ ] Anexos con fuentes referenciadas

---

## 🔒 Quality Gate - Auto-Refinamiento

Implementación del Quality Gate usado por `Agentic_Mode` en PASO 4. Evalúa calidad, detecta criterios bajo umbral, re-ejecuta agentes con feedback, e itera hasta alcanzar el mínimo requerido.

### Umbrales de Calidad

```typescript
const QUALITY_THRESHOLDS = { completeness: 0.80, consistency: 0.85, accuracy: 0.80, actionability: 0.75, overall: 0.80 };
const MAX_REFINEMENT_ITERATIONS = 3;

// Umbrales elevados para dominios que requieren mayor calidad (95% uniforme)
const ELEVATED_THRESHOLDS: Record<string, typeof QUALITY_THRESHOLDS> = {
  'frontend':     { completeness: 0.95, consistency: 0.95, accuracy: 0.90, actionability: 0.90, overall: 0.95 },
  'backend':      { completeness: 0.95, consistency: 0.95, accuracy: 0.90, actionability: 0.90, overall: 0.95 },
  'testing':      { completeness: 0.95, consistency: 0.95, accuracy: 0.90, actionability: 0.90, overall: 0.95 },
  'architecture': { completeness: 0.95, consistency: 0.95, accuracy: 0.90, actionability: 0.90, overall: 0.95 },
  'data':         { completeness: 0.95, consistency: 0.95, accuracy: 0.90, actionability: 0.90, overall: 0.95 },
  'database':     { completeness: 0.95, consistency: 0.95, accuracy: 0.90, actionability: 0.90, overall: 0.95 },
  'security':     { completeness: 0.95, consistency: 0.95, accuracy: 0.90, actionability: 0.90, overall: 0.95 },
};
```

### Refinamiento Iterativo

```typescript
async function selfRefinementIterative(
  results: PhaseResult[], task: string, bundles: LoadedBundle[], skills: ActivatedSkill[],
  state: { iteration: number; improvements: string[]; agentsToReExecute: string[]; previousScores: number[] }
): Promise<RefinedResults> {
  
  const assessment = await evaluateQuality(results, task);
  
  // Evaluar cobertura de chunks si se usó chunking
  const chunkingResults = results.filter(r => r.chunkingUsed);
  if (chunkingResults.length > 0) {
    assessment.criteria.chunkCoverage = chunkingResults.every(r => r.result?.success) ? 0.95 : 0.60;
    assessment.overallScore = (assessment.overallScore * 0.85) + (assessment.criteria.chunkCoverage * 0.15);
  }
  
  if (assessment.overallScore >= activeThresholds.overall) {
    return { results, qualityScore: assessment.overallScore, refinementIterations: state.iteration, improvements: state.improvements, criteriaScores: assessment.criteria };
  }
  
  if (state.iteration >= MAX_REFINEMENT_ITERATIONS) {
    return { results, qualityScore: assessment.overallScore, refinementIterations: state.iteration, improvements: state.improvements, criteriaScores: assessment.criteria, warning: 'Max iterations' };
  }
  
  // Detectar estancamiento
  if (state.previousScores.length >= 2 && Math.abs(state.previousScores.slice(-1)[0] - state.previousScores.slice(-2)[0]) < 0.02) {
    return { results, qualityScore: assessment.overallScore, refinementIterations: state.iteration, improvements: state.improvements, criteriaScores: assessment.criteria, warning: 'Stalled' };
  }
  
  const failedCriteria = Object.entries(assessment.criteria).filter(([k, v]) => v < (activeThresholds[k as keyof typeof QUALITY_THRESHOLDS] ?? QUALITY_THRESHOLDS[k as keyof typeof QUALITY_THRESHOLDS])).map(([k]) => k);
  const agentsToReExecute = identifyAgentsForReExecution(failedCriteria, assessment.domain);
  
  const refinedResults = await reExecuteWithFeedback(results, agentsToReExecute, assessment.feedback, bundles, skills);
  
  return selfRefinementIterative(refinedResults, task, bundles, skills, {
    iteration: state.iteration + 1,
    improvements: [...state.improvements, `Iter ${state.iteration + 1}: ${agentsToReExecute.join(', ')}`],
    agentsToReExecute, previousScores: [...state.previousScores, assessment.overallScore]
  });
}
```

### Evaluación de Calidad

```typescript
async function evaluateQuality(results: PhaseResult[], task: string) {
  const all = JSON.stringify(results).toLowerCase();
  
  // Domain-configurable required elements
  const DOMAIN_REQUIREMENTS: Record<string, string[]> = {
    'analysis': ['análisis', 'hallazgos', 'recomendaciones', 'próximos pasos', 'riesgos'],
    'architecture': ['arquitectura', 'componentes', 'diagrama', 'decisiones', 'trade-offs', 'ADR', 'separación de responsabilidades', 'puertos y adaptadores', 'bounded context'],
    'development': ['implementación', 'código', 'pruebas', 'documentación'],
    'frontend': ['componentes', 'design tokens', 'responsive', 'accesibilidad', 'tipografía', 'colores', 'testing', 'performance', 'tailwind', 'react'],
    'backend': ['api', 'endpoints', 'validación', 'error handling', 'autenticación', 'paginación', 'contratos', 'microservicios', 'middleware', 'logging'],
    'testing': ['plan de pruebas', 'casos de prueba', 'cobertura', 'defectos', 'test unitario', 'test api', 'test e2e', 'performance test', 'mocking', 'assertions'],
    'database': ['tablas', 'índices', 'stored procedures', 'constraints', 'normalización', 'queries', 'triggers', 'funciones', 'esquema', 'migración'],
    'migration': ['inventario', 'mapeo', 'plan de migración', 'validación', 'rollback'],
    'security': ['vulnerabilidades', 'riesgos', 'remediación', 'compliance'],
    'data': ['esquema', 'modelo', 'queries', 'transformaciones'],
    'support': ['diagnóstico', 'causa raíz', 'resolución', 'prevención', 'incidencia'],
    'project-management': ['alcance', 'cronograma', 'riesgos', 'stakeholders', 'entregables'],
    'default': ['análisis', 'recomendaciones', 'próximos pasos']
  };
  
  // Detect domain from results — priority-based multi-domain detection
  const skillsAll = results.flatMap(r => r.skillsActivated || []).join(' ').toLowerCase();
  const taskLower = task.toLowerCase();
  
  const isFrontendDomain = (
    /frontend\//.test(skillsAll) ||
    /figma|frontend|componentes ui|design system|react|nextjs|tailwind|angular|vue/i.test(task)
  );
  const isBackendDomain = (
    /backend\//.test(skillsAll) ||
    /api rest|microservicio|endpoint|backend|nestjs|express|spring boot|fastapi|graphql|grpc|soa/i.test(task)
  );
  const isTestingDomain = (
    /testing\//.test(skillsAll) ||
    /test unitario|unit test|test api|api testing|test e2e|end to end|performance test|load test|pruebas|cobertura|jest|vitest|playwright|cypress|k6|jmeter/i.test(task)
  );
  const isArchitectureDomain = (
    /architecture\//.test(skillsAll) ||
    /arquitectura|hexagonal|clean architecture|c4|adr|microservices design|event driven|domain driven|bounded context/i.test(task)
  );
  const isDatabaseDomain = (
    /database\//.test(skillsAll) ||
    /base de datos|sql|stored procedure|tabla|índice|esquema|normalización|trigger sql|función sql|ddl|nosql|mongodb|cosmos db/i.test(task)
  );
  
  const detectedDomain = isFrontendDomain ? 'frontend'
    : isBackendDomain ? 'backend'
    : isTestingDomain ? 'testing'
    : isArchitectureDomain ? 'architecture'
    : isDatabaseDomain ? 'database'
    : results[0]?.orchestrator?.toLowerCase().includes('analisis') ? 'analysis'
    : results[0]?.orchestrator?.toLowerCase().includes('diseño') ? 'architecture'
    : results[0]?.orchestrator?.toLowerCase().includes('desarrollo') ? 'development'
    : results[0]?.orchestrator?.toLowerCase().includes('qa') ? 'testing'
    : results[0]?.orchestrator?.toLowerCase().includes('datos') ? 'data'
    : results[0]?.orchestrator?.toLowerCase().includes('migracion') ? 'migration'
    : results[0]?.orchestrator?.toLowerCase().includes('soporte') ? 'support'
    : 'default';
  
  // Use elevated thresholds for specific domains (e.g., frontend: 95%)
  const activeThresholds = ELEVATED_THRESHOLDS[detectedDomain] || QUALITY_THRESHOLDS;
  
  const req = DOMAIN_REQUIREMENTS[detectedDomain] || DOMAIN_REQUIREMENTS['default'];
  
  // --- COMPLETENESS: keyword match + structural check ---
  const keywordHits = req.filter(s => all.includes(s)).length;
  const keywordScore = keywordHits / req.length;
  // Structural: each phase should have a corresponding result
  const phasesWithResults = results.filter(r => r.result && r.result.agentResults && r.result.agentResults.length > 0).length;
  const structuralScore = phasesWithResults / Math.max(results.length, 1);
  const completeness = keywordScore * 0.6 + structuralScore * 0.4;
  
  // --- CONSISTENCY: check for successful results and no contradictions ---
  const successfulPhases = results.filter(r => r.result?.success !== false).length;
  const totalPhases = Math.max(results.length, 1);
  const noFailedAgents = results.every(r => 
    !r.result?.agentResults || r.result.agentResults.every((ar: any) => ar.status !== 'failed')
  );
  const consistency = (successfulPhases / totalPhases) * (noFailedAgents ? 1.0 : 0.7);
  
  // --- ACCURACY: check for resolved follow-ups and real execution ---
  const hasFailedResults = results.some(r => r.result?.status === 'failed');
  const hasUnresolvedFollowUps = results.some(r => 
    r.result?.agentResults?.some((ar: any) => ar.requiresFollowUp === true)
  );
  const hasRealExecution = results.some(r => 
    r.result?.agentResults?.some((ar: any) => 
      ar.output?.findings?.length > 0 || ar.output?.recommendations?.length > 0 || 
      ar.output?.rawOutput?.length > 100 || ar.output?.executionPrompt?.length > 100
    )
  );
  const accuracy = hasFailedResults ? 0.3 : hasUnresolvedFollowUps ? 0.65 : hasRealExecution ? 0.95 : 0.80;
  
  // --- ACTIONABILITY: check for concrete deliverables and actions ---
  const hasDeliverables = results.some(r => r.result?.agentResults?.length > 0);
  const hasConcreteActions = /implementar|crear|corregir|migrar|configurar|desplegar/i.test(all);
  const hasFindings = results.some(r => 
    r.result?.agentResults?.some((ar: any) => ar.output?.findings?.length > 0)
  );
  const hasRecommendations = results.some(r => 
    r.result?.agentResults?.some((ar: any) => ar.output?.recommendations?.length > 0)
  );
  const actionability = (hasFindings && hasRecommendations) ? 0.95 
    : (hasDeliverables && hasConcreteActions) ? 0.85 
    : hasDeliverables ? 0.70 : 0.45;
  
  // --- DOMAIN-SPECIFIC: bonus criteria (up to 10% each) ---
  let domainBonus = 0;
  if (detectedDomain === 'frontend') {
    const checks = [
      /design.?tokens|css.?variables|custom.?properties/i.test(all),
      /tailwind|tailwindcss|tailwind\.config/i.test(all),
      /react|component|forwardref|usestate/i.test(all),
      /interface.*props|props.*interface|typescript/i.test(all),
      /responsive|breakpoint|mobile.?first|media.?query/i.test(all),
      /aria|wcag|accesibilidad|accessibility|role=/i.test(all),
      /test|jest|vitest|testing.?library|describe\(/i.test(all),
      /dark.?mode|theme|light.*dark/i.test(all),
    ];
    domainBonus = (checks.filter(Boolean).length / checks.length) * 0.10;
  } else if (detectedDomain === 'backend') {
    const checks = [
      /swagger|openapi|api.?contract|endpoint/i.test(all),           // API contract documented
      /error.?handling|try.?catch|exception|status.?code/i.test(all), // Error handling patterns
      /auth|jwt|oauth|bearer|middleware/i.test(all),                  // Auth/middleware
      /pagina|cursor|offset|limit|pagination/i.test(all),             // Pagination
      /valid|schema|dto|input.?validation|zod|joi/i.test(all),        // Input validation
      /log|logger|winston|pino|structured.?log/i.test(all),           // Logging
      /health.?check|readiness|liveness/i.test(all),                  // Health checks
      /rate.?limit|throttl|circuit.?breaker/i.test(all),              // Resilience
    ];
    domainBonus = (checks.filter(Boolean).length / checks.length) * 0.10;
  } else if (detectedDomain === 'testing') {
    const checks = [
      /unit.?test|test.?unitario|describe|it\(|test\(/i.test(all),    // Unit tests present
      /assert|expect|should|toBe|toEqual/i.test(all),                 // Assertions
      /mock|stub|spy|fake|jest\.fn|vi\.fn/i.test(all),                // Mocking patterns
      /arrange|act|assert|given|when|then|aaa/i.test(all),            // AAA/GWT structure
      /coverage|cobertura|\d+%/i.test(all),                           // Coverage metrics
      /api.?test|supertest|rest.?assured|postman/i.test(all),         // API testing
      /e2e|end.?to.?end|playwright|cypress|selenium/i.test(all),      // E2E testing
      /performance|k6|jmeter|load.?test|latenc/i.test(all),           // Performance testing
    ];
    domainBonus = (checks.filter(Boolean).length / checks.length) * 0.10;
  } else if (detectedDomain === 'architecture') {
    const checks = [
      /adr|decision.?record|decisión.?arquitect/i.test(all),          // ADR present
      /c4|context.?diagram|container.?diagram|component.?diagram/i.test(all), // C4 diagrams
      /separación|separation.?of.?concerns|single.?responsibility/i.test(all), // SoC
      /trade.?off|ventajas|desventajas|pros|cons/i.test(all),         // Trade-offs documented
      /pattern|patrón|hexagonal|clean|event.?driven/i.test(all),      // Patterns identified
      /bounded.?context|dominio|aggregate/i.test(all),                // DDD concepts
      /interface|contrato|puerto|adaptador|port/i.test(all),          // Interfaces defined
      /diagrama|diagram|mermaid|plantuml|drawio/i.test(all),          // Diagrams included
    ];
    domainBonus = (checks.filter(Boolean).length / checks.length) * 0.10;
  } else if (detectedDomain === 'database' || detectedDomain === 'data') {
    const checks = [
      /normalización|1nf|2nf|3nf|bcnf|normal.?form/i.test(all),      // Normalization
      /índice|index|b.?tree|covering.?index|gin/i.test(all),          // Indexes defined
      /constraint|foreign.?key|primary.?key|unique|check/i.test(all), // Constraints
      /stored.?procedure|función|function|trigger/i.test(all),        // SP/Functions
      /explain|query.?plan|execution.?plan|tuning/i.test(all),        // Query optimization
      /migración|migration|flyway|liquibase|up.*down/i.test(all),     // Migration with rollback
      /transaction|transacción|commit|rollback|acid/i.test(all),      // Transaction handling
      /partition|shard|replica|scaling/i.test(all),                    // Scaling patterns
    ];
    domainBonus = (checks.filter(Boolean).length / checks.length) * 0.10;
  } else if (detectedDomain === 'security') {
    const checks = [
      /owasp|top.?10|cwe|cve/i.test(all),                             // OWASP/CVE referenced
      /sql.?injection|xss|csrf|ssrf/i.test(all),                      // Vulnerability types
      /autenticación|authentication|oauth|jwt/i.test(all),             // Auth patterns
      /encrypt|cifr|hash|bcrypt|argon/i.test(all),                     // Encryption
      /compliance|gdpr|hipaa|pci.?dss|sox/i.test(all),                 // Compliance
      /remediation|remediación|fix|parche|patch/i.test(all),           // Remediation plan
      /scan|análisis.?estático|sast|dast|pentest/i.test(all),          // Security scanning
      /zero.?trust|least.?privilege|defense.?in.?depth/i.test(all),    // Security principles
    ];
    domainBonus = (checks.filter(Boolean).length / checks.length) * 0.10;
  }
  
  const criteria = { completeness, consistency, accuracy, actionability };
  const baseScore = completeness * 0.30 + consistency * 0.25 + accuracy * 0.25 + actionability * 0.20;
  const overallScore = domainBonus > 0 ? Math.min(baseScore + domainBonus, 1.0) : baseScore;
  const feedback: Record<string, string> = {};
  Object.entries(criteria).forEach(([k, v]) => { 
    const threshold = activeThresholds[k as keyof typeof QUALITY_THRESHOLDS] ?? QUALITY_THRESHOLDS[k as keyof typeof QUALITY_THRESHOLDS];
    if (v < threshold) {
      feedback[k] = `${k} bajo (${(v*100).toFixed(0)}% < ${(threshold*100).toFixed(0)}%). Acciones: ${getRemediationHint(k, detectedDomain)}`;
    }
  });
  return { overallScore, criteria, feedback, domain: detectedDomain, activeThresholds };
}

/**
 * Sugiere acciones correctivas para cada criterio deficiente
 */
function getRemediationHint(criterion: string, domain?: string): string {
  const domainHints: Record<string, Record<string, string>> = {
    'frontend': {
      'completeness': 'Verificar: design tokens extraídos (colores, tipografía, spacing), componentes React generados con TypeScript, tailwind.config.ts, responsive breakpoints, WCAG compliance, tests unitarios.',
      'consistency': 'Verificar consistencia visual: todos los componentes usan design tokens (no valores hardcoded), naming conventions PascalCase para componentes, kebab-case para archivos.',
      'accuracy': 'Validar fidelidad visual vs Figma: colores match ±2 hex, tipografía correcta, spacing consistente, border-radius preciso, shadows aplicados. Ejecutar axe-core para WCAG.',
      'actionability': 'Incluir: código ejecutable de componentes, tailwind.config.ts listo para copiar, tests unitarios por componente, comandos de validación (tsc --noEmit, axe-core).'
    },
    'backend': {
      'completeness': 'Verificar: endpoints documentados con Swagger/OpenAPI, error handling con códigos HTTP correctos, middleware de auth, paginación cursor-based, validation de input con schemas, health check endpoint, logging estructurado.',
      'consistency': 'Verificar: naming conventions RESTful (plural nouns, kebab-case), códigos HTTP consistentes (201 create, 204 delete), formato de error unificado ({code, message, details}), versionado de API.',
      'accuracy': 'Validar: contratos de API cumplen OpenAPI 3.x, DTOs con validación (class-validator/Zod), queries optimizadas (N+1 resueltos), circuit breaker configurado, retry policies definidas.',
      'actionability': 'Incluir: código ejecutable de controladores + servicios + repositorios, scripts de migración DB, Dockerfile, comandos de test (npm test, mvn test), collection Postman/OpenAPI spec.'
    },
    'testing': {
      'completeness': 'Verificar: pirámide de tests presente (>70% unitarios, >20% integración, <10% E2E), cada tipo de test cubierto (unit, API, E2E, performance), test data definido, mocking strategy documentada.',
      'consistency': 'Verificar: estructura AAA (Arrange-Act-Assert) en todos los tests, naming convention consistente (should_action_when_condition), mocks no duplican lógica real, fixtures reutilizables.',
      'accuracy': 'Validar: tests cubren happy path + error paths + edge cases, assertions específicas (no genéricas), mocks verifican interacciones, performance tests con thresholds definidos (P95, P99).',
      'actionability': 'Incluir: código ejecutable de tests, comandos de ejecución (npx vitest, npx playwright test), configuración CI/CD para tests, thresholds de cobertura mínimo 80%.'
    },
    'architecture': {
      'completeness': 'Verificar: ADR incluido para cada decisión, diagramas C4 (context→container→component), separación de capas documentada, trade-offs explícitos, interfaces bien definidas, tecnologías evaluadas.',
      'consistency': 'Verificar: naming conventions de capas consistentes, dependencias unidireccionales (dominio no depende de infraestructura), patrones aplicados uniformemente, nomenclatura de bounded contexts.',
      'accuracy': 'Validar: diagramas reflejan la implementación real, ADRs tienen status y consecuencias, patterns elegidos resuelven los problemas identificados, PoC o spike para decisiones de alto riesgo.',
      'actionability': 'Incluir: diagramas exportables (Mermaid/PlantUML/DrawIO), ADR templates completados, checklist de implementación por capa, scripts de scaffolding de la estructura.'
    },
    'database': {
      'completeness': 'Verificar: esquema normalizado (3NF mínimo), índices en columnas WHERE/JOIN frecuentes, constraints NOT NULL/FK/UNIQUE, stored procedures con TRY-CATCH, queries con EXPLAIN plan, migración con scripts up/down.',
      'consistency': 'Verificar: naming conventions (snake_case tablas/columnas, pk_ / fk_ / ix_ prefijos), tipos de datos consistentes, foreign keys con ON DELETE/UPDATE definidos, comments en objetos complejos.',
      'accuracy': 'Validar: queries probadas con EXPLAIN ANALYZE, índices no redundantes, stored procedures idempotentes, triggers con guard clauses, data types apropiados (no VARCHAR para todo).',
      'actionability': 'Incluir: scripts DDL ejecutables (CREATE TABLE, CREATE INDEX), scripts de migración up/down, stored procedures completas, seed data, scripts de rollback, diagrama ER.'
    },
    'data': {
      'completeness': 'Verificar: esquema documentado, modelo de datos con relaciones, queries de transformación, pipelines de ETL/ELT definidos.',
      'consistency': 'Verificar: naming conventions, tipos de datos consistentes, transformaciones reproducibles.',
      'accuracy': 'Validar: queries probadas con datos reales, transformaciones verificadas, calidad de datos validada.',
      'actionability': 'Incluir: scripts ejecutables, notebooks de análisis, pipeline definitions, data quality checks.'
    },
    'security': {
      'completeness': 'Verificar: OWASP Top 10 cubierto, CVEs identificados con severity, remediación priorizada, compliance frameworks evaluados, threat model documentado.',
      'consistency': 'Verificar: clasificación de severity uniforme (CVSS), remediación con timeline, findings categorizados por OWASP, código de remediación en mismo lenguaje del proyecto.',
      'accuracy': 'Validar: vulnerabilidades confirmadas con PoC, falsos positivos descartados, remediaciones probadas, SAST/DAST ejecutados, dependencies auditadas.',
      'actionability': 'Incluir: código de remediación ejecutable, configuración de herramientas (ESLint security, Snyk, Trivy), pipeline de seguridad CI/CD, checklist de validación post-fix.'
    }
  };
  
  if (domain && domainHints[domain]?.[criterion]) {
    return domainHints[domain][criterion];
  }
  
  const hints: Record<string, string> = {
    'completeness': 'Verificar que todos los dominios del workflow tengan fases ejecutadas con agentResults.',
    'consistency': 'Re-ejecutar agentes fallidos. Verificar que no hay status "failed" en resultados.',
    'accuracy': 'Resolver follow-ups pendientes. Asegurar que agentes produzcan findings/recommendations reales.',
    'actionability': 'Incluir recomendaciones concretas y artefactos accionables en cada fase.'
  };
  return hints[criterion] || 'Revisar resultados y re-ejecutar si necesario.';
}
```

### Identificación de Agentes para Re-Ejecución

```typescript
function identifyAgentsForReExecution(failedCriteria: string[], domain?: string): string[] {
  // Domain-aware agent mapping for targeted re-execution
  const domainAgentMap: Record<string, Record<string, string[]>> = {
    'frontend': {
      'completeness': ['Agent_Desarrollador_Frontend', 'Agent_Arquitecto_Frontend'],
      'consistency': ['Agent_Arquitecto_Frontend'],
      'accuracy': ['Agent_Analisis_Frontend', 'Agent_Desarrollador_Frontend'],
      'actionability': ['Agent_Desarrollador_Frontend']
    },
    'backend': {
      'completeness': ['Agent_Desarrollador_Backend', 'Agent_Analisis_BackEnd'],
      'consistency': ['Agent_Arquitecto_Backend'],
      'accuracy': ['Agent_Analisis_BackEnd', 'Agent_Desarrollador_Backend'],
      'actionability': ['Agent_Desarrollador_Backend']
    },
    'testing': {
      'completeness': ['Agent_QA_TestPlan', 'Agent_QA_Automatizador'],
      'consistency': ['Agent_QA_TestPlan'],
      'accuracy': ['Agent_QA_Backend', 'Agent_QA_Frontend'],
      'actionability': ['Agent_QA_Automatizador']
    },
    'architecture': {
      'completeness': ['Agent_Arquitecto_Aplicaciones', 'Agent_Arquitecto_Backend'],
      'consistency': ['Agent_Arquitecto_Aplicaciones'],
      'accuracy': ['Agent_Arquitecto_Aplicaciones'],
      'actionability': ['Agent_Arquitecto_Aplicaciones']
    },
    'database': {
      'completeness': ['Agent_Desarrollador_BD', 'Agent_Arquitecto_Datos'],
      'consistency': ['Agent_Arquitecto_Datos'],
      'accuracy': ['Agent_Desarrollador_BD'],
      'actionability': ['Agent_Desarrollador_BD']
    },
    'data': {
      'completeness': ['Agent_Arquitecto_Datos', 'Agent_Analista_Datos'],
      'consistency': ['Agent_Arquitecto_Datos'],
      'accuracy': ['Agent_Analista_Datos'],
      'actionability': ['Agent_Desarrollador_BD']
    },
    'security': {
      'completeness': ['Agent_Analisis_Seguridad', 'Agent_Arquitecto_CiberSeguridad'],
      'consistency': ['Agent_Arquitecto_CiberSeguridad'],
      'accuracy': ['Agent_Analisis_Seguridad'],
      'actionability': ['Agent_Resolutor_Vulnerabilidades']
    }
  };
  
  const map = (domain && domainAgentMap[domain]) || {
    'completeness': ['Agent_Analisis_Funcional'], 'consistency': ['Agent_Arquitecto_Aplicaciones'],
    'accuracy': ['Agent_Analisis_BackEnd'], 'actionability': ['Agent_Gestor_Proyectos']
  };
  return [...new Set(failedCriteria.flatMap(c => map[c] || []))];
}
```

### Re-Ejecución con Feedback

```typescript
async function reExecuteWithFeedback(results: PhaseResult[], agents: string[], feedback: Record<string, string>, bundles: LoadedBundle[], skills: ActivatedSkill[]): Promise<PhaseResult[]> {
  for (const agentId of agents) {
    try {
      const newResult = await executeDynamicAgent({
        agentId, agentPath: `.github/agents/specialists/${agentId}.agent.md`,
        bundles, activatedSkills: skills,
        taskContext: `RE-EJECUCIÓN: ${JSON.stringify(feedback)}`,
        phase: { name: 'Refinement', parallel: false } as WorkflowPhase
      });
      for (const phase of results) {
        const idx = phase.result?.agentResults?.findIndex((ar: any) => ar.agentId === agentId);
        if (idx >= 0) phase.result.agentResults[idx] = newResult;
      }
    } catch {}
  }
  return results;
}
