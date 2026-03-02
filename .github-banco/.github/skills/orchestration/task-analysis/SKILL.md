---
name: task-analysis
description: Funciones de análisis de tareas - detectDomains, estimateComplexity, identifyRisks, loadContextWithSemanticSearch, analyzeScale. Usado por Agentic_Mode paso 1.
version: 3.0.0
priority: 1
degreesOfFreedom: 1
category: orchestration
includesReferences: false
triggers:
  - analizar tarea
  - detectar dominio
  - clasificar complejidad
  - analisis escala
source: nttdata-pe-team-ai/.github-private
---

# 🔍 Task Analysis - Análisis de Tareas

> **Técnica PAL aplicada**: Genera scripts de orquestación ejecutables → ejecuta con `run_in_terminal` → procesa resultados para delegación inteligente.


Funciones de análisis que alimentan PASO 1 del `Agentic_Mode`: detección de dominios, estimación de complejidad, identificación de riesgos, carga de contexto semántico, y análisis de escala para proyectos grandes.

---

## Detección de Dominios

```typescript
function detectDomains(request: string): string[] {
  const domainKeywords: Record<string, string[]> = {
    'analysis': ['analizar', 'evaluar', 'assessment', 'revisar', 'diagnóstico', 'auditoría', 'inventario', 'inspeccionar'],
    'development': ['desarrollar', 'implementar', 'codificar', 'crear', 'programar', 'código', 'api', 'servicio', 'endpoint', 'refactorizar', 'feature', 'funcionalidad', 'figma', 'maqueta', 'mockup', 'diseño a código', 'design to code', 'frontend', 'ui design'],
    'architecture': ['arquitectura', 'diseñar', 'patrones', 'monolito', 'microservicios', 'capas', 'componentes', 'diagrama', 'drawio', 'ddd', 'hexagonal', 'clean architecture', 'design system', 'sistema de diseño', 'design tokens'],
    'testing': ['testing', 'pruebas', 'qa', 'test', 'cobertura', 'unitarias', 'integración', 'e2e', 'regression'],
    'migration': ['migrar', 'modernizar', 'upgrade', 'legacy', 'strangler', 'reescribir', 'portabilidad', 'migración', 'deprecat'],
    'security': ['seguridad', 'vulnerabilidad', 'owasp', 'pentest', 'cve', 'exploit', 'autenticación', 'autorización', 'cifrado', 'xss', 'injection'],
    'data': ['datos', 'database', 'sql', 'etl', 'modelo datos', 'esquema', 'normalización', 'warehouse', 'pipeline datos'],
    'support': ['soporte', 'incidencia', 'troubleshoot', 'resolución', 'rca', 'postmortem', 'bug', 'error', 'hotfix', 'deuda técnica'],
    'project-management': ['proyecto', 'estimación', 'planificación', 'cronograma', 'alcance', 'gestión', 'roadmap', 'backlog', 'sprint', 'stakeholder']
  };
  
  const lowerRequest = request.toLowerCase();
  const detected = Object.entries(domainKeywords)
    .filter(([_, kw]) => kw.some(k => lowerRequest.includes(k)))
    .map(([d]) => d);
  
  return detected.length > 0 ? detected : ['general'];
}
```

---

## Estimación de Complejidad (Multi-Factor)

```typescript
// Peso intrínseco por dominio — dominios de alto riesgo/complejidad obtienen mayor peso base
const DOMAIN_COMPLEXITY_WEIGHT: Record<string, number> = {
  security: 2, architecture: 2, migration: 2,
  data: 1.5, support: 1.5,
  development: 1, testing: 1, analysis: 1, general: 1,
};

function estimateComplexity(request: string, domains: string[], thresholds: any): 'low' | 'medium' | 'high' {
  const lower = request.toLowerCase();
  
  // Factor 1: Peso acumulado de dominios detectados
  let score = domains.reduce((sum, d) => sum + (DOMAIN_COMPLEXITY_WEIGHT[d] ?? 1), 0);
  
  // Factor 2: Longitud de la solicitud (proxy de detalle)
  if (request.length > 500) score += 2;
  else if (request.length > 200) score += 1;
  
  // Factor 3: Keywords de alcance amplio
  if (/completo|integral|todo|end.to.end|full/i.test(lower)) score += 2;
  
  // Factor 4: Keywords de riesgo / criticidad
  if (/vulnerabilidad|owasp|pentest|cve|exploit|breach|crítico|producción/i.test(lower)) score += 1;
  
  // Factor 5: Señales de entregables múltiples
  if (/diagrama|reporte|documento|drawio|pptx|presentación/i.test(lower)) score += 1;
  
  // Factor 6: Señales de entorno productivo / regulatorio
  if (/compliance|pci|gdpr|hipaa|soc2|audit/i.test(lower)) score += 1;
  
  if (score <= thresholds.low) return 'low';
  if (score <= thresholds.medium) return 'medium';
  return 'high';
}
```

---

## Identificación de Riesgos

