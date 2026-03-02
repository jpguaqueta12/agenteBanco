# 📦 Template de Entregables - Análisis .NET

> **Agente**: `Agent_Analisis_NET`  
> **Versión**: 1.0.0  
> **Categoría**: Análisis .NET Especializado

---

## 📋 Metadata del Entregable

```yaml
name: analisis-net-entregable
version: 1.0.0
agent: Agent_Analisis_NET
outputs:
  - analisis-net-{proyecto}-{fecha}.md
  - security-net-{proyecto}-{fecha}.md
  - async-performance-{proyecto}-{fecha}.md
  - migration-assessment-{proyecto}-{fecha}.md
```

---

## 🏗️ Estructura del Documento

### Secciones Obligatorias

| Sección | Descripción | Prioridad |
|---------|-------------|-----------|
| Resumen Ejecutivo | Métricas .NET, versión, hallazgos | 🔴 Alta |
| Detección de Versión | Framework/Core/Modern, SDK | 🔴 Alta |
| Análisis de Seguridad | OWASP + Microsoft Security | 🔴 Alta |
| Patrones Async/Await | Performance y correctness | 🔴 Alta |
| Dependencias NuGet | Paquetes y CVE | 🔴 Alta |
| Recomendaciones | Acciones priorizadas | 🔴 Alta |

### Secciones Opcionales

| Sección | Cuándo Incluir |
|---------|----------------|
| Entity Framework | Si usa EF6/EF Core |
| Blazor Analysis | Si es app Blazor |
| Minimal APIs | Si usa .NET 6+ Minimal |
| Legacy VB.NET | Si hay código VB.NET |
| Assessment Migración | Si requiere migrar versión |

---

## 📝 Template Markdown

```markdown
# 🎯 Análisis .NET - {NOMBRE_PROYECTO}

**Fecha de Análisis**: {FECHA}  
**Analizado por**: Agent_Analisis_NET v2.0  
**Repositorio**: {URL_REPOSITORIO}

---

## 📋 Resumen Ejecutivo

| Métrica | Valor | Evaluación |
|---------|-------|------------|
| **Versión .NET** | {VERSION} | {✅/⚠️/🔴} |
| **Lenguaje** | C# {VERSION} / VB.NET | {✅/⚠️/🔴} |
| **Proyectos** | {COUNT} | - |
| **LOC** | {LOC} | - |
| **Cobertura Tests** | {COVERAGE}% | {✅/⚠️/🔴} |
| **Vulnerabilidades OWASP** | {COUNT} | {✅/⚠️/🔴} |
| **CVE en NuGet** | {COUNT} | {✅/⚠️/🔴} |
| **Async Coverage** | {PERCENTAGE}% | {✅/⚠️/🔴} |

### Diagnóstico General
- **Estado EOL**: {✅ Soportado / ⚠️ Extended Support / 🔴 End of Life}
- **Riesgo de Migración**: {BAJO/MEDIO/ALTO}
- **Principales Hallazgos**: {LISTA_HALLAZGOS}

---

## 🎯 1. Detección de Versión .NET

### 1.1 Versión Identificada

| Componente | Versión | Estado |
|------------|---------|--------|
| **Target Framework** | {TFM} | {STATUS} |
| **C# Version** | {CSHARP_VERSION} | {STATUS} |
| **SDK** | {SDK_VERSION} | {STATUS} |
| **Visual Studio** | {VS_VERSION} | {STATUS} |
| **Runtime** | {RUNTIME} | {STATUS} |

### 1.2 Clasificación

```mermaid
flowchart LR
    subgraph "Legacy"
        FW2[.NET Framework 2.0]
        FW35[.NET Framework 3.5]
        FW4[.NET Framework 4.x]
    end
    
    subgraph "Core Era"
        CORE1[.NET Core 1.x]
        CORE2[.NET Core 2.x]
        CORE3[.NET Core 3.x]
    end
    
    subgraph "Modern (.NET 5+)"
        NET5[.NET 5]
        NET6[.NET 6 LTS]
        NET7[.NET 7]
        NET8[.NET 8 LTS]
        NET9[.NET 9]
    end
    
    {TFM_ACTUAL} --> |"Proyecto Actual"| {TFM_ACTUAL}
    style {TFM_ACTUAL} fill:#ff6b6b
