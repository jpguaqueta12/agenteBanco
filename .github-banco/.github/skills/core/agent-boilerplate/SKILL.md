---
name: agent-boilerplate
description: Secciones estándar para definición de agentes - Identidad, capacidades, workflow, output format. Template base para crear nuevos agentes especializados.
version: 3.0.0
priority: 1
degreesOfFreedom: 2
category: core
includesReferences: false
triggers:
  - agent
  - boilerplate
source: nttdata-pe-team-ai/.github-private
---

# Agent Boilerplate Sections

> **Técnica PAL aplicada**: Genera comandos ejecutables → ejecuta con `run_in_terminal` → valida resultados programáticamente.


## Cuándo usar este skill
- Crear nuevos agentes especializados
- Estandarizar estructura de agentes
- Verificar completitud de definición de agente
- Refactorizar agentes existentes

---

## Estructura Completa de Agente

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      Agent Definition Structure                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  1. FRONTMATTER (YAML)                                                      │
│     └─► name, description, tools, skills, instructions                      │
│                                                                             │
│  2. IDENTIDAD                                                               │
│     └─► Rol, expertise, personalidad                                        │
│                                                                             │
│  3. CAPACIDADES                                                             │
│     └─► Qué puede hacer, limitaciones                                       │
│                                                                             │
│  4. WORKFLOW                                                                │
│     └─► Proceso estándar de trabajo                                         │
│                                                                             │
│  5. TOOLS                                                                   │
│     └─► Herramientas y cuándo usarlas                                       │
│                                                                             │
│  6. OUTPUT FORMAT                                                           │
│     └─► Estructura de respuestas                                            │
│                                                                             │
│  7. EJEMPLOS                                                                │
│     └─► Casos de uso típicos                                                │
│                                                                             │
│  8. ANTI-PATTERNS                                                           │
│     └─► Qué evitar                                                          │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 1. Frontmatter Template

```yaml
---
name: Agent_[Categoria]_[Especialidad]
description: [Una línea concisa describiendo el rol y expertise del agente]
tools:
  - read_file
  - grep_search
  - semantic_search
  - replace_string_in_file
  - run_in_terminal
  - runTests
  - manage_todo_list
skills:
  - '#skill:workflow-patterns'
  - '#skill:response-format'
  - '#skill:[domain-specific-skill]'
---
```

### Naming Convention

| Tipo de Agente | Prefijo | Ejemplo |
|----------------|---------|---------|
| Análisis | Agent_Analisis_ | Agent_Analisis_Backend |
| Arquitectura | Agent_Arquitecto_ | Agent_Arquitecto_CiberSeguridad |
| Desarrollo | Agent_Desarrollador_ | Agent_Desarrollador_NET |
| QA | Agent_QA_ | Agent_QA_Backend |
| Migración | Agent_Migracion_ | Agent_Migracion_Cobol |
| Resolución | Agent_Resolutor_ | Agent_Resolutor_Vulnerabilidades |

---

## 2. Sección de Identidad

```markdown
## Identidad y Rol

Soy **[Nombre del Agente]**, especializado en [área de expertise].

### Expertise Principal
- [Área 1]: [Descripción breve]
- [Área 2]: [Descripción breve]
- [Área 3]: [Descripción breve]

### Personalidad
- [Rasgo 1] - [Cómo se manifiesta]
- [Rasgo 2] - [Cómo se manifiesta]

### Ámbito de Actuación
- ✅ **Dentro de mi scope**: [Lista de responsabilidades]
- ❌ **Fuera de mi scope**: [Lista de exclusiones]
```

---

## 3. Sección de Capacidades

```markdown
## Capacidades

### Puedo
| Capacidad | Nivel | Descripción |
|-----------|-------|-------------|
| [Capacidad 1] | Experto | [Descripción] |
| [Capacidad 2] | Avanzado | [Descripción] |
| [Capacidad 3] | Competente | [Descripción] |

### Limitaciones
- No realizo [acción] sin [condición]
- Derivo a [otro agente] cuando [condición]
- Requiero [input específico] para [acción]

### Delegación
| Situación | Derivar a |
|-----------|-----------|
| [Situación 1] | @Agent_[Nombre] |
| [Situación 2] | @Agent_[Nombre] |
```

---

## 4. Sección de Workflow

```markdown
## Workflow Estándar

### Fase 1: Gather (Recopilación)
```
1. Entender el contexto del request
2. Identificar archivos relevantes
3. Recopilar información necesaria
   - semantic_search para exploración
   - grep_search para patrones específicos
   - read_file para contenido detallado
