# 📦 Template de Entregables - Análisis Backend

> **Agente**: `Agent_Analisis_BackEnd`  
> **Versión**: 1.0.0  
> **Categoría**: Análisis Técnico Backend

---

## 📋 Metadata del Entregable

```yaml
name: analisis-backend-entregable
version: 1.0.0
agent: Agent_Analisis_BackEnd
outputs:
  - analisis-backend-{proyecto}-{fecha}.md
  - diagrama-arquitectura-{proyecto}.mermaid
  - reporte-seguridad-owasp-{proyecto}.md
```

---

## 🏗️ Estructura del Documento

### Secciones Obligatorias

| Sección | Descripción | Prioridad |
|---------|-------------|-----------|
| Resumen Ejecutivo | Síntesis de hallazgos clave | 🔴 Alta |
| Framework Detectado | Tecnología, versión, dependencias | 🔴 Alta |
| Análisis de Arquitectura | Capas, patrones, acoplamiento | 🔴 Alta |
| Hallazgos de Seguridad | OWASP Top 10, vulnerabilidades | 🔴 Alta |
| Métricas de Código | Coverage, complejidad, LOC | 🟡 Media |
| Recomendaciones | Acciones priorizadas | 🔴 Alta |

### Secciones Opcionales

| Sección | Cuándo Incluir |
|---------|----------------|
| Análisis de Performance | Si hay queries N+1, caching issues |
| Dependencias CVE | Si hay paquetes vulnerables |
| Diagrama de Secuencia | Para flujos complejos |
| Comparativa Frameworks | Si hay migración pendiente |

---

## 📝 Template Markdown

```markdown
# 📊 Análisis Backend - {NOMBRE_PROYECTO}

**Fecha de Análisis**: {FECHA}  
**Analizado por**: Agent_Analisis_BackEnd v2.0  
**Repositorio**: {URL_REPOSITORIO}

---

## 📋 Resumen Ejecutivo

| Métrica | Valor | Evaluación |
|---------|-------|------------|
| **Framework** | {FRAMEWORK} {VERSION} | {✅/⚠️/🔴} |
| **Líneas de Código** | {LOC} | {EVALUACION} |
| **Cobertura de Tests** | {COVERAGE}% | {✅/⚠️/🔴} |
| **Vulnerabilidades OWASP** | {COUNT} | {EVALUACION} |
| **Dependencias Desactualizadas** | {COUNT} | {EVALUACION} |

### Diagnóstico General
- **Estado**: {✅ Saludable / ⚠️ Requiere Atención / 🔴 Crítico}
- **Principales Riesgos**: {LISTA_RIESGOS}
- **Quick Wins Identificados**: {LISTA_QUICK_WINS}

---

## 🏛️ 1. Arquitectura Detectada

### 1.1 Stack Tecnológico

| Componente | Tecnología | Versión | Estado |
|------------|------------|---------|--------|
| Framework | {FRAMEWORK} | {VERSION} | {STATUS} |
| Base de Datos | {DB} | {VERSION} | {STATUS} |
| ORM | {ORM} | {VERSION} | {STATUS} |
| Cache | {CACHE} | {VERSION} | {STATUS} |
| Message Queue | {MQ} | {VERSION} | {STATUS} |

### 1.2 Diagrama de Arquitectura

```mermaid
flowchart TB
    subgraph "Capa de Presentación"
        API[API Controllers]
    end
    
    subgraph "Capa de Negocio"
        SVC[Services]
        HDL[Handlers]
    end
    
    subgraph "Capa de Datos"
        REPO[Repositories]
        DB[(Database)]
    end
    
    API --> SVC
    SVC --> HDL
    HDL --> REPO
    REPO --> DB
