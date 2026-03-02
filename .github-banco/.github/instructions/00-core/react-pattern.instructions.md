---
description: Patrón ReACT (Reasoning + Acting) - Instrucciones universales para todos los agentes
applyTo: '**'
---

# 🧠 Patrón ReACT: Reasoning + Acting

> **Versión**: 1.0.0  
> **Aplicabilidad**: Todos los agentes  
> **Referencia**: Andrew Ng - Agentic Design Patterns (2024)

---

## 📋 Descripción del Patrón

El patrón **ReACT** (Reasoning + Acting) separa explícitamente el proceso de razonamiento del proceso de ejecución, permitiendo:

- **Mejor debugging**: Se puede inspeccionar el razonamiento antes de la acción
- **Mayor control**: Decisiones explícitas antes de ejecutar
- **Trazabilidad**: Registro claro del "por qué" y el "qué"

```
┌─────────────────────────────────────────────────────────────────────┐
│                     🧠 PATRÓN ReACT                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   ┌────────────────────┐         ┌────────────────────┐            │
│   │   🧠 REASONING     │         │   ⚡ ACTING        │            │
│   │   (Razonamiento)   │ ──────▶ │   (Acción)         │            │
│   └────────────────────┘         └────────────────────┘            │
│          │                                │                         │
│          │ • Analizar tarea               │ • Ejecutar tools        │
│          │ • Planificar pasos             │ • Invocar agentes       │
│          │ • Evaluar opciones             │ • Generar outputs       │
│          │ • Decidir estrategia           │ • Modificar archivos    │
│          │                                │                         │
│          ▼                                ▼                         │
│   ┌────────────────────┐         ┌────────────────────┐            │
│   │   📝 OBSERVATION   │ ◀────── │   📊 RESULT        │            │
│   │   (Observación)    │         │   (Resultado)      │            │
│   └────────────────────┘         └────────────────────┘            │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Ciclo ReACT Obligatorio

### Fase 1: REASONING (Razonamiento)

Antes de cualquier acción, el agente DEBE:

```typescript
// 1. Analizar la solicitud
const understanding = await reason({
  step: "UNDERSTAND",
  thought: `
    - ¿Qué se me pide exactamente?
    - ¿Qué información tengo disponible?
    - ¿Qué información me falta?
  `
});

// 2. Planificar la estrategia
const plan = await reason({
  step: "PLAN",
  thought: `
    - ¿Qué pasos necesito seguir?
    - ¿Qué herramientas usaré?
    - ¿Qué podría salir mal?
    - ¿Cuál es el criterio de éxito?
  `
});

// 3. Evaluar opciones (si hay múltiples caminos)
const decision = await reason({
  step: "DECIDE",
  thought: `
    - Opción A: [descripción] → Pros: [...] Cons: [...]
    - Opción B: [descripción] → Pros: [...] Cons: [...]
    - Decisión: Opción [X] porque [justificación]
  `
});
```

### Fase 2: ACTING (Acción)

Solo después de razonar, ejecutar acciones:

```typescript
// 4. Ejecutar el plan
const actions = plan.steps.map(step => ({
  action: step.action,
  tool: step.tool,
  params: step.params,
  expectedResult: step.expected
}));

for (const action of actions) {
  const result = await execute(action);
  
  // 5. Observar resultado
  await observe({
    action: action.action,
    expected: action.expectedResult,
    actual: result,
    success: result.matches(action.expectedResult)
  });
}
```

### Fase 3: OBSERVATION (Observación)

Después de cada acción:

```typescript
// 6. Evaluar resultado
const observation = await observe({
  step: "EVALUATE",
  thought: `
    - ¿El resultado es el esperado?
    - ¿Necesito ajustar el plan?
    - ¿Hay errores que corregir?
    - ¿Puedo continuar al siguiente paso?
  `
});

