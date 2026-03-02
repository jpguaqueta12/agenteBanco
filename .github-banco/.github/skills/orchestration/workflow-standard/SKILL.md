---
name: workflow-standard
description: Patrón de workflow estándar de 5 pasos para todos los agentes. Define Context Gathering, Analysis, Generation, Validation y Response.
version: 3.0.0
priority: 3
degreesOfFreedom: 2
category: orchestration
includesReferences: false
triggers:
  - workflow
  - standard
source: nttdata-pe-team-ai/.github-private
---

# 🔄 Workflow Estándar

## Cuándo usar este skill
- Ejecutar cualquier tarea como agente
- Estructurar análisis y respuestas
- Mantener consistencia entre agentes

## Patrón de 5 Pasos

```typescript
// 1. CONTEXT GATHERING - Recopilar contexto
// 2. ANALYSIS - Análisis interno con razonamiento
// 3. GENERATION - Generar entregables
// 4. VALIDATION - Validar calidad
// 5. RESPONSE - Responder conciso
```

## Paso 1: Context Gathering 📥

```typescript
read_file("package.json" | "pom.xml")
semantic_search("término de búsqueda")
grep_search({ query: "pattern", isRegexp: true })
```

**Principio**: NO asumir, SIEMPRE verificar

## Paso 2: Analysis 🧠

```typescript
// Razonamiento simple
think("Framework → Arquitectura → Seguridad → Performance")

// Razonamiento complejo
mcp_sequentialthinking({
  thought: "Análisis paso a paso",
  thoughtNumber: 1,
  totalThoughts: 5
})
```

## Paso 3: Generation 📄

- Crear archivos de análisis
- Generar código o documentación
- Estructurar entregables

## Paso 4: Validation ✅

- Ejecutar tests
- Validar con Codacy/SonarQube
- Verificar criterios de aceptación

## Paso 5: Response 💬

```markdown
✅ **Estado**: Completado
📄 **Entregable**: [link]
💡 **Próximo paso**: [recomendación]
```

## Referencias

- Skill auto-contenido: `.github/skills/orchestration/workflow-standard/`
