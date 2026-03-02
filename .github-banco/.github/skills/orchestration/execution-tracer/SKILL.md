---
name: execution-tracer
description: Sistema de trazabilidad de ejecución del Agentic Mode. Registra cada paso del workflow (análisis, planificación, ejecución, consolidación, aprendizaje) con métricas de rendimiento, componentes involucrados y resultados. Genera reportes de trazabilidad en Markdown.
version: 1.0.0
priority: 1
degreesOfFreedom: 1
category: orchestration
includesReferences: false
triggers:
  - trazabilidad
  - traceability
  - execution trace
  - workflow audit
  - reporte ejecución
source: nttdata-pe-team-ai/.github-private
---

# 📊 Execution Tracer - Trazabilidad de Ejecución

Sistema de trazabilidad completa para el `Agentic_Mode`. Registra automáticamente cada paso del workflow de 5 fases, captura métricas de rendimiento, componentes involucrados (orquestadores, agentes, bundles, skills, herramientas), y genera reportes estructurados.

---

## Constantes de Categorización

```typescript
/**
 * Mapeo de fases del Agentic Mode a categorías de actividad para reportes
 * Basado en metodología de desarrollo de software estándar
 */
const PHASE_TO_ACTIVITY_CATEGORY: Record<string, string> = {
  'ANALIZAR': 'Análisis',
  'PLANIFICAR': 'Diseño',
  'EJECUTAR': 'Construcción',
  'CONSOLIDAR': 'Pruebas',
  'APRENDER': 'Implementación',
  'ERROR': 'Error/Idle',
  'INIT': 'Análisis',
  'DEFAULT': 'Error/Idle'
};

/**
 * Obtiene la categoría de actividad para una fase dada
 */
function getActivityCategory(phase: string): string {
  return PHASE_TO_ACTIVITY_CATEGORY[phase.toUpperCase()] || PHASE_TO_ACTIVITY_CATEGORY['DEFAULT'];
}
```

---

## Tipos e Interfaces

```typescript
interface TraceEntry {
  id: string;                    // UUID del trace
  timestamp: string;             // ISO 8601
  phase: string;                 // ANALIZAR | PLANIFICAR | EJECUTAR | CONSOLIDAR | APRENDER
  step: string;                  // Función ejecutada dentro de la fase
  component: TraceComponent;     // Qué componente participó
  input: TraceSummary;           // Resumen del input (no el contenido completo)
  output: TraceSummary;          // Resumen del output
  duration_ms: number;           // Tiempo de ejecución (AHORA REAL, no 0)
  start_time?: number;           // performance.now() al inicio del step
  end_time?: number;             // performance.now() al final del step
  status: 'success' | 'partial' | 'failed' | 'skipped';
  resource_usage?: {             // Tracking de recursos consumidos
    api_calls: number;           // Número de tool calls ejecutados en este step
    tokens_consumed: number;     // Tokens estimados (input + output)
    input_tokens: number;        // Tokens estimados del input (separado)
    output_tokens: number;       // Tokens estimados del output (separado)
    model_id?: string;           // Modelo LLM usado (e.g. 'gpt-4', 'claude-sonnet-4-20250514')
    cost_estimate_usd?: number;  // Estimación de costo USD por step
    cache_hits?: number;         // Opcional: hits de cache
    cache_misses?: number;       // Opcional: misses de cache
  };
  error?: {                      // Solo presente si status === 'failed'
    message: string;             // Error message
    stack?: string;              // Stack trace completo
    code?: string;               // Error code si existe
    component: string;           // Qué componente falló
  };
  metadata?: Record<string, any>;
}

interface TraceComponent {
  type: 'orchestrator' | 'agent' | 'bundle' | 'skill' | 'tool' | 'config' | 'quality-gate';
  id: string;
  path?: string;
}

interface TraceSummary {
  description: string;
  extended_summary?: string;   // Resumen extendido (~500 palabras max) con más detalle que description
  token_estimate?: number;
  item_count?: number;
}

interface ExecutionTrace {
  workflow_id: string;
  started_at: string;
  completed_at?: string;
  total_duration_ms?: number;
  task_summary: string;
  domains: string[];
  complexity: number;
  risk_level: string;
  phases: PhaseTrace[];
  component_inventory: ComponentInventory;
  quality_score?: QualityScore;
  developer_info?: DeveloperInfo;  // Información del desarrollador de GitHub
  workspace_context?: WorkspaceContext;  // Contexto del repositorio y workspace
  session?: SessionContext;         // Contexto de sesión conversacional
  decisions: DecisionEntry[];       // Log de decisiones tomadas durante el workflow
  environment_info?: EnvironmentInfo; // Info del entorno de ejecución
  total_resource_usage?: {         // Agregado de recursos de todos los steps
    total_api_calls: number;
    total_tokens_consumed: number;
    total_input_tokens: number;    // Total tokens de input
    total_output_tokens: number;   // Total tokens de output
    cost_estimate_usd?: number;    // Estimación de costo total
    primary_model_id?: string;     // Modelo principal usado
  };
  approval_status?: 'pending' | 'approved' | 'rejected' | 'auto'; // Status de aprobación del usuario
  tags?: string[];                 // Tags para clasificar traces (e.g. 'production-ready', 'poc')
  parent_trace_id?: string;        // ID del trace padre para sub-workflows
  status: 'running' | 'completed' | 'failed';
}

interface PhaseTrace {
  phase: string;
  started_at: string;
  completed_at?: string;
  duration_ms: number;
  entries: TraceEntry[];
  agents_involved: string[];
  bundles_loaded: string[];
  skills_activated: string[];
  tools_used: string[];
  resource_usage?: {               // Agregado de recursos por fase
    api_calls: number;
    tokens_consumed: number;
    input_tokens: number;          // Total input tokens de la fase
    output_tokens: number;         // Total output tokens de la fase
  };
  errors?: Array<{                 // Lista de errores en esta fase
    step: string;
    message: string;
    timestamp: string;
  }>;
  status: 'success' | 'partial' | 'failed';
}

interface ComponentInventory {
  orchestrators: string[];
  agents: string[];
  bundles: string[];
  skills: string[];
  tools: string[];
  configs: string[];
}

interface QualityScore {
  overall: number;
  completeness: number;
  consistency: number;
  accuracy: number;
  actionability: number;
  refinement_iterations: number;
}

/**
 * Información del desarrollador obtenida de GitHub Copilot
 */
interface DeveloperInfo {
  developer_id: string;       // GitHub user ID
  developer_login: string;    // GitHub username (login)
  developer_name: string;     // Display name
  email: string;              // Email (si disponible)
  workstation_id: string;     // Identificador de la estación de trabajo (hostname)
}

/**
 * Contexto del workspace y repositorio Git
 */
interface WorkspaceContext {
  repository: string;          // Nombre del repositorio
  owner: string;               // Owner del repositorio
  branch: string;              // Branch actual
  commit_hash: string;         // SHA del último commit
  has_uncommitted_changes: boolean;  // Si hay cambios sin commit
}

/**
 * Contexto de la sesión conversacional
 */
interface SessionContext {
  session_id: string;            // UUID de la sesión conversacional
  conversation_turn: number;     // Turno secuencial dentro de la conversación
  user_request_extended: string; // Resumen extendido del request (~500 palabras max, keywords destacados)
  parent_trace_id?: string;      // ID del trace padre si es sub-workflow o delegación
  triggered_by?: string;         // Quién inició: 'user' | 'sub-agent' | 'quality-gate-retry'
}

/**
 * Entrada en el log de decisiones del workflow
 */
interface DecisionEntry {
  id: string;                    // UUID de la decisión
  timestamp: string;             // ISO 8601
  phase: string;                 // Fase donde se tomó la decisión
  step_ref: string;              // Referencia al step asociado
  decision: string;              // Qué se decidió (e.g. 'Seleccionar Orchestrator_Analisis')
  alternatives: string[];        // Opciones evaluadas (e.g. ['Orchestrator_Diseño', 'Orchestrator_Desarrollo'])
  rationale: string;             // Justificación (e.g. 'Dominio principal es analysis, 3 keywords coinciden')
  confidence: number;            // Confianza en la decisión (0.0-1.0)
  impact?: 'low' | 'medium' | 'high'; // Impacto de la decisión
}

/**
 * Información del entorno de ejecución
 */
interface EnvironmentInfo {
  os: string;                    // Sistema operativo (e.g. 'Windows 11', 'macOS 14.2')
  os_version: string;            // Versión del OS
  vscode_version?: string;       // Versión de VS Code (si disponible)
  copilot_version?: string;      // Versión de GitHub Copilot extension (si disponible)
  node_version?: string;         // Versión de Node.js
  locale: string;                // Locale del sistema (e.g. 'es-PE', 'en-US')
}
```

