---
name: subagent-delegation
description: Delegación de tareas a sub-agentes especializados, orquestación de agentes, routing de requests, y coordinación multi-agent.
includesReferences: true
triggers:
  - subagent
  - agent delegation
  - multi-agent
  - orchestration
---

# 🤖 Subagent Delegation

> **Progressive Disclosure**: Implementaciones completas en `references/`.

## 🎯 Cuándo Usar

- Tareas complejas multi-dominio
- Especialización por área
- Paralelización de trabajo
- Coordinación de agentes

## Quick Reference

```python
# Agent dispatcher
def dispatch_to_agent(task):
    if task.domain == 'security':
        return SecurityAgent().execute(task)
    elif task.domain == 'performance':
        return PerformanceAgent().execute(task)
    
# Parallel execution
results = await asyncio.gather(
    agent1.analyze(code),
    agent2.test(code),
    agent3.document(code)
)

# Sequential workflow
result1 = await agent1.process(input)
result2 = await agent2.process(result1)
return result2
```

→ Guía completa: [references/delegation-patterns.md](references/delegation-patterns.md)

## Checklist

- [ ] Definir responsabilidades claras
- [ ] Implementar routing logic
- [ ] Manejar timeouts
- [ ] Consolidar resultados
- [ ] Error handling entre agentes

## Referencias

| Archivo | Contenido |
|---------|-----------|
| [delegation-patterns.md](references/delegation-patterns.md) | Routing, orchestration, coordination |

---
**Versión**: 1.0.0 | **Líneas**: ~70 (desde 619)
