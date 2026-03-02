---
name: dispatch-table
description: Tabla de despacho de orquestadores - mapeo dominio→orquestador→bundles, aliases y función selectOrchestrator(). Single source of truth para asignación de orquestadores y bundles de especialidad. Usado por Agentic_Mode paso 3.
version: 3.0.0
priority: 1
degreesOfFreedom: 1
category: orchestration
includesReferences: false
triggers:
  - orquestador
  - dispatch
  - seleccionar orquestador
  - dominio
source: nttdata-pe-team-ai/.github-private
---

# 🎯 Dispatch Table de Orquestadores

Mapeo completo dominio → orquestador → agentes especialistas → bundles de especialidad. Cargado por `Agentic_Mode` en PASO 3.

> **Nota**: Los bundles de especialidad se cargan **per-fase** junto al orquestador. `core-foundation` se carga una sola vez al inicio (upfront) y NO aparece aquí.

---

## Dispatch Table

```typescript
const ORCHESTRATOR_DISPATCH: Record<string, {
  id: string;
  path: string;
  agents: string[];
  bundles: string[];       // Bundles de especialidad (sin core-foundation)
  techniques: string[];    // Técnicas de prompting recomendadas para el dominio
  consolidation: string;
}> = {
  // OPTIMIZACIÓN: Los bundles listados aquí son SOLO los específicos del dominio.
  // Bundles transversales (backend-complete, frontend-complete, etc.) se cargan
  // per-agent vía resolveAgentBundles() leyendo la sección ## 📋 Skills de cada agente.
  // Esto evita carga redundante: backend-complete ya no se carga 6 veces.
  'analysis': {
    id: 'Orchestrator_Analisis',
    path: '.github/agents/orchestrators/Orchestrator_Analisis.agent.md',
    agents: ['Agent_Analisis_Funcional', 'Agent_Analisis_BackEnd', 'Agent_Analisis_Frontend', 'Agent_Analisis_Seguridad', 'Agent_Analisis_Monolito', 'Agent_Analisis_NET', 'Agent_Assessment_Aplicaciones'],
    bundles: ['bundles/analysis-core'],
    techniques: ['CoT', 'ToT', 'GoT', 'RAG', 'Self-Consistency'],
    consolidation: 'unified_report'
  },
  'architecture': {
    id: 'Orchestrator_Diseño',
    path: '.github/agents/orchestrators/Orchestrator_Diseño.agent.md',
    agents: ['Agent_Arquitecto_Aplicaciones', 'Agent_Arquitecto_Backend', 'Agent_Arquitecto_Frontend'],
    bundles: ['bundles/architecture-design'],
    techniques: ['Prompt Chaining', 'CoT', 'Self-Consistency', 'GoT'],
    consolidation: 'architecture_artifacts'
  },
  'development': {
    id: 'Orchestrator_Desarrollo',
    path: '.github/agents/orchestrators/Orchestrator_Desarrollo.agent.md',
    agents: ['Agent_Desarrollador_Backend', 'Agent_Desarrollador_Frontend', 'Agent_CodeReview', 'Agent_Desarrollador_Mobile', 'Agent_Desarrollador_NET', 'Agent_DevOps'],
    bundles: ['bundles/development-core'],
    techniques: ['PAL', 'ReAct', 'ToT', 'GoT', 'Reflexion'],
    consolidation: 'code_artifacts'
  },
  'testing': {
    id: 'Orchestrator_QA',
    path: '.github/agents/orchestrators/Orchestrator_QA.agent.md',
    agents: ['Agent_QA_TestPlan', 'Agent_QA_Backend', 'Agent_QA_Frontend', 'Agent_QA_Funcional', 'Agent_QA_Automatizador'],
    bundles: ['bundles/qa-testing', 'bundles/testing-complete'],
    techniques: ['CoT', 'Self-Consistency', 'PAL', 'ToT'],
    consolidation: 'test_suite'
  },
  'migration': {
    id: 'Orchestrator_Migracion',
    path: '.github/agents/orchestrators/Orchestrator_Migracion.agent.md',
    agents: ['Agent_Migracion_Backend', 'Agent_Migracion_Frontend', 'Agent_Migracion_Cobol', 'Agent_Migracion_NET', 'Agent_Resolutor_Deuda_Tecnica'],
    bundles: ['bundles/migration-standard', 'bundles/migration-core'],
    techniques: ['GoT', 'RAG', 'Self-Consistency', 'ToT', 'CoT'],
    consolidation: 'migration_artifacts'
  },
  'data': {
    id: 'Orchestrator_Datos',
    path: '.github/agents/orchestrators/Orchestrator_Datos.agent.md',
    agents: ['Agent_Arquitecto_Datos', 'Agent_Desarrollador_BD', 'Agent_Analista_Datos'],
    bundles: ['bundles/data-analytics', 'bundles/database-development'],
    techniques: ['CoT', 'GoT', 'RAG', 'Self-Consistency', 'PAL'],
    consolidation: 'data_artifacts'
  },
  // DISEÑO INTENCIONAL: security y project-management reusan Orchestrator_Analisis
  // pero con agentes especializados diferentes para cada dominio.
  // security → agentes de seguridad; project-management → Agent_Gestor_Proyectos.
  'security': {
    id: 'Orchestrator_Analisis',
    path: '.github/agents/orchestrators/Orchestrator_Analisis.agent.md',
    agents: ['Agent_Analisis_Seguridad', 'Agent_Arquitecto_CiberSeguridad', 'Agent_Resolutor_Vulnerabilidades'],
    bundles: ['bundles/backend-security', 'bundles/security-complete'],
    techniques: ['CoT', 'ReAct', 'GoT', 'Self-Consistency', 'RAG'],
    consolidation: 'security_report'
  },
  'support': {
    id: 'Orchestrator_Soporte',
    path: '.github/agents/orchestrators/Orchestrator_Soporte.agent.md',
    agents: ['Agent_Resolutor_Deuda_Tecnica', 'Agent_Resolutor_Vulnerabilidades', 'Agent_Analisis_RCA'],
    bundles: ['bundles/development-core'],
    techniques: ['CoT', 'GoT', 'ReAct', 'Reflexion', 'PAL', 'Self-Consistency'],
    consolidation: 'resolution_report'
  },
  // DISEÑO INTENCIONAL: project-management reusa Orchestrator_Analisis
  // con Agent_Gestor_Proyectos como único agente especializado del dominio.
  'project-management': {
    id: 'Orchestrator_Analisis',
    path: '.github/agents/orchestrators/Orchestrator_Analisis.agent.md',
    agents: ['Agent_Gestor_Proyectos'],
    bundles: ['bundles/project-management'],
    techniques: ['CoT', 'Prompt Chaining', 'RAG', 'Self-Consistency'],
    consolidation: 'project_artifacts'
  }
};
```