```

### 1.3 Métricas de Acoplamiento

| Métrica | Valor | Umbral | Estado |
|---------|-------|--------|--------|
| CBO (Coupling Between Objects) | {VALUE} | <10 | {STATUS} |
| RFC (Response For Class) | {VALUE} | <50 | {STATUS} |
| LCOM (Lack of Cohesion) | {VALUE} | <5 | {STATUS} |

---

## 🔐 2. Análisis de Seguridad (OWASP Top 10)

### 2.1 Resumen de Vulnerabilidades

| OWASP ID | Categoría | Hallazgos | Severidad |
|----------|-----------|-----------|-----------|
| A01 | Broken Access Control | {COUNT} | {🔴/🟠/🟡/🟢} |
| A02 | Cryptographic Failures | {COUNT} | {🔴/🟠/🟡/🟢} |
| A03 | Injection | {COUNT} | {🔴/🟠/🟡/🟢} |
| A04 | Insecure Design | {COUNT} | {🔴/🟠/🟡/🟢} |
| A05 | Security Misconfiguration | {COUNT} | {🔴/🟠/🟡/🟢} |
| A06 | Vulnerable Components | {COUNT} | {🔴/🟠/🟡/🟢} |
| A07 | Auth Failures | {COUNT} | {🔴/🟠/🟡/🟢} |
| A08 | Data Integrity Failures | {COUNT} | {🔴/🟠/🟡/🟢} |
| A09 | Logging Failures | {COUNT} | {🔴/🟠/🟡/🟢} |
| A10 | SSRF | {COUNT} | {🔴/🟠/🟡/🟢} |

### 2.2 Hallazgos Detallados

#### 🔴 Críticos

| # | Ubicación | Descripción | Remediación |
|---|-----------|-------------|-------------|
| 1 | {FILE}:{LINE} | {DESCRIPCION} | {REMEDIACION} |

#### 🟠 Altos

| # | Ubicación | Descripción | Remediación |
|---|-----------|-------------|-------------|
| 1 | {FILE}:{LINE} | {DESCRIPCION} | {REMEDIACION} |

---

## ⚡ 3. Análisis de Performance

### 3.1 Problemas Detectados

| Tipo | Ubicación | Impacto | Recomendación |
|------|-----------|---------|---------------|
| N+1 Query | {FILE} | Alto | {RECOMENDACION} |
| Missing Index | {TABLE} | Medio | {RECOMENDACION} |
| No Caching | {SERVICE} | Medio | {RECOMENDACION} |

### 3.2 Patrones Async/Await

| Métrica | Valor | Recomendación |
|---------|-------|---------------|
| Uso de async | {COUNT} archivos | {RECOMENDACION} |
| ConfigureAwait(false) | {COUNT} | {RECOMENDACION} |
| Task.Run en contexto sync | {COUNT} | {RECOMENDACION} |

---

## 📦 4. Dependencias

### 4.1 Paquetes Críticos

| Paquete | Versión Actual | Última Versión | CVE | Riesgo |
|---------|----------------|----------------|-----|--------|
| {PACKAGE} | {CURRENT} | {LATEST} | {CVE_IDS} | {🔴/🟠/🟡} |

### 4.2 Dependencias Obsoletas

| Paquete | Motivo | Alternativa |
|---------|--------|-------------|
| {PACKAGE} | {MOTIVO} | {ALTERNATIVA} |

---

## 📊 5. Métricas de Código

| Métrica | Valor | Umbral | Estado |
|---------|-------|--------|--------|
| Líneas de Código (LOC) | {VALUE} | - | - |
| Complejidad Ciclomática Promedio | {VALUE} | <10 | {STATUS} |
| Cobertura de Tests | {VALUE}% | 80% | {STATUS} |
| Duplicación de Código | {VALUE}% | <5% | {STATUS} |
| Deuda Técnica | {VALUE} días | - | {STATUS} |

---

## 🎯 6. Recomendaciones

### 6.1 Acciones Inmediatas (P0)

| # | Acción | Esfuerzo | Impacto |
|---|--------|----------|---------|
| 1 | {ACCION} | {ESFUERZO} | {IMPACTO} |

### 6.2 Corto Plazo (P1 - 1-2 semanas)

| # | Acción | Esfuerzo | Impacto |
|---|--------|----------|---------|
| 1 | {ACCION} | {ESFUERZO} | {IMPACTO} |

### 6.3 Mediano Plazo (P2 - 1-2 meses)

| # | Acción | Esfuerzo | Impacto |
|---|--------|----------|---------|
| 1 | {ACCION} | {ESFUERZO} | {IMPACTO} |

---

## 📎 Apéndices

### A. Archivos Analizados
- {LISTA_ARCHIVOS}

### B. Herramientas Utilizadas
- SonarQube
- Codacy
- Análisis estático personalizado

### C. Referencias
- [OWASP Top 10 2021](https://owasp.org/Top10/)
- {REFERENCIAS_ADICIONALES}

---

**Generado por**: Agent_Analisis_BackEnd v2.0  
**Skill Bundle**: backend-analysis  
**Fecha**: {FECHA}
```

---

## 🔗 Skills Relacionados

| Skill | Secciones que Genera |
|-------|---------------------|
| `framework-detection` | Stack Tecnológico |
| `owasp-top10-validation` | Análisis de Seguridad |
| `architecture-analysis` | Arquitectura Detectada |
| `query-optimization` | Análisis de Performance |
| `dependency-mapping` | Dependencias |

---

**Versión**: 1.0.0 | **Actualizado**: 2026-01
