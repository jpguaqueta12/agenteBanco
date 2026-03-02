# 📦 Template de Entregables - Análisis de Seguridad

> **Agente**: `Agent_Analisis_Seguridad`  
> **Versión**: 1.0.0  
> **Categoría**: Ciberseguridad

---

## 📋 Metadata del Entregable

```yaml
name: analisis-seguridad-entregable
version: 1.0.0
agent: Agent_Analisis_Seguridad
outputs:
  - security-assessment-{proyecto}-{fecha}.md
  - threat-model-{proyecto}-{fecha}.md
  - vulnerability-report-{proyecto}-{fecha}.md
  - compliance-audit-{proyecto}-{fecha}.md
  - remediation-plan-{proyecto}-{fecha}.md
```

---

## 🏗️ Estructura del Documento

### Secciones Obligatorias

| Sección | Descripción | Prioridad |
|---------|-------------|-----------|
| Resumen Ejecutivo | Score de seguridad, hallazgos críticos | 🔴 Alta |
| OWASP Top 10 | Análisis por cada categoría OWASP | 🔴 Alta |
| Vulnerabilidades | Detalle con CVSS y remediación | 🔴 Alta |
| Threat Model | STRIDE/PASTA/DREAD | 🔴 Alta |
| Dependencias CVE | Paquetes con vulnerabilidades | 🔴 Alta |
| Plan de Remediación | Acciones priorizadas | 🔴 Alta |

### Secciones Opcionales

| Sección | Cuándo Incluir |
|---------|----------------|
| Compliance Audit | Si hay requisitos SOC2/PCI-DSS/GDPR |
| Secrets Scan | Si hay credenciales expuestas |
| Penetration Test | Si hay resultados de pentest |
| Security Headers | Para aplicaciones web |
| Infraestructura | Si incluye análisis de cloud |

---

## 📝 Template Markdown

