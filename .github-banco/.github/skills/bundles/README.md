# 📦 Skills Bundles

> **Última actualización**: 2026-01-12  
> **Arquitectura**: [Agentic Mode - Diagramas](../../../docs/diagrams/agentic-mode-diagramas.md)

## Descripción

Los **bundles** son meta-skills que agrupan múltiples skills relacionados en una sola referencia. Son utilizados por el **Agentic Mode** para cargar capacidades completas en los agentes especializados. Esto permite:

- ✅ **Reducir duplicación** en archivos `_core.instructions.md`
- ✅ **Simplificar declaraciones** en archivos `.agent.md`
- ✅ **Mantener consistencia** entre agentes similares
- ✅ **Actualización centralizada** de skills comunes

## Bundles Disponibles

| Bundle | Skills Incluidos | Agentes Target |
|--------|------------------|----------------|
| [core-foundation](./core-foundation/SKILL.md) | 6 skills core (anti-hallucination, prompting, etc.) | **TODOS** |
| [backend-analysis](./backend-analysis/SKILL.md) | core + OWASP + API design + clean architecture | Análisis Backend, Arquitecto Backend |
| [backend-security](./backend-security/SKILL.md) | core + OWASP Top 10 + CVE + encryption | Seguridad, CiberSeguridad, Vulnerabilidades |
| [frontend-quality](./frontend-quality/SKILL.md) | core + WCAG + Core Web Vitals + XSS/CSRF | Frontend (Dev, QA, Arquitecto) |
| [qa-testing](./qa-testing/SKILL.md) | core + test strategy + automation + coverage | Todos los agentes QA |
| [migration-standard](./migration-standard/SKILL.md) | core + strangler fig + feature flags + validation | Migración (Backend, Frontend, .NET, COBOL) |
| [architecture-design](./architecture-design/SKILL.md) | core + clean arch + DDD + microservices + C4 | Arquitectos (Aplicaciones, Backend, Frontend) |
| [data-analytics](./data-analytics/SKILL.md) | core + EDA + estadísticas + visualización + KPIs | Agent_Analista_Datos |
| [database-development](./database-development/SKILL.md) | core + SQL + NoSQL + ETL + stored procedures | Agent_Desarrollador_BD |
| [data-architecture](./data-architecture/SKILL.md) | core + Data Lakes + DW + Data Mesh + Governance | Agent_Arquitecto_Datos |
| [analysis-core](./analysis-core/SKILL.md) | core + assessment + code review + RCA + métricas | Orquestadores de Análisis |
| [development-core](./development-core/SKILL.md) | core + clean code + SOLID + testing patterns + DevOps | Agentes de Desarrollo |
| [architecture-core](./architecture-core/SKILL.md) | core + clean arch + hexagonal + C4 + ADR + patterns | Arquitectos de Solución |

## Cómo Usar

### En archivo `.agent.md`

```yaml
---
name: Agent_Ejemplo
description: Descripción del agente
skills:
  # Un bundle en lugar de 10+ skills individuales
  - .github/skills/bundles/backend-analysis
  
  # Skills adicionales específicos del agente
  - .github/skills/specific/my-custom-skill
---
```

### En archivo `_core.instructions.md`

```markdown
---
skills:
  - bundles/backend-analysis
---

# Agent_Ejemplo - Core Instructions

> ⚠️ **Skills cargados desde bundle**. No duplicar contenido aquí.

## Workflow Específico del Agente

[Solo lógica única de este agente, no duplicar skills]
```

## Herencia de Bundles

Todos los bundles extienden `core-foundation`:

```text
core-foundation
├── backend-analysis
├── backend-security
├── frontend-quality
├── qa-testing
├── migration-standard
├── architecture-design
├── data-analytics
├── database-development
├── data-architecture
├── analysis-core
├── development-core
└── architecture-core
```

Esto significa que declarar cualquier bundle especializado automáticamente incluye los skills de `core-foundation`.

## Crear un Nuevo Bundle

1. Crear carpeta: `.github/skills/bundles/[nombre-bundle]/`
2. Crear archivo `SKILL.md` con frontmatter:

```yaml
---
name: nombre-bundle
description: Descripción del bundle
version: 1.0.0
category: bundle
extends: bundles/core-foundation
includes:
  - bundles/core-foundation
  - category/skill-1
  - category/skill-2
triggers:
  - palabra clave 1
  - palabra clave 2
---
```

3. Documentar el workflow y formato de salida del bundle
4. Agregar a este README

## Migración de _core.instructions.md

### Antes (400+ líneas, duplicación)

```markdown
# Agent_X - Core

## Anti-alucinación
[30 líneas duplicadas del skill]

## Uso de herramientas
[50 líneas duplicadas del skill]

## OWASP Validation
[80 líneas duplicadas del skill]

...
```

### Después (80 líneas, sin duplicación)

```markdown
---
skills:
  - bundles/backend-analysis
---

# Agent_X - Core

> Skills cargados desde bundle.

## Workflow Específico
[Solo lógica única del agente]

## Reglas de Delegación
[Referencias a otros agentes]
```

## Reducción Esperada

| Agente | Antes | Después | Reducción |
|--------|-------|---------|-----------|
| Agent_Analisis_BackEnd | 327 líneas | ~80 líneas | 75% |
| Agent_Desarrollador_Backend | 541 líneas | ~100 líneas | 81% |
| Agent_QA_Backend | 689 líneas | ~120 líneas | 83% |
| **Promedio** | ~400 líneas | ~100 líneas | **75%** |

## Mantenimiento

- **Actualizar un skill**: Cambio en 1 archivo SKILL.md, afecta a todos los agentes
- **Agregar skill a bundle**: Editar `includes:` en el bundle, todos los agentes lo heredan
- **Deprecar skill**: Remover de `includes:` con migración gradual
