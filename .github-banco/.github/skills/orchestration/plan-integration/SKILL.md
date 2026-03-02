---
name: plan-integration
description: Integración del agente Plan de GitHub en el flujo de planificación del Agentic_Mode
version: 1.0.0
priority: 1
degreesOfFreedom: 1
category: orchestration
includesReferences: false
triggers:
  - planificación
  - workflow
  - plan agent
  - generar plan
source: nttdata-pe-team-ai/.github-private
---

# 🗺️ Skill: Integración del Agente Plan

```yaml
id: plan-integration
version: 1.0.0
category: orchestration
triggers:
  - planificar tarea
  - generar workflow
  - crear plan de ejecución
  - runSubagent Plan
```

---

## 📋 Descripción

Define el contrato de integración entre `Agentic_Mode` y el agente real `Plan` de GitHub para la fase de planificación. El agente `Plan` es el único agente real de planificación disponible y **DEBE** usarse siempre en el PASO 2 (Planificar) del flujo agéntico.

---

## ⚠️ Regla Obligatoria

```typescript
// PASO 2: SIEMPRE usar el agente Plan real
const planResult = await runSubagent({
  agentName: 'Plan',
  description: 'Planificar workflow',
  prompt: buildPlanPrompt(analysis, userRequest, config)
});
```

**NO usar alternativas inline** para planificación de tareas complejas.

---

## 🔄 Flujo de Integración

```mermaid
sequenceDiagram
    participant A as Agentic_Mode
    participant P as Plan (Real Agent)
    participant W as Workflow Parser
    participant O as Orquestadores

    A->>A: paso1_Analizar()
    A->>P: runSubagent('Plan', buildPlanPrompt())
    P->>P: Investigar y planificar
    P-->>A: Plan detallado (markdown)
    A->>W: parsePlanResponse()
    W-->>A: Workflow estructurado
    A->>O: paso3_Ejecutar(workflow)
```

---

## 📤 Contrato de Prompt

### Estructura del Prompt para Plan

```typescript
function buildPlanPrompt(
  analysis: TaskAnalysis,
  userRequest: string,
  config: AgenticConfig
): string {
  return `
## 🎯 Objetivo
Generar un plan de ejecución detallado para la siguiente tarea.

## 📋 Tarea del Usuario
${userRequest}

## 📊 Análisis Previo
- **Dominios detectados**: ${analysis.domains.join(', ')}
- **Complejidad**: ${analysis.complexity}
- **Estrategia sugerida**: ${analysis.strategy}
- **Riesgos identificados**: ${analysis.risks.join(', ')}

## 🏗️ Orquestadores Disponibles
${Object.entries(ORCHESTRATOR_DISPATCH).map(([domain, config]) => 
  `- **${domain}**: ${config.id} → [${config.agents.join(', ')}]`
).join('\n')}

## 📦 Bundles Disponibles por Dominio
${Object.entries(DOMAIN_BUNDLE_MAP).map(([domain, bundles]) =>
  `- **${domain}**: ${bundles.join(', ')}`
).join('\n')}

## ✅ Criterios de Calidad
- Completeness: ≥80%
- Consistency: ≥85%
- Accuracy: ≥80%
- Actionability: ≥75%

## 📝 Formato de Respuesta Requerido

Responde con un plan estructurado en el siguiente formato:

### WORKFLOW_START
- **strategy**: [single_agent|multi_agent_parallel|orchestrated]
- **estimated_phases**: [número]

### PHASES
#### Phase 1: [Nombre]
- **domain**: [dominio]
- **orchestrator**: [Orchestrator_X]
- **agents**: [Agent_A, Agent_B]
- **parallel**: [true|false]
- **depends_on**: [phase_ids]
- **success_criteria**: [descripción]
- **estimated_duration**: [minutos]

#### Phase 2: [Nombre]
...

### WORKFLOW_END

## 🚫 Restricciones
- Usar SOLO orquestadores y agentes listados arriba
- Cada fase debe tener al menos un agente
- Las dependencias deben ser válidas (no ciclos)
- Máximo 5 fases para tareas simples, 10 para complejas
`;
}
```

---

## 📥 Contrato de Respuesta

### Parser de Respuesta del Plan

