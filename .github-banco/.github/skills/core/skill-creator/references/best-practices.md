# 📚 Skill Best Practices

> **Referencia detallada**: Mejores prácticas para crear skills de alta calidad  
> **Skill principal**: [SKILL.md](../SKILL.md)

---

## 🎯 Principios de Diseño

### 1. Diseño Centrado en el Usuario

Antes de crear un skill, responde estas preguntas:

| Pregunta | Por qué importa |
|----------|-----------------|
| ¿Quién usará este skill? | Define el nivel de detalle |
| ¿En qué contexto se usará? | Define los triggers |
| ¿Qué problema resuelve? | Define el propósito |
| ¿Qué acciones tomará el usuario? | Define la estructura |

### 2. Progressive Disclosure Efectivo

```
┌────────────────────────────────────────────────────────────┐
│                     NIVEL 1: SKILL.md                      │
│  • Siempre cargado                                         │
│  • Resumen ejecutivo                                       │
│  • Principios clave                                        │
│  • Ejemplos mínimos                                        │
│  • Links a referencias                                     │
└────────────────────────────────────────────────────────────┘
                            ↓
┌────────────────────────────────────────────────────────────┐
│                   NIVEL 2: references/                     │
│  • Cargado bajo demanda                                    │
│  • Documentación detallada                                 │
│  • Ejemplos extensos                                       │
│  • Anti-patrones completos                                 │
│  • Casos de uso avanzados                                  │
└────────────────────────────────────────────────────────────┘
                            ↓
┌────────────────────────────────────────────────────────────┐
│                    NIVEL 3: scripts/                       │
│  • Cargado para automatización                             │
│  • Validadores                                             │
│  • Generadores                                             │
│  • Tests                                                   │
└────────────────────────────────────────────────────────────┘
```

---

## ✍️ Guía de Escritura

### Longitud y Densidad

| Elemento | Recomendación |
|----------|---------------|
| SKILL.md total | < 500 líneas |
| Descripción frontmatter | 1-2 líneas |
| Sección "Cuándo Usar" | 3-5 bullets |
| Principios Core | 3-5 principios |
| Ejemplos de código | Mínimos, < 20 líneas c/u |

### Formato de Tablas

```markdown
<!-- ✅ BIEN - Tabla concisa -->
| Técnica | Uso |
|---------|-----|
| useMemo | Valores calculados |
| useCallback | Funciones estables |

<!-- ❌ MAL - Tabla con demasiado texto -->
| Técnica | Descripción Detallada |
|---------|----------------------|
| useMemo | Esta técnica se utiliza para memoizar valores calculados que son costosos de computar y que no necesitan recalcularse en cada render del componente... |
```

### Ejemplos de Código

```markdown
<!-- ✅ BIEN - Ejemplo mínimo y claro -->
```typescript
// Cleanup en useEffect
useEffect(() => {
  const controller = new AbortController();
  fetch(url, { signal: controller.signal });
  return () => controller.abort();
}, [url]);
```

<!-- ❌ MAL - Ejemplo demasiado extenso -->
```typescript
// 50+ líneas de código con múltiples escenarios...
```
```

### Links a Referencias

```markdown
<!-- ✅ BIEN - Link claro al detalle -->
> 📖 **Deep dive**: [references/hooks-deep-dive.md](references/hooks-deep-dive.md)

<!-- ✅ BIEN - Tabla de referencias -->
| Documento | Contenido |
|-----------|-----------|
| [deep-dive.md](references/deep-dive.md) | Documentación completa |
| [examples.md](references/examples.md) | Ejemplos extensos |
```

---

## 📊 Criterios de Calidad

### Frontmatter Quality Score

| Criterio | Peso | Descripción |
|----------|------|-------------|
| name | 10% | Único, descriptivo, kebab-case |
| description | 20% | Concisa, clara, 1-2 líneas |
| priority | 15% | Apropiada para el contenido |
| triggers | 25% | Relevantes, no redundantes |
| degreesOfFreedom | 15% | Correcto para el tipo de skill |
| source | 15% | URL válida y autoritativa |

### Content Quality Score