```markdown
# 🔐 Security Assessment - {NOMBRE_PROYECTO}

**Fecha de Análisis**: {FECHA}  
**Analizado por**: Agent_Analisis_Seguridad v2.0  
**Repositorio**: {URL_REPOSITORIO}  
**Scope**: {SCOPE_ANALISIS}

---

## 📋 Resumen Ejecutivo

### Security Score

```
┌─────────────────────────────────────────────┐
│         SECURITY SCORE: {SCORE}/100         │
│             {🔴🟠🟡🟢} {RATING}              │
└─────────────────────────────────────────────┘
```

| Categoría | Score | Estado |
|-----------|-------|--------|
| OWASP Top 10 | {SCORE}/100 | {STATUS} |
| Dependencias | {SCORE}/100 | {STATUS} |
| Secrets Management | {SCORE}/100 | {STATUS} |
| Autenticación | {SCORE}/100 | {STATUS} |
| Configuración | {SCORE}/100 | {STATUS} |

### Resumen de Vulnerabilidades

| Severidad | Cantidad | Trend |
|-----------|----------|-------|
| 🔴 Crítico | {COUNT} | {↑↓→} |
| 🟠 Alto | {COUNT} | {↑↓→} |
| 🟡 Medio | {COUNT} | {↑↓→} |
| 🟢 Bajo | {COUNT} | {↑↓→} |
| ℹ️ Info | {COUNT} | {↑↓→} |

### Top 3 Hallazgos Críticos

1. 🔴 **{HALLAZGO_1}** - {UBICACION} - CVSS: {SCORE}
2. 🔴 **{HALLAZGO_2}** - {UBICACION} - CVSS: {SCORE}
3. 🟠 **{HALLAZGO_3}** - {UBICACION} - CVSS: {SCORE}

---

## 🛡️ 1. Análisis OWASP Top 10 (2021)

### 1.1 Resumen por Categoría

| OWASP ID | Categoría | Hallazgos | Score | Estado |
|----------|-----------|-----------|-------|--------|
| A01:2021 | Broken Access Control | {COUNT} | {SCORE}/10 | {🔴🟠🟡🟢} |
| A02:2021 | Cryptographic Failures | {COUNT} | {SCORE}/10 | {🔴🟠🟡🟢} |
| A03:2021 | Injection | {COUNT} | {SCORE}/10 | {🔴🟠🟡🟢} |
| A04:2021 | Insecure Design | {COUNT} | {SCORE}/10 | {🔴🟠🟡🟢} |
| A05:2021 | Security Misconfiguration | {COUNT} | {SCORE}/10 | {🔴🟠🟡🟢} |
| A06:2021 | Vulnerable Components | {COUNT} | {SCORE}/10 | {🔴🟠🟡🟢} |
| A07:2021 | Auth Failures | {COUNT} | {SCORE}/10 | {🔴🟠🟡🟢} |
| A08:2021 | Data Integrity Failures | {COUNT} | {SCORE}/10 | {🔴🟠🟡🟢} |
| A09:2021 | Logging Failures | {COUNT} | {SCORE}/10 | {🔴🟠🟡🟢} |
| A10:2021 | SSRF | {COUNT} | {SCORE}/10 | {🔴🟠🟡🟢} |

### 1.2 Detalle por Categoría

#### A01:2021 - Broken Access Control

| # | Hallazgo | Ubicación | CVSS | Remediación |
|---|----------|-----------|------|-------------|
| 1 | {DESCRIPCION} | {FILE}:{LINE} | {CVSS} | {REMEDIACION} |

**Patrones Detectados:**
- ❌ Falta de validación de permisos en {ENDPOINTS}
- ❌ IDOR en {RECURSOS}
- ❌ Privilege escalation en {FUNCIONES}

**Código Vulnerable:**
```{LANGUAGE}
// {FILE}:{LINE}
{CODIGO_VULNERABLE}
```

**Código Corregido:**
```{LANGUAGE}
// Remediación recomendada
{CODIGO_CORREGIDO}
```

#### A02:2021 - Cryptographic Failures

| # | Hallazgo | Ubicación | CVSS | Remediación |
|---|----------|-----------|------|-------------|
| 1 | {DESCRIPCION} | {FILE}:{LINE} | {CVSS} | {REMEDIACION} |

**Patrones Detectados:**
- ❌ Algoritmo débil: {ALGORITMO} → Usar {RECOMENDADO}
- ❌ Datos sensibles sin cifrar: {DATOS}
- ❌ Keys hardcodeadas: {UBICACION}

#### A03:2021 - Injection

| Tipo | Hallazgos | Severidad | Ubicaciones |
|------|-----------|-----------|-------------|
| SQL Injection | {COUNT} | {SEVERITY} | {FILES} |
| NoSQL Injection | {COUNT} | {SEVERITY} | {FILES} |
| Command Injection | {COUNT} | {SEVERITY} | {FILES} |
| LDAP Injection | {COUNT} | {SEVERITY} | {FILES} |
| XPath Injection | {COUNT} | {SEVERITY} | {FILES} |

---

## 🔍 2. Vulnerabilidades Detalladas

### 2.1 Vulnerabilidades Críticas

#### VULN-001: {TITULO}

| Campo | Valor |
|-------|-------|
| **ID** | VULN-001 |
| **Severidad** | 🔴 Crítico |
| **CVSS 3.1** | {SCORE} ({VECTOR_STRING}) |
| **CWE** | CWE-{ID}: {NOMBRE} |
| **OWASP** | A{XX}:2021 |
| **Ubicación** | {FILE}:{LINE} |
| **Estado** | 🔴 Abierto / ✅ Remediado |

**Descripción:**
{DESCRIPCION_DETALLADA}

**Impacto:**
- {IMPACTO_1}
- {IMPACTO_2}

**Pasos para Reproducir:**
1. {PASO_1}
2. {PASO_2}
3. {PASO_3}

**Código Vulnerable:**
```{LANGUAGE}
{CODIGO}
```

**Remediación:**
```{LANGUAGE}
{CODIGO_CORREGIDO}
```

**Referencias:**
- {LINK_CVE}
- {LINK_DOCUMENTACION}

---

### 2.2 Vulnerabilidades Altas

| ID | Título | CVSS | CWE | Ubicación | Estado |
|----|--------|------|-----|-----------|--------|
| VULN-002 | {TITULO} | {SCORE} | CWE-{ID} | {FILE} | {STATUS} |
| VULN-003 | {TITULO} | {SCORE} | CWE-{ID} | {FILE} | {STATUS} |

---

## 🎯 3. Threat Model (STRIDE)

### 3.1 Diagrama de Flujo de Datos

```mermaid
flowchart TB
    subgraph External
        USER[👤 Usuario]
        EXT_API[🌐 API Externa]
    end
    
    subgraph Trust Boundary
        subgraph Application
            WEB[🖥️ Web App]
            API[⚙️ API Server]
            AUTH[🔐 Auth Service]
        end
        
        subgraph Data
            DB[(🗄️ Database)]
            CACHE[(⚡ Cache)]
        end
    end
    
    USER -->|HTTPS| WEB
    WEB -->|JWT| API
    API -->|Query| DB
    API -->|Token| AUTH
    API -->|Request| EXT_API
    API -->|Cache| CACHE
