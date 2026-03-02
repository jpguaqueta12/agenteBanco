---
name: sequential-analysis
description: Skill para sequential analysis
version: 3.0.0
priority: 3
degreesOfFreedom: 2
category: orchestration
includesReferences: false
triggers:
  - sequential
  - analysis
source: nttdata-pe-team-ai/.github-private
---

# 📝 Skill: Análisis Secuencial

```yaml
id: sequential-analysis
version: 1.0.0
category: orchestration
triggers:
  - análisis secuencial
  - sequential analysis
  - análisis paso a paso
  - análisis en cadena
  - análisis dependiente
```

---

## 📋 Descripción

Skill para orquestar análisis secuenciales donde cada paso depende del resultado del anterior.

---

## 🎯 Cuándo Usar Análisis Secuencial

| Escenario | Recomendación |
|-----------|---------------|
| Output de uno es input del siguiente | ✅ Secuencial |
| Análisis refinan resultado anterior | ✅ Secuencial |
| Decisiones basadas en resultados previos | ✅ Secuencial |
| Análisis totalmente independientes | ❌ Paralelo |

---

## 🏗️ Patrón de Ejecución Secuencial

```mermaid
graph TD
    A[Solicitud] --> B[Análisis 1]
    B --> C{Resultado OK?}
    C -->|Sí| D[Análisis 2]
    C -->|No| E[Manejar Error]
    D --> F{Resultado OK?}
    F -->|Sí| G[Análisis 3]
    F -->|No| E
    G --> H[Resultado Final]
```

---

## 📊 Cadenas Secuenciales Comunes

### Cadena de Migración

```markdown
## Flujo de Migración
1. **Análisis del Sistema Actual**
   - Agente: Agent_Analisis_Monolito
   - Output: Inventario y arquitectura actual
   
2. **Diseño de Arquitectura Target**
   - Agente: Agent_Arquitecto_Aplicaciones
   - Input: Análisis anterior
   - Output: Diseño de arquitectura destino
   
3. **Plan de Migración**
   - Agente: Agent_Migracion_Backend
   - Input: Análisis + Diseño
   - Output: Plan detallado de migración
   
4. **Implementación**
   - Agente: Agent_Desarrollador_Backend
   - Input: Plan de migración
   - Output: Código migrado
   
5. **Validación**
   - Agente: Agent_QA_Backend
   - Input: Código migrado
   - Output: Reporte de calidad
```

### Cadena de RCA (Root Cause Analysis)

```markdown
## Flujo de RCA
1. **Recopilación de Síntomas**
   - Agente: Agent_Analisis_RCA
   - Output: Síntomas identificados
   
2. **Análisis de Código**
   - Agente: Agent_CodeReview
   - Input: Áreas sospechosas
   - Output: Problemas de código
   
3. **Análisis de Seguridad**
   - Agente: Agent_Analisis_Seguridad
   - Input: Código problemático
   - Output: Vulnerabilidades
   
4. **Resolución**
   - Agente: Agent_Resolutor_Vulnerabilidades
   - Input: Vulnerabilidades encontradas
   - Output: Fixes aplicados
```

### Cadena de Assessment

```markdown
## Flujo de Assessment
1. **Assessment General**
   - Agente: Agent_Assessment_Aplicaciones
   - Output: Métricas generales
   
2. **Análisis de Deuda Técnica**
   - Agente: Agent_Resolutor_Deuda_Tecnica
   - Input: Áreas problemáticas del assessment
   - Output: Deuda técnica detallada
   
3. **Plan de Refactoring**
   - Agente: Agent_Arquitecto_Backend
   - Input: Deuda técnica
   - Output: Roadmap de mejoras
```

---

## 🔧 Template de Orquestación Secuencial

```markdown
# Análisis Secuencial: [Nombre del Proceso]

## Objetivo
[Descripción del objetivo final]

## Cadena de Análisis

### Paso 1: [Nombre]
- **Agente**: [Nombre del agente]
- **Input**: [Descripción del input]
- **Output Esperado**: [Qué debe producir]
- **Criterio de Éxito**: [Cómo saber si fue exitoso]

### Paso 2: [Nombre]
- **Agente**: [Nombre del agente]
- **Depende de**: Paso 1
- **Input**: [Output del paso anterior + datos adicionales]
- **Output Esperado**: [Qué debe producir]
- **Criterio de Éxito**: [Cómo saber si fue exitoso]

### Paso N: [Nombre]
...

## Manejo de Errores

### Si falla Paso 1:
[Acción a tomar]

### Si falla Paso 2:
[Acción a tomar]

## Resultado Final
[Descripción del entregable final]
```

---

## 📊 Transferencia de Contexto

### Entre Pasos

```markdown
## Información a Transferir

### Datos Estructurados
- IDs de archivos analizados
- Métricas calculadas
- Problemas encontrados
- Decisiones tomadas

### Contexto Narrativo
- Resumen ejecutivo del paso anterior
- Supuestos realizados
- Limitaciones encontradas
- Recomendaciones pendientes
```

### Template de Handoff

```markdown
## Handoff del Paso [N] al Paso [N+1]

### Resumen del Paso Anterior
[Resumen breve de lo realizado]

### Datos para el Siguiente Paso
- [Dato 1]
- [Dato 2]

### Decisiones Tomadas
- [Decisión 1]: [Justificación]

### Puntos de Atención
- [Punto 1]
- [Punto 2]

### Archivos Relevantes
- [archivo1.ext]: [Descripción]
- [archivo2.ext]: [Descripción]
```

---

## ⚠️ Manejo de Fallos

```markdown
## Estrategias de Recuperación

### Reintento del Paso
1. Identificar causa del fallo
2. Ajustar input si necesario
3. Reintentar paso fallido
4. Continuar cadena si exitoso

### Salto Condicional
1. Si el paso no es crítico
2. Documentar paso omitido
3. Continuar con siguiente paso
4. Indicar gaps en resultado final

### Rollback
1. Si error es irrecuperable
2. Documentar estado alcanzado
3. Informar resultados parciales
4. Sugerir acciones correctivas
```

---

## 🎯 Checklist de Análisis Secuencial

- [ ] Cadena de pasos definida
- [ ] Dependencias entre pasos claras
- [ ] Criterios de éxito por paso
- [ ] Información de handoff identificada
- [ ] Estrategia de manejo de errores
- [ ] Resultado final esperado documentado