---

## Aliases de Dominio

```typescript
const DOMAIN_ALIASES: Record<string, string> = {
  // Analysis
  'analysis': 'analysis', 'analisis': 'analysis', 'requirements': 'analysis', 'requisitos': 'analysis', 'analisis funcional': 'analysis',
  // Architecture
  'architecture': 'architecture', 'design': 'architecture', 'diseño': 'architecture', 'arquitectura': 'architecture', 'hexagonal': 'architecture', 'c4': 'architecture', 'adr': 'architecture',
  // Development (Backend + Frontend + DevOps)
  'development': 'development', 'desarrollo': 'development', 'coding': 'development', 'backend': 'development', 'frontend': 'development', 'figma': 'development', 'design-to-code': 'development', 'maqueta': 'development', 'ui': 'development',
  'microservicio': 'development', 'microservicios': 'development', 'api rest': 'development', 'api': 'development', 'soa': 'development', 'endpoint': 'development',
  'deployment': 'development', 'deploy': 'development', 'devops': 'development', 'infra': 'development', 'infrastructure': 'development', 'ci': 'development', 'cd': 'development', 'despliegue': 'development',
  // Testing
  'testing': 'testing', 'qa': 'testing', 'quality': 'testing', 'pruebas': 'testing', 'test unitario': 'testing', 'test api': 'testing', 'test e2e': 'testing', 'performance test': 'testing',
  // Migration
  'migration': 'migration', 'migracion': 'migration', 'modernization': 'migration', 'modernización': 'migration',
  // Data / Database
  'data': 'data', 'datos': 'data', 'database': 'data', 'base de datos': 'data', 'sql': 'data', 'stored procedure': 'data', 'nosql': 'data', 'esquema db': 'data',
  // Security
  'security': 'security', 'seguridad': 'security', 'owasp': 'security', 'vulnerabilidad': 'security',
  // Support
  'support': 'support', 'soporte': 'support', 'debt': 'support', 'deuda': 'support',
  'monitoring': 'support', 'monitoreo': 'support', 'operaciones': 'support',
  'maintenance': 'support', 'mantenimiento': 'support',
  'incidents': 'support', 'incidencias': 'support', 'incidencia': 'support',
  // Project Management
  'project-management': 'project-management', 'pm': 'project-management', 'gestion': 'project-management', 'proyectos': 'project-management'
};
```

---

## Selector de Orquestador

```typescript
function selectOrchestrator(domain: string): typeof ORCHESTRATOR_DISPATCH[string] {
  const normalized = domain?.toLowerCase().replace(/[^a-z]/g, '') || 'analysis';
  const mapped = DOMAIN_ALIASES[normalized] || 'analysis';
  return ORCHESTRATOR_DISPATCH[mapped] || ORCHESTRATOR_DISPATCH['analysis'];
}
```

---

## Referencia

- Consumido por: [Agentic_Mode.agent.md](../../../agents/Agentic_Mode.agent.md) PASO 3
- Dependencia: Orquestadores en `.github/agents/orchestrators/`
