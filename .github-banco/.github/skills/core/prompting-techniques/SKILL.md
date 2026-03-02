---
name: prompting-techniques
description: Técnicas avanzadas de prompt engineering para agentes IA. Zero-shot, Few-shot, CoT, ToT, GoT, ReAct, PAL, Reflexion, RAG.
version: 3.0.0
priority: CRITICAL
degreesOfFreedom: medium
category: core
source: https://www.promptingguide.ai/
includesReferences: true
triggers:
  - prompt engineering
  - chain of thought
  - few-shot
  - zero-shot
  - ReAct
  - razonamiento LLM
  - tree of thoughts
  - graph of thoughts
---

# 🧠 Prompting Techniques

> **Fuente**: [Prompt Engineering Guide](https://www.promptingguide.ai/)  
> **Versión**: 3.0.0 con Progressive Disclosure

---

## 🎯 Cuándo Usar Este Skill

- Diseñar flujos de razonamiento en agentes
- Combinar técnicas para tareas complejas
- Optimizar calidad y precisión de respuestas
- Evitar alucinaciones y errores de razonamiento

---

## 📊 Taxonomía de Técnicas

| Categoría | Técnicas | Uso |
|-----------|----------|-----|
| **Básicas** | Zero-shot, Few-shot | Tareas simples |
| **Razonamiento** | CoT, Self-Consistency, ToT, GoT | Problemas complejos |
| **Especializadas** | PAL, ReAct, Prompt Chaining | Con herramientas |
| **Validación** | Reflexion, Self-Refine | Mejora iterativa |
| **Contextuales** | RAG | Siempre primero |

---

## ✅ Resumen de Técnicas

### Básicas

| Técnica | Descripción | Cuándo Usar |
|---------|-------------|-------------|
| **Zero-shot** | Instrucción directa sin ejemplos | Tareas simples |
| **Few-shot** | 3-5 ejemplos demostrativos | Formato específico |

> 📖 **Detalle**: [references/basic-techniques.md](references/basic-techniques.md)

### Razonamiento

| Técnica | Descripción | Cuándo Usar |
|---------|-------------|-------------|
| **CoT** | Razonamiento paso a paso | Problemas lógicos |
| **Self-Consistency** | Múltiples caminos + consenso | Decisiones críticas |
| **ToT** | Exploración con backtracking | Diseño con alternativas |
| **GoT** | Grafo con agregación y refinamiento | Optimización compleja |

> 📖 **Detalle**: [references/reasoning-techniques.md](references/reasoning-techniques.md)

### Especializadas y Validación

| Técnica | Descripción | Cuándo Usar |
|---------|-------------|-------------|
| **ReAct** | Reasoning + Acting con herramientas | Debugging, investigación |
| **PAL** | Generar código para validar | Cálculos, transformaciones |
| **Prompt Chaining** | Subtareas encadenadas | Flujos multi-paso |
| **Reflexion** | Auto-evaluación iterativa | Code review, refactoring |
| **RAG** | Contexto del workspace | **SIEMPRE PRIMERO** |

> 📖 **Detalle**: [references/advanced-techniques.md](references/advanced-techniques.md)

---

## 🎯 Quick Reference

### Zero-shot CoT

```markdown
[Instrucción]
Pensemos paso a paso.
```

### Few-shot

```markdown
Ejemplo 1: [input] → [output]
Ejemplo 2: [input] → [output]
Ahora: [nuevo input] →
```

### ReAct Pattern

```markdown
Thought: [Razonamiento sobre qué hacer]
Action: [Herramienta a usar]
Observation: [Resultado de la acción]
```

### Reflexion

```markdown
## Intento 1: [Solución]
## Reflexión: ❌ [Problema 1] ❌ [Problema 2]
## Intento 2: [Solución mejorada]
```

---

## 📋 Técnicas Recomendadas por Dominio

| Caso de Uso | Técnicas Recomendadas |
|-------------|----------------------|
| **Análisis** | CoT, ToT, GoT, RAG, Self-Consistency |
| **Diseño** | Prompt Chaining, CoT, Self-Consistency, GoT |
| **Desarrollo** | PAL, ReAct, ToT, GoT, Reflexion |
| **Aseguramiento de calidad (QA)** | CoT, Self-Consistency, PAL, ToT |
| **Despliegue** | PAL, ReAct, RAG, CoT |
| **Monitoreo y Operaciones** | GoT, ReAct, Self-Consistency, PAL, RAG |
| **Mantenimiento** | ToT, GoT, Reflexion, ReAct, PAL |
| **Atención de incidencias** | CoT, GoT, ReAct, Reflexion, PAL, Self-Consistency |
| **Modernización** | GoT, RAG, Self-Consistency, ToT, CoT |

### Combinaciones Secuenciales por Tarea

| Tarea | Técnicas | Orden |
|-------|----------|-------|
| **Análisis de código** | RAG → CoT → GoT → Self-Consistency | 1-2-3-4 |
| **Debugging** | RAG → ReAct → CoT → PAL | 1-2-3-4 |
| **Diseño arquitectónico** | RAG → Prompt Chaining → ToT → Self-Consistency | 1-2-3-4 |
| **Desarrollo features** | RAG → PAL → ReAct → Reflexion | 1-2-3-4 |
| **QA / Test planning** | RAG → CoT → Self-Consistency → PAL | 1-2-3-4 |
| **Despliegue / IaC** | RAG → PAL → ReAct → CoT | 1-2-3-4 |
| **Monitoreo** | RAG → GoT → ReAct → Self-Consistency | 1-2-3-4 |
| **Incidencias / RCA** | RAG → CoT → ReAct → Reflexion | 1-2-3-4 |
| **Modernización / Migración** | RAG → GoT → Self-Consistency → ToT | 1-2-3-4 |

---

## ⚠️ Anti-Patrones

| Anti-Patrón | Problema | Solución |
|-------------|----------|----------|
| Saltar RAG | Sin contexto del proyecto | Cargar memoria primero |
| Solo CoT sin herramientas | No verifica en código real | Combinar con ReAct |
| Few-shot con ejemplos incorrectos | Replica errores | Validar ejemplos |
| Ignorar Reflexion | Primera solución sin iteración | Auto-evaluar al menos 1x |
| Prompts muy largos | Pérdida de contexto | Usar Prompt Chaining |

---

## 📚 Referencias Detalladas

| Documento | Contenido |
|-----------|-----------|
| [basic-techniques.md](references/basic-techniques.md) | Zero-shot, Few-shot con ejemplos |
| [reasoning-techniques.md](references/reasoning-techniques.md) | CoT, Self-Consistency, ToT, GoT |
| [advanced-techniques.md](references/advanced-techniques.md) | ReAct, PAL, Chaining, Reflexion, RAG |

---

## 🔗 Recursos Externos

- [Prompt Engineering Guide](https://www.promptingguide.ai/)
- Wei et al. (2022) - Chain-of-Thought
- Yao et al. (2023) - Tree of Thoughts
- Besta et al. (2023) - Graph of Thoughts

---

*Versión 3.0.0 - Refactorizado con Progressive Disclosure*
