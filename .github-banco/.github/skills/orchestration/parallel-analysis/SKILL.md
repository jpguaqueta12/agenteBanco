---
name: parallel-analysis
description: Skill para parallel analysis
version: 3.0.0
priority: 3
degreesOfFreedom: 2
category: orchestration
includesReferences: false
triggers:
  - parallel
  - analysis
source: nttdata-pe-team-ai/.github-private
---

# ⚡ Skill: Análisis Paralelo

```yaml
id: parallel-analysis
version: 1.0.0
category: orchestration
triggers:
  - análisis paralelo
  - parallel analysis
  - análisis concurrente
  - análisis simultáneo
  - orquestación paralela
```

---

## 📋 Descripción

Skill para orquestar múltiples análisis en paralelo, optimizando tiempos de ejecución cuando los análisis son independientes.

---

## 🎯 Cuándo Usar Análisis Paralelo

| Escenario | Recomendación |
|-----------|---------------|
| Análisis independientes | ✅ Paralelo |
| Análisis sin dependencias de datos | ✅ Paralelo |
| Análisis con recursos separados | ✅ Paralelo |
| Análisis que comparten estado | ❌ Secuencial |
| Análisis dependientes del resultado anterior | ❌ Secuencial |

---

## 🏗️ Patrón de Ejecución Paralela

```mermaid
graph TD
    A[Solicitud de Análisis] --> B{Identificar Análisis}
    B --> C[Análisis 1]
    B --> D[Análisis 2]
    B --> E[Análisis 3]
    C --> F[Consolidador]
    D --> F
    E --> F
    F --> G[Resultado Unificado]
```

---

## 📊 Tipos de Análisis Paralelizables

### Por Dominio

```markdown
## Análisis Técnicos (Paralelos)
- Análisis de Backend → Agent_Analisis_BackEnd
- Análisis de Frontend → Agent_Analisis_Frontend  
- Análisis de Seguridad → Agent_Analisis_Seguridad
- Análisis de .NET → Agent_Analisis_NET

## Análisis de Calidad (Paralelos)
- Code Review → Agent_CodeReview
- Deuda Técnica → Agent_Resolutor_Deuda_Tecnica
- Vulnerabilidades → Agent_Resolutor_Vulnerabilidades
```

### Por Módulo

```markdown
## Análisis por Componente
- Módulo A → runSubagent("Agent_Analisis_BackEnd", módulo A)
- Módulo B → runSubagent("Agent_Analisis_BackEnd", módulo B)
- Módulo C → runSubagent("Agent_Analisis_BackEnd", módulo C)
```

---

## 🔧 Implementación

### Template de Orquestación Paralela

```markdown
## Paso 1: Identificar Análisis Independientes

Análisis a ejecutar:
1. [Análisis 1]: [Descripción] - Agente: [Nombre]
2. [Análisis 2]: [Descripción] - Agente: [Nombre]
3. [Análisis N]: [Descripción] - Agente: [Nombre]

## Paso 2: Verificar Independencia

- [ ] Los análisis no comparten estado mutable
- [ ] No hay dependencias de datos entre análisis
- [ ] Los resultados se pueden consolidar posteriormente

## Paso 3: Ejecutar en Paralelo

Ejecutar simultáneamente usando runSubagent:

### Análisis 1
- Agente: [Nombre]
- Objetivo: [Descripción]
- Input: [Datos de entrada]

### Análisis 2
- Agente: [Nombre]
- Objetivo: [Descripción]
- Input: [Datos de entrada]

## Paso 4: Consolidar Resultados

Combinar outputs de todos los análisis en documento único.
```

---

## 📋 Combinaciones Paralelas Comunes

### Análisis Integral de Aplicación

| Análisis | Agente | Paralelo |
|----------|--------|----------|
| Backend | Agent_Analisis_BackEnd | ✅ |
| Frontend | Agent_Analisis_Frontend | ✅ |
| Seguridad | Agent_Analisis_Seguridad | ✅ |
| Funcional | Agent_Analisis_Funcional | ✅ |

### Assessment Completo

| Análisis | Agente | Paralelo |
|----------|--------|----------|
| Calidad | Agent_Assessment_Aplicaciones | ✅ |
| Code Review | Agent_CodeReview | ✅ |
| Deuda Técnica | Agent_Resolutor_Deuda_Tecnica | ✅ |

### QA Integral

| Análisis | Agente | Paralelo |
|----------|--------|----------|
| QA Backend | Agent_QA_Backend | ✅ |
| QA Frontend | Agent_QA_Frontend | ✅ |
| QA Funcional | Agent_QA_Funcional | ✅ |

---

## ⚠️ Consideraciones

### Límites de Paralelismo

```markdown
## Factores a Considerar
- Recursos de sistema disponibles
- Complejidad de cada análisis
- Tiempo estimado de cada análisis
- Capacidad de consolidación

## Recomendaciones
- Máximo 4-5 análisis simultáneos
- Priorizar análisis más largos primero
- Monitorear uso de recursos
```

### Manejo de Fallos

```markdown
## Estrategia de Fallos
1. Si un análisis falla, continuar con los demás
2. Registrar el fallo para reintento
3. Indicar análisis incompleto en consolidación
4. Ofrecer reintentar análisis fallido
```

---

## 🎯 Checklist de Análisis Paralelo

- [ ] Análisis identificados como independientes
- [ ] Sin dependencias de datos entre análisis
- [ ] Agentes asignados correctamente
- [ ] Inputs preparados para cada análisis
- [ ] Plan de consolidación definido
- [ ] Estrategia de manejo de fallos
