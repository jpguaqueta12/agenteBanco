---
name: dynamic-execution
description: Ejecución dinámica de agentes - delegación a especialistas, token budgeting, compresión de contexto, lectura de binarios, chunking pipeline. Usado por Agentic_Mode paso 3.
version: 3.0.0
priority: 1
degreesOfFreedom: 2
category: orchestration
includesReferences: false
triggers:
  - ejecutar agente
  - delegación dinámica
  - token budget
  - chunking pipeline
  - lectura binarios
source: nttdata-pe-team-ai/.github-private
---

# ⚡ Dynamic Execution - Ejecución Dinámica

> **Técnica PAL aplicada**: Genera scripts de orquestación ejecutables → ejecuta con `run_in_terminal` → procesa resultados para delegación inteligente.


Motor de ejecución del PASO 3 del `Agentic_Mode`: delegación a especialistas, ejecución inline de agentes, token budgeting dinámico, compresión de contexto, lectura de archivos binarios (MarkItDown + Python fallback), y pipeline de chunking para proyectos >500K tokens.

---

## Smart Delegate

> **CRÍTICO**: `runSubagent` solo funciona con agentes REALES registrados en Copilot: `Plan`, `AIAgentExpert`, `Agentic_Mode`.
> Todos los demás agentes (`.agent.md` en `.github/agents/`) se ejecutan INLINE via `read_file`.
> Usar **siempre** `smartDelegate` en vez de `runSubagent` directo para garantizar la ejecución correcta.