```typescript
function identifyRisks(request: string, complexity: string): string[] {
  const risks: string[] = [];
  const lower = request.toLowerCase();
  
  // Riesgos de complejidad
  if (complexity === 'high') risks.push('complejidad_alta');
  
  // Riesgos de migración / cambios breaking
  if (/migr/i.test(request)) risks.push('cambios_breaking');
  
  // Riesgos de seguridad
  if (/seguridad|vulnerabilidad|owasp|pentest/i.test(request)) risks.push('exposición_vulnerabilidades');
  
  // Riesgos de escala / contexto extenso
  if (request.length > 500 || /monolito|completo|integral|full|end.to.end/i.test(lower)) risks.push('contexto_extenso');
  
  // Riesgos de impacto en producción
  if (/producción|production|prod|deploy|release/i.test(lower)) risks.push('impacto_producción');
  
  // Riesgos de dependencias / incompatibilidad
  if (/dependencia|versión|upgrade|deprecat|package|nuget|npm/i.test(lower)) risks.push('incompatibilidad_dependencias');
  
  // Riesgos de falta de validación QA
  if (!/test|prueba|qa|validar|verificar/i.test(lower) && complexity === 'high') risks.push('sin_validación_qa');
  
  // Riesgos de datos / pérdida de información
  if (/base de datos|database|migración datos|schema|drop|truncate/i.test(lower)) risks.push('pérdida_datos');
  
  return risks.length > 0 ? risks : ['bajo_riesgo'];
}
```

---

## Carga de Contexto Semántico

```typescript
async function loadContextWithSemanticSearch(query: string) {
  try {
    // Usar semantic_search (tool real del workspace) para buscar contexto relevante
    const searchResults = await semantic_search(query);
    
    // Complementar con memoria persistente si está disponible
    let memoryFacts: string[] = [];
    try {
      const memoryResult = await memory({ command: 'search', query, limit: 10 });
      if (memoryResult && Array.isArray(memoryResult)) {
        memoryFacts = memoryResult.map((m: any) => m.content || m.fact || String(m));
      }
    } catch {
      // memory() puede no estar disponible en todos los contextos
    }
    
    return {
      facts: memoryFacts,
      codeContext: searchResults || [],
      experiences: [],
      patterns: [],
      hasRelevantHistory: memoryFacts.length > 0 || (searchResults && searchResults.length > 0)
    };
  } catch (error) {
    console.warn('Error en loadContextWithSemanticSearch:', error);
    return { facts: [], codeContext: [], experiences: [], patterns: [], hasRelevantHistory: false };
  }
}
```

---

## Análisis de Escala

Detecta si la tarea requiere chunking (>500K tokens), lectura de archivos binarios, o si el proyecto es un monolito. Ejecuta `scan_project.py` **siempre** (con timeout corto) para obtener metadatos del proyecto — no depende de keywords del usuario.

