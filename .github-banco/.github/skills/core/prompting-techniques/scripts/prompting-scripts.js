#!/usr/bin/env node
/**
 * Prompting Techniques - Scripts de Automatización
 * Genera prompts estructurados con técnicas avanzadas
 */

/**
 * Técnicas de prompting disponibles
 */
const TECHNIQUES = {
  'chain-of-thought': {
    prefix: 'Piensa paso a paso:',
    suffix: 'Muestra tu razonamiento antes de la respuesta final.'
  },
  'few-shot': {
    prefix: 'Aquí hay algunos ejemplos:\n',
    suffix: '\nAhora aplica el mismo patrón:'
  },
  'tree-of-thoughts': {
    prefix: 'Considera múltiples enfoques:\n1. Enfoque A:\n2. Enfoque B:\n3. Enfoque C:\n',
    suffix: 'Evalúa cada enfoque y selecciona el mejor.'
  },
  'role-play': {
    prefix: 'Actúa como un experto en {domain}.',
    suffix: ''
  },
  'socratic': {
    prefix: 'Antes de responder, hazte estas preguntas:\n- ¿Cuál es el objetivo real?\n- ¿Qué restricciones existen?\n- ¿Qué podría salir mal?\n',
    suffix: ''
  }
};

/**
 * Genera prompt con técnica específica
 */
function generatePrompt(technique, content, options = {}) {
  const tech = TECHNIQUES[technique];
  if (!tech) {
    throw new Error(`Técnica no encontrada: ${technique}. Disponibles: ${Object.keys(TECHNIQUES).join(', ')}`);
  }
  
  let prefix = tech.prefix;
  if (options.domain) {
    prefix = prefix.replace('{domain}', options.domain);
  }
  
  return `${prefix}\n\n${content}\n\n${tech.suffix}`.trim();
}

/**
 * Genera prompt de análisis estructurado
 */
function analysisPrompt(topic, context = '') {
  return `## Análisis Solicitado
${topic}

${context ? `## Contexto\n${context}\n\n` : ''}## Instrucciones
1. **Comprensión**: Resume el problema en tus propias palabras
2. **Análisis**: Identifica los componentes clave
3. **Evaluación**: Evalúa pros y contras de cada opción
4. **Recomendación**: Proporciona una recomendación fundamentada
5. **Siguientes pasos**: Lista acciones concretas

## Formato de Respuesta
Usa markdown estructurado con headers claros.`;
}

/**
 * Genera prompt para code review
 */
function codeReviewPrompt(language, focus = 'general') {
  const focusAreas = {
    general: 'calidad general, legibilidad, y mejores prácticas',
    security: 'vulnerabilidades de seguridad y OWASP Top 10',
    performance: 'optimización de rendimiento y complejidad algorítmica',
    testing: 'testabilidad, cobertura y casos edge'
  };
  
  return `## Code Review - ${language}

**Enfoque**: ${focusAreas[focus] || focusAreas.general}

### Checklist de Revisión
- [ ] Nomenclatura clara y consistente
- [ ] Funciones pequeñas y enfocadas
- [ ] Manejo de errores apropiado
- [ ] Sin código duplicado
- [ ] Tests adecuados

### Formato de Feedback
Para cada hallazgo:
1. **Ubicación**: Archivo y línea
2. **Severidad**: 🔴 Crítico | 🟡 Importante | 🟢 Sugerencia
3. **Descripción**: Qué encontraste
4. **Recomendación**: Cómo mejorarlo
5. **Ejemplo**: Código sugerido (si aplica)`;
}

module.exports = {
  TECHNIQUES,
  generatePrompt,
  analysisPrompt,
  codeReviewPrompt
};

// CLI
if (require.main === module) {
  const [,, command, ...args] = process.argv;
  
  switch (command) {
    case 'list':
      console.log('Técnicas disponibles:');
      Object.entries(TECHNIQUES).forEach(([name, tech]) => {
        console.log(`  - ${name}`);
      });
      break;
    case 'generate':
      console.log(generatePrompt(args[0] || 'chain-of-thought', args[1] || 'Tu contenido aquí'));
      break;
    case 'analysis':
      console.log(analysisPrompt(args[0] || 'Tema de análisis'));
      break;
    case 'review':
      console.log(codeReviewPrompt(args[0] || 'TypeScript', args[1] || 'general'));
      break;
    default:
      console.log('Usage: node prompting-scripts.js <command> [args]');
      console.log('Commands: list, generate <technique> <content>, analysis <topic>, review <lang> <focus>');
  }
}