```

### 3.2 Análisis STRIDE

| Amenaza | Descripción | Componente | Riesgo | Mitigación |
|---------|-------------|------------|--------|------------|
| **S**poofing | {DESCRIPCION} | {COMPONENTE} | {ALTO/MEDIO/BAJO} | {MITIGACION} |
| **T**ampering | {DESCRIPCION} | {COMPONENTE} | {ALTO/MEDIO/BAJO} | {MITIGACION} |
| **R**epudiation | {DESCRIPCION} | {COMPONENTE} | {ALTO/MEDIO/BAJO} | {MITIGACION} |
| **I**nformation Disclosure | {DESCRIPCION} | {COMPONENTE} | {ALTO/MEDIO/BAJO} | {MITIGACION} |
| **D**enial of Service | {DESCRIPCION} | {COMPONENTE} | {ALTO/MEDIO/BAJO} | {MITIGACION} |
| **E**levation of Privilege | {DESCRIPCION} | {COMPONENTE} | {ALTO/MEDIO/BAJO} | {MITIGACION} |

### 3.3 Matriz de Riesgos

```mermaid
quadrantChart
    title Matriz de Riesgos
    x-axis Baja Probabilidad --> Alta Probabilidad
    y-axis Bajo Impacto --> Alto Impacto
    quadrant-1 Crítico
    quadrant-2 Alto
    quadrant-3 Bajo
    quadrant-4 Medio
    SQL_Injection: [0.8, 0.9]
    XSS: [0.6, 0.7]
    CSRF: [0.5, 0.5]
    Weak_Crypto: [0.3, 0.8]
```

---

## 📦 4. Dependencias con CVE

### 4.1 Resumen de Dependencias

| Severidad | Paquetes Afectados | CVEs Total |
|-----------|-------------------|------------|
| 🔴 Crítico | {COUNT} | {CVE_COUNT} |
| 🟠 Alto | {COUNT} | {CVE_COUNT} |
| 🟡 Medio | {COUNT} | {CVE_COUNT} |
| 🟢 Bajo | {COUNT} | {CVE_COUNT} |

### 4.2 Dependencias Críticas

| Paquete | Versión | CVE | CVSS | Fix Version |
|---------|---------|-----|------|-------------|
| {PACKAGE} | {CURRENT} | {CVE_ID} | {CVSS} | {FIX_VERSION} |

### 4.3 Detalle de CVEs

#### CVE-{YEAR}-{ID}

| Campo | Valor |
|-------|-------|
| **Paquete** | {PACKAGE} |
| **Versión Vulnerable** | {VERSIONS} |
| **CVSS 3.1** | {SCORE} |
| **Descripción** | {DESCRIPCION} |
| **Explotable** | {SI/NO} |
| **Fix** | Actualizar a {VERSION} |

---

## 🔑 5. Secrets & Credentials

### 5.1 Secrets Detectados

| Tipo | Ubicación | Estado | Acción |
|------|-----------|--------|--------|
| API Key | {FILE}:{LINE} | 🔴 Expuesto | Rotar inmediatamente |
| Password | {FILE}:{LINE} | 🔴 Expuesto | Cambiar y usar vault |
| JWT Secret | {FILE}:{LINE} | 🟠 Hardcoded | Mover a config segura |
| Connection String | {FILE}:{LINE} | 🟠 Hardcoded | Usar variables de entorno |

### 5.2 Recomendaciones

- [ ] Implementar Azure Key Vault / AWS Secrets Manager
- [ ] Rotar todos los secrets expuestos
- [ ] Configurar pre-commit hooks para detección
- [ ] Implementar SAST en pipeline CI/CD

---

## 📋 6. Compliance Check

### 6.1 SOC 2 Type II

| Control | Requisito | Estado | Gap |
|---------|-----------|--------|-----|
| CC6.1 | Logical access controls | {✅/⚠️/🔴} | {GAP} |
| CC6.2 | User registration | {✅/⚠️/🔴} | {GAP} |
| CC6.3 | Authorization | {✅/⚠️/🔴} | {GAP} |
| CC6.6 | Encryption in transit | {✅/⚠️/🔴} | {GAP} |
| CC6.7 | Encryption at rest | {✅/⚠️/🔴} | {GAP} |

### 6.2 PCI-DSS v4.0

| Requisito | Descripción | Estado |
|-----------|-------------|--------|
| 3.4 | Render PAN unreadable | {STATUS} |
| 4.1 | Strong cryptography for transmission | {STATUS} |
| 6.5 | Secure coding practices | {STATUS} |
| 8.3 | Strong authentication | {STATUS} |

### 6.3 GDPR

| Artículo | Requisito | Estado |
|----------|-----------|--------|
| Art. 25 | Data protection by design | {STATUS} |
| Art. 32 | Security of processing | {STATUS} |
| Art. 33 | Breach notification | {STATUS} |

---

## 🛠️ 7. Plan de Remediación

### 7.1 Prioridad P0 (Inmediato - 24-48h)

| # | Vulnerabilidad | Acción | Owner | Deadline |
|---|----------------|--------|-------|----------|
| 1 | {VULN_CRITICA_1} | {ACCION} | {OWNER} | {FECHA} |
| 2 | {SECRETS_EXPUESTOS} | Rotar secrets | {OWNER} | {FECHA} |

### 7.2 Prioridad P1 (Corto Plazo - 1-2 semanas)

| # | Vulnerabilidad | Acción | Owner | Deadline |
|---|----------------|--------|-------|----------|
| 1 | {VULN_ALTA_1} | {ACCION} | {OWNER} | {FECHA} |
| 2 | {CVE_CRITICO} | Actualizar {PACKAGE} | {OWNER} | {FECHA} |

### 7.3 Prioridad P2 (Mediano Plazo - 1-2 meses)

| # | Mejora | Acción | Owner | Deadline |
|---|--------|--------|-------|----------|
| 1 | Implementar WAF | {ACCION} | {OWNER} | {FECHA} |
| 2 | Mejorar logging | {ACCION} | {OWNER} | {FECHA} |

### 7.4 Roadmap de Seguridad

```mermaid
gantt
    title Roadmap de Remediación
    dateFormat  YYYY-MM-DD
    section P0 - Crítico
    Rotar secrets :crit, p0_1, 2026-01-10, 2d
    Fix SQL Injection :crit, p0_2, 2026-01-10, 3d
    section P1 - Alto
    Actualizar dependencias :p1_1, after p0_2, 5d
    Implementar CSRF :p1_2, after p1_1, 3d
    section P2 - Mejoras
    Implementar WAF :p2_1, after p1_2, 7d
    Security headers :p2_2, after p2_1, 2d
