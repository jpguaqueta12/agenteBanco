# 📋 Skill Template

> **Uso**: Copiar esta plantilla para crear nuevos skills  
> **Skill principal**: [SKILL.md](../SKILL.md)

---

## Plantilla Base

```markdown
---
name: {skill-name}
description: {Descripción concisa en 1-2 líneas}
version: 1.0.0
priority: {CRITICAL|HIGH|MEDIUM|LOW}
degreesOfFreedom: {high|medium|low}
category: {core|frontend|backend|security|...}
source: {URL de referencia oficial}
triggers:
  - {trigger 1}
  - {trigger 2}
  - {trigger 3}
---

# {Emoji} {Nombre del Skill}

> **Propósito**: {Una línea describiendo el propósito}  
> **Aplica a**: {Contexto donde aplica}

---

## 🎯 Cuándo Usar Este Skill

- {Caso de uso 1}
- {Caso de uso 2}
- {Caso de uso 3}

---

## ✅ Principios Core

### 1. {Principio 1}

{Explicación breve}

| {Header 1} | {Header 2} |
|------------|------------|
| {item 1}   | {desc 1}   |
| {item 2}   | {desc 2}   |

### 2. {Principio 2}

```{language}
// Ejemplo mínimo de código
{código}
```

---

## 🔴 Anti-Patrones

| Anti-Patrón | Impacto | Solución |
|-------------|---------|----------|
| {anti 1}    | {imp 1} | {sol 1}  |
| {anti 2}    | {imp 2} | {sol 2}  |

> 📖 **Catálogo completo**: [references/anti-patterns.md](references/anti-patterns.md)

---

## 📊 Checklist

- [ ] {Verificación 1}
- [ ] {Verificación 2}
- [ ] {Verificación 3}

---

## 📚 Referencias Detalladas

| Documento | Contenido |
|-----------|-----------|
| [deep-dive.md](references/deep-dive.md) | {Descripción} |
| [examples.md](references/examples.md) | {Descripción} |

---

## 🔗 Recursos Externos

- [{Nombre recurso}]({URL})

---

*Versión {X.Y.Z} - {Nota de versión}*
```

---

## Ejemplo Completo: Skill de Validación

```markdown
---
name: input-validation
description: Técnicas de validación de entrada para prevenir inyecciones y data corruption.
version: 1.0.0
priority: CRITICAL
degreesOfFreedom: low
category: security
source: https://owasp.org/www-community/Input_Validation
triggers:
  - validación input
  - sanitización
  - injection prevention
  - data validation
---

# 🛡️ Input Validation

> **Propósito**: Prevenir vulnerabilidades de inyección y data corruption  
> **Aplica a**: Toda entrada de usuario, APIs, formularios

---

## 🎯 Cuándo Usar Este Skill

- Procesar entrada de usuario
- Validar parámetros de API
- Sanitizar datos antes de persistir
- Prevenir SQL/XSS/Command Injection

---

## ✅ Principios Core

### 1. Whitelist sobre Blacklist

| Approach | Seguridad | Ejemplo |
|----------|-----------|---------|
| Blacklist | ⚠️ Débil | Bloquear `<script>` |
| Whitelist | ✅ Fuerte | Permitir solo `[a-zA-Z0-9]` |

### 2. Validar en Servidor

```typescript
// ❌ Solo validación cliente
const isValid = form.checkValidity();

// ✅ Validación servidor (siempre)
app.post('/api/user', (req, res) => {
  const result = userSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json(result.error);
  }
  // Procesar...
});
```

---

## 🔴 Anti-Patrones

| Anti-Patrón | Impacto | Solución |
|-------------|---------|----------|
| Solo validar cliente | Bypass trivial | Validar en servidor |
| Concatenar SQL | SQL Injection | Prepared statements |
| innerHTML con user input | XSS | textContent o sanitize |

---

## 📊 Checklist

- [ ] Validación servidor implementada
- [ ] Whitelist de caracteres permitidos
- [ ] Prepared statements para SQL
- [ ] Sanitización de HTML
- [ ] Límites de longitud definidos

---

*Versión 1.0.0*
```

---

## Checklist de Plantilla

Antes de finalizar tu skill, verifica:

- [ ] Frontmatter completo con todos los campos obligatorios
- [ ] Sección "Cuándo Usar Este Skill" al inicio
- [ ] Principios resumidos (no extensos)
- [ ] Tablas para información densa
- [ ] Links a references/ si hay contenido detallado
- [ ] Checklist final para usuarios
- [ ] Líneas < 500