```

### 1.3 Análisis de Compatibilidad

| Archivo | TFM | Observación |
|---------|-----|-------------|
| {PROYECTO}.csproj | {TFM} | {OBSERVACION} |
| global.json | SDK {VERSION} | {OBSERVACION} |
| Directory.Build.props | {PROPS} | {OBSERVACION} |

### 1.4 Multi-Targeting

| Proyecto | Targets | Estado |
|----------|---------|--------|
| {PROYECTO} | {TFMs} | {STATUS} |

---

## 🔐 2. Análisis de Seguridad

### 2.1 Microsoft Security Patterns

| Patrón | Implementado | Recomendación |
|--------|--------------|---------------|
| ASP.NET Core Identity | {SI/NO} | {RECOMENDACION} |
| Data Protection API | {SI/NO} | {RECOMENDACION} |
| Anti-Forgery Tokens | {SI/NO} | {RECOMENDACION} |
| HTTPS Enforcement | {SI/NO} | {RECOMENDACION} |
| Content Security Policy | {SI/NO} | {RECOMENDACION} |
| CORS Configuration | {SI/NO} | {RECOMENDACION} |

### 2.2 OWASP Top 10 - .NET Specific

| OWASP | Categoría | Hallazgos | Detalle |
|-------|-----------|-----------|---------|
| A01 | Broken Access Control | {COUNT} | [Authorize] missing, IDOR |
| A02 | Cryptographic Failures | {COUNT} | MD5, SHA1, weak keys |
| A03 | Injection | {COUNT} | SQL, LINQ Injection |
| A07 | Auth Failures | {COUNT} | JWT, Cookie issues |

### 2.3 Hallazgos Críticos

#### SEC-001: {TITULO}

| Campo | Valor |
|-------|-------|
| **Severidad** | 🔴 Crítico |
| **OWASP** | A{XX}:2021 |
| **CWE** | CWE-{ID} |
| **Ubicación** | {FILE}:{LINE} |

**Código Vulnerable:**
```csharp
// {FILE}:{LINE}
{CODIGO_VULNERABLE}
```

**Remediación:**
```csharp
// Código corregido
{CODIGO_CORREGIDO}
```

### 2.4 Configuración de Seguridad

| Setting | Valor Actual | Recomendado | Estado |
|---------|--------------|-------------|--------|
| Debug Mode | {VALUE} | false | {STATUS} |
| Custom Errors | {VALUE} | On | {STATUS} |
| Trace Enabled | {VALUE} | false | {STATUS} |
| HSTS | {VALUE} | Enabled | {STATUS} |

---

## ⚡ 3. Análisis Async/Await

### 3.1 Métricas de Async

| Métrica | Valor | Umbral | Estado |
|---------|-------|--------|--------|
| Métodos async | {COUNT} | - | - |
| % Cobertura async en I/O | {PERCENT}% | 90% | {STATUS} |
| ConfigureAwait(false) | {COUNT} | >80% | {STATUS} |
| Task.Run en contexto sync | {COUNT} | 0 | {STATUS} |
| .Result/.Wait() (blocking) | {COUNT} | 0 | {STATUS} |
| async void (no-Tasks) | {COUNT} | 0 | {STATUS} |

### 3.2 Anti-Patterns Detectados

| Anti-Pattern | Ubicación | Impacto | Corrección |
|--------------|-----------|---------|------------|
| Sync over Async (.Result) | {FILE}:{LINE} | 🔴 Deadlock | Usar await |
| Async over Sync (Task.Run) | {FILE}:{LINE} | 🟠 Thread waste | Refactorizar |
| async void | {FILE}:{LINE} | 🔴 Exception loss | Usar Task |
| Missing ConfigureAwait | {FILE}:{LINE} | 🟡 Context issues | Agregar false |

### 3.3 Ejemplos de Código

**❌ Anti-Pattern: Sync over Async**
```csharp
// {FILE}:{LINE} - INCORRECTO
public string GetData()
{
    var result = _httpClient.GetStringAsync(url).Result; // 🔴 DEADLOCK RISK
    return result;
}
```

**✅ Corrección:**
```csharp
// Código corregido
public async Task<string> GetDataAsync()
{
    var result = await _httpClient.GetStringAsync(url).ConfigureAwait(false);
    return result;
}
```

---

## 🗄️ 4. Entity Framework Analysis

### 4.1 Versión y Configuración

| Componente | Valor | Estado |
|------------|-------|--------|
| EF Version | {EF6/EF_CORE_VERSION} | {STATUS} |
| Provider | {SQL_SERVER/ORACLE/POSTGRES} | {STATUS} |
| Lazy Loading | {ENABLED/DISABLED} | {STATUS} |
| Query Tracking | {TRACKING/NO_TRACKING} | {STATUS} |

### 4.2 Problemas de Performance

| Problema | Ubicación | Impacto | Solución |
|----------|-----------|---------|----------|
| N+1 Query | {FILE}:{LINE} | 🔴 Alto | Include/ThenInclude |
| Missing Index | {TABLE} | 🟠 Medio | CREATE INDEX |
| No Async | {FILE}:{LINE} | 🟠 Medio | ToListAsync |
| Select * | {FILE}:{LINE} | 🟡 Bajo | Select específico |

### 4.3 Código con N+1

```csharp
// ❌ N+1 Query detectado en {FILE}:{LINE}
var orders = context.Orders.ToList();
foreach (var order in orders)
{
    var items = order.Items; // 🔴 N+1 Query!
}