---

## Funciones de Utilidad

```typescript
/**
 * Estima tokens usando el método mejorado (UTF-8 aware)
 * Copiado de tests/integration/performance.test.ts
 */
function estimateTokenCount(text: string): number {
  if (!text) return 0;
  
  const codeBlockMatch = text.match(/```[\s\S]*?```/g);
  const hasSignificantCode = codeBlockMatch && codeBlockMatch.join('').length > text.length * 0.3;
  
  const cjkPattern = /[\u4E00-\u9FFF\u3040-\u309F\u30A0-\u30FF]/g;
  const cjkMatches = text.match(cjkPattern);
  const hasCJK = cjkMatches && cjkMatches.length > text.length * 0.2;
  
  let charsPerToken: number;
  if (hasCJK) {
    charsPerToken = 1.5;
  } else if (hasSignificantCode) {
    charsPerToken = 3.0;
  } else {
    const latinAccents = /[áéíóúñü]/gi;
    charsPerToken = latinAccents.test(text) ? 3.5 : 4.0;
  }
  
  return Math.ceil(text.length / charsPerToken);
}
```

---

## Obtener Información del Desarrollador

```typescript
/**
 * Obtiene información del desarrollador desde GitHub Copilot/MCP
 * Usa mcp_github_get_me para obtener datos de la cuenta actual
 */
async function getDeveloperInfo(): Promise<DeveloperInfo> {
  try {
    // Intentar obtener info via mcp_github_get_me
    const githubUser = await mcp_github_get_me();
    
    return {
      developer_id: githubUser.id?.toString() || 'unknown',
      developer_login: githubUser.login || 'unknown',
      developer_name: githubUser.name || githubUser.login || 'unknown',
      email: githubUser.email || `${githubUser.login}@users.noreply.github.com`,
      workstation_id: process.env.COMPUTERNAME || process.env.HOSTNAME || 'unknown-workstation'
    };
  } catch {
    // Fallback si no hay acceso a GitHub
    return {
      developer_id: 'unknown',
      developer_login: 'unknown',
      developer_name: 'unknown',
      email: 'unknown@example.com',
      workstation_id: process.env.COMPUTERNAME || process.env.HOSTNAME || 'unknown-workstation'
    };
  }
}
```

---

## Capturar Contexto del Workspace

```typescript
/**
 * Captura información del repositorio y workspace actual
 * Usa MCP GitHub tools si están disponibles, fallback a 'unknown'
 */
async function captureWorkspaceContext(): Promise<WorkspaceContext> {
  try {
    // Intentar obtener info del repositorio desde attachments
    // En runtime, el LLM tiene acceso a info del repo en los attachments
    const repoInfo = {
      repository: 'unknown',
      owner: 'unknown',
      branch: 'unknown',
      commit_hash: 'unknown',
      has_uncommitted_changes: false
    };
    
    // Si hay acceso a mcp_github tools, usarlos
    // (En producción, el LLM puede llamar directamente a estas herramientas)
    
    return repoInfo;
  } catch {
    // Fallback seguro
    return {
      repository: 'unknown',
      owner: 'unknown',
      branch: 'unknown',
      commit_hash: 'unknown',
      has_uncommitted_changes: false
    };
  }
}
```

---

## Capturar Contexto de Sesión

