---
name: skill-creator
description: Guía completa para crear skills de alta calidad siguiendo patrones de Vercel skills.sh. Incluye Progressive Disclosure, frontmatter extendido, y estructura de carpetas.
version: 3.0.0
priority: 1
degreesOfFreedom: 2
category: core
includesReferences: true
triggers:
  - skill
  - creator
source: nttdata-pe-team-ai/.github-private
---

# 🛠️ Skill Creator

> **Basado en**: [Vercel skill-creator](https://skills.sh/anthropic/skill-creator)  
> **Propósito**: Crear skills de alta calidad siguiendo patrones probados

---

## 🎯 Cuándo Usar Este Skill

- Crear un nuevo skill desde cero
- Refactorizar skills existentes
- Validar estructura de skills
- Aplicar Progressive Disclosure

---

## 📋 Principios Core

### 1. "Concise is Key" (Conciso es Clave)

| Regla | Descripción |
|-------|-------------|
| **Máximo 500 líneas** | SKILL.md no debe exceder este límite |
| **Resumir, no detallar** | El cuerpo debe ser un resumen ejecutivo |
| **Referencias externas** | Detalles van en `references/` |

### 2. "Progressive Disclosure" (Revelación Progresiva)

```
Nivel 1 (SKILL.md)     → Siempre se carga
Nivel 2 (references/)  → Bajo demanda
Nivel 3 (scripts/)     → Para automatización
```

### 3. "Degrees of Freedom" (Grados de Libertad)

| Nivel | Descripción | Ejemplo |
|-------|-------------|---------|
| **High** | Mucha creatividad, pocos constraints | design, ux |
| **Medium** | Balance entre guía y libertad | react, angular |
| **Low** | Reglas estrictas, poca variación | security, anti-hallucination |

---

## 📁 Estructura de Carpetas

```
.github/skills/{category}/{skill-name}/
├── SKILL.md           # Principal (< 500 líneas)
├── references/        # Documentación detallada
│   ├── deep-dive.md
│   ├── examples.md
│   └── anti-patterns.md
├── scripts/           # Código ejecutable (opcional)
│   ├── validate.ts
│   └── generate.ts
└── assets/            # Recursos estáticos (opcional)
    └── diagrams/
```

---

## 📝 Frontmatter Obligatorio

```yaml
---
name: skill-name                    # kebab-case, único
description: Descripción concisa    # 1-2 líneas
version: 1.0.0                      # SemVer
priority: CRITICAL|HIGH|MEDIUM|LOW  # Nivel de importancia
degreesOfFreedom: high|medium|low   # Cuánta libertad creativa
category: core|frontend|backend|... # Categoría
source: https://...                 # Fuente de referencia
triggers:                           # Palabras clave para activar
  - trigger 1
  - trigger 2
---
```

### Campos Opcionales

```yaml
---
applyTo: '**/*.{jsx,tsx}'           # Glob para filtrar archivos
includesReferences: true            # Si tiene references/
extendsSkill: core/base-skill       # Herencia de skill
deprecated: false                   # Marcar como obsoleto
---
```

---

## 📊 Prioridades

| Prioridad | Cuándo Usar | Carga |
|-----------|-------------|-------|
| **CRITICAL** | Afecta todo (anti-hallucination) | Siempre |
| **HIGH** | Performance/Security | Tarea relacionada |
| **MEDIUM** | Calidad de código | Opcional |
| **LOW** | Optimizaciones menores | Bajo demanda |

---

## ✅ Checklist de Creación

### Paso 1: Definir Propósito
- [ ] ¿Qué problema resuelve este skill?
- [ ] ¿Para qué tipo de tareas es útil?
- [ ] ¿Qué nivel de libertad necesita?

### Paso 2: Crear Frontmatter
- [ ] name único en kebab-case
- [ ] description concisa (1-2 líneas)
- [ ] priority asignada
- [ ] degreesOfFreedom definido
- [ ] triggers relevantes

### Paso 3: Escribir Cuerpo
- [ ] "Cuándo Usar Este Skill" al inicio
- [ ] Principios principales resumidos
- [ ] Tablas para información densa
- [ ] Ejemplos de código mínimos
- [ ] Links a references/ para detalles

### Paso 4: Progressive Disclosure
- [ ] ¿SKILL.md > 300 líneas? → Crear references/
- [ ] ¿Contenido detallado? → Mover a deep-dive.md
- [ ] ¿Muchos ejemplos? → Crear examples.md
- [ ] ¿Anti-patrones extensos? → Crear anti-patterns.md

### Paso 5: Validación
- [ ] SKILL.md < 500 líneas
- [ ] Frontmatter completo
- [ ] Links a referencias funcionan
- [ ] Ejemplos de código válidos

---

## 📖 Ejemplos de Estructura

### Skill Simple (< 200 líneas)

```
skill-name/
└── SKILL.md              # Todo el contenido cabe aquí
```

### Skill Mediano (200-400 líneas)

```
skill-name/
├── SKILL.md              # Resumen + principios
└── references/
    └── examples.md       # Ejemplos detallados
```

### Skill Complejo (> 400 líneas originales)

```
skill-name/
├── SKILL.md              # Resumen ejecutivo (~200 líneas)
├── references/
│   ├── deep-dive.md      # Documentación completa
│   ├── examples.md       # Ejemplos extensos
│   └── anti-patterns.md  # Patrones a evitar
└── scripts/
    └── validate.ts       # Validación automatizada
```

---

## 🔗 Referencias Detalladas

| Documento | Contenido |
|-----------|-----------|
| [template.md](references/template.md) | Plantilla completa para SKILL.md |
| [best-practices.md](references/best-practices.md) | Mejores prácticas detalladas |

---

## 🔗 Recursos Externos

- [Vercel skill-creator](https://skills.sh/anthropic/skill-creator)
- [Skills.sh Leaderboard](https://skills.sh/)

---

*Versión 1.0.0 - Basado en patrones Vercel skills.sh*
