---
name: agent-helpers
description: Funciones auxiliares para sistemas de memoria y delegación entre agentes
version: 3.0.0
priority: 1
degreesOfFreedom: 2
category: core
includesReferences: false
triggers:
  - agent
  - helpers
source: nttdata-pe-team-ai/.github-private
---

# 🛠️ Agent Helpers Skill

## Descripción

Este skill proporciona funciones auxiliares implementadas en TypeScript para los sistemas de memoria y delegación entre agentes. Las funciones aquí definidas son pseudocódigo que ilustra la lógica que los agentes deben seguir.

## Archivo de Script

`.github/scripts/agent-helpers.ts` - 1500+ líneas de funciones helper

## Categorías de Funciones

### 1. Core Helpers

#### extractProjectName
Extrae el nombre del proyecto desde un path.

```typescript
extractProjectName(projectPath: string): string

// Detecta automáticamente:
// - .sln (soluciones .NET)
// - .csproj (proyectos C#)
// - package.json (Node.js)
// - pom.xml (Maven/Java)

// Ejemplo:
extractProjectName('/home/user/MyProject.sln') // => 'MyProject'
extractProjectName('/app/package.json') // => 'app'
```

#### extractDate
Extrae fecha de contenido de memoria.

```typescript
extractDate(memoryContent: string): string

// Patrones soportados:
// - "Último análisis: 2026-01-08"
// - "lastAnalysis": "2026-01-08T10:30:00"
// - "Fecha: 2026-01-08"
```

#### getSectionForPreference
Obtiene la sección correspondiente a una categoría de preferencia.

```typescript
getSectionForPreference(category: string): string

// Mapeo:
// 'arquitectura' => 'Preferencias Arquitectura'
// 'seguridad' => 'Preferencias Seguridad'
// 'testing' => 'Preferencias Testing'
```

### 2. Memory Helpers

#### parseCVEsFromMemory
Parsea CVEs desde contenido de memoria.

```typescript
interface CVE {
  id: string;       // CVE-2024-1234
  severity: string; // Critical, High, Medium, Low
  package: string;  // Nombre del paquete afectado
  fix: string;      // Acción de remediación
}

parseCVEsFromMemory(cveMemory: string): CVE[]

// Formatos soportados:
// - Pipe-separated: CVE-2024-1234 | Critical | pkg | Upgrade
// - Markdown table: | CVE-2024-1234 | Critical | pkg | Upgrade |
```

#### findSimilarInContent
Búsqueda fuzzy de patrones similares en contenido.

```typescript
findSimilarInContent(content: string, searchContext: string): string | null

// Implementa matching básico por keywords
// Retorna null si no hay coincidencias
```

### 3. Delegation Helpers

#### determineAppropriateAgent
Determina el agente apropiado para una tarea.

```typescript
interface AgentMatch {
  agent: string;
  confidence: number;  // 0-1
  reason: string;
}

determineAppropriateAgent(task: string, context: object): AgentMatch

// Analiza el task y contexto para sugerir:
// - Agent_Analisis_Seguridad para CVEs
// - Agent_CodeReview para revisión de código
// - Agent_Desarrollador_* para implementación
```

#### buildDelegationContext
Construye el contexto necesario para delegación.

```typescript
interface DelegationContext {
  taskDescription: string;
  relevantFiles: string[];
  memoryReferences: string[];
  constraints: string[];
  expectedOutput: string;
}

buildDelegationContext(task: string, options: object): DelegationContext
```

### 4. Validation Helpers

#### validateMemoryPath
Valida que un path de memoria sea correcto.

```typescript
validateMemoryPath(memoryPath: string): {
  valid: boolean;
  normalized: string;
  errors: string[];
}

// Valida:
// - Empieza con /memories/
// - No contiene caracteres inválidos
// - Path normalizado para el OS
```

#### validateAgentOutput
Valida que la salida de un agente cumpla el formato esperado.

```typescript
validateAgentOutput(output: string, expectedFormat: string): {
  valid: boolean;
  missingFields: string[];
  extraFields: string[];
}
```

### 5. Format Helpers

#### formatFindingsTable
Formatea hallazgos como tabla Markdown.

```typescript
interface Finding {
  id: string;
  severity: string;
  title: string;
  location: string;
}

formatFindingsTable(findings: Finding[]): string

// Genera:
// | ID | Severity | Title | Location |
// |----|----------|-------|----------|
// | F1 | HIGH     | SQL.. | file.ts:10 |
```

#### formatProgressReport
Genera reporte de progreso de tarea.

```typescript
formatProgressReport(completed: number, total: number, items: string[]): string

// Genera:
// ## Progreso: 5/10 (50%)
// ✅ Item 1
// ✅ Item 2
// ⏳ Item 3
```

### 6. Analysis Helpers

#### detectTechnologyStack
Detecta el stack tecnológico de un proyecto.

```typescript
interface TechStack {
  language: string;
  framework: string;
  buildTool: string;
  testFramework: string;
  version: string;
}

detectTechnologyStack(projectPath: string): TechStack

// Analiza archivos de configuración para detectar:
// - .csproj => .NET / C#
// - package.json => Node.js / npm
// - pom.xml => Java / Maven
// - requirements.txt => Python / pip
```

#### calculateTechnicalDebt
Calcula métricas de deuda técnica.

```typescript
interface DebtMetrics {
  score: number;          // 0-100
  category: string;       // low, medium, high, critical
  hours_to_fix: number;   // Estimación de horas
  priority_items: string[];
}

calculateTechnicalDebt(analysisResults: object): DebtMetrics
```

## Uso en Agentes

### Importar Funciones

Los agentes deben traducir estas funciones a sus operaciones. Ejemplo conceptual:

```markdown
## Instrucciones de Uso de Helpers

Cuando necesites extraer el nombre del proyecto:
1. Revisar el contenido de `.github/scripts/agent-helpers.ts`
2. Aplicar la lógica de `extractProjectName`:
   - Buscar archivos .sln, .csproj, package.json, pom.xml
   - Extraer nombre del match
   - Fallback: usar último directorio del path
```

### Referencia desde Instructions

```markdown
<!-- En archivo .instructions.md -->
Para el sistema de memoria, utilizar las funciones definidas en:
`.github/scripts/agent-helpers.ts`

Funciones clave:
- `extractProjectName()` para identificar proyectos
- `parseCVEsFromMemory()` para procesar CVEs almacenados
- `formatFindingsTable()` para presentar resultados
```

## Dependencias

El script es TypeScript puro, sin dependencias externas:
- Solo usa APIs de Node.js (`fs`, `path`)
- Puede ejecutarse con `ts-node` o compilarse a JS

## Best Practices

1. **Consultar el script** antes de implementar lógica similar
2. **Reutilizar patrones** de validación y formateo
3. **Seguir convenciones** de naming y estructuras
4. **Mantener consistencia** con formatos de memoria
5. **Documentar extensiones** si se agregan nuevas funciones
