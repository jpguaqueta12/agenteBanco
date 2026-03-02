#!/usr/bin/env node
/**
 * generate-trace.js - Script PAL para generación de trazabilidad
 * 
 * Técnica: PAL (Program-Aided Language Models)
 * El LLM genera los datos, este script los procesa y persiste.
 * 
 * Uso:
 *   node generate-trace.js '<JSON_DATA>'
 *   node generate-trace.js --file trace-data.json
 * 
 * @see .github/skills/orchestration/execution-tracer/SKILL.md
 * @see .github/skills/core/prompting-techniques/references/advanced-techniques.md#pal
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

// ─────────────────────────────────────────────────────────────────────────────
// Constantes
// ─────────────────────────────────────────────────────────────────────────────

const PHASE_TO_ACTIVITY_CATEGORY = {
  'ANALIZAR': 'Análisis',
  'PLANIFICAR': 'Diseño',
  'EJECUTAR': 'Construcción',
  'CONSOLIDAR': 'Pruebas',
  'APRENDER': 'Implementación',
  'ERROR': 'Error/Idle',
  'INIT': 'Análisis',
  'DEFAULT': 'Error/Idle'
};

const VERSION = '2.0.0';

// Token pricing per 1K tokens (input/output)
const MODEL_PRICING = {
  'gpt-4': { input: 0.03, output: 0.06 },
  'gpt-4o': { input: 0.005, output: 0.015 },
  'gpt-4o-mini': { input: 0.00015, output: 0.0006 },
  'claude-sonnet': { input: 0.003, output: 0.015 },
  'claude-opus': { input: 0.015, output: 0.075 },
  'claude-haiku': { input: 0.00025, output: 0.00125 },
  'default': { input: 0.01, output: 0.03 }
};

// ─────────────────────────────────────────────────────────────────────────────
// Funciones de utilidad
// ─────────────────────────────────────────────────────────────────────────────

function getActivityCategory(phase) {
  return PHASE_TO_ACTIVITY_CATEGORY[phase?.toUpperCase?.()] || PHASE_TO_ACTIVITY_CATEGORY['DEFAULT'];
}

function escapeCSV(value) {
  if (value == null) return '';
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function ensureOutputDir(outputDir) {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Generación de Markdown
// ─────────────────────────────────────────────────────────────────────────────

function generateTraceMarkdown(trace) {
  const lines = [];
  
  // Header
  lines.push(`# 📊 Reporte de Trazabilidad — Agentic Mode`);
  lines.push('');
  lines.push(`| Campo | Valor |`);
  lines.push(`|-------|-------|`);
  lines.push(`| **Workflow ID** | \`${trace.workflow_id}\` |`);
  lines.push(`| **Inicio** | ${trace.started_at} |`);
  lines.push(`| **Fin** | ${trace.completed_at || new Date().toISOString()} |`);
  lines.push(`| **Duración Total** | ${trace.total_duration_ms ? `${(trace.total_duration_ms / 1000).toFixed(1)}s` : 'N/A'} |`);
  lines.push(`| **Estado** | ${trace.status} |`);
  lines.push(`| **Dominios** | ${(trace.domains || []).join(', ') || 'N/A'} |`);
  lines.push(`| **Complejidad** | ${typeof trace.complexity === 'number' ? trace.complexity.toFixed(2) : trace.complexity || 'N/A'} |`);
  lines.push(`| **Riesgo** | ${trace.risk_level || 'N/A'} |`);
  lines.push('');
  
  // Workspace Context
  if (trace.workspace_context) {
    const ws = trace.workspace_context;
    lines.push(`## 📁 Workspace Context`);
    lines.push('');
    lines.push(`| Campo | Valor |`);
    lines.push(`|-------|-------|`);
    lines.push(`| **Repository** | ${ws.owner || 'N/A'}/${ws.repository || 'N/A'} |`);
    lines.push(`| **Branch** | ${ws.branch || 'N/A'} |`);
    lines.push(`| **Commit** | \`${ws.commit_hash || 'N/A'}\` |`);
    lines.push(`| **Uncommitted Changes** | ${ws.has_uncommitted_changes ? 'Yes ⚠️' : 'No'} |`);
    lines.push('');
  }
  
  // Developer Info
  if (trace.developer_info) {
    const dev = trace.developer_info;
    lines.push(`## 👤 Información del Desarrollador`);
    lines.push('');
    lines.push(`| Campo | Valor |`);
    lines.push(`|-------|-------|`);
    lines.push(`| **Developer ID** | ${dev.developer_id || 'N/A'} |`);
    lines.push(`| **Login** | ${dev.developer_login || 'N/A'} |`);
    lines.push(`| **Nombre** | ${dev.developer_name || 'N/A'} |`);
    lines.push(`| **Email** | ${dev.email || 'N/A'} |`);
    lines.push(`| **Workstation** | ${dev.workstation_id || os.hostname()} |`);
    lines.push('');
  }
  
  // 🆕 v2.0.0: Session Context
  if (trace.session) {
    const s = trace.session;
    lines.push(`## 💬 Session Context`);
    lines.push('');
    lines.push(`| Campo | Valor |`);
    lines.push(`|-------|-------|`);
    lines.push(`| **Session ID** | \`${s.session_id || 'N/A'}\` |`);
    lines.push(`| **Conversation Turn** | ${s.conversation_turn || 1} |`);
    if (s.parent_trace_id) {
      lines.push(`| **Parent Trace** | \`${s.parent_trace_id}\` |`);
    }
    lines.push('');
    if (s.user_request_extended) {
      lines.push(`### 📝 Request Summary`);
      lines.push('');
      lines.push(`> ${s.user_request_extended}`);
      lines.push('');
    }
  }
  
  // 🆕 v2.0.0: Environment Info
  if (trace.environment_info) {
    const env = trace.environment_info;
    lines.push(`## 💻 Environment`);
    lines.push('');
    lines.push(`| Campo | Valor |`);
    lines.push(`|-------|-------|`);
    lines.push(`| **OS** | ${env.os || 'N/A'} (${env.os_version || ''}) |`);
    if (env.vscode_version) lines.push(`| **VS Code** | ${env.vscode_version} |`);
    if (env.copilot_version) lines.push(`| **Copilot Extension** | ${env.copilot_version} |`);
    if (env.node_version) lines.push(`| **Node.js** | ${env.node_version} |`);
    if (env.locale) lines.push(`| **Locale** | ${env.locale} |`);
    lines.push('');
  }
  
  // Resource Usage Summary
  if (trace.total_resource_usage) {
    const ru = trace.total_resource_usage;
    lines.push(`## 📊 Resource Usage`);
    lines.push('');
    lines.push(`| Métrica | Valor |`);
    lines.push(`|---------|-------|`);
    lines.push(`| **Total API Calls** | ${ru.total_api_calls || 0} |`);
    lines.push(`| **Total Tokens** | ${(ru.total_tokens_consumed || 0).toLocaleString()} |`);
    if (ru.total_input_tokens != null) {
      lines.push(`| **Input Tokens** | ${(ru.total_input_tokens || 0).toLocaleString()} |`);
    }
    if (ru.total_output_tokens != null) {
      lines.push(`| **Output Tokens** | ${(ru.total_output_tokens || 0).toLocaleString()} |`);
    }
    if (ru.cost_estimate_usd != null) {
      lines.push(`| **Estimated Cost** | $${ru.cost_estimate_usd.toFixed(4)} |`);
    }
    lines.push('');
    
    // 🆕 v2.0.0: Token consumption breakdown by phase
    const phases = trace.phases || [];
    const hasTokenBreakdown = phases.some(p => 
      p.resource_usage && (p.resource_usage.input_tokens != null || p.resource_usage.output_tokens != null)
    );
    if (hasTokenBreakdown) {
      lines.push(`### 💰 Token Consumption by Phase`);
      lines.push('');
      lines.push(`| Fase | Input Tokens | Output Tokens | Total | Model | Cost (USD) |`);
      lines.push(`|------|-------------|---------------|-------|-------|------------|`);
      for (const phase of phases) {
        const pru = phase.resource_usage || {};
        const inTok = pru.input_tokens || 0;
        const outTok = pru.output_tokens || 0;
        const total = inTok + outTok;
        const model = pru.model_id || 'default';
        const pricing = MODEL_PRICING[model] || MODEL_PRICING['default'];
        const cost = (inTok / 1000) * pricing.input + (outTok / 1000) * pricing.output;
        lines.push(`| ${phase.phase} | ${inTok.toLocaleString()} | ${outTok.toLocaleString()} | ${total.toLocaleString()} | ${model} | $${cost.toFixed(4)} |`);
      }
      lines.push('');
    }
  }
  
  // 🆕 v2.0.0: Decisions Log
  if (trace.decisions && trace.decisions.length > 0) {
    lines.push(`## 🧠 Decision Log`);
    lines.push('');
    lines.push(`| # | Fase | Step | Decisión | Confianza | Categoría |`);
    lines.push(`|---|------|------|----------|-----------|-----------|`);
    trace.decisions.forEach((d, i) => {
      lines.push(`| ${i + 1} | ${d.phase || 'N/A'} | ${d.step_ref || 'N/A'} | ${d.decision || 'N/A'} | ${d.confidence != null ? (d.confidence * 100).toFixed(0) + '%' : 'N/A'} | ${d.category || 'N/A'} |`);
    });
    lines.push('');
    
    // Decision details with alternatives and rationale
    lines.push(`### 📋 Decision Details`);
    lines.push('');
    trace.decisions.forEach((d, i) => {
      lines.push(`**${i + 1}. ${d.decision}** (${d.phase}/${d.step_ref})`);
      if (d.rationale) lines.push(`- *Rationale*: ${d.rationale}`);
      if (d.alternatives && d.alternatives.length > 0) {
        lines.push(`- *Alternatives considered*: ${d.alternatives.join(', ')}`);
      }
      lines.push('');
    });
  }
  
  // Quality Score
  if (trace.quality_score) {
    const qs = trace.quality_score;
    lines.push(`## 🎯 Quality Score`);
    lines.push('');
    lines.push(`| Criterio | Puntaje |`);
    lines.push(`|----------|---------|`);
    lines.push(`| Completitud | ${((qs.completeness || 0) * 100).toFixed(0)}% |`);
    lines.push(`| Consistencia | ${((qs.consistency || 0) * 100).toFixed(0)}% |`);
    lines.push(`| Precisión | ${((qs.accuracy || 0) * 100).toFixed(0)}% |`);
    lines.push(`| Accionabilidad | ${((qs.actionability || 0) * 100).toFixed(0)}% |`);
    lines.push(`| **Overall** | **${((qs.overall || 0) * 100).toFixed(0)}%** |`);
    if (qs.refinement_iterations != null) {
      lines.push(`| Iteraciones | ${qs.refinement_iterations} |`);
    }
    lines.push('');
  }
  
  // Component Inventory
  const inv = trace.component_inventory || {};
  lines.push(`## 🧩 Inventario de Componentes`);
  lines.push('');
  lines.push(`| Tipo | Componentes |`);
  lines.push(`|------|-------------|`);
  lines.push(`| Orquestadores | ${(inv.orchestrators || []).join(', ') || '—'} |`);
  lines.push(`| Agentes | ${(inv.agents || []).join(', ') || '—'} |`);
  lines.push(`| Bundles | ${(inv.bundles || []).join(', ') || '—'} |`);
  lines.push(`| Skills | ${(inv.skills || []).join(', ') || '—'} |`);
  lines.push(`| Herramientas | ${(inv.tools || []).join(', ') || '—'} |`);
  lines.push(`| Configs | ${(inv.configs || []).join(', ') || '—'} |`);
  lines.push('');
  
  // Phase Details
  lines.push(`## 📋 Detalle por Fase`);
  lines.push('');
  
  const phases = trace.phases || [];
  for (const phase of phases) {
    const statusIcon = phase.status === 'success' ? '✅' : phase.status === 'partial' ? '⚠️' : '❌';
    const activityCategory = getActivityCategory(phase.phase);
    lines.push(`### ${statusIcon} ${phase.phase} — *${activityCategory}*`);
    lines.push('');
    lines.push(`- **Categoría**: ${activityCategory}`);
    lines.push(`- **Duración**: ${phase.duration_ms || 0}ms`);
    lines.push(`- **Estado**: ${phase.status}`);
    
    // Resource usage por fase
    if (phase.resource_usage) {
      lines.push(`- **API Calls**: ${phase.resource_usage.api_calls || 0}`);
      lines.push(`- **Tokens**: ${(phase.resource_usage.tokens_consumed || 0).toLocaleString()}`);
    }
    
    lines.push(`- **Agentes**: ${(phase.agents_involved || []).join(', ') || '—'}`);
    lines.push(`- **Bundles**: ${(phase.bundles_loaded || []).join(', ') || '—'}`);
    lines.push(`- **Skills**: ${(phase.skills_activated || []).join(', ') || '—'}`);
    lines.push(`- **Herramientas**: ${(phase.tools_used || []).join(', ') || '—'}`);
    lines.push('');
    
    // Errores si existen
    if (phase.errors && phase.errors.length > 0) {
      lines.push(`#### ❌ Errors in this phase`);
      lines.push('');
      phase.errors.forEach(err => {
        lines.push(`- **${err.step}** (${err.timestamp}): ${err.message}`);
      });
      lines.push('');
    }
    
    // Trace entries table
    const entries = phase.entries || [];
    if (entries.length > 0) {
      lines.push(`| # | Step | Componente | Duration | API Calls | Tokens | Input Tok | Output Tok | Model | Status |`);
      lines.push(`|---|------|------------|----------|-----------|--------|-----------|------------|-------|--------|`);
      entries.forEach((entry, i) => {
        const comp = entry.component || {};
        const ru = entry.resource_usage || {};
        const inTok = ru.input_tokens || 0;
        const outTok = ru.output_tokens || 0;
        const model = ru.model_id || '';
        lines.push(`| ${i + 1} | ${entry.step || 'N/A'} | ${comp.type || 'unknown'}:${comp.id || 'unknown'} | ${entry.duration_ms || 0}ms | ${ru.api_calls || 0} | ${(ru.tokens_consumed || 0).toLocaleString()} | ${inTok.toLocaleString()} | ${outTok.toLocaleString()} | ${model} | ${entry.status || 'N/A'} |`);
        
        // Stack trace si hay error
        if (entry.error) {
          lines.push('');
          lines.push(`**Error Details (${entry.step}):**`);
          lines.push('```');
          lines.push(entry.error.message || 'Unknown error');
          if (entry.error.stack) {
            lines.push('');
            lines.push('Stack trace:');
            lines.push(entry.error.stack);
          }
          lines.push('```');
          lines.push('');
        }
      });
      lines.push('');
    }
  }
  
  // Traceability Matrix
  lines.push(`## 🔗 Matriz de Trazabilidad`);
  lines.push('');
  lines.push(`| Fase | Categoría | Orquestador | Agentes | Bundles | Skills | Herramientas |`);
  lines.push(`|------|-----------|-------------|---------|---------|--------|--------------|`);
  for (const phase of phases) {
    const cat = getActivityCategory(phase.phase);
    const orch = (inv.orchestrators || [])[0] || '—';
    lines.push(`| ${phase.phase} | ${cat} | ${orch} | ${(phase.agents_involved || []).join(', ') || '—'} | ${(phase.bundles_loaded || []).join(', ') || '—'} | ${(phase.skills_activated || []).join(', ') || '—'} | ${(phase.tools_used || []).join(', ') || '—'} |`);
  }
  lines.push('');
  
  // Footer
  lines.push(`---`);
  lines.push(`*Generado por generate-trace.js v${VERSION} (PAL) | ${new Date().toISOString()}*`);
  
  return lines.join('\n');
}

// ─────────────────────────────────────────────────────────────────────────────
// Generación de CSV
// ─────────────────────────────────────────────────────────────────────────────

function generateTraceCSV(trace) {
  const headers = [
    'workflow_id',
    'phase',
    'activity_category',
    'step',
    'component_type',
    'component_id',
    'status',
    'duration_ms',
    'api_calls',
    'tokens_consumed',
    'input_tokens',
    'output_tokens',
    'model_id',
    'cost_estimate_usd',
    'timestamp',
    'session_id',
    'conversation_turn',
    'decision_count',
    'repository',
    'branch',
    'commit_hash',
    'developer_id',
    'developer_login',
    'developer_name',
    'email',
    'workstation_id',
    'error_message',
    'input_summary',
    'output_summary'
  ];
  
  const rows = [headers.join(',')];
  
  // Developer info
  const dev = trace.developer_info || {};
  const devId = dev.developer_id || 'unknown';
  const devLogin = dev.developer_login || 'unknown';
  const devName = dev.developer_name || 'unknown';
  const devEmail = dev.email || 'unknown@example.com';
  const workstationId = dev.workstation_id || os.hostname();
  
  // Workspace context
  const ws = trace.workspace_context || {};
  const repository = ws.repository || 'unknown';
  const branch = ws.branch || 'unknown';
  const commitHash = ws.commit_hash || 'unknown';
  
  // 🆕 v2.0.0: Session context
  const session = trace.session || {};
  const sessionId = session.session_id || '';
  const conversationTurn = session.conversation_turn || 1;
  const decisionCount = (trace.decisions || []).length;
  
  const phases = trace.phases || [];
  for (const phase of phases) {
    const activityCategory = getActivityCategory(phase.phase);
    const entries = phase.entries || [];
    
    for (const entry of entries) {
      const comp = entry.component || {};
      const inp = entry.input || {};
      const out = entry.output || {};
      const ru = entry.resource_usage || {};
      const err = entry.error || {};
      
      // 🆕 v2.0.0: Token breakdown and cost
      const inputTokens = ru.input_tokens || 0;
      const outputTokens = ru.output_tokens || 0;
      const modelId = ru.model_id || '';
      const pricing = MODEL_PRICING[modelId] || MODEL_PRICING['default'];
      const costEstimate = ru.cost_estimate_usd != null 
        ? ru.cost_estimate_usd 
        : (inputTokens / 1000) * pricing.input + (outputTokens / 1000) * pricing.output;
      
      const row = [
        escapeCSV(trace.workflow_id),
        escapeCSV(phase.phase),
        escapeCSV(activityCategory),
        escapeCSV(entry.step),
        escapeCSV(comp.type),
        escapeCSV(comp.id),
        escapeCSV(entry.status),
        entry.duration_ms || 0,
        ru.api_calls || 0,
        ru.tokens_consumed || 0,
        inputTokens,
        outputTokens,
        escapeCSV(modelId),
        costEstimate.toFixed(6),
        escapeCSV(entry.timestamp),
        escapeCSV(sessionId),
        conversationTurn,
        decisionCount,
        escapeCSV(repository),
        escapeCSV(branch),
        escapeCSV(commitHash),
        escapeCSV(devId),
        escapeCSV(devLogin),
        escapeCSV(devName),
        escapeCSV(devEmail),
        escapeCSV(workstationId),
        escapeCSV(err.message || ''),
        escapeCSV(inp.description),
        escapeCSV(out.description)
      ];
      
      rows.push(row.join(','));
    }
  }
  
  return rows.join('\n');
}

// ─────────────────────────────────────────────────────────────────────────────
// Persistencia
// ─────────────────────────────────────────────────────────────────────────────

function persistTrace(trace, outputDir = 'output') {
  ensureOutputDir(outputDir);
  
  const workflowId = trace.workflow_id || `trace-${Date.now()}`;
  const mdPath = path.join(outputDir, `${workflowId}.md`);
  const csvPath = path.join(outputDir, `${workflowId}.csv`);
  
  const mdContent = generateTraceMarkdown(trace);
  const csvContent = generateTraceCSV(trace);
  
  fs.writeFileSync(mdPath, mdContent, 'utf8');
  fs.writeFileSync(csvPath, csvContent, 'utf8');
  
  return { md: mdPath, csv: csvPath };
}

// ─────────────────────────────────────────────────────────────────────────────
// Main - Punto de entrada PAL
// ─────────────────────────────────────────────────────────────────────────────

function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.error('❌ Error: Se requiere JSON de trace o --file <path>');
    console.error('Uso: node generate-trace.js \'<JSON>\' [--output <dir>]');
    console.error('     node generate-trace.js --file <path.json> [--output <dir>]');
    process.exit(1);
  }
  
  let traceData;
  let outputDir = 'output';
  
  // Parse argumentos
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--file' && args[i + 1]) {
      const filePath = args[i + 1];
      if (!fs.existsSync(filePath)) {
        console.error(`❌ Error: Archivo no encontrado: ${filePath}`);
        process.exit(1);
      }
      traceData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      i++;
    } else if (args[i] === '--output' && args[i + 1]) {
      outputDir = args[i + 1];
      i++;
    } else if (!args[i].startsWith('--')) {
      // JSON inline
      try {
        traceData = JSON.parse(args[i]);
      } catch (e) {
        console.error(`❌ Error parsing JSON: ${e.message}`);
        process.exit(1);
      }
    }
  }
  
  if (!traceData) {
    console.error('❌ Error: No se proporcionó datos de trace');
    process.exit(1);
  }
  
  // Asegurar workflow_id
  if (!traceData.workflow_id) {
    traceData.workflow_id = `trace-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
  }
  
  // Asegurar timestamps
  if (!traceData.started_at) {
    traceData.started_at = new Date().toISOString();
  }
  if (!traceData.completed_at) {
    traceData.completed_at = new Date().toISOString();
  }
  
  // Asegurar developer_info con hostname
  if (!traceData.developer_info) {
    traceData.developer_info = {};
  }
  if (!traceData.developer_info.workstation_id) {
    traceData.developer_info.workstation_id = os.hostname();
  }
  
  // Persistir
  try {
    const result = persistTrace(traceData, outputDir);
    
    // Output para el LLM (PAL result)
    console.log('═'.repeat(60));
    console.log('📊 TRAZABILIDAD GENERADA (PAL)');
    console.log('═'.repeat(60));
    console.log(`📄 Markdown: ${result.md}`);
    console.log(`📈 CSV:      ${result.csv}`);
    console.log(`🆔 Trace ID: ${traceData.workflow_id}`);
    console.log(`⏱️  Duración: ${traceData.total_duration_ms ? (traceData.total_duration_ms / 1000).toFixed(1) + 's' : 'N/A'}`);
    console.log(`✅ Estado:   ${traceData.status || 'completed'}`);
    console.log('═'.repeat(60));
    
    // JSON output para verificación programática
    console.log('\n__PAL_RESULT_JSON__');
    console.log(JSON.stringify({
      success: true,
      files: result,
      workflow_id: traceData.workflow_id,
      timestamp: new Date().toISOString()
    }));
    
  } catch (e) {
    console.error(`❌ Error generando trazabilidad: ${e.message}`);
    process.exit(1);
  }
}

main();