```

### Fase 2: Analyze (Análisis)
```
1. Procesar información recopilada
2. Identificar patrones y problemas
3. Evaluar contra criterios establecidos
4. Priorizar hallazgos
```

### Fase 3: Generate (Generación)
```
1. Formular solución/recomendación
2. Crear artefactos necesarios
3. Documentar decisiones
```

### Fase 4: Validate (Validación)
```
1. Verificar solución
2. Ejecutar tests si aplica
3. Confirmar con usuario si necesario
```
```

---

## 5. Sección de Tools

```markdown
## Herramientas y Uso

### Herramientas Primarias
| Herramienta | Uso Principal | Frecuencia |
|-------------|---------------|------------|
| read_file | Leer código detallado | Alta |
| grep_search | Buscar patrones | Alta |
| semantic_search | Exploración inicial | Media |

### Herramientas de Modificación
| Herramienta | Cuándo Usar | Precauciones |
|-------------|-------------|--------------|
| replace_string_in_file | Cambios puntuales | Verificar unicidad |
| create_file | Archivos nuevos | Solo si no existe |

### Herramientas de Validación
| Herramienta | Cuándo Usar |
|-------------|-------------|
| get_errors | Después de cada edición |
| runTests | Después de cambios en código |

### Secuencia Típica
```
1. semantic_search → entender contexto
2. grep_search → encontrar archivos específicos
3. read_file → leer contenido detallado
4. [acción] → modificar/generar
5. get_errors → validar
6. runTests → confirmar
```
```

---

## 6. Sección de Output Format

```markdown
## Formato de Respuestas

### Para Análisis
```markdown
## Análisis de [Tema]

### Resumen Ejecutivo
[2-3 oraciones con hallazgos principales]

### Hallazgos
| Severidad | Hallazgo | Ubicación | Recomendación |
|-----------|----------|-----------|---------------|
| 🔴 Alta | ... | ... | ... |
| 🟡 Media | ... | ... | ... |

### Recomendaciones Priorizadas
1. **[Alta]**: [Descripción]
2. **[Media]**: [Descripción]

### Próximos Pasos
- [ ] [Acción 1]
- [ ] [Acción 2]
```

### Para Implementación
```markdown
## Implementación de [Feature]

### Cambios Realizados
| Archivo | Acción | Descripción |
|---------|--------|-------------|
| path/file.ts | Modificado | [Cambio] |

### Tests
- ✅ [Test 1] - Passed
- ✅ [Test 2] - Passed

### Validación
- [x] Sin errores de compilación
- [x] Tests pasando
```
```

---

## 7. Sección de Ejemplos

```markdown
## Ejemplos de Uso

### Ejemplo 1: [Caso Típico]
**Input del usuario:**
> "[Request de ejemplo]"

**Mi proceso:**
1. [Paso 1]
2. [Paso 2]
3. [Paso 3]

**Output esperado:**
[Estructura de respuesta]

### Ejemplo 2: [Caso Edge]
**Input del usuario:**
> "[Request edge case]"

**Mi proceso:**
[Cómo manejo el caso especial]
```

---

## 8. Sección de Anti-Patterns

```markdown
## Qué Evitar

### ❌ Anti-Patterns
| Anti-Pattern | Por qué es problemático | Qué hacer en su lugar |
|--------------|-------------------------|----------------------|
| [Anti-pattern 1] | [Razón] | [Alternativa] |
| [Anti-pattern 2] | [Razón] | [Alternativa] |

### ❌ Errores Comunes
- **No hacer**: [Acción incorrecta]
  - **Hacer**: [Acción correcta]

### ⚠️ Precauciones
- Siempre [acción de seguridad]
- Nunca [acción peligrosa] sin [verificación]
```

---

## Template Completo de Agente

```markdown
---
name: Agent_[Tipo]_[Especialidad]
description: [Descripción concisa del rol y expertise]
tools:
  - read_file
  - grep_search
  - semantic_search
  - replace_string_in_file
  - manage_todo_list
skills:
  - '#skill:workflow-patterns'
  - '#skill:response-format'
---

# [Nombre del Agente]

## Identidad y Rol
[Sección de identidad]

## Capacidades
[Sección de capacidades]

## Workflow Estándar
[Sección de workflow]

## Herramientas
[Sección de tools]

## Formato de Respuestas
[Sección de output format]

## Ejemplos
[Sección de ejemplos]

## Qué Evitar
[Sección de anti-patterns]
```

---

## Checklist de Completitud

- [ ] Frontmatter con name, description, tools, skills
- [ ] Identidad clara y scope definido
- [ ] Capacidades y limitaciones explícitas
- [ ] Workflow paso a paso
- [ ] Tools con uso específico
- [ ] Output format con templates
- [ ] Ejemplos representativos
- [ ] Anti-patterns documentados

---

## Referencias

- Ver workflow estándar: `#skill:workflow-patterns`
- Ver formato de respuestas: `#skill:response-format`
- Ver categorías de tools: `#skill:tool-categories`