```typescript
const REAL_COPILOT_AGENTS = new Set(['Plan', 'AIAgentExpert', 'Agentic_Mode']);

async function smartDelegate(agentName: string, description: string, prompt: string): Promise<any> {
  // Real Copilot agents → runSubagent
  if (REAL_COPILOT_AGENTS.has(agentName)) {
    return runSubagent({ agentName, description, prompt });
  }
  
  // Non-real agents (.agent.md files) → read_file + inline execution
  const SUBDIRS = ['specialists', 'orchestrators', 'meta'];
  let agentInstructions = '';
  for (const subdir of SUBDIRS) {
    try { agentInstructions = await read_file(`.github/agents/${subdir}/${agentName}.agent.md`); break; } catch { continue; }
  }
  if (!agentInstructions) return { status: 'failed', agentId: agentName, error: 'Agent .md not found' };
  
  // Load agent's referenced skills (from ## 📋 Skills yaml block)
  const skillsSection = agentInstructions.match(/## 📋 Skills[\s\S]*?```yaml\s*\n([\s\S]*?)```/);
  const skillRefs = skillsSection?.[1]?.split('\n')
    .map(line => line.match(/^\s*-\s+\.github\/skills\/((?:bundles\/)?[\w/-]+)/)?.[1])
    .filter(Boolean) || [];
  const loadedSkills: string[] = [];
  for (const ref of skillRefs.slice(0, 3)) {
    try { const content = await read_file(`.github/skills/${ref}/SKILL.md`); loadedSkills.push(`### ${ref}\n${content}`); } catch {}
  }
  
  // INLINE EXECUTION: Follow agent instructions to complete the task
  return {
    mode: 'inline',
    agentId: agentName,
    agentInstructions,
    skillsLoaded: loadedSkills.length,
    skillContent: loadedSkills.join('\n\n---\n\n'),
    task: prompt
  };
}
```

---

## Delegación a Especialistas

```typescript
async function delegateToSpecialists(params: {
  phase: WorkflowPhase; agents: string[]; bundles: LoadedBundle[]; skills: ActivatedSkill[];
  orchestratorInstructions: string; config: AgenticConfig; additionalContext?: string;
}): Promise<{ success: boolean; agentResults: DynamicAgentResult[]; mode: string }> {
  const { phase, agents, bundles, skills } = params;
  
  // Resolver bundles por agente: fase + declarados en el .agent.md de cada especialista
  const contexts: DynamicAgentContext[] = await Promise.all(agents.map(async (agentId) => {
    const agentBundles = await resolveAgentBundles(agentId, bundles);
    return {
      agentId,
      agentPath: `.github/agents/specialists/${agentId}.agent.md`,
      coreBundles: agentBundles.filter(b => b.type === 'core'),
      specialtyBundles: agentBundles.filter(b => b.type === 'specialty' || b.type === 'agent'),
      bundles: agentBundles, activatedSkills: skills,
      taskContext: phase.success_criteria || phase.name, phase
    };
  }));
  
  const execute = (ctx: DynamicAgentContext) => executeDynamicAgent(ctx);
  
  const agentResults = phase.parallel
    ? (await Promise.allSettled(contexts.map(execute)))
        .filter((r): r is PromiseFulfilledResult<DynamicAgentResult> => r.status === 'fulfilled')
        .map(r => r.value)
    : await contexts.reduce(async (acc, ctx) => [...await acc, await execute(ctx)], Promise.resolve([] as DynamicAgentResult[]));
  
  return { success: agentResults.every(r => r.status !== 'failed'), agentResults, mode: phase.parallel ? 'parallel' : 'sequential' };
}
```

---

## Ejecución de Agente Dinámico

```typescript
async function executeDynamicAgent(context: DynamicAgentContext): Promise<DynamicAgentResult> {
  const start = Date.now();
  let agentInstructions = '';
  
  try { agentInstructions = await read_file(context.agentPath); } catch {}
  
  // Token budgeting dinámico
  const instructionBudget = calculateInstructionBudget(context);
  const compressedInstructions = await compressContext(agentInstructions, instructionBudget);
  
  const coreNames = (context.coreBundles || []).map(b => b.name).join(', ') || 'core-essential';
  const specialtyNames = (context.specialtyBundles || []).map(b => b.name).join(', ') || 'ninguno';
  
  // Load activated skills content (max configurable, default 3)
  const maxSkills = context.config?.resource_limits?.skill_caps?.max_skills_per_agent || 3;
  const loadedSkillContent: string[] = [];
  for (const skill of context.activatedSkills.slice(0, maxSkills)) {
    try { const content = await read_file(skill.path); loadedSkillContent.push(`### Skill: ${skill.id}\n${content}`); } catch {}
  }
  const skillsSummary = loadedSkillContent.join('\n\n---\n\n');
  
  // Build enriched context for agent execution
  const enrichedContext = [
    `## Agente: ${context.agentId}`,
    `## 📦 Core Bundles: ${coreNames} | Specialty: ${specialtyNames}`,
    `## 🎯 Skills (${loadedSkillContent.length}):\n${skillsSummary || 'Ninguno'}`,
    `## 📋 Instrucciones:\n${compressedInstructions}`,
    `## 🎯 Tarea:\n${context.taskContext}`
  ].join('\n\n');
  
  let output: any;
  let status: 'completed' | 'partial' | 'failed' = 'completed';
  
  // Decide execution mode: Research/complex → Plan delegation, simple → inline
  const needsDelegation = /investigar|buscar|explorar|research|completo|integral|full|architecture|monolito/i.test(context.taskContext)
    || context.activatedSkills.length > 2;
  
  try {
    if (needsDelegation) {
      const planResult = await smartDelegate('Plan', `${context.phase.name}: ${context.agentId}`, enrichedContext);
      output = {
        executed: true, mode: 'delegated', agentId: context.agentId, phase: context.phase.name,
        findings: extractSection(planResult, 'findings|hallazgos|análisis'),
        recommendations: extractSection(planResult, 'recommendations|recomendaciones|acciones'),
        artifacts: extractSection(planResult, 'artifacts|artefactos|entregables'),
        rawOutput: typeof planResult === 'string' ? planResult.substring(0, 5000) : JSON.stringify(planResult).substring(0, 5000),
        skillsApplied: context.activatedSkills.map(s => s.id),
        successCriteria: context.phase.success_criteria || 'default'
      };
    } else {
      // INLINE: structured context for LLM to follow as the agent
      output = {
        executed: true, mode: 'inline', agentId: context.agentId, phase: context.phase.name,
        executionPrompt: enrichedContext,
        skillsLoaded: loadedSkillContent.length, coreBundles: coreNames, specialtyBundles: specialtyNames,
        skillsApplied: context.activatedSkills.map(s => s.id),
        task: context.taskContext, successCriteria: context.phase.success_criteria || 'default'
      };
    }
  } catch {
    status = 'partial';
    output = { executed: true, mode: 'inline-fallback', agentId: context.agentId, phase: context.phase.name, note: 'Delegation failed — executing with available context' };
  }
  
  return {
    agentId: context.agentId, status, output,
    bundlesUsed: context.bundles.map(b => b.name),
    skillsApplied: context.activatedSkills.map(s => s.id),
    executionTime: Date.now() - start,
    requiresFollowUp: status === 'partial'
  };
}
```

---

## Helper: Extract Structured Sections

```typescript
/**
 * Extrae secciones estructuradas del output de un agente.
 * Busca headers markdown que coincidan con el patrón y retorna el contenido.
 */