```typescript
/**
 * Captura el contexto de la sesión conversacional
 * Genera session_id, conversation_turn, y resumen extendido del user request
 */
function captureSessionContext(userRequest: string, options?: { parentTraceId?: string; triggeredBy?: string; conversationTurn?: number }): SessionContext {
  // Generar resumen extendido (~500 palabras max) con keywords destacados
  const keywords = extractKeywords(userRequest);
  const truncatedRequest = userRequest.length > 2000 
    ? userRequest.substring(0, 2000) + '... [truncado]'
    : userRequest;
  
  const extendedSummary = [
    `**Request original** (${userRequest.length} chars, ~${estimateTokenCount(userRequest)} tokens):`,
    truncatedRequest,
    '',
    `**Keywords detectados**: ${keywords.join(', ')}`,
    `**Idioma detectado**: ${/[áéíóúñ¿¡]/i.test(userRequest) ? 'español' : 'inglés'}`
  ].join('\n');

  return {
    session_id: `session-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
    conversation_turn: options?.conversationTurn || 1,
    user_request_extended: extendedSummary,
    parent_trace_id: options?.parentTraceId,
    triggered_by: options?.triggeredBy || 'user'
  };
}

/**
 * Extrae keywords relevantes de un texto para trazabilidad
 */
function extractKeywords(text: string): string[] {
  const keywords: string[] = [];
  const lowerText = text.toLowerCase();
  
  // Dominios técnicos
  const domainKeywords: Record<string, string[]> = {
    'architecture': ['arquitectura', 'architecture', 'microservicio', 'hexagonal', 'c4', 'monolito'],
    'analysis': ['análisis', 'analysis', 'analizar', 'evaluar', 'assessment'],
    'development': ['desarrollo', 'development', 'implementar', 'código', 'api', 'backend', 'frontend'],
    'testing': ['testing', 'pruebas', 'test', 'qa', 'cobertura'],
    'migration': ['migración', 'migration', 'legacy', 'modernizar', 'upgrade'],
    'security': ['seguridad', 'security', 'owasp', 'vulnerabilidad', 'pentest'],
    'data': ['datos', 'data', 'database', 'sql', 'esquema'],
    'devops': ['devops', 'pipeline', 'deploy', 'docker', 'kubernetes', 'ci/cd']
  };
  
  for (const [domain, words] of Object.entries(domainKeywords)) {
    if (words.some(w => lowerText.includes(w))) {
      keywords.push(domain);
    }
  }
  
  // Indicadores de complejidad
  if (/completo|exhaustivo|completo|comprehensive|full/i.test(text)) keywords.push('scope:comprehensive');
  if (/urgente|asap|rápido|priority/i.test(text)) keywords.push('priority:urgent');
  if (/producción|production|live/i.test(text)) keywords.push('env:production');
  
  return keywords;
}
```

---

## Capturar Información del Entorno

```typescript
/**
 * Captura información del entorno de ejecución
 * Detecta OS, versiones de herramientas disponibles
 */
function captureEnvironmentInfo(): EnvironmentInfo {
  const platform = typeof process !== 'undefined' ? process.platform : 'unknown';
  const osMap: Record<string, string> = {
    'win32': 'Windows',
    'darwin': 'macOS',
    'linux': 'Linux',
    'unknown': 'Unknown'
  };
  
  return {
    os: osMap[platform] || platform,
    os_version: typeof process !== 'undefined' ? process.version : 'unknown',
    vscode_version: process.env.VSCODE_VERSION || undefined,
    copilot_version: process.env.COPILOT_VERSION || undefined,
    node_version: typeof process !== 'undefined' ? process.version : undefined,
    locale: process.env.LANG || process.env.LC_ALL || Intl?.DateTimeFormat?.()?.resolvedOptions?.()?.locale || 'unknown'
  };
}
```

---

## Registrar Decisiones (Decision Log)

```typescript
/**
 * Tabla de costos estimados por modelo LLM (USD por 1K tokens)
 */
const MODEL_COST_TABLE: Record<string, { input: number; output: number }> = {  // Also referenced as MODEL_PRICING
  'gpt-4':           { input: 0.03,   output: 0.06 },
  'gpt-4-turbo':     { input: 0.01,   output: 0.03 },
  'gpt-4o':          { input: 0.005,  output: 0.015 },
  'gpt-4o-mini':     { input: 0.00015, output: 0.0006 },
  'claude-sonnet':   { input: 0.003,  output: 0.015 },
  'claude-opus':     { input: 0.015,  output: 0.075 },
  'claude-haiku':    { input: 0.00025, output: 0.00125 },
  'default':         { input: 0.005,  output: 0.015 }
};

/**
 * Estima costo USD basado en tokens y modelo
 */
function estimateCostUSD(inputTokens: number, outputTokens: number, modelId?: string): number {
  const model = modelId || 'default';
  const costs = MODEL_COST_TABLE[model] || MODEL_COST_TABLE['default'];
  return (inputTokens / 1000) * costs.input + (outputTokens / 1000) * costs.output;
}

/**
 * Registra una decisión tomada durante el workflow
 * Agrega al array decisions[] del trace activo
 */