```typescript
interface PlanPhase {
  id: number;
  name: string;
  domain: string;
  orchestrator: string;
  agents: string[];
  parallel: boolean;
  depends_on: number[];
  success_criteria: string;
  estimated_duration: number;
}

interface ParsedWorkflow {
  strategy: 'single_agent' | 'multi_agent_parallel' | 'orchestrated';
  phases: PlanPhase[];
  estimated_total_duration: number;
}

function parsePlanResponse(planResult: string, analysis: TaskAnalysis): Workflow {
  try {
    const workflowMatch = planResult.match(/### WORKFLOW_START([\s\S]*?)### WORKFLOW_END/);
    
    if (!workflowMatch) {
      console.warn('Plan response no contiene formato estructurado, usando fallback');
      return generateFallbackWorkflow(analysis);
    }
    
    const content = workflowMatch[1];
    
    // Extraer estrategia
    const strategyMatch = content.match(/\*\*strategy\*\*:\s*(\w+)/);
    const strategy = strategyMatch?.[1] as Workflow['strategy'] || analysis.strategy;
    
    // Extraer fases
    const phaseMatches = content.matchAll(/#### Phase (\d+): (.+?)\n([\s\S]*?)(?=#### Phase|\n###|$)/g);
    const phases: WorkflowPhase[] = [];
    
    for (const match of phaseMatches) {
      const phaseId = parseInt(match[1]);
      const phaseName = match[2].trim();
      const phaseContent = match[3];
      
      const domain = extractField(phaseContent, 'domain') || 'general';
      const orchestrator = extractField(phaseContent, 'orchestrator') || selectOrchestrator(domain).id;
      const agentsRaw = extractField(phaseContent, 'agents') || '';
      const agents = agentsRaw.split(',').map(a => a.trim().replace(/[\[\]]/g, '')).filter(Boolean);
      const parallel = extractField(phaseContent, 'parallel')?.toLowerCase() === 'true';
      const dependsOnRaw = extractField(phaseContent, 'depends_on') || '';
      const depends_on = dependsOnRaw.split(',').map(d => parseInt(d.trim().replace(/[\[\]]/g, ''))).filter(n => !isNaN(n));
      const success_criteria = extractField(phaseContent, 'success_criteria') || phaseName;
      
      phases.push({
        id: phaseId,
        name: phaseName,
        domain,
        orchestrator,
        agents: agents.length > 0 ? agents : selectOrchestrator(domain).agents,
        parallel,
        depends_on,
        success_criteria
      });
    }
    
    // Validar que hay fases
    if (phases.length === 0) {
      return generateFallbackWorkflow(analysis);
    }
    
    return {
      id: `wf-plan-${Date.now()}`,
      strategy,
      phases,
      created_at: new Date().toISOString(),
      source: 'plan_agent'
    };
    
  } catch (error) {
    console.error('Error parsing Plan response:', error);
    return generateFallbackWorkflow(analysis);
  }
}

function extractField(content: string, field: string): string | null {
  const regex = new RegExp(`\\*\\*${field}\\*\\*:\\s*(.+?)(?:\\n|$)`, 'i');
  const match = content.match(regex);
  return match?.[1]?.trim() || null;
}

function generateFallbackWorkflow(analysis: TaskAnalysis): Workflow {
  const phases: WorkflowPhase[] = analysis.domains.map((domain, i) => ({
    id: i + 1,
    name: `Fase ${domain.charAt(0).toUpperCase() + domain.slice(1)}`,
    domain,
    orchestrator: selectOrchestrator(domain).id,
    agents: selectOrchestrator(domain).agents,
    parallel: analysis.strategy === 'multi_agent_parallel',
    depends_on: i > 0 ? [i] : [],
    success_criteria: `Completar análisis de ${domain}`
  }));
  
  return {
    id: `wf-fallback-${Date.now()}`,
    strategy: analysis.strategy,
    phases,
    created_at: new Date().toISOString(),
    source: 'fallback'
  };
}
```

---

## ⚡ Fallback Behavior

Si el agente `Plan` falla (timeout, error, respuesta no parseable):

1. **Log del error** para diagnóstico
2. **Generar workflow fallback** basado en análisis inicial
3. **Continuar ejecución** sin bloquear el flujo
4. **Registrar en memoria** para mejora futura

```typescript
async function paso2_Planificar_Safe(
  analysis: TaskAnalysis,
  config: AgenticConfig,
  userRequest: string
): Promise<Workflow> {
  try {
    const planResult = await Promise.race([
      runSubagent({
        agentName: 'Plan',
        description: `Planificar: ${analysis.domains.join(', ')}`,
        prompt: buildPlanPrompt(analysis, userRequest, config)
      }),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Plan timeout')), 60000)
      )
    ]);
    
    return parsePlanResponse(planResult as string, analysis);
    
  } catch (error) {
    console.warn('Plan agent failed, using fallback:', error);
    return generateFallbackWorkflow(analysis);
  }
}
```

---

## 📊 Métricas de Éxito

| Métrica | Objetivo | Medición |
|---------|----------|----------|
| **Tasa de éxito Plan** | ≥95% | Planes parseables / invocaciones |
| **Calidad de workflow** | ≥80% | Quality score en PASO 4 |
| **Latencia Plan** | <30s | Tiempo de respuesta |
| **Fallbacks** | <5% | Usos de generateFallbackWorkflow |

---

## 🔗 Dependencias

- **Skill requerido**: `core/subagent-delegation`
- **Agente real**: `Plan` (GitHub built-in)
- **Config**: `.github/config/orchestration-rules.yml`

---

## 📚 Referencias

| Recurso | Uso |
|---------|-----|
| [agents/Agentic_Mode.agent.md](../../../agents/Agentic_Mode.agent.md) | Meta-orquestador que invoca Plan |
| [orchestration/dynamic-workflow](../dynamic-workflow/SKILL.md) | Ejecución del workflow generado |
| `.github/config/orchestration-rules.yml` | Configuración de planificación |