```typescript
// 🚀 CACÉ DE SCAN PARA EVITAR RE-ESCANEOS (mejora tiempo de carga 30-60%)
const SCAN_CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutos
let _scanCache: { result: ScaleAnalysis; timestamp: number } | null = null;

function getCachedScan(): ScaleAnalysis | null {
  if (_scanCache && Date.now() - _scanCache.timestamp < SCAN_CACHE_TTL_MS) {
    console.log('[task-analysis] 💾 Usando resultado cacheado de scan_project');
    return _scanCache.result;
  }
  return null;
}

function setCachedScan(result: ScaleAnalysis): void {
  _scanCache = { result, timestamp: Date.now() };
}

interface ScaleAnalysis {
  estimatedTokens: number;
  requiresChunking: boolean;
  hasBinaryFiles: boolean;
  binaryFiles: string[];
  chunkingStrategy: 'none' | 'map-reduce';
  isMonolith: boolean;
  monolithConfidence: number;
  monolithSignals: string[];
  architectureType: 'monolith' | 'microservices' | 'modular' | 'unknown';
}

async function analyzeScale(userRequest: string): Promise<ScaleAnalysis> {
  // 🚀 VERIFICAR CACÉ PRIMERO (evita re-escaneos costosos)
  const cached = getCachedScan();
  if (cached) {
    // Solo actualizar archivos binarios mencionados en nuevo request
    const filePattern = /([\w\-./\\]+\.(?:xlsx?|docx?|pptx?|pdf))/gi;
    const mentions = userRequest.match(filePattern) || [];
    if (mentions.length > 0) {
      cached.hasBinaryFiles = true;
      cached.binaryFiles = [...new Set([...cached.binaryFiles, ...mentions])];
    }
    return cached;
  }
  
  const result: ScaleAnalysis = {
    estimatedTokens: 0,
    requiresChunking: false,
    hasBinaryFiles: false,
    binaryFiles: [],
    chunkingStrategy: 'none',
    isMonolith: false,
    monolithConfidence: 0,
    monolithSignals: [],
    architectureType: 'unknown',
  };
  
  // Detectar archivos binarios mencionados
  const filePattern = /([\w\-./\\]+\.(?:xlsx?|docx?|pptx?|pdf))/gi;
  const mentions = userRequest.match(filePattern) || [];
  if (mentions.length > 0) {
    result.hasBinaryFiles = true;
    result.binaryFiles = [...new Set(mentions)];
  }
  
  // Intentar ejecutar scan_project.py para análisis avanzado
  let pythonSuccess = false;
  try {
    const scanOutput = await run_in_terminal({
      command: 'python .github/scripts/scan_project.py --path . --output json',
      explanation: 'Escaneando proyecto para estimar tamaño y detectar arquitectura',
      goal: 'Análisis de escala y arquitectura del proyecto',
      isBackground: false,
      timeout: 15000,
    });
    const projectMeta = JSON.parse(scanOutput);
    
    // Escala y tokens
    result.estimatedTokens = projectMeta.summary?.total_tokens_estimate || 0;
    
    // Análisis de monolito (campo nuevo de scan_project.py v1.1.0)
    const mono = projectMeta.monolith_analysis;
    if (mono) {
      result.isMonolith = mono.is_monolith === true;
      result.monolithConfidence = mono.confidence || 0;
      result.monolithSignals = (mono.signals || []).map((s: any) => s.signal);
      result.architectureType = mono.is_monolith ? 'monolith' : 'unknown';
    }
    
    // Activar chunking si: tokens > 500K O es monolito (monolitos necesitan análisis por módulos)
    result.requiresChunking = result.estimatedTokens > 500000 || result.isMonolith;
    if (result.requiresChunking) {
      result.chunkingStrategy = 'map-reduce';
    }
    
    pythonSuccess = true;
    setCachedScan(result); // 💾 Cachear resultado exitoso
  } catch (error) {
    console.warn('⚠️ analyzeScale: Python no disponible. Usando análisis JavaScript como fallback.');
  }
  
  // 🆕 FALLBACK JAVASCRIPT: Si Python falló, analizar con herramientas nativas
  if (!pythonSuccess) {
    try {
      // Usar grep_search para obtener estadísticas básicas del proyecto
      const fileStats = await grep_search({
        query: '.',
        isRegexp: true,
        maxResults: 10000,
      });
      
      // Estimar tokens basado en líneas de código encontradas
      const lineCount = fileStats.split('\n').length;
      result.estimatedTokens = Math.floor(lineCount * 15); // ~15 tokens/línea promedio
      
      // Detectar monolito por señales simples
      const monolithSignals: string[] = [];
      
      // Señal 1: Muchos archivos en una sola carpeta raíz
      const rootFiles = fileStats.split('\n').filter(line => 
        !line.includes('node_modules') && 
        !line.includes('.git') &&
        line.split(/[/\\]/).length <= 3
      ).length;
      
      if (rootFiles > 50) {
        monolithSignals.push('Muchos archivos en raíz del proyecto (>50)');
      }
      
      // Señal 2: Buscar archivos grandes (indicador de monolito)
      const largeFilePattern = await semantic_search({
        query: 'large files main application entry point index app'
      });
      
      if (largeFilePattern && largeFilePattern.length > 2000) {
        monolithSignals.push('Archivos de aplicación principales muy grandes');
      }
      
      // Señal 3: Falta de estructura modular
      const hasModularStructure = await grep_search({
        query: 'services|modules|packages|components',
        isRegexp: true,
      });
      
      if (!hasModularStructure || hasModularStructure.length < 100) {
        monolithSignals.push('Ausencia de estructura modular clara');
      }
      
      // Determinar si es monolito basado en señales
      result.isMonolith = monolithSignals.length >= 2;
      result.monolithConfidence = monolithSignals.length >= 2 ? 0.7 : 0.3;
      result.monolithSignals = monolithSignals;
      result.architectureType = result.isMonolith ? 'monolith' : 'modular';
      
      // Activar chunking si tokens > 500K o parece monolito
      result.requiresChunking = result.estimatedTokens > 500000 || result.isMonolith;
      if (result.requiresChunking) {
        result.chunkingStrategy = 'map-reduce';
      }
      
      console.info('✅ analyzeScale: Análisis JavaScript completado (Python no disponible)');
      setCachedScan(result); // 📦 Cachear resultado del fallback también
    } catch (fallbackError) {
      console.error('❌ analyzeScale: Falló análisis JavaScript fallback:', fallbackError);
      // Retornar análisis básico mínimo
      result.estimatedTokens = 10000; // Valor safe por defecto
    }
  }
  
  setCachedScan(result); // 📦 Cachear resultado final
  return result;
}
```

---

## Referencia

- Consumido por: `Agentic_Mode.agent.md` PASO 1
- Script de escaneo: `.github/scripts/scan_project.py` v1.1.0 (incluye `monolith_analysis`)
- Umbral de chunking: 500,000 tokens o detección de monolito (confidence ≥ 0.40)
- Campos nuevos: `isMonolith`, `monolithConfidence`, `monolithSignals`, `architectureType`