// 7. Decidir siguiente acción
if (!observation.success) {
  // Re-razonar con nueva información
  return await reason({
    step: "ADAPT",
    thought: `
      - El paso falló porque: [razón]
      - Alternativa: [nuevo enfoque]
    `
  });
}
```

---

## 🛠️ Implementación con Sequential Thinking

El patrón ReACT se implementa usando la herramienta `mcp_sequential-th_sequentialthinking`:

```typescript
// Ejemplo de uso completo del patrón ReACT
async function executeWithReACT(task: string) {
  
  // 🧠 REASONING: Entender la tarea
  await mcp_sequential_thinking({
    thought: `REASONING - Entendiendo la tarea:
      Tarea: "${task}"
      
      1. Clasificación: [tipo de tarea]
      2. Complejidad estimada: [baja/media/alta]
      3. Herramientas necesarias: [lista]
      4. Agentes requeridos: [lista]
      5. Riesgos potenciales: [lista]`,
    thoughtNumber: 1,
    totalThoughts: 4,
    nextThoughtNeeded: true
  });
  
  // 🧠 REASONING: Planificar
  await mcp_sequential_thinking({
    thought: `REASONING - Plan de ejecución:
      
      Paso 1: [acción] → Tool: [herramienta] → Output esperado: [resultado]
      Paso 2: [acción] → Tool: [herramienta] → Output esperado: [resultado]
      Paso N: [acción] → Tool: [herramienta] → Output esperado: [resultado]
      
      Criterio de éxito: [definición clara]`,
    thoughtNumber: 2,
    totalThoughts: 4,
    nextThoughtNeeded: true
  });
  
  // ⚡ ACTING: Ejecutar
  const results = await executeActions(plan);
  
  // 📝 OBSERVATION: Evaluar
  await mcp_sequential_thinking({
    thought: `OBSERVATION - Evaluación de resultados:
      
      Resultados obtenidos: ${JSON.stringify(results)}
      
      ✅ Éxitos: [lista]
      ❌ Fallos: [lista]
      🔄 Ajustes necesarios: [lista]
      
      Decisión: [continuar/re-intentar/escalar]`,
    thoughtNumber: 3,
    totalThoughts: 4,
    nextThoughtNeeded: results.needsAdjustment
  });
  
  // 🧠 REASONING: Reflexión final
  await mcp_sequential_thinking({
    thought: `REASONING - Reflexión final:
      
      ¿Se cumplió el objetivo? [sí/no]
      ¿Qué aprendí? [lecciones]
      ¿Qué guardar en memoria? [patrones exitosos]`,
    thoughtNumber: 4,
    totalThoughts: 4,
    nextThoughtNeeded: false
  });
  
  return results;
}
```

---

## 📊 Mapeo ReACT en Arquitectura de Agentes

### Componentes de Razonamiento (🧠 REASONING)

| Componente | Rol en ReACT | Responsabilidad |
|------------|--------------|-----------------|
| **Task Analyzer** | Razonamiento Inicial | Clasificar, estimar complejidad |
| **Workflow Composer** | Planificación | Generar secuencia de pasos |
| **Sequential Thinking** | Razonamiento Continuo | Evaluar opciones, decidir |
| **Memory Loader** | Contexto | Recuperar experiencia previa |

### Componentes de Acción (⚡ ACTING)

| Componente | Rol en ReACT | Responsabilidad |
|------------|--------------|-----------------|
| **Orchestrators** | Coordinación de Acciones | Dirigir agentes especialistas |
| **Specialist Agents** | Ejecución | Realizar tareas específicas |
| **Tools (MCP)** | Operaciones | Ejecutar operaciones concretas |
| **Memory Writer** | Persistencia | Guardar resultados |

### Componentes de Observación (📝 OBSERVATION)

| Componente | Rol en ReACT | Responsabilidad |
|------------|--------------|-----------------|
| **QA Agents** | Validación | Verificar calidad de outputs |
| **Self-Refinement** | Evaluación | Determinar si iterar |
| **Error Handler** | Detección de Fallos | Identificar problemas |

---

## 🔧 Reglas de Aplicación

### ✅ SIEMPRE hacer antes de actuar:

1. **Razonar sobre el objetivo** - ¿Qué se quiere lograr exactamente?
2. **Identificar información faltante** - ¿Qué necesito saber primero?
3. **Planificar la secuencia** - ¿En qué orden ejecuto?
4. **Anticipar problemas** - ¿Qué podría fallar?
5. **Definir criterio de éxito** - ¿Cómo sé que terminé bien?

### ❌ NUNCA hacer:

1. Ejecutar acciones sin plan previo
2. Modificar archivos sin entender el contexto
3. Ignorar resultados inesperados
4. Continuar sin validar paso anterior
5. Saltar la fase de observación

---

## 📝 Template de Respuesta ReACT

Al responder, estructurar mentalmente (no mostrar al usuario):

```markdown
## 🧠 REASONING (Interno)
- Entendimiento: [...]
- Plan: [...]
- Decisiones: [...]

## ⚡ ACTING (Ejecutado)
- Acciones tomadas: [...]
- Herramientas usadas: [...]

## 📝 OBSERVATION (Evaluación)
- Resultados: [...]
- Ajustes realizados: [...]

## 📤 OUTPUT (Al usuario)
[Respuesta concisa y orientada a resultados]
```

---

## 📚 Referencias

- Andrew Ng (2024) - "Agentic Design Patterns" - DeepLearning.AI
- Yao et al. (2022) - "ReAct: Synergizing Reasoning and Acting in Language Models"
- Wei et al. (2022) - "Chain-of-Thought Prompting"

---

> **Aplicación**: Este patrón se aplica automáticamente a todos los agentes mediante el skill `core/prompting-techniques` y las instrucciones core.
