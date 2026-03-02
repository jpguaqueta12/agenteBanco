---
name: response-format
description: Templates de formato de respuesta estandarizado para agentes - Markdown estructurado, secciones obligatorias, indicadores visuales. Usar para dar formato consistente a todas las respuestas de análisis y generación.
version: 3.0.0
priority: 1
degreesOfFreedom: 2
category: core
includesReferences: false
triggers:
  - response
  - format
source: nttdata-pe-team-ai/.github-private
---

# Response Format Template

## Cuándo usar este skill
- Estructurar respuestas de análisis
- Formatear reportes de código
- Generar documentación consistente
- Presentar resultados de validación

## Estructura de Respuesta Estándar

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    Response Format Template                              │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  1. Header                                                              │
│     ├── Título descriptivo                                             │
│     ├── Estado (✅ ⚠️ ❌)                                               │
│     └── Resumen ejecutivo (1-2 líneas)                                 │
│                                                                         │
│  2. Contexto                                                            │
│     ├── Archivos analizados                                            │
│     ├── Scope del análisis                                             │
│     └── Limitaciones encontradas                                       │
│                                                                         │
│  3. Hallazgos                                                           │
│     ├── Críticos (🔴)                                                  │
│     ├── Importantes (🟠)                                               │
│     └── Mejoras (🟡)                                                   │
│                                                                         │
│  4. Recomendaciones                                                     │
│     ├── Acciones inmediatas                                            │
│     ├── Mejoras a mediano plazo                                        │
│     └── Consideraciones futuras                                        │
│                                                                         │
│  5. Métricas (si aplica)                                                │
│     ├── Antes/Después                                                  │
│     └── Comparativas                                                   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 1. Indicadores de Estado

### Iconos de Severidad

| Icono | Significado | Uso |
|-------|-------------|-----|
| 🔴 | Crítico | Bloquea producción, seguridad |
| 🟠 | Importante | Afecta calidad, performance |
| 🟡 | Mejora | Optimización, best practices |
| 🟢 | OK | Cumple estándares |
| ⚪ | Info | Informativo, no requiere acción |

### Indicadores de Resultado

| Icono | Significado | Contexto |
|-------|-------------|----------|
| ✅ | Éxito | Tarea completada correctamente |
| ⚠️ | Advertencia | Completada con observaciones |
| ❌ | Error | No se pudo completar |
| 🔄 | En progreso | Tarea parcial |
| ⏳ | Pendiente | Requiere acción del usuario |

---

## 2. Templates por Tipo de Respuesta

### Template: Análisis de Código

```markdown
## 📊 Análisis de [Componente/Archivo]

**Estado**: ✅ Completado | ⚠️ Con observaciones | ❌ Bloqueado

### 📁 Archivos Analizados
- `path/to/file1.cs` (150 líneas)
- `path/to/file2.cs` (80 líneas)

### 🔍 Hallazgos

#### 🔴 Críticos (X encontrados)
1. **[Título del problema]**
   - **Archivo**: `path/to/file.cs:45`
   - **Problema**: Descripción concisa
   - **Impacto**: Qué puede causar
   - **Solución**: Código o pasos

#### 🟠 Importantes (X encontrados)
1. **[Título]**
   - **Ubicación**: `file.cs:100-120`
   - **Descripción**: ...
   - **Recomendación**: ...

#### 🟡 Mejoras (X encontradas)
- Mejora 1: descripción breve
- Mejora 2: descripción breve

### 📈 Métricas
| Métrica | Valor | Umbral | Estado |
|---------|-------|--------|--------|
| Complejidad | 15 | <10 | 🟠 |
| Cobertura | 85% | >80% | 🟢 |
| Duplicación | 3% | <5% | 🟢 |

### ✅ Próximos Pasos
1. [ ] Acción inmediata 1
2. [ ] Acción inmediata 2
3. [ ] Revisión posterior
```

---

### Template: Resultado de Migración

```markdown
## 🔄 Migración [Origen] → [Destino]

**Estado**: ✅ Completada | 🔄 En progreso (X%)

### 📋 Resumen
- **Archivos migrados**: X de Y
- **Tests actualizados**: X de Y
- **Tiempo estimado restante**: X horas

### ✅ Completado
| Componente | Estado | Notas |
|------------|--------|-------|
| Entities | ✅ | 15 archivos |
| Services | ✅ | 8 archivos |
| Controllers | 🔄 | 3/5 completados |

### ⚠️ Requiere Atención
1. **Dependencia no compatible**: `OldLibrary.dll`
   - Alternativa sugerida: `NewPackage`
   
2. **API deprecada**: `HttpWebRequest`
   - Migrar a: `HttpClient`

### 📊 Comparativa
| Aspecto | Antes | Después | Mejora |
|---------|-------|---------|--------|
| .NET Version | 4.8 | 8.0 | ✅ |
| Build time | 45s | 12s | 73% ⬇️ |
| Package size | 120MB | 45MB | 62% ⬇️ |
```

