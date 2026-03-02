# 📦 Template de Entregables - Análisis Funcional

> **Agente**: `Agent_Analisis_Funcional`  
> **Versión**: 1.0.0  
> **Categoría**: Análisis de Requisitos

---

## 📋 Metadata del Entregable

```yaml
name: analisis-funcional-entregable
version: 1.0.0
agent: Agent_Analisis_Funcional
outputs:
  - requisitos-{proyecto}-{fecha}.md
  - user-stories-{proyecto}-{fecha}.md
  - backlog-priorizado-{proyecto}.md
  - matriz-trazabilidad-{proyecto}.md
  - gap-analysis-{proyecto}.md
```

---

## 🏗️ Estructura del Documento

### Secciones Obligatorias

| Sección | Descripción | Prioridad |
|---------|-------------|-----------|
| Resumen Ejecutivo | Síntesis del análisis | 🔴 Alta |
| Requisitos Funcionales | RF clasificados y priorizados | 🔴 Alta |
| Requisitos No Funcionales | NFR por categoría | 🔴 Alta |
| Historias de Usuario | User Stories Given-When-Then | 🔴 Alta |
| Criterios de Aceptación | AC por historia | 🔴 Alta |
| Backlog Priorizado | MoSCoW o RICE | 🔴 Alta |

### Secciones Opcionales

| Sección | Cuándo Incluir |
|---------|----------------|
| Matriz de Trazabilidad | Para proyectos con múltiples fuentes |
| Gap Analysis | Si hay requisitos faltantes |
| Reglas de Negocio | Si hay lógica compleja |
| Diagramas de Casos de Uso | Para flujos complejos |
| Mockups/Wireframes | Si hay referencias visuales |

---

## 📝 Template Markdown

```markdown
# 📋 Análisis Funcional - {NOMBRE_PROYECTO}

**Fecha de Análisis**: {FECHA}  
**Analizado por**: Agent_Analisis_Funcional v2.0  
**Documentos Fuente**: {LISTA_DOCUMENTOS}

---

## 📋 Resumen Ejecutivo

| Métrica | Valor |
|---------|-------|
| **Requisitos Funcionales** | {COUNT_RF} |
| **Requisitos No Funcionales** | {COUNT_NFR} |
| **Historias de Usuario** | {COUNT_US} |
| **Criterios de Aceptación** | {COUNT_AC} |
| **Gaps Identificados** | {COUNT_GAPS} |
| **Ambigüedades Detectadas** | {COUNT_AMBIGUITIES} |

### Diagnóstico de Completitud
- **Completitud del Documento**: {PERCENTAGE}%
- **Requisitos Claros**: {PERCENTAGE}%
- **Requisitos Ambiguos**: {COUNT} (requieren clarificación)
- **Prioridad**: {COUNT_MUST} Must / {COUNT_SHOULD} Should / {COUNT_COULD} Could

---

## 📑 1. Requisitos Funcionales

### 1.1 Tabla de Requisitos

| ID | Requisito | Prioridad | Complejidad | Estado |
|----|-----------|-----------|-------------|--------|
| RF-001 | {DESCRIPCION} | Must | Alta | ✅ Completo |
| RF-002 | {DESCRIPCION} | Should | Media | ⚠️ Ambiguo |
| RF-003 | {DESCRIPCION} | Could | Baja | 🔴 Incompleto |

### 1.2 Detalle de Requisitos

#### RF-001: {TITULO}

| Campo | Valor |
|-------|-------|
| **Descripción** | {DESCRIPCION_DETALLADA} |
| **Actor** | {ACTOR_PRINCIPAL} |
| **Precondiciones** | {PRECONDICIONES} |
| **Flujo Principal** | 1. {PASO_1}<br/>2. {PASO_2}<br/>3. {PASO_3} |
| **Flujos Alternativos** | {FLUJOS_ALTERNATIVOS} |
| **Postcondiciones** | {POSTCONDICIONES} |
| **Reglas de Negocio** | RN-{IDS} |
| **Dependencias** | RF-{IDS} |
| **Fuente** | {DOCUMENTO}:{PAGINA} |

---

## 📐 2. Requisitos No Funcionales

### 2.1 Por Categoría

| Categoría | ID | Requisito | Métrica | Umbral |
|-----------|----|-----------|---------|\-------|
| **Performance** | NFR-001 | Tiempo de respuesta | Latencia | <2s |
| **Seguridad** | NFR-002 | Autenticación | MFA | Obligatorio |
| **Disponibilidad** | NFR-003 | Uptime | SLA | 99.9% |
| **Escalabilidad** | NFR-004 | Usuarios concurrentes | Capacidad | 1000 |
| **Usabilidad** | NFR-005 | Accesibilidad | WCAG | AA |

### 2.2 Matriz de Atributos de Calidad

```mermaid
quadrantChart
    title Priorización de NFRs
    x-axis Baja Importancia --> Alta Importancia
    y-axis Bajo Esfuerzo --> Alto Esfuerzo
    quadrant-1 Prioridad Alta
    quadrant-2 Evaluar Costo-Beneficio
    quadrant-3 Quick Wins
    quadrant-4 Baja Prioridad
    Performance: [0.8, 0.6]
    Seguridad: [0.9, 0.7]
    Usabilidad: [0.6, 0.3]
    Escalabilidad: [0.5, 0.8]