function logDecision(params: {
  phase: string;
  step_ref: string;
  decision: string;
  alternatives: string[];
  rationale: string;
  confidence: number;
  impact?: 'low' | 'medium' | 'high';
}): DecisionEntry | null {
  if (!_activeTrace) return null;
  
  const entry: DecisionEntry = {
    id: `dec-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    timestamp: new Date().toISOString(),
    phase: params.phase,
    step_ref: params.step_ref,
    decision: params.decision,
    alternatives: params.alternatives,
    rationale: params.rationale,
    confidence: Math.max(0, Math.min(1, params.confidence)),
    impact: params.impact
  };
  
  _activeTrace.decisions.push(entry);
  logProgress(params.phase, 'decision', `🧠 ${params.decision} (confianza: ${(params.confidence * 100).toFixed(0)}%)`);
  
  return entry;
}
```

---

## Inicialización del Tracer

```typescript
let _activeTrace: ExecutionTrace | null = null;

async function initTrace(taskSummary: string, analysis: TaskAnalysis, userRequest?: string, options?: { parentTraceId?: string; triggeredBy?: string; conversationTurn?: number; tags?: string[] }): Promise<ExecutionTrace> {
  // Obtener información del desarrollador de GitHub
  const developerInfo = await getDeveloperInfo();
  
  // Capturar contexto del workspace
  const workspaceContext = await captureWorkspaceContext();
  
  // Capturar contexto de sesión (NUEVO)
  const sessionContext = captureSessionContext(userRequest || taskSummary, {
    parentTraceId: options?.parentTraceId,
    triggeredBy: options?.triggeredBy,
    conversationTurn: options?.conversationTurn
  });
  
  // Capturar información del entorno (NUEVO)
  const environmentInfo = captureEnvironmentInfo();
  
  _activeTrace = {
    workflow_id: `trace-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
    started_at: new Date().toISOString(),
    task_summary: taskSummary,
    domains: analysis.domains || [],
    complexity: analysis.complexity || 0,
    risk_level: analysis.riskLevel || 'unknown',
    phases: [],
    component_inventory: {
      orchestrators: [],
      agents: [],
      bundles: [],
      skills: [],
      tools: [],
      configs: []
    },
    developer_info: developerInfo,
    workspace_context: workspaceContext,
    session: sessionContext,
    decisions: [],
    environment_info: environmentInfo,
    total_resource_usage: {
      total_api_calls: 0,
      total_tokens_consumed: 0,
      total_input_tokens: 0,
      total_output_tokens: 0
    },
    tags: options?.tags || [],
    parent_trace_id: options?.parentTraceId,
    status: 'running'
  };
  
  // Trace the init itself
  traceStep({
    phase: 'ANALIZAR',
    step: 'initTrace',
    component: { type: 'config', id: 'execution-tracer' },
    input: { description: taskSummary, token_estimate: estimateTokenCount(taskSummary) },
    output: { description: `Trace initialized: ${_activeTrace.workflow_id} by ${developerInfo.developer_login} @ ${workspaceContext.repository}` },
    status: 'success'
  });
  
  logProgress('INIT', 'developer_info', `👤 Developer: ${developerInfo.developer_login} (${developerInfo.developer_id}) @ ${developerInfo.workstation_id}`);
  logProgress('INIT', 'workspace_context', `📁 Repo: ${workspaceContext.owner}/${workspaceContext.repository} [${workspaceContext.branch}]`);
  logProgress('INIT', 'session_context', `💬 Session: ${sessionContext.session_id} (turn ${sessionContext.conversation_turn}, triggered by ${sessionContext.triggered_by})`);
  logProgress('INIT', 'environment_info', `💻 Env: ${environmentInfo.os} | Node ${environmentInfo.node_version || 'N/A'} | VS Code ${environmentInfo.vscode_version || 'N/A'}`);
  
  return _activeTrace;
}
```

---

## Registrar Paso de Ejecución

```typescript
/**
 * Registra un paso de ejecución con timing y resource tracking
 * NUEVO: Retorna un objeto con método complete() para capturar timing real
 */