// ✅ Corrección
var orders = context.Orders
    .Include(o => o.Items)
    .ToListAsync();
```

---

## 📦 5. Dependencias NuGet

### 5.1 Resumen

| Categoría | Cantidad | Estado |
|-----------|----------|--------|
| Total Paquetes | {COUNT} | - |
| Actualizados | {COUNT} | ✅ |
| Desactualizados | {COUNT} | ⚠️ |
| Con CVE | {COUNT} | 🔴 |
| Obsoletos | {COUNT} | 🔴 |

### 5.2 Paquetes con CVE

| Paquete | Versión | CVE | CVSS | Fix Version |
|---------|---------|-----|------|-------------|
| {PACKAGE} | {CURRENT} | {CVE_ID} | {CVSS} | {FIX} |

### 5.3 Paquetes Obsoletos

| Paquete | Versión | Motivo | Alternativa |
|---------|---------|--------|-------------|
| {PACKAGE} | {VERSION} | EOL | {ALTERNATIVA} |
| Newtonsoft.Json | {VERSION} | Considerar | System.Text.Json |

### 5.4 Actualizaciones Recomendadas

| Paquete | Actual | Última | Prioridad |
|---------|--------|--------|-----------|
| {PACKAGE} | {CURRENT} | {LATEST} | {🔴/🟠/🟡} |

---

## 🔄 6. Migration Assessment

### 6.1 Compatibilidad de Migración

| Aspecto | Estado | Esfuerzo |
|---------|--------|----------|
| Target Framework | {STATUS} | {ESFUERZO} |
| NuGet Packages | {STATUS} | {ESFUERZO} |
| APIs Obsoletas | {STATUS} | {ESFUERZO} |
| Third-party Libraries | {STATUS} | {ESFUERZO} |
| EF Core Migration | {STATUS} | {ESFUERZO} |

### 6.2 Breaking Changes

| Categoría | Count | Ejemplos |
|-----------|-------|----------|
| Namespace Changes | {COUNT} | System.Web → Microsoft.AspNetCore |
| Removed APIs | {COUNT} | {APIS} |
| Behavior Changes | {COUNT} | {CAMBIOS} |

### 6.3 Roadmap de Migración

```mermaid
gantt
    title Roadmap de Migración a .NET 8
    dateFormat  YYYY-MM-DD
    section Fase 1
    Actualizar NuGet :a1, 2026-01-15, 5d
    Remover APIs obsoletas :a2, after a1, 7d
    section Fase 2
    Migrar a .NET Standard :b1, after a2, 10d
    Actualizar EF Core :b2, after b1, 7d
    section Fase 3
    Migrar a .NET 8 :c1, after b2, 14d
    Testing :c2, after c1, 7d
