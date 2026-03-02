#!/usr/bin/env node
/**
 * Memory System - Scripts de Automatización
 * Gestiona memoria persistente, búsqueda semántica y limpieza
 */

const MEMORY_BASE = '/memories';

// Tipos de memoria y sus TTL
const MEMORY_CONFIG = {
  semantic: { ttl: 90, description: 'Hechos, definiciones, conocimiento técnico' },
  episodic: { ttl: 30, description: 'Sesiones, análisis específicos' },
  procedural: { ttl: 180, description: 'Patrones, workflows reutilizables' },
  session: { ttl: 7, description: 'Contexto temporal de sesión' }
};

/**
 * Genera template de memoria con metadata
 */
function generateMemoryTemplate(type, category, title, content) {
  const now = new Date().toISOString();
  const ttl = MEMORY_CONFIG[type]?.ttl || 30;
  
  return `---
type: ${type}
created: ${now}
updated: ${now}
ttl: ${ttl}
category: ${category}
tags: []
---

# ${title}

${content}
`;
}

/**
 * Genera path de memoria estructurado
 */
function generateMemoryPath(type, project, name) {
  const base = type === 'session' 
    ? `${MEMORY_BASE}/sessions/${Date.now()}`
    : `${MEMORY_BASE}/projects/${project}`;
  
  return `${base}/${name}.md`;
}

/**
 * Template para análisis de proyecto
 */
function projectAnalysisTemplate(projectName) {
  return generateMemoryTemplate(
    'episodic',
    'analysis',
    `Análisis de ${projectName}`,
    `## Resumen
- Estado: En progreso
- Fecha inicio: ${new Date().toISOString().split('T')[0]}

## Hallazgos Principales


## Recomendaciones


## Próximos Pasos

`
  );
}

/**
 * Template para ADR (Architectural Decision Record)
 */
function adrTemplate(title, context, decision) {
  return generateMemoryTemplate(
    'semantic',
    'decisions',
    `ADR: ${title}`,
    `## Contexto
${context}

## Decisión
${decision}

## Consecuencias
- Positivas:
  - 
- Negativas:
  - 

## Estado
Aceptado - ${new Date().toISOString().split('T')[0]}
`
  );
}

/**
 * Template para patrón reutilizable
 */
function patternTemplate(name, problem, solution) {
  return generateMemoryTemplate(
    'procedural',
    'patterns',
    `Patrón: ${name}`,
    `## Problema
${problem}

## Solución
${solution}

## Cuándo Usar
- 

## Ejemplo
\`\`\`
// Código de ejemplo
\`\`\`

## Referencias
- 
`
  );
}

module.exports = {
  MEMORY_CONFIG,
  generateMemoryTemplate,
  generateMemoryPath,
  projectAnalysisTemplate,
  adrTemplate,
  patternTemplate
};

// CLI
if (require.main === module) {
  const [,, command, ...args] = process.argv;
  
  switch (command) {
    case 'template':
      console.log(projectAnalysisTemplate(args[0] || 'my-project'));
      break;
    case 'adr':
      console.log(adrTemplate(args[0] || 'Decision', args[1] || 'Context', args[2] || 'We will...'));
      break;
    case 'pattern':
      console.log(patternTemplate(args[0] || 'Pattern', args[1] || 'Problem', args[2] || 'Solution'));
      break;
    default:
      console.log('Usage: node memory-scripts.js <command> [args]');
      console.log('Commands: template <project>, adr <title> <context> <decision>, pattern <name> <problem> <solution>');
  }
}
