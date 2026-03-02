---
name: backend-analysis
description: Bundle COMPLETO de skills para análisis de aplicaciones Backend. Incluye TODOS los skills de backend/, desarrollo y optimización.
version: 3.0.0
priority: 3
degreesOfFreedom: 2
category: bundles
includesReferences: false
triggers:
  - backend
  - analysis
source: nttdata-pe-team-ai/.github-private
---

# 🔍 Backend Analysis Bundle

## Descripción

Bundle especializado para **análisis de aplicaciones Backend**. Extiende `core-foundation` con skills de seguridad, arquitectura y diseño de APIs.

## Skills Incluidos

### Base (Heredados de `core-foundation`)
- `universal-principles`, `anti-hallucination`, `tool-optimization`
- `prompting-techniques`, `memory-system`, `response-format`

### Específicos de Backend Analysis

| Skill | Propósito | Trigger |
|-------|-----------|---------|
| `owasp-top10-validation` | Validación OWASP Top 10 | "seguridad", "vulnerabilidad" |
| `secrets-detection` | Detectar secretos expuestos | "secrets", "credentials" |
| `framework-detection` | Detectar framework y versión | Siempre (inicio) |
| `dependency-mapping` | Mapear dependencias | "dependencias", "imports" |
| `clean-architecture` | Validar arquitectura limpia | "capas", "arquitectura" |
| `api-design` | Evaluar diseño de APIs | "API", "endpoints" |
| `database-patterns` | Patrones de acceso a datos | "repository", "query" |

## Workflow de Análisis Backend

```mermaid
graph TD
    A[Inicio] --> B[framework-detection]
    B --> C{Framework?}
    C -->|Spring Boot| D[Cargar spring-patterns]
    C -->|NestJS| E[Cargar nodejs-patterns]
    C -->|Django/FastAPI| F[Cargar python-patterns]
    C -->|Laravel| G[Cargar php-patterns]
    D --> H[owasp-top10-validation]
    E --> H
    F --> H
    G --> H
    H --> I[secrets-detection]
    I --> J[dependency-mapping]
    J --> K[clean-architecture]
    K --> L[api-design]
    L --> M[database-patterns]
    M --> N[Generar Reporte]
```

## Checklist de Análisis

```typescript
// Ejecutar en orden
const analysis = {
  // 1. Detección
  framework: await detectFramework(),
  version: await detectVersion(),
  
  // 2. Seguridad OWASP
  injection: await checkInjection(),        // A03:2021
  brokenAuth: await checkBrokenAuth(),      // A07:2021
  xss: await checkXSS(),                    // A03:2021
  
  // 3. Secretos
  hardcodedSecrets: await detectSecrets(),
  envVariables: await checkEnvUsage(),
  
  // 4. Arquitectura
  layers: await detectLayers(),
  coupling: await measureCoupling(),
  cohesion: await measureCohesion(),
  
  // 5. API Design
  restCompliance: await checkRestPrinciples(),
  documentation: await checkApiDocs(),
  versioning: await checkVersioning(),
  
  // 6. Database
  repositoryPattern: await checkRepository(),
  queryOptimization: await analyzeQueries()
};
```

## Formato de Reporte

```markdown
# 📊 Análisis Backend - [Proyecto]

## Framework Detectado
- **Framework**: [Spring Boot/NestJS/Django/...]
- **Versión**: [X.Y.Z]
- **Build**: [Maven/Gradle/npm/pip/...]

## 🛡️ Seguridad (OWASP Top 10)

| Vulnerabilidad | Estado | Ubicación | Severidad |
|----------------|--------|-----------|-----------|
| A03 Injection | ⚠️ Detectado | UserService.java:45 | CRÍTICO |
| A07 Broken Auth | ✅ OK | - | - |

## 📦 Dependencias

| Dependencia | Versión | CVE | Acción |
|-------------|---------|-----|--------|
| spring-boot | 2.7.0 | CVE-2022-... | ACTUALIZAR |

## 🏛️ Arquitectura

- **Capas detectadas**: Controller → Service → Repository
- **Acoplamiento (Ce)**: 12 (Bajo ✅)
- **Cohesión**: Alta ✅

## ✅ Resumen

- **Total Issues**: X críticos, Y altos, Z medios
- **Cobertura OWASP**: 8/10 validaciones
- **Próximo paso**: [Recomendación]
```

## Uso

### En `.agent.md`

```yaml
skills:
  - .github/skills/bundles/backend-analysis
```

### En `_core.instructions.md`

```markdown
---
skills:
  - bundles/backend-analysis
---

# Agent_Analisis_BackEnd - Core

> Skills cargados desde bundle. No duplicar.

## Lógica Específica

[Solo reglas de delegación y workflows únicos]
```

## Agentes que Usan este Bundle

- `Agent_Analisis_BackEnd`
- `Agent_Arquitecto_Backend`
- `Agent_Assessment_Aplicaciones` (parcial)