```

---

## 📖 3. Historias de Usuario

### 3.1 Épicas Identificadas

| Épica | Descripción | User Stories |
|-------|-------------|--------------|
| EP-001 | {DESCRIPCION_EPICA} | US-001, US-002, US-003 |
| EP-002 | {DESCRIPCION_EPICA} | US-004, US-005 |

### 3.2 User Stories Detalladas

#### US-001: {TITULO}

**Como** {ROL}  
**Quiero** {FUNCIONALIDAD}  
**Para** {BENEFICIO}

**Criterios de Aceptación:**

```gherkin
Escenario: {NOMBRE_ESCENARIO}
  Dado {CONTEXTO_INICIAL}
  Cuando {ACCION_USUARIO}
  Entonces {RESULTADO_ESPERADO}
  
Escenario: {NOMBRE_ESCENARIO_ALTERNATIVO}
  Dado {CONTEXTO_INICIAL}
  Cuando {ACCION_ALTERNATIVA}
  Entonces {RESULTADO_ALTERNATIVO}
```

| Campo | Valor |
|-------|-------|
| **Prioridad** | Must/Should/Could |
| **Puntos** | {STORY_POINTS} |
| **Dependencias** | US-{IDS} |
| **RF Relacionados** | RF-{IDS} |
| **Notas** | {NOTAS_ADICIONALES} |

---

## 🎯 4. Backlog Priorizado

### 4.1 Priorización MoSCoW

| Categoría | User Stories | % del Total |
|-----------|--------------|-------------|
| **Must Have** | US-001, US-002, US-003 | {PERCENT}% |
| **Should Have** | US-004, US-005 | {PERCENT}% |
| **Could Have** | US-006, US-007 | {PERCENT}% |
| **Won't Have (this release)** | US-008 | {PERCENT}% |

### 4.2 Priorización RICE (Alternativa)

| US | Reach | Impact | Confidence | Effort | RICE Score |
|----|-------|--------|------------|--------|------------|
| US-001 | {VALUE} | {VALUE} | {VALUE}% | {VALUE} | {SCORE} |
| US-002 | {VALUE} | {VALUE} | {VALUE}% | {VALUE} | {SCORE} |

### 4.3 Roadmap Sugerido

```mermaid
gantt
    title Roadmap de Implementación
    dateFormat  YYYY-MM-DD
    section Sprint 1
    US-001 :a1, 2026-01-15, 5d
    US-002 :a2, after a1, 3d
    section Sprint 2
    US-003 :b1, after a2, 5d
    US-004 :b2, after b1, 4d
    section Sprint 3
    US-005 :c1, after b2, 6d
```

---

## 🔗 5. Matriz de Trazabilidad

### 5.1 RF → User Story → Test Case

| RF | User Story | Test Case | Estado |
|----|------------|-----------|--------|
| RF-001 | US-001, US-002 | TC-001, TC-002 | ✅ |
| RF-002 | US-003 | TC-003 | ⚠️ Pendiente |
| RF-003 | - | - | 🔴 Sin cobertura |

### 5.2 Cobertura de Requisitos

```mermaid
pie title Cobertura de Requisitos
    "Cubiertos" : {VALUE}
    "Parcialmente Cubiertos" : {VALUE}
    "Sin Cobertura" : {VALUE}