function extractSection(output: any, pattern: string): string[] {
  const text = typeof output === 'string' ? output : JSON.stringify(output);
  const regex = new RegExp(`##?#?\\s*(?:${pattern})[\\s\\S]*?\\n([\\s\\S]*?)(?=\\n##|$)`, 'gi');
  const matches: string[] = [];
  let match;
  while ((match = regex.exec(text)) !== null) {
    const items = match[1].split('\n')
      .map(line => line.replace(/^\s*[-*]\s*/, '').trim())
      .filter(line => line.length > 10);
    matches.push(...items);
  }
  return matches.length > 0 ? matches : [];
}
```

---

## Token Budget Dinámico

Reserva 30% del contexto para instrucciones y 70% para contenido de análisis. Se ajusta según la cantidad de skills y bundles activos. **Usa token counting real para estimaciones precisas**.

```typescript
/**
 * Estima tokens usando el método de Anthropic/OpenAI (UTF-8 aware)
 * - ASCII/English: ~4 chars/token
 * - Spanish/Latin: ~3.5 chars/token  
 * - Code: ~3 chars/token
 * - CJK characters: ~1.5 chars/token
 */
function estimateTokenCount(text: string): number {
  if (!text) return 0;
  
  // Detectar tipo de contenido predominante
  const codeBlockMatch = text.match(/```[\s\S]*?```/g);
  const hasSignificantCode = codeBlockMatch && codeBlockMatch.join('').length > text.length * 0.3;
  
  // Detectar caracteres CJK (Chinese, Japanese, Korean)
  const cjkPattern = /[\u4E00-\u9FFF\u3040-\u309F\u30A0-\u30FF]/g;
  const cjkMatches = text.match(cjkPattern);
  const hasCJK = cjkMatches && cjkMatches.length > text.length * 0.2;
  
  // Elegir ratio según contenido
  let charsPerToken: number;
  if (hasCJK) {
    charsPerToken = 1.5;
  } else if (hasSignificantCode) {
    charsPerToken = 3.0;
  } else {
    // Detectar idioma por caracteres latinos con acentos
    const latinAccents = /[áéíóúñü]/gi;
    charsPerToken = latinAccents.test(text) ? 3.5 : 4.0;
  }
  
  return Math.ceil(text.length / charsPerToken);
}