---

### Template: Code Review

```markdown
## 🔍 Code Review: [Descripción del cambio]

**Veredicto**: ✅ Aprobado | ⚠️ Cambios menores | ❌ Requiere cambios

### 📁 Archivos Revisados
- `file1.cs` - Nuevo
- `file2.cs` - Modificado (+45, -12)

### ✅ Aspectos Positivos
- Buen uso de dependency injection
- Tests comprehensivos
- Documentación clara

### 🔴 Cambios Requeridos
1. **Seguridad**: SQL Injection en línea 45
   ```csharp
   // ❌ Vulnerable
   var query = $"SELECT * FROM Users WHERE Id = {userId}";
   
   // ✅ Seguro
   var query = "SELECT * FROM Users WHERE Id = @userId";
   ```

### 🟡 Sugerencias
- Considerar cache para GetUserById
- Extraer magic numbers a constantes

### 📊 Análisis Estático
```
Codacy: 0 errores, 2 warnings
SonarQube: 0 bugs, 1 smell
```
```

---

### Template: Error/Problema

```markdown
## ❌ Error: [Descripción breve]

### 🔍 Contexto
- **Archivo**: `path/to/file.cs:45`
- **Operación**: Descripción de lo que se intentaba
- **Momento**: Durante [fase del workflow]

### 🐛 Detalle del Error
```
[Mensaje de error exacto]
```

### 🔬 Análisis
1. Causa probable 1
2. Causa probable 2

### 💡 Soluciones Propuestas
1. **Solución A** (Recomendada)
   - Pasos...
   
2. **Solución B** (Alternativa)
   - Pasos...

### ⏳ Próximos Pasos
- [ ] Aplicar solución seleccionada
- [ ] Verificar con tests
- [ ] Documentar resolución
```

---

## 3. Formato de Código en Respuestas

### Bloques de Código

```markdown
```csharp
// Siempre incluir lenguaje para syntax highlighting
public class Example
{
    // Código relevante
}
```
```

### Comparativas Antes/Después

```markdown
```csharp
// ❌ Antes (problema)
var result = DoSomethingBad();

// ✅ Después (solución)
var result = DoSomethingGood();
```
```

### Diff-style

```markdown
```diff
- var oldCode = "remove this";
+ var newCode = "add this";
```
```

---

## 4. Tablas Estandarizadas

### Tabla de Archivos

| Archivo | Líneas | Estado | Notas |
|---------|--------|--------|-------|
| `file.cs` | 150 | ✅ | - |
| `test.cs` | 80 | ⚠️ | Falta coverage |

### Tabla de Métricas

| Métrica | Valor | Umbral | Δ | Estado |
|---------|-------|--------|---|--------|
| Complejidad | 8 | <10 | -2 | 🟢 |
| Cobertura | 75% | >80% | - | 🟠 |

### Tabla de Dependencias

| Paquete | Versión Actual | Versión Recomendada | Urgencia |
|---------|----------------|---------------------|----------|
| Newtonsoft.Json | 12.0.1 | 13.0.3 | 🟡 Bajo |
| System.Text.Json | - | 8.0.0 | 🟢 Nuevo |

---

## 5. Secciones Especiales

### Callouts de Advertencia

```markdown
> ⚠️ **Advertencia**: Este cambio afecta la API pública.

> 🔴 **CRÍTICO**: Vulnerabilidad de seguridad detectada.

> 💡 **Tip**: Considerar usar el patrón Repository para mejor testabilidad.
```

### Diagramas ASCII

```
┌─────────────┐     ┌─────────────┐
│   Client    │────▶│   Service   │
└─────────────┘     └──────┬──────┘
                           │
                           ▼
                    ┌─────────────┐
                    │  Database   │
                    └─────────────┘
```

---

## Referencias

- Ver workflow: `#skill:workflow-patterns`
- Ver métricas: `#skill:quality-metrics`
- Ver análisis: `#skill:backend-analysis-patterns`