```

---

## ⚠️ 6. Gap Analysis

### 6.1 Requisitos Faltantes

| # | Gap Identificado | Impacto | Prioridad | Acción Recomendada |
|---|------------------|---------|-----------|-------------------|
| 1 | {DESCRIPCION_GAP} | {IMPACTO} | {PRIORIDAD} | {ACCION} |
| 2 | {DESCRIPCION_GAP} | {IMPACTO} | {PRIORIDAD} | {ACCION} |

### 6.2 Ambigüedades Detectadas

| RF/US | Texto Ambiguo | Interpretación Posible 1 | Interpretación Posible 2 | Pregunta para Clarificar |
|-------|---------------|--------------------------|--------------------------|--------------------------|
| RF-002 | "{TEXTO}" | {INTERPRETACION_1} | {INTERPRETACION_2} | {PREGUNTA} |

### 6.3 Contradicciones

| Documento A | Documento B | Contradicción | Resolución Sugerida |
|-------------|-------------|---------------|---------------------|
| {DOC_A}:{PAG} | {DOC_B}:{PAG} | {CONTRADICCION} | {RESOLUCION} |

---

## 📏 7. Reglas de Negocio

### 7.1 Catálogo de Reglas

| ID | Regla | Tipo | Aplicable a |
|----|-------|------|-------------|
| RN-001 | {DESCRIPCION_REGLA} | Validación | RF-001, RF-002 |
| RN-002 | {DESCRIPCION_REGLA} | Cálculo | RF-003 |
| RN-003 | {DESCRIPCION_REGLA} | Restricción | RF-004, RF-005 |

### 7.2 Detalle de Reglas Complejas

#### RN-001: {NOMBRE_REGLA}

```
SI {CONDICION}
ENTONCES {ACCION}
DE LO CONTRARIO {ACCION_ALTERNATIVA}
```

**Ejemplos:**
- Caso 1: {EJEMPLO_CASO_1}
- Caso 2: {EJEMPLO_CASO_2}

---

## 🎯 8. Recomendaciones

### 8.1 Acciones Inmediatas (P0)

| # | Acción | Responsable | Deadline |
|---|--------|-------------|----------|
| 1 | Clarificar RF-002 con stakeholder | {RESPONSABLE} | {FECHA} |
| 2 | Validar reglas de negocio RN-001 | {RESPONSABLE} | {FECHA} |

### 8.2 Próximos Pasos

1. **Revisión con Stakeholders**: Validar requisitos ambiguos
2. **Refinamiento de Backlog**: Detallar criterios de aceptación
3. **Estimación**: Story points por User Story
4. **Planning**: Definir sprints y releases

---

## 📎 Apéndices

### A. Glosario de Términos

| Término | Definición |
|---------|------------|
| {TERMINO} | {DEFINICION} |

### B. Documentos Fuente Analizados

| Documento | Tipo | Páginas | Fecha |
|-----------|------|---------|-------|
| {NOMBRE} | {TIPO} | {PAGINAS} | {FECHA} |

### C. Stakeholders Identificados

| Rol | Nombre | Contacto | Áreas |
|-----|--------|----------|-------|
| Product Owner | {NOMBRE} | {EMAIL} | {AREAS} |

---

**Generado por**: Agent_Analisis_Funcional v2.0  
**Skill Bundle**: requirements-analysis  
**Fecha**: {FECHA}
```

---

## 🔗 Skills Relacionados

| Skill | Secciones que Genera |
|-------|---------------------|
| `document-extraction` | Requisitos Funcionales/No Funcionales |
| `user-stories-generation` | Historias de Usuario |
| `prioritization-moscow-rice` | Backlog Priorizado |
| `traceability-matrix` | Matriz de Trazabilidad |
| `gap-analysis` | Gap Analysis |

---

**Versión**: 1.0.0 | **Actualizado**: 2026-01