| Criterio | Peso | Descripción |
|----------|------|-------------|
| Estructura | 25% | Secciones claras y ordenadas |
| Concisión | 25% | < 500 líneas, sin redundancia |
| Ejemplos | 20% | Mínimos pero claros |
| Links | 15% | Referencias correctas |
| Checklist | 15% | Actionable y completo |

---

## 🔴 Anti-Patrones de Skills

### 1. Skill Monolítico

```
❌ MAL
skill-name/
└── SKILL.md              # 800+ líneas, todo mezclado

✅ BIEN
skill-name/
├── SKILL.md              # ~200 líneas, resumen
└── references/
    ├── deep-dive.md      # Detalles
    ├── examples.md       # Ejemplos
    └── anti-patterns.md  # Anti-patrones
```

### 2. Frontmatter Incompleto

```yaml
# ❌ MAL - Falta información crítica
---
name: my-skill
---

# ✅ BIEN - Frontmatter completo
---
name: my-skill
description: Descripción clara y concisa del propósito
version: 1.0.0
priority: HIGH
degreesOfFreedom: medium
category: frontend
source: https://example.com
triggers:
  - trigger relevante 1
  - trigger relevante 2
---
```

### 3. Triggers Pobres

```yaml
# ❌ MAL - Triggers genéricos o redundantes
triggers:
  - código
  - desarrollo
  - programación

# ✅ BIEN - Triggers específicos
triggers:
  - React hooks
  - useState useEffect
  - componentes funcionales
  - React performance
```

### 4. Ejemplos Excesivos

```markdown
<!-- ❌ MAL - 10 ejemplos de 30 líneas cada uno -->
### Ejemplo 1
```typescript
// 30 líneas...
```
### Ejemplo 2
...

<!-- ✅ BIEN - 2-3 ejemplos mínimos + link a más -->
### Ejemplo Básico
```typescript
// 10 líneas máximo
```

> 📖 **Más ejemplos**: [references/examples.md](references/examples.md)
```

---

## 📁 Organización de Referencias

### Naming Conventions

| Archivo | Contenido |
|---------|-----------|
| `deep-dive.md` | Documentación completa del tema |
| `examples.md` | Colección de ejemplos de código |
| `anti-patterns.md` | Patrones a evitar con soluciones |
| `migration.md` | Guías de migración |
| `troubleshooting.md` | Solución de problemas comunes |

### Estructura Interna de Referencias

Cada archivo en `references/` debe:

1. **Comenzar con header** que indique el skill principal
2. **Tener índice** si > 100 líneas
3. **Usar mismo estilo** que el skill principal
4. **Incluir links** de regreso al skill

```markdown
# {Título}

> **Referencia detallada**: {Descripción}  
> **Skill principal**: [SKILL.md](../SKILL.md)

---

## 📋 Índice

- [Sección 1](#sección-1)
- [Sección 2](#sección-2)

---

## Sección 1

{Contenido}

---

*Última actualización: {fecha}*
```

---

## 🔄 Versionado

### Cuándo Incrementar Versión

| Tipo | Cuándo | Ejemplo |
|------|--------|---------|
| MAJOR (X.0.0) | Cambios breaking, reestructuración | 1.0.0 → 2.0.0 |
| MINOR (0.X.0) | Nuevas secciones, mejoras significativas | 1.0.0 → 1.1.0 |
| PATCH (0.0.X) | Correcciones, actualizaciones menores | 1.0.0 → 1.0.1 |

### Changelog

Mantener nota de cambios al final del skill:

```markdown
---

*Versión 2.0.0 - Refactorizado con Progressive Disclosure*
*Versión 1.1.0 - Agregados ejemplos de TypeScript*
*Versión 1.0.0 - Versión inicial*
```

---

## ✅ Checklist Final

Antes de publicar un skill:

### Estructura
- [ ] Carpeta creada en categoría correcta
- [ ] SKILL.md con frontmatter completo
- [ ] references/ creado si > 300 líneas
- [ ] Links internos funcionan

### Contenido
- [ ] "Cuándo Usar" al inicio
- [ ] Principios resumidos
- [ ] Ejemplos mínimos
- [ ] Anti-patrones identificados
- [ ] Checklist para usuarios

### Calidad
- [ ] < 500 líneas en SKILL.md
- [ ] Sin redundancia
- [ ] Triggers específicos
- [ ] Source autoritativo

---

*Última actualización: 2026-01-26*