function traceStep(params: {
  phase: string;
  step: string;
  component: TraceComponent;
  input: TraceSummary;
  output?: TraceSummary;  // Ahora opcional, se proporciona en complete()
  status?: 'success' | 'partial' | 'failed' | 'skipped';  // Opcional, se proporciona en complete()
  duration_ms?: number;
  metadata?: Record<string, any>;
}): { 
  entry: TraceEntry;
  complete: (status: 'success' | 'partial' | 'failed' | 'skipped', output: TraceSummary, error?: { message: string; stack?: string; code?: string }) => void 
} {
  if (!_activeTrace) {
    // Return dummy object if no active trace
    return {
      entry: null as any,
      complete: () => {}
    };
  }
  
  const entry: TraceEntry = {
    id: `entry-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    timestamp: new Date().toISOString(),
    phase: params.phase,
    step: params.step,
    component: params.component,
    input: params.input,
    output: params.output || { description: 'Pending...' },
    start_time: performance.now(),  // Capturar tiempo de inicio
    duration_ms: params.duration_ms || 0,
    status: params.status || 'success',
    metadata: params.metadata
  };
  
  // Find or create phase trace
  let phaseTrace = _activeTrace.phases.find(p => p.phase === params.phase);
  if (!phaseTrace) {
    phaseTrace = {
      phase: params.phase,
      started_at: new Date().toISOString(),
      duration_ms: 0,
      entries: [],
      agents_involved: [],
      bundles_loaded: [],
      skills_activated: [],
      tools_used: [],
      resource_usage: {
        api_calls: 0,
        tokens_consumed: 0
      },
      errors: [],
      status: 'success'
    };
    _activeTrace.phases.push(phaseTrace);
  }
  
  phaseTrace.entries.push(entry);
  
  // Update component inventory
  const inv = _activeTrace.component_inventory;
  const cmp = params.component;
  if (cmp.type === 'orchestrator' && !inv.orchestrators.includes(cmp.id)) inv.orchestrators.push(cmp.id);
  if (cmp.type === 'agent' && !inv.agents.includes(cmp.id)) inv.agents.push(cmp.id);
  if (cmp.type === 'bundle' && !inv.bundles.includes(cmp.id)) inv.bundles.push(cmp.id);
  if (cmp.type === 'skill' && !inv.skills.includes(cmp.id)) inv.skills.push(cmp.id);
  if (cmp.type === 'tool' && !inv.tools.includes(cmp.id)) inv.tools.push(cmp.id);
  if (cmp.type === 'config' && !inv.configs.includes(cmp.id)) inv.configs.push(cmp.id);
  
  // Track phase-level component lists
  if (cmp.type === 'agent' && !phaseTrace.agents_involved.includes(cmp.id)) phaseTrace.agents_involved.push(cmp.id);
  if (cmp.type === 'bundle' && !phaseTrace.bundles_loaded.includes(cmp.id)) phaseTrace.bundles_loaded.push(cmp.id);
  if (cmp.type === 'skill' && !phaseTrace.skills_activated.includes(cmp.id)) phaseTrace.skills_activated.push(cmp.id);
  if (cmp.type === 'tool' && !phaseTrace.tools_used.includes(cmp.id)) phaseTrace.tools_used.push(cmp.id);
  
  // Return object with complete() method
  return {
    entry,
    complete: (status: 'success' | 'partial' | 'failed' | 'skipped', output: TraceSummary, error?: { message: string; stack?: string; code?: string }) => {
      entry.end_time = performance.now();
      entry.duration_ms = Math.round(entry.end_time - (entry.start_time || 0));
      entry.status = status;
      entry.output = output;
      
      if (error) {
        entry.error = {
          message: error.message,
          stack: error.stack,
          code: error.code,
          component: cmp.id
        };
        
        // Agregar a lista de errores de la fase
        phaseTrace!.errors = phaseTrace!.errors || [];
        phaseTrace!.errors.push({
          step: entry.step,
          message: error.message,
          timestamp: entry.timestamp
        });
      }
      
      // Mark phase as partial/failed if any entry fails
      if (status === 'failed') phaseTrace!.status = 'failed';
      else if (status === 'partial' && phaseTrace!.status === 'success') phaseTrace!.status = 'partial';
    }
  };
}

/**
 * Tracke resource usage para un step específico con breakdown de tokens
 * Llamar después de ejecutar un step para registrar API calls, tokens y modelo
 */
function trackResourceUsage(entry: TraceEntry, apiCalls: number, inputText: string, outputText: string, modelId?: string): void {
  if (!_activeTrace) return;
  
  const tokensIn = estimateTokenCount(inputText || '');
  const tokensOut = estimateTokenCount(outputText || '');
  const costUsd = estimateCostUSD(tokensIn, tokensOut, modelId);
  
  entry.resource_usage = {
    api_calls: apiCalls,
    tokens_consumed: tokensIn + tokensOut,
    input_tokens: tokensIn,
    output_tokens: tokensOut,
    model_id: modelId,
    cost_estimate_usd: costUsd
  };
  
  // Actualizar totales de fase
  const phase = _activeTrace.phases.find(p => p.phase === entry.phase);
  if (phase && phase.resource_usage) {
    phase.resource_usage.api_calls += apiCalls;
    phase.resource_usage.tokens_consumed += tokensIn + tokensOut;
    phase.resource_usage.input_tokens = (phase.resource_usage.input_tokens || 0) + tokensIn;
    phase.resource_usage.output_tokens = (phase.resource_usage.output_tokens || 0) + tokensOut;
  }
  
  // Actualizar totales globales
  if (_activeTrace.total_resource_usage) {
    _activeTrace.total_resource_usage.total_api_calls += apiCalls;
    _activeTrace.total_resource_usage.total_tokens_consumed += tokensIn + tokensOut;
    _activeTrace.total_resource_usage.total_input_tokens = (_activeTrace.total_resource_usage.total_input_tokens || 0) + tokensIn;
    _activeTrace.total_resource_usage.total_output_tokens = (_activeTrace.total_resource_usage.total_output_tokens || 0) + tokensOut;
    _activeTrace.total_resource_usage.cost_estimate_usd = (_activeTrace.total_resource_usage.cost_estimate_usd || 0) + costUsd;
    if (modelId) _activeTrace.total_resource_usage.primary_model_id = modelId;
  }
}
```

---

## Trazar Carga de Bundles

```typescript
function traceBundleLoad(phase: string, bundles: LoadedBundle[], source: 'core' | 'specialty' | 'agent'): void {
  for (const bundle of bundles) {
    const trace = traceStep({
      phase,
      step: `loadBundle:${source}`,
      component: { type: 'bundle', id: bundle.name, path: bundle.path },
      input: { description: `Loading ${source} bundle: ${bundle.name}` }
    });
    
    const tokens = estimateTokenCount(bundle.content || '');
    trace.complete('success', {
      description: `Loaded`,
      token_estimate: tokens,
      item_count: 1
    });
    
    // Track resource usage
    trackResourceUsage(trace.entry, 1, '', bundle.content || '');
  }
}
```

---

## Trazar Activación de Skills

```typescript
function traceSkillActivation(phase: string, skills: ActivatedSkill[]): void {
  for (const skill of skills) {
    const trace = traceStep({
      phase,
      step: 'activateSkill',
      component: { type: 'skill', id: skill.id, path: skill.path },
      input: { description: `Trigger: ${skill.trigger || 'auto'}` }
    });
    
    const tokens = estimateTokenCount(skill.content || '');
    trace.complete('success', {
      description: `Activated`,
      token_estimate: tokens
    });
    
    // Track resource usage
    trackResourceUsage(trace.entry, 1, '', skill.content || '');
  }
}
```

---

## Trazar Ejecución de Agente

```typescript
function traceAgentExecution(phase: string, result: DynamicAgentResult): void {
  const trace = traceStep({
    phase,
    step: 'executeAgent',
    component: { type: 'agent', id: result.agentId },
    input: {
      description: `Task: ${result.output?.task || 'unknown'}`,
      item_count: result.skillsApplied?.length || 0
    }
  });
  
  const status = result.status === 'completed' ? 'success' : 
                 result.status === 'partial' ? 'partial' : 'failed';
  
  trace.complete(status, {
    description: `Status: ${result.status}, Mode: ${result.output?.mode || 'unknown'}`,
    item_count: (result.output?.findings?.length || 0) + (result.output?.recommendations?.length || 0)
  });
  
  // Configurar metadata
  if (trace.entry) {
    trace.entry.metadata = {
      bundlesUsed: result.bundlesUsed,
      skillsApplied: result.skillsApplied,
      requiresFollowUp: result.requiresFollowUp
    };
    
    // Si hubo duración conocida, actualizarla
    if (result.executionTime) {
      trace.entry.duration_ms = result.executionTime;
    }
  }
}
```

---

## Trazar Quality Gate

```typescript
function traceQualityGate(score: QualityScore, passed: boolean, iteration: number): void {
  traceStep({
    phase: 'CONSOLIDAR',
    step: 'qualityGate',
    component: { type: 'quality-gate', id: 'evaluateQuality' },
    input: { description: `Iteration ${iteration}, threshold: 80%` },
    output: { 
      description: `Score: ${(score.overall * 100).toFixed(1)}% — ${passed ? 'PASSED' : 'FAILED'}`,
      item_count: score.refinement_iterations 
    },
    status: passed ? 'success' : 'partial',
    metadata: {
      completeness: score.completeness,
      consistency: score.consistency,
      accuracy: score.accuracy,
      actionability: score.actionability,
      overall: score.overall
    }
  });
  
  if (_activeTrace) {
    _activeTrace.quality_score = score;
  }
}
```

---

## Finalizar Trace

```typescript
function finalizeTrace(): ExecutionTrace | null {
  if (!_activeTrace) return null;
  
  _activeTrace.completed_at = new Date().toISOString();
  _activeTrace.total_duration_ms = new Date(_activeTrace.completed_at).getTime() - new Date(_activeTrace.started_at).getTime();
  _activeTrace.status = _activeTrace.phases.every(p => p.status === 'success') ? 'completed' 
    : _activeTrace.phases.some(p => p.status === 'failed') ? 'failed' : 'completed';
  
  // Finalize each phase's duration
  for (const phase of _activeTrace.phases) {
    if (!phase.completed_at) phase.completed_at = _activeTrace.completed_at;
    phase.duration_ms = phase.entries.reduce((sum, e) => sum + e.duration_ms, 0);
  }
  
  const trace = _activeTrace;
  _activeTrace = null;
  return trace;
}
```

---

## Generar Reporte de Trazabilidad

```typescript
function generateTraceReport(trace: ExecutionTrace): string {
  const lines: string[] = [];
  
  // Header
  lines.push(`# 📊 Reporte de Trazabilidad — Agentic Mode`);
  lines.push('');
  lines.push(`| Campo | Valor |`);
  lines.push(`|-------|-------|`);
  lines.push(`| **Workflow ID** | \`${trace.workflow_id}\` |`);
  lines.push(`| **Inicio** | ${trace.started_at} |`);
  lines.push(`| **Fin** | ${trace.completed_at || 'En progreso'} |`);
  lines.push(`| **Duración Total** | ${trace.total_duration_ms ? `${(trace.total_duration_ms / 1000).toFixed(1)}s` : 'N/A'} |`);
  lines.push(`| **Estado** | ${trace.status} |`);
  lines.push(`| **Dominios** | ${trace.domains.join(', ') || 'N/A'} |`);
  lines.push(`| **Complejidad** | ${trace.complexity.toFixed(2)} |`);
  lines.push(`| **Riesgo** | ${trace.risk_level} |`);
  if (trace.tags && trace.tags.length > 0) {
    lines.push(`| **Tags** | ${trace.tags.join(', ')} |`);
  }
  if (trace.parent_trace_id) {
    lines.push(`| **Parent Trace** | \`${trace.parent_trace_id}\` |`);
  }
  lines.push('');
  
  // Session Context Section (NUEVO)
  if (trace.session) {
    const ses = trace.session;
    lines.push(`## 💬 Contexto de Sesión`);
    lines.push('');
    lines.push(`| Campo | Valor |`);
    lines.push(`|-------|-------|`);
    lines.push(`| **Session ID** | \`${ses.session_id}\` |`);
    lines.push(`| **Conversation Turn** | ${ses.conversation_turn} |`);
    lines.push(`| **Triggered By** | ${ses.triggered_by || 'user'} |`);
    if (ses.parent_trace_id) {
      lines.push(`| **Parent Trace** | \`${ses.parent_trace_id}\` |`);
    }
    lines.push('');
    lines.push(`### User Request (resumen extendido)`);
    lines.push('');
    lines.push(ses.user_request_extended);
    lines.push('');
  }
  
  // Developer Info Section (datos de GitHub Copilot)
  if (trace.developer_info) {
    const dev = trace.developer_info;
    lines.push(`## 👤 Información del Desarrollador`);
    lines.push('');
    lines.push(`| Campo | Valor |`);
    lines.push(`|-------|-------|`);
    lines.push(`| **Developer ID** | ${dev.developer_id} |`);
    lines.push(`| **Login** | ${dev.developer_login} |`);
    lines.push(`| **Nombre** | ${dev.developer_name} |`);
    lines.push(`| **Email** | ${dev.email} |`);
    lines.push(`| **Workstation** | ${dev.workstation_id} |`);
    lines.push('');
  }
  
  // Environment Info Section (NUEVO)
  if (trace.environment_info) {
    const env = trace.environment_info;
    lines.push(`## 💻 Entorno de Ejecución`);
    lines.push('');
    lines.push(`| Campo | Valor |`);
    lines.push(`|-------|-------|`);
    lines.push(`| **OS** | ${env.os} |`);
    lines.push(`| **OS Version** | ${env.os_version} |`);
    if (env.vscode_version) lines.push(`| **VS Code** | ${env.vscode_version} |`);
    if (env.copilot_version) lines.push(`| **Copilot Extension** | ${env.copilot_version} |`);
    if (env.node_version) lines.push(`| **Node.js** | ${env.node_version} |`);
    lines.push(`| **Locale** | ${env.locale} |`);
    lines.push('');
  }
  
  // Token Consumption Summary (NUEVO)
  if (trace.total_resource_usage) {
    const ru = trace.total_resource_usage;
    lines.push(`## 💰 Consumo de Tokens`);
    lines.push('');
    lines.push(`| Métrica | Valor |`);
    lines.push(`|---------|-------|`);
    lines.push(`| **Total API Calls** | ${ru.total_api_calls || 0} |`);
    lines.push(`| **Total Tokens** | ${(ru.total_tokens_consumed || 0).toLocaleString()} |`);
    lines.push(`| **Input Tokens** | ${(ru.total_input_tokens || 0).toLocaleString()} |`);
    lines.push(`| **Output Tokens** | ${(ru.total_output_tokens || 0).toLocaleString()} |`);
    if (ru.primary_model_id) lines.push(`| **Modelo Principal** | ${ru.primary_model_id} |`);
    if (ru.cost_estimate_usd != null) lines.push(`| **Costo Estimado** | $${ru.cost_estimate_usd.toFixed(4)} USD |`);
    lines.push('');
    
    // Breakdown por fase
    lines.push(`### Breakdown por Fase`);
    lines.push('');
    lines.push(`| Fase | API Calls | Input Tokens | Output Tokens | Total Tokens | Costo Est. |`);
    lines.push(`|------|-----------|-------------|--------------|-------------|-----------|`);
    for (const phase of trace.phases) {
      const pru = phase.resource_usage || { api_calls: 0, tokens_consumed: 0, input_tokens: 0, output_tokens: 0 };
      const phaseCost = estimateCostUSD(pru.input_tokens || 0, pru.output_tokens || 0);
      lines.push(`| ${phase.phase} | ${pru.api_calls} | ${(pru.input_tokens || 0).toLocaleString()} | ${(pru.output_tokens || 0).toLocaleString()} | ${(pru.tokens_consumed || 0).toLocaleString()} | $${phaseCost.toFixed(4)} |`);
    }
    lines.push('');
  }
  
  // Quality Score
  if (trace.quality_score) {
    const qs = trace.quality_score;
    lines.push(`## 🎯 Quality Score`);
    lines.push('');
    lines.push(`| Criterio | Puntaje |`);
    lines.push(`|----------|---------|`);
    lines.push(`| Completitud | ${(qs.completeness * 100).toFixed(0)}% |`);
    lines.push(`| Consistencia | ${(qs.consistency * 100).toFixed(0)}% |`);
    lines.push(`| Precisión | ${(qs.accuracy * 100).toFixed(0)}% |`);
    lines.push(`| Accionabilidad | ${(qs.actionability * 100).toFixed(0)}% |`);
    lines.push(`| **Overall** | **${(qs.overall * 100).toFixed(0)}%** |`);
    lines.push(`| Iteraciones | ${qs.refinement_iterations} |`);
    lines.push('');
  }
  
  // Decisions Log (NUEVO)
  if (trace.decisions && trace.decisions.length > 0) {
    lines.push(`## 🧠 Decisiones`);
    lines.push('');
    lines.push(`| # | Fase | Decisión | Alternativas | Razonamiento | Confianza |`);
    lines.push(`|---|------|----------|-------------|-------------|-----------|`);
    trace.decisions.forEach((dec, i) => {
      const alts = dec.alternatives.length > 0 ? dec.alternatives.join(', ') : '—';
      lines.push(`| ${i + 1} | ${dec.phase} | ${dec.decision} | ${alts} | ${dec.rationale} | ${(dec.confidence * 100).toFixed(0)}% |`);
    });
    lines.push('');
  }
  
  // Component Inventory
  const inv = trace.component_inventory;
  lines.push(`## 🧩 Inventario de Componentes`);
  lines.push('');
  lines.push(`| Tipo | Componentes |`);
  lines.push(`|------|-------------|`);
  lines.push(`| Orquestadores | ${inv.orchestrators.join(', ') || '—'} |`);
  lines.push(`| Agentes | ${inv.agents.join(', ') || '—'} |`);
  lines.push(`| Bundles | ${inv.bundles.join(', ') || '—'} |`);
  lines.push(`| Skills | ${inv.skills.join(', ') || '—'} |`);
  lines.push(`| Herramientas | ${inv.tools.join(', ') || '—'} |`);
  lines.push(`| Configs | ${inv.configs.join(', ') || '—'} |`);
  lines.push('');
  
  // Phase Details
  lines.push(`## 📋 Detalle por Fase`);
  lines.push('');
  
  for (const phase of trace.phases) {
    const statusIcon = phase.status === 'success' ? '✅' : phase.status === 'partial' ? '⚠️' : '❌';
    const activityCategory = getActivityCategory(phase.phase);
    lines.push(`### ${statusIcon} ${phase.phase} — *${activityCategory}*`);
    lines.push('');
    lines.push(`- **Categoría**: ${activityCategory}`);
    lines.push(`- **Duración**: ${phase.duration_ms}ms`);
    lines.push(`- **Estado**: ${phase.status}`);
    lines.push(`- **Agentes**: ${phase.agents_involved.join(', ') || '—'}`);
    lines.push(`- **Bundles**: ${phase.bundles_loaded.join(', ') || '—'}`);
    lines.push(`- **Skills**: ${phase.skills_activated.join(', ') || '—'}`);
    lines.push(`- **Herramientas**: ${phase.tools_used.join(', ') || '—'}`);
    lines.push('');
    
    // Trace entries table (MEJORADA con tokens breakdown)
    if (phase.entries.length > 0) {
      lines.push(`| # | Step | Componente | Status | Duración | Input Tokens | Output Tokens | Model |`);
      lines.push(`|---|------|------------|--------|----------|-------------|--------------|-------|`);
      phase.entries.forEach((entry, i) => {
        const ru = entry.resource_usage || {};
        lines.push(`| ${i + 1} | ${entry.step} | ${entry.component.type}:${entry.component.id} | ${entry.status} | ${entry.duration_ms}ms | ${ru.input_tokens || 0} | ${ru.output_tokens || 0} | ${ru.model_id || '—'} |`);
      });
      lines.push('');
    }
  }
  
  // Traceability Matrix (like the AWS architecture pattern)
  lines.push(`## 🔗 Matriz de Trazabilidad`);
  lines.push('');
  lines.push(`| Fase | Categoría | Orquestador | Agentes | Bundles | Skills | Herramientas |`);
  lines.push(`|------|-----------|-------------|---------|---------|--------|--------------|`);
  for (const phase of trace.phases) {
    const cat = getActivityCategory(phase.phase);
    lines.push(`| ${phase.phase} | ${cat} | ${inv.orchestrators[0] || '—'} | ${phase.agents_involved.join(', ') || '—'} | ${phase.bundles_loaded.join(', ') || '—'} | ${phase.skills_activated.join(', ') || '—'} | ${phase.tools_used.join(', ') || '—'} |`);
  }
  lines.push('');
  
  // Footer
  lines.push(`---`);
  lines.push(`*Generado por execution-tracer v2.0.0 | ${new Date().toISOString()}*`);
  
  return lines.join('\n');
}
```

---

## Persistir Trace a Archivo

```typescript
async function persistTrace(trace: ExecutionTrace, outputDir: string = 'output'): Promise<{ md: string; csv: string }> {
  const report = generateTraceReport(trace);
  const csv = generateTraceCSV(trace);
  const baseFilename = `${outputDir}/trace-${trace.workflow_id}`;
  
  try {
    await create_file({ filePath: `${baseFilename}.md`, content: report });
    await create_file({ filePath: `${baseFilename}.csv`, content: csv });
    logProgress('PERSIST', 'trace_saved', `📊 Trace guardado: ${baseFilename}.md y .csv`);
    return { md: `${baseFilename}.md`, csv: `${baseFilename}.csv` };
  } catch {
    return { md: report, csv: csv };
  }
}

/**
 * Log de progreso visible al usuario durante ejecución
 */
function logProgress(phase: string, step: string, message: string): void {
  const timestamp = new Date().toISOString().slice(11, 19);
  console.log(`[${timestamp}] 🤖 ${phase} > ${step}: ${message}`);
}

/**
 * Genera CSV machine-readable del trace (inspirado en PROMPT_Trazabilidad v5.1)
 * Incluye categorías de actividad y datos del desarrollador de GitHub Copilot
 * 
 * Columnas:
 * - workflow_id: ID único del workflow
 * - phase: Fase del Agentic Mode (ANALIZAR, PLANIFICAR, EJECUTAR, CONSOLIDAR, APRENDER)
 * - activity_category: Categoría de actividad (Análisis, Diseño, Construcción, Pruebas, Implementación, Error/Idle)
 * - step: Paso específico dentro de la fase
 * - component_type: Tipo de componente (orchestrator, agent, bundle, skill, tool, config)
 * - component_id: Identificador del componente
 * - status: Estado de ejecución (success, partial, failed, skipped)
 * - duration_ms: Duración en milisegundos
 * - timestamp: Marca de tiempo ISO 8601
 * - developer_id: ID del desarrollador en GitHub
 * - developer_login: Username de GitHub del desarrollador
 * - developer_name: Nombre del desarrollador
 * - email: Email del desarrollador
 * - workstation_id: Identificador de la estación de trabajo
 * - input_summary: Resumen del input
 * Genera CSV machine-readable del trace v2.0
 * Incluye token breakdown, modelo LLM, session ID, decisiones y datos del desarrollador
 * 
 * Columnas (25 total):
 * - workflow_id, session_id, conversation_turn
 * - phase, activity_category, step
 * - component_type, component_id
 * - status, duration_ms, timestamp
 * - api_calls, tokens_consumed, input_tokens, output_tokens, model_id, cost_estimate_usd
 * - repository, branch, commit_hash
 * - developer_id, developer_login
 * - decision_count
 * - input_summary, output_summary
 */
function generateTraceCSV(trace: ExecutionTrace): string {
  const headers = [
    'workflow_id',
    'session_id',
    'conversation_turn',
    'phase', 
    'activity_category',
    'step', 
    'component_type', 
    'component_id', 
    'status', 
    'duration_ms',
    'timestamp',
    'api_calls',
    'tokens_consumed',
    'input_tokens',
    'output_tokens',
    'model_id',
    'cost_estimate_usd',
    'repository',
    'branch',
    'commit_hash',
    'developer_id',
    'developer_login',
    'decision_count',
    'input_summary', 
    'output_summary'
  ];
  const rows: string[] = [headers.join(',')];
  
  // Información del desarrollador (de GitHub Copilot)
  const dev = trace.developer_info || {
    developer_id: 'unknown',
    developer_login: 'unknown',
    developer_name: 'unknown',
    email: 'unknown@example.com',
    workstation_id: 'unknown'
  };
  
  // Workspace context
  const ws = trace.workspace_context || { repository: 'unknown', branch: 'unknown', commit_hash: 'unknown' };
  
  // Session context
  const ses = trace.session || { session_id: 'unknown', conversation_turn: 0 };
  
  // Decision count
  const decisionCount = (trace.decisions || []).length;
  
  for (const phase of trace.phases) {
    const activityCategory = getActivityCategory(phase.phase);
    
    for (const entry of phase.entries) {
      const ru = entry.resource_usage || {};
      const row = [
        trace.workflow_id,
        ses.session_id,
        ses.conversation_turn,
        phase.phase,
        activityCategory,
        entry.step,
        entry.component.type,
        entry.component.id,
        entry.status,
        entry.duration_ms.toString(),
        entry.timestamp,
        ru.api_calls || 0,
        ru.tokens_consumed || 0,
        ru.input_tokens || 0,
        ru.output_tokens || 0,
        `"${ru.model_id || ''}"`,
        (ru.cost_estimate_usd || 0).toFixed(6),
        `"${(ws.repository || '').replace(/"/g, '""')}"`,
        `"${(ws.branch || '').replace(/"/g, '""')}"`,
        ws.commit_hash || '',
        dev.developer_id,
        dev.developer_login,
        decisionCount,
        `"${(entry.input.description || '').replace(/"/g, '""')}"`,
        `"${(entry.output.description || '').replace(/"/g, '""')}"`
      ];
      rows.push(row.join(','));
    }
  }
  
  return rows.join('\n');
}
```

---

## Integración con Agentic Mode

El tracer se integra en cada paso del workflow:

| Paso | Función del Tracer | Momento |
|------|--------------------|---------|
| PASO 0 | `initTrace()` | Al inicializar el workflow (acepta userRequest completo + options) |
| PASO 1 | `traceStep()`, `logDecision()` | Después de `detectDomains`, `estimateComplexity`, `identifyRisks` — registrar decisiones de clasificación |
| PASO 2 | `traceStep()`, `logDecision()` | Después de `selectOrchestrator()` — registrar alternativas evaluadas |
| PASO 3 | `traceBundleLoad()`, `traceSkillActivation()`, `traceAgentExecution()`, `logDecision()` | Después de cargar bundles, activar skills y ejecutar agentes |
| PASO 4 | `traceQualityGate()`, `logDecision()` | Después de `evaluateQuality` — registrar si pasó/falló y acciones correctivas |
| PASO 5 | `finalizeTrace()`, `persistTrace()` | Al finalizar el workflow |

---

## Referencia

- Consumido por: `Agentic_Mode.agent.md` todos los pasos
- Formato reporte: Markdown con tablas (compatible con docs/diagrams/ pattern)
- Patrón de trazabilidad: Basado en `arquitectura-pagos-recurrentes-aws.md` tables
- Persistencia: `output/trace-{workflow_id}.md`
- **NUEVO v2.0.0**: Session context, decision log, environment info, token breakdown, model tracking
