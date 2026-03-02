---
name: skill-activation
description: Activación dinámica de skills por triggers - mapa de triggers, matching y priorización. Usado por Agentic_Mode paso 3.
version: 3.0.0
priority: 2
degreesOfFreedom: 1
category: orchestration
includesReferences: false
triggers:
  - skill trigger
  - activar skill
  - trigger map
  - skill matching
source: nttdata-pe-team-ai/.github-private
---

# 🎯 Skill Activation por Triggers

Mapeo de skills a sus triggers de activación. Cuando el request del usuario o el contexto de la fase contiene un trigger, el skill correspondiente se activa automáticamente. Se ejecuta **per-fase** en el PASO 3, combinando el request original con el contexto de la fase para matching más preciso.

---

## Mapa de Triggers

```typescript
const SKILL_TRIGGER_MAP: Record<string, { triggers: string[]; priority: number }> = {
  // === Security ===
  'security/owasp-top10-validation': { triggers: ['owasp', 'seguridad', 'vulnerabilidad', 'pentest', 'cve', 'exploit'], priority: 1 },
  
  // === Architecture ===
  'architecture/clean-architecture': { triggers: ['clean architecture', 'arquitectura limpia', 'hexagonal', 'capas', 'onion'], priority: 2 },
  'architecture/monolith-analysis': { triggers: ['monolito', 'monolith', 'acoplamiento', 'god class', 'deuda técnica', 'single deployment', 'legacy application'], priority: 1 },
  'architecture/monolith-decomposition': { triggers: ['descomponer monolito', 'strangler', 'bounded context', 'microservicios desde monolito', 'decompose monolith', 'domain driven'], priority: 1 },
  'architecture/hexagonal-architecture': { triggers: ['hexagonal architecture', 'puertos y adaptadores', 'ports and adapters', 'arquitectura hexagonal'], priority: 2 },
  'architecture/event-driven': { triggers: ['event driven architecture', 'eda', 'message driven architecture', 'pub sub architecture', 'async messaging'], priority: 2 },
  'architecture/c4-diagrams': { triggers: ['c4 model', 'diagrama c4', 'c4 diagram', 'context diagram', 'container diagram', 'component diagram'], priority: 2 },
  'architecture/microservices-design': { triggers: ['microservices design', 'diseño microservicios', 'microservice architecture', 'bounded context design', 'ddd microservices'], priority: 2 },
  
  // === Backend ===
  'backend/api-design': { triggers: ['api', 'rest', 'graphql', 'grpc', 'websocket', 'endpoint', 'swagger', 'openapi'], priority: 2 },
  'backend/microservices': { triggers: ['microservicio', 'microservices', 'micro servicio', 'backend microservices'], priority: 2 },
  'backend/nodejs': { triggers: ['nodejs', 'node.js', 'expressjs', 'nestjs', 'koa', 'hapi', 'node backend'], priority: 2 },
  'backend/java-spring': { triggers: ['java spring', 'spring boot', 'spring mvc', 'hibernate', 'jpa', 'maven', 'gradle'], priority: 2 },
  'backend/event-driven': { triggers: ['event sourcing', 'event bus', 'saga pattern', 'choreography', 'event handler', 'event driven backend'], priority: 2 },
  'backend/cqrs-patterns': { triggers: ['cqrs', 'command query separation', 'read model', 'write model', 'event store backend'], priority: 2 },
  'backend/clean-architecture': { triggers: ['clean architecture backend', 'capas backend', 'solid backend', 'layered backend'], priority: 2 },
  'backend/error-handling': { triggers: ['error handling patterns', 'exception handling', 'error boundary', 'error middleware', 'global error handler'], priority: 2 },
  
  // === Testing ===
  'testing/test-strategy': { triggers: ['test', 'pruebas', 'qa', 'cobertura', 'unitarias', 'e2e', 'regression', 'test plan'], priority: 2 },
  'testing/unit-testing': { triggers: ['test unitario', 'unit test', 'unit testing', 'jest config', 'vitest config', 'junit', 'pytest', 'xunit'], priority: 2 },
  'testing/api-testing': { triggers: ['api testing', 'test api', 'supertest', 'rest assured', 'postman collection', 'newman', 'contract testing', 'pact'], priority: 2 },
  'testing/e2e-testing': { triggers: ['e2e testing', 'end to end test', 'playwright test', 'cypress test', 'selenium test', 'puppeteer'], priority: 2 },
  'testing/performance-testing': { triggers: ['performance testing', 'load testing', 'k6 test', 'jmeter', 'gatling', 'artillery', 'stress test'], priority: 2 },
  'testing/mocking-patterns': { triggers: ['mock', 'stub', 'spy', 'fake', 'test double', 'mockito', 'sinon', 'msw'], priority: 2 },
  
  // === Migration ===
  'migration/patterns': { triggers: ['migrar', 'legacy', 'strangler', 'modernizar', 'upgrade', 'portabilidad', 'reescribir'], priority: 1 },
  
  // === RCA / Support ===
  'rca/fishbone-analysis': { triggers: ['rca', 'incidencia', 'postmortem', 'root cause', 'troubleshoot', 'diagnóstico'], priority: 1 },
  
  // === Code Quality ===
  'code-review/clean-code': { triggers: ['code review', 'revisión código', 'calidad código', 'clean code', 'solid', 'refactoring', 'lint'], priority: 2 },
  
  // === Estimation ===
  'estimation/effort-estimation': { triggers: ['estimación', 'story points', 'planning poker', 'esfuerzo', 'sizing', 't-shirt'], priority: 2 },
  
  // === Requirements / User Stories ===
  'requirements/user-stories': { triggers: ['historia de usuario', 'historias de usuario', 'user story', 'user stories', 'HU', 'backlog', 'refinamiento', 'grooming', 'producto', 'PBI', 'épica', 'epic', 'product backlog item', 'sprint backlog'], priority: 2 },
  'requirements/user-stories-generation': { triggers: ['generar historia', 'crear HU', 'escribir historia', 'redactar historia', 'nueva historia', 'generate user story', 'crear historia de usuario'], priority: 2 },
  'requirements/acceptance-criteria-validation': { triggers: ['criterios de aceptación', 'acceptance criteria', 'given when then', 'gherkin', 'DoD', 'DoR', 'definition of done', 'definition of ready'], priority: 2 },
  'requirements/functional-analysis': { triggers: ['análisis funcional', 'requisitos funcionales', 'functional requirements', 'casos de uso', 'use cases', 'especificación funcional'], priority: 2 },
  'requirements/complexity-estimation': { triggers: ['estimar complejidad', 'complexity estimation', 'fibonacci', 'puntos de historia', 'story point estimation'], priority: 2 },
  
  // === Documentation ===
  'documentation/technical-documentation': { triggers: ['documentación', 'readme', 'api docs', 'swagger', 'wiki', 'guía técnica', 'runbook'], priority: 3 },
  
  // === Data ===
  'database/data-migration': { triggers: ['modelo datos', 'esquema', 'normalización', 'diagrama er', 'database design', 'ddl', 'migración datos'], priority: 2 },
  'database/schema-design': { triggers: ['schema design', 'diseño esquema', 'create table', 'tabla nueva', 'modelado relacional', 'constraints db'], priority: 2 },
  'database/stored-procedures': { triggers: ['stored procedure', 'procedimiento almacenado', 'función sql', 'pl/pgsql', 't-sql', 'trigger sql'], priority: 2 },
  'database/nosql-patterns': { triggers: ['nosql', 'mongodb', 'cosmos db patterns', 'dynamodb', 'document database', 'base de datos documental'], priority: 2 },
  'database/index-strategies': { triggers: ['index strategy', 'estrategia índices', 'explain plan', 'query tuning', 'slow query', 'index optimization'], priority: 2 },
  'database/sql-optimization': { triggers: ['sql optimization', 'optimización sql', 'tuning sql', 'query performance', 'explain analyze'], priority: 2 },
  
  // === Cloud / DevOps ===
  'cloud/azure-services': { triggers: ['azure', 'cloud architecture', 'infraestructura cloud', 'app service', 'cosmos db', 'aks'], priority: 2 },
  'devops/ci-cd-patterns': { triggers: ['pipeline', 'cicd', 'github actions', 'deployment', 'docker', 'kubernetes', 'terraform', 'iac'], priority: 2 },
  
  // === Frontend ===
  'frontend/figma-to-code': { triggers: ['figma', 'design to code', 'figma api', 'design tokens', 'diseño a código', 'maqueta', 'mockup', 'ui design', 'extract styles'], priority: 1 },
  'frontend/design-system': { triggers: ['design system', 'sistema de diseño', 'tokens', 'theme', 'variables css', 'tailwind config', 'css variables'], priority: 2 },
  'frontend/component-architecture': { triggers: ['component architecture', 'atomic design', 'composición componentes', 'component tree', 'compound component'], priority: 2 },
  'frontend/react-patterns': { triggers: ['react', 'angular', 'vue', 'frontend', 'componentes ui', 'spa', 'ssr', 'nextjs'], priority: 2 },
  'frontend/angular-patterns': { triggers: ['angular', 'ngrx', 'rxjs patterns', 'angular module', 'angular component', 'angular service'], priority: 2 },
  'frontend/vue-patterns': { triggers: ['vue patterns', 'vuex', 'pinia', 'vue router', 'nuxt', 'composition api'], priority: 2 },
  'frontend/responsive-design': { triggers: ['responsive design', 'media query patterns', 'mobile first', 'breakpoint design', 'flexbox layout', 'grid layout'], priority: 2 },
  'frontend/wcag-validation': { triggers: ['wcag validation', 'accessibility audit', 'a11y testing', 'axe core', 'lighthouse accessibility'], priority: 2 },
  
  // === .NET ===
  'dotnet/dotnet-analysis': { triggers: ['.net', 'c#', 'dotnet', 'asp.net', 'ef core', '.net framework', 'blazor', 'maui'], priority: 2 },
  
  // === COBOL ===
  'cobol/cobol-patterns': { triggers: ['cobol', 'mainframe', 'as400', 'jcl', 'cics', 'db2 legacy'], priority: 1 },
  
  // === Mobile ===
  'mobile/react-native-patterns': { triggers: ['mobile', 'react native', 'flutter', 'ios', 'android', 'app móvil', 'responsive native'], priority: 2 },
  
  // === Accessibility ===
  'accessibility/wcag-guidelines': { triggers: ['accesibilidad', 'wcag', 'a11y', 'lector pantalla', 'aria', 'inclusive design'], priority: 2 },
  
  // === Performance ===
  'performance/application-profiling': { triggers: ['performance', 'rendimiento', 'latencia', 'profiling', 'bottleneck', 'optimización', 'caching'], priority: 2 },
  
  // === Project Management ===
  'project-management/fixed-price-governance': { triggers: ['gestión proyecto', 'gobernanza', 'riesgos proyecto', 'stakeholder', 'cronograma', 'roadmap'], priority: 3 },
  
  // === Python Scripts Skills ===
  'scripts/python-binary-reader': { triggers: ['excel', 'xlsx', 'docx', 'word', 'pptx', 'powerpoint', 'pdf', 'documento', 'archivo binario'], priority: 1 },
  'scripts/python-project-scanner': { triggers: ['proyecto grande', 'escanear', 'estructura proyecto', 'repositorio', 'loc', 'analizar aplicación'], priority: 2 },
  'scripts/large-analysis-chunking': { triggers: ['análisis grande', 'chunking', 'map-reduce', 'supera contexto', 'proyecto extenso'], priority: 1 },
  
  // === Traceability ===
  'orchestration/execution-tracer': { triggers: ['trazabilidad', 'traceability', 'registro ejecución', 'auditoría', 'log ejecución', 'decisiones'], priority: 1 },
  
  // === Context Engineering (SIEMPRE activo en orquestación) ===
  'core/context-engineering': { triggers: ['contexto', 'token budget', 'compress context', 'context window', 'optimizar contexto', 'context engineering', 'wsci'], priority: 1 },
  
  // === Prompting Techniques (activar en análisis complejos) ===
  'core/prompting-techniques': { triggers: ['razonamiento', 'chain of thought', 'few-shot', 'análisis complejo', 'evaluación', 'prompting', 'react', 'reflexion'], priority: 2 }
};
```

---

## Activación por Matching

```typescript
async function activateSkillsByTriggers(
  request: string, 
  bundles: LoadedBundle[], 
  phaseContext?: string
): Promise<ActivatedSkill[]> {
  // Combinar request original con contexto de la fase para matching más preciso
  const searchText = phaseContext 
    ? `${request} ${phaseContext}`.toLowerCase() 
    : request.toLowerCase();
  
  return Object.entries(SKILL_TRIGGER_MAP)
    .map(([id, cfg]) => {
      const matched = cfg.triggers.find(t => searchText.includes(t));
      return matched ? { id, path: `.github/skills/${id}/SKILL.md`, matchedTrigger: matched, priority: cfg.priority, source: phaseContext ? 'phase' : 'global' } : null;
    })
    .filter(Boolean)
    .sort((a, b) => a!.priority - b!.priority) as ActivatedSkill[];
}
```

---

## Referencia

- Consumido por: `Agentic_Mode.agent.md` PASO 3 (per-fase)
- `phaseContext`: `phase.success_criteria || phase.name` de cada fase del workflow
- Skills en: `.github/skills/`
