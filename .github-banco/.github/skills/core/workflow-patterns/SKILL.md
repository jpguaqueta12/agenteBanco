---
name: workflow-patterns
description: Patrones de workflow estándar para agentes - GATHER-ANALYZE-GENERATE-VALIDATE (GAGV). Framework de 4 fases obligatorio para todos los agentes. Usar en cualquier tarea que requiera análisis o generación de código.
version: 3.0.0
priority: 1
degreesOfFreedom: 2
category: core
includesReferences: false
triggers:
  - workflow
  - patterns
source: nttdata-pe-team-ai/.github-private
---

# Workflow Standard Patterns

## Cuándo usar este skill
- Ejecutar cualquier tarea de análisis
- Generar código o documentación
- Validar cambios realizados
- Estructurar flujo de trabajo del agente

## GAGV Framework (4 Fases Obligatorias)

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    GAGV - Workflow Estándar                             │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  1. GATHER (Recopilar)         ──────────────────────────────►         │
│     ├── read_file, list_dir                                            │
│     ├── grep_search, semantic_search                                   │
│     └── list_code_usages, get_errors                                   │
│                                                                         │
│  2. ANALYZE (Analizar)         ──────────────────────────────►         │
│     ├── think (razonamiento interno)                                   │
│     ├── sequentialthinking (problemas complejos)                       │
│     └── Aplicar skills especializados                                  │
│                                                                         │
│  3. GENERATE (Generar)         ──────────────────────────────►         │
│     ├── create_file (nuevos archivos)                                  │
│     ├── replace_string_in_file (ediciones simples)                     │
│     └── multi_replace_string_in_file (ediciones múltiples)             │
│                                                                         │
│  4. VALIDATE (Validar)         ──────────────────────────────►         │
│     ├── codacy_cli_analyze (OBLIGATORIO)                               │
│     ├── get_errors (verificar compilación)                             │
│     └── runTests (ejecutar tests afectados)                            │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

## Fase 1: GATHER (Recopilación)

### Herramientas por Prioridad

```typescript
// 1. Estructura general
await list_dir({ path: "/workspace" });

// 2. Búsqueda específica
await file_search({ query: "**/*.cs" });  // Por patrón
await grep_search({ query: "class.*Service", isRegexp: true });  // Por contenido

// 3. Lectura de archivos
await read_file({ filePath: "path/to/file.cs", startLine: 1, endLine: 100 });

// 4. Referencias de código
await list_code_usages({ symbolName: "OrderService" });
```

### Cantidad Mínima de Contexto

| Tipo de Tarea | Archivos Mínimos | Contexto Requerido |
|---------------|------------------|-------------------|
| Bug fix | 3-5 | Archivo afectado + dependencias |
| Feature nueva | 5-10 | Módulo completo + interfaces |
| Refactoring | 10-20 | Toda la jerarquía de dependencias |
| Migración | 20+ | Proyecto completo |

---

## Fase 2: ANALYZE (Análisis)

### Razonamiento Estructurado

```typescript
// Para problemas simples (1-3 pasos)
await think({
  thought: "El error está en la línea 45 porque...",
  thoughtNumber: 1,
  totalThoughts: 2,
  nextThoughtNeeded: true
});

// Para problemas complejos (4+ pasos)
await sequentialthinking({
  thought: "Paso 1: Identificar dependencias...",
  thoughtNumber: 1,
  totalThoughts: 6,
  nextThoughtNeeded: true
});
```

### Patrones de Análisis

| Patrón | Cuándo Usar | Ejemplo |
|--------|-------------|---------|
| Top-Down | Entender sistema completo | Análisis de arquitectura |
| Bottom-Up | Debugging específico | Error en función |
| Inside-Out | Impacto de cambio | Refactoring de interface |

---

## Fase 3: GENERATE (Generación)

### Selección de Herramienta

```typescript
// Archivo nuevo
await create_file({
  filePath: "/path/to/new/file.cs",
  content: "// Contenido completo..."
});

// Edición simple (1 cambio)
await replace_string_in_file({
  filePath: "/path/to/file.cs",
  oldString: "texto original con contexto",
  newString: "texto nuevo con contexto"
});

// Ediciones múltiples (PREFERIDO para eficiencia)
await multi_replace_string_in_file({
  explanation: "Actualizar imports y añadir método",
  replacements: [
    { filePath: "file1.cs", oldString: "...", newString: "..." },
    { filePath: "file2.cs", oldString: "...", newString: "..." }
  ]
});
```

### Reglas de Edición

1. **Incluir 3-5 líneas de contexto** antes y después del cambio
2. **Nunca usar marcadores** como `// ... existing code ...`
3. **Preservar indentación** exactamente
4. **Cambios atómicos** - cada reemplazo debe ser independiente

---

## Fase 4: VALIDATE (Validación)

### Validación Obligatoria

```typescript
// SIEMPRE después de editar código
const analysis = await codacy_cli_analyze({
  rootPath: "/workspace",
  file: "path/to/edited/file.cs"
});

// Verificar errores de compilación
const errors = await get_errors({
  filePaths: ["/path/to/edited/file.cs"]
});

// Ejecutar tests relacionados
await runTests({
  files: ["/path/to/related.test.cs"],
  mode: "run"
});
```

### Criterios de Éxito

| Validación | Criterio | Acción si Falla |
|------------|----------|-----------------|
| Análisis estático | 0 errores nuevos | Corregir antes de continuar |
| Compilación | Sin errores | Revisar sintaxis |
| Tests | 100% pasando | Actualizar tests o código |

---

## Workflow Completo - Ejemplo

```typescript
// === FASE 1: GATHER ===
const files = await list_dir({ path: "/src" });
const serviceCode = await read_file({ 
  filePath: "/src/OrderService.cs",
  startLine: 1, 
  endLine: 200 
});
const usages = await list_code_usages({ symbolName: "CreateOrder" });

// === FASE 2: ANALYZE ===
await think({
  thought: "El método CreateOrder tiene N+1 queries...",
  thoughtNumber: 1,
  totalThoughts: 3,
  nextThoughtNeeded: true
});

// === FASE 3: GENERATE ===
await replace_string_in_file({
  filePath: "/src/OrderService.cs",
  oldString: `foreach (var item in order.Items)
    {
        var product = _repository.GetProduct(item.ProductId);`,
  newString: `var productIds = order.Items.Select(i => i.ProductId).ToList();
var products = await _repository.GetProductsAsync(productIds);
foreach (var item in order.Items)
    {
        var product = products[item.ProductId];`
});

// === FASE 4: VALIDATE ===
await codacy_cli_analyze({
  rootPath: "/workspace",
  file: "src/OrderService.cs"
});

await runTests({
  files: ["/tests/OrderServiceTests.cs"]
});
```

---

## Anti-Patterns a Evitar

| Anti-Pattern | Problema | Solución |
|--------------|----------|----------|
| Skip GATHER | Ediciones sin contexto | Siempre leer primero |
| Skip VALIDATE | Código roto | Siempre validar después |
| Over-GATHER | Tokens desperdiciados | Leer solo lo necesario |
| Parallel GENERATE | Conflictos de edición | Secuencial para mismo archivo |

---

## Referencias

- Ver herramientas: `#skill:mcp-tools`
- Ver anti-alucinación: `#skill:anti-hallucination`
- Ver optimización: `#skill:tool-optimization`