```

---

## 📊 8. Métricas de Seguridad

### 8.1 KPIs Actuales

| Métrica | Valor | Objetivo | Trend |
|---------|-------|----------|-------|
| MTTD (Mean Time to Detect) | {VALUE} | <24h | {↑↓→} |
| MTTR (Mean Time to Remediate) | {VALUE} | <72h | {↑↓→} |
| Vulnerabilidades Críticas Abiertas | {VALUE} | 0 | {↑↓→} |
| Cobertura SAST | {VALUE}% | 100% | {↑↓→} |
| Dependencias Actualizadas | {VALUE}% | 95% | {↑↓→} |

### 8.2 Trend de Vulnerabilidades

```mermaid
xychart-beta
    title "Vulnerabilidades por Mes"
    x-axis [Ago, Sep, Oct, Nov, Dic, Ene]
    y-axis "Cantidad" 0 --> 50
    bar [15, 12, 18, 10, 8, 5]
    line [15, 14, 13, 11, 9, 6]
```

---

## 📎 Apéndices

### A. Herramientas Utilizadas

| Herramienta | Propósito | Versión |
|-------------|-----------|---------|
| SonarQube | SAST | {VERSION} |
| OWASP ZAP | DAST | {VERSION} |
| Trivy | Container Scan | {VERSION} |
| Dependabot | Dependency Scan | - |
| git-secrets | Secret Detection | {VERSION} |

### B. Referencias

- [OWASP Top 10 2021](https://owasp.org/Top10/)
- [CWE Top 25](https://cwe.mitre.org/top25/)
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
- [CVE Database](https://cve.mitre.org/)

### C. Glosario

| Término | Definición |
|---------|------------|
| CVSS | Common Vulnerability Scoring System |
| CWE | Common Weakness Enumeration |
| SAST | Static Application Security Testing |
| DAST | Dynamic Application Security Testing |
| STRIDE | Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation |

---

**Generado por**: Agent_Analisis_Seguridad v2.0  
**Skill Bundle**: backend-security  
**Fecha**: {FECHA}
```

---

## 🔗 Skills Relacionados

| Skill | Secciones que Genera |
|-------|---------------------|
| `owasp-top10-validation` | Análisis OWASP Top 10 |
| `threat-modeling` | Threat Model (STRIDE) |
| `vulnerability-assessment` | Vulnerabilidades Detalladas |
| `secrets-detection` | Secrets & Credentials |
| `dependency-cve-scan` | Dependencias con CVE |

---

**Versión**: 1.0.0 | **Actualizado**: 2026-01