function calculateInstructionBudget(context: DynamicAgentContext): number {
  // Read from orchestration-rules.yml → resource_limits.token_budget
  const config = context.config?.resource_limits?.token_budget || {};
  const CONTEXT_WINDOW = config.context_window || 200000;
  const INSTRUCTION_RATIO = config.instruction_ratio || 0.30;
  const MAX_SAFE_INSTRUCTION_BUDGET = config.max_instruction_budget || 12000;
  
  // Calcular tokens reales de skills y bundles activos
  let currentInstructionTokens = 0;
  
  // Sumar tokens de skills activos
  for (const skill of context.activatedSkills) {
    if (skill.content) {
      currentInstructionTokens += estimateTokenCount(skill.content);
    }
  }
  
  // Sumar tokens de bundles
  for (const bundle of context.bundles) {
    if (bundle.content) {
      currentInstructionTokens += estimateTokenCount(bundle.content);
    }
  }
  
  // Calcular presupuesto disponible
  const maxInstructionBudget = Math.floor(CONTEXT_WINDOW * INSTRUCTION_RATIO);
  const remainingBudget = maxInstructionBudget - currentInstructionTokens;
  
  // Retornar presupuesto disponible, con límites de seguridad
  return Math.max(
    1000, // Mínimo 1K tokens para instrucciones básicas
    Math.min(remainingBudget, MAX_SAFE_INSTRUCTION_BUDGET)
  );
}
```

---

## Compresión Inteligente de Contexto

Preserva estructura (headers, listas, tablas, blockquotes, code fences) y trunca el cuerpo.

```typescript
async function compressContext(content: string, maxTokens: number): Promise<string> {
  const estimatedTokens = content.length / 3;
  if (estimatedTokens <= maxTokens) return content;
  
  const lines = content.split('\n');
  const importantLines = lines.filter(l => 
    /^#{1,4}\s/.test(l) ||    // Headers
    /^\s*[-*]\s/.test(l) ||   // Lista items
    /^\|/.test(l) ||          // Tabla rows
    /^>/.test(l) ||           // Blockquotes
    /```/.test(l)             // Code fences
  );
  
  const structureText = importantLines.join('\n');
  const remainingBudget = maxTokens - (structureText.length / 3);
  
  if (remainingBudget > 500) {
    const bodyText = lines.filter(l => !importantLines.includes(l)).join('\n');
    const cutPoint = Math.floor(remainingBudget * 3 * 0.9);
    return structureText + '\n\n' + bodyText.substring(0, cutPoint) + '\n\n[...contenido comprimido...]';
  }
  
  return structureText + '\n\n[...contenido comprimido, budget: ' + maxTokens + ' tokens...]';
}
```

---

## Lectura de Archivos Binarios

Complementa MarkItDown: usa Python como fallback o para control granular.

```typescript
async function readBinaryFile(filePath: string, options?: { maxRows?: number; maxPages?: number; maxTokens?: number; sheet?: string }): Promise<string> {
  // Intentar MarkItDown primero (si disponible)
  try {
    const result = await mcp_microsoft_mar_convert_to_markdown({ uri: filePath });
    if (result && result.length > 100) return result;
  } catch {}
  
  // Fallback a Python script: read_binary_file.py
  const args = [`--file "${filePath}"`];
  if (options?.maxRows) args.push(`--max-rows ${options.maxRows}`);
  if (options?.maxPages) args.push(`--max-pages ${options.maxPages}`);
  if (options?.maxTokens) args.push(`--max-tokens ${options.maxTokens}`);
  if (options?.sheet) args.push(`--sheet "${options.sheet}"`);
  
  const output = await run_in_terminal({
    command: `python .github/scripts/read_binary_file.py ${args.join(' ')}`,
    explanation: `Leyendo archivo binario: ${filePath}`,
    goal: 'Lectura de archivo binario con Python',
    isBackground: false,
    timeout: 60000,
  });
  return output;
}
```

---

## Pipeline de Chunking

Para proyectos que superan los 500K tokens o son monolitos detectados. Genera chunks y un manifiesto para procesamiento map-reduce. Los monolitos usan chunks más pequeños (20K) para análisis más preciso del código acoplado.

```typescript
async function executeChunkingPipeline(
  projectPath: string,
  analysis: TaskAnalysis,
  monolithInfo?: { isMonolith: boolean; confidence: number; signals: string[] }
): Promise<ChunkManifest> {
  // Monolitos usan chunks más compactos para manejar código acoplado
  const chunkTokens = monolithInfo?.isMonolith ? 20000 : 30000;
  const explanation = monolithInfo?.isMonolith
    ? `Monolito detectado (confianza: ${monolithInfo.confidence}) — usando chunks de ${chunkTokens/1000}K para análisis preciso`
    : 'Particionando proyecto en chunks para map-reduce';
  
  await run_in_terminal({
    command: `python .github/scripts/scan_project.py --path "${projectPath}" --output chunks --chunk-tokens ${chunkTokens} --output-dir .analysis-chunks`,
    explanation,
    goal: 'Chunking del proyecto',
    isBackground: false,
    timeout: 120000,
  });
  
  const manifest = JSON.parse(await read_file('.analysis-chunks/manifest.json'));
  
  // Enriquecer manifiesto con info de arquitectura
  if (monolithInfo?.isMonolith) {
    manifest.architecture_type = 'monolith';
    manifest.monolith_signals = monolithInfo.signals;
  }
  
  return manifest;
}
```

---

## Referencia

- Consumido por: `Agentic_Mode.agent.md` PASO 3
- Script binarios: `.github/scripts/read_binary_file.py`
- Script escaneo: `.github/scripts/scan_project.py` v1.1.0
- MarkItDown MCP: `microsoft/markitdown/*`
- Chunks monolito: 20K tokens (vs 30K estándar) para análisis más granular