```

---

## 📊 7. Métricas de Código

| Métrica | Valor | Umbral | Estado |
|---------|-------|--------|--------|
| Líneas de Código (LOC) | {VALUE} | - | - |
| Complejidad Ciclomática | {VALUE} | <10 | {STATUS} |
| Cobertura de Tests | {VALUE}% | 80% | {STATUS} |
| Duplicación | {VALUE}% | <5% | {STATUS} |
| Deuda Técnica | {VALUE} días | - | {STATUS} |

---

## 🎯 8. Recomendaciones

### 8.1 Acciones Inmediatas (P0)

| # | Acción | Esfuerzo | Impacto |
|---|--------|----------|---------|
| 1 | Fix .Result/.Wait() blocking calls | {ESFUERZO} | 🔴 Crítico |
| 2 | Actualizar paquetes con CVE | {ESFUERZO} | 🔴 Crítico |
| 3 | Agregar [Authorize] faltantes | {ESFUERZO} | 🔴 Crítico |

### 8.2 Corto Plazo (P1)

| # | Acción | Esfuerzo | Impacto |
|---|--------|----------|---------|
| 1 | Implementar async en I/O | {ESFUERZO} | 🟠 Alto |
| 2 | Fix N+1 queries | {ESFUERZO} | 🟠 Alto |
| 3 | Actualizar EF a última versión | {ESFUERZO} | 🟠 Alto |

### 8.3 Mediano Plazo (P2)

| # | Acción | Esfuerzo | Impacto |
|---|--------|----------|---------|
| 1 | Planificar migración a .NET 8 | {ESFUERZO} | 🟡 Medio |
| 2 | Aumentar cobertura de tests | {ESFUERZO} | 🟡 Medio |

---

## 📎 Apéndices

### A. Archivos de Configuración Analizados

| Archivo | Propósito |
|---------|-----------|
| *.csproj | Project configuration |
| global.json | SDK version |
| Directory.Build.props | Global properties |
| nuget.config | NuGet sources |
| appsettings.json | App configuration |

### B. Herramientas Utilizadas

- .NET CLI (dotnet)
- NuGet Package Manager
- SonarQube (.NET Analyzer)
- Roslynator

### C. Referencias

- [.NET Lifecycle Policy](https://dotnet.microsoft.com/platform/support/policy)
- [Microsoft Security Documentation](https://docs.microsoft.com/security/)
- [EF Core Performance](https://docs.microsoft.com/ef/core/performance/)
- [Async Best Practices](https://docs.microsoft.com/dotnet/csharp/async)

---

**Generado por**: Agent_Analisis_NET v2.0  
**Skill Bundle**: backend-security + dotnet-analysis  
**Fecha**: {FECHA}
```

---

## 🔗 Skills Relacionados

| Skill | Secciones que Genera |
|-------|---------------------|
| `version-detection` | Detección de Versión .NET |
| `security-validation` | Análisis de Seguridad |
| `async-performance` | Análisis Async/Await |
| `entity-framework-patterns` | Entity Framework Analysis |
| `owasp-top10-validation` | OWASP Top 10 |

---

**Versión**: 1.0.0 | **Actualizado**: 2026-01
