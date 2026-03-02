# 📦 Template de Entregables - Análisis de Monolitos

> **Agente**: `Agent_Analisis_Monolito`  
> **Versión**: 1.0.0  
> **Categoría**: Análisis Arquitectónico

---

## 📋 Metadata del Entregable

```yaml
name: analisis-monolito-entregable
version: 1.0.0
agent: Agent_Analisis_Monolito
outputs:
  - analisis-monolito-{proyecto}-{fecha}.md
  - inventario-capas-{proyecto}.md
  - bounded-contexts-{proyecto}.md
  - roadmap-descomposicion-{proyecto}.md
  - diagrama-dependencias-{proyecto}.mermaid
```

---

## 🏗️ Estructura del Documento

### Secciones Obligatorias

| Sección | Descripción | Prioridad |
|---------|-------------|-----------|
| Resumen Ejecutivo | Métricas clave y diagnóstico | 🔴 Alta |
| Inventario de Capas | Detalle de cada capa arquitectónica | 🔴 Alta |
| Métricas de Acoplamiento | CBO, RFC, LCOM por módulo | 🔴 Alta |
| Bounded Contexts | DDD - Contextos delimitados | 🔴 Alta |
| Dependencias | Librerías y componentes internos | 🔴 Alta |
| Roadmap de Descomposición | Strangler Fig pattern | 🔴 Alta |

### Secciones Opcionales

| Sección | Cuándo Incluir |
|---------|----------------|
| Anti-Patterns Detectados | Si hay God Classes, Shared DB |
| Análisis de Base de Datos | Si hay schema monolítico |
| Servicios Externos | Si hay integraciones |
| Legacy Dependencies | Si hay tecnologías obsoletas |

---

## 📝 Template Markdown

```markdown
# 🏗️ Análisis Integral del Monolito - {NOMBRE_PROYECTO}

**Fecha de Análisis**: {FECHA}  
**Analizado por**: Agent_Analisis_Monolito v2.0  
**Repositorio**: {URL_REPOSITORIO}

---

## 📋 Resumen Ejecutivo

| Métrica | Valor |
|---------|-------|
| **Tecnología** | {FRAMEWORK} {VERSION} |
| **Arquitectura** | {N-LAYER/MVC/OTROS} |
| **Proyectos/Módulos** | {COUNT} |
| **Archivos de Código** | {COUNT} |
| **LOC Estimado** | {LOC} |
| **Bounded Contexts** | {COUNT} |
| **Controllers/Handlers** | {COUNT} |
| **Dependencias Externas** | {COUNT} |

### 🚨 Diagnóstico General

| Área | Estado | Observación |
|------|--------|-------------|
| **Acoplamiento** | {🔴/🟠/🟢} | {OBSERVACION} |
| **Complejidad** | {🔴/🟠/🟢} | {OBSERVACION} |
| **Modernización** | {🔴/🟠/🟢} | {OBSERVACION} |
| **Testabilidad** | {🔴/🟠/🟢} | {OBSERVACION} |

### Patrón de Descomposición Recomendado
- **Estrategia**: Strangler Fig Pattern
- **Duración Estimada**: {DURACION} meses
- **Fases**: {COUNT} fases
- **Bounded Contexts Prioritarios**: {LISTA}

---

## 🏛️ 1. Arquitectura Detectada

### 1.1 Diagrama de Capas

```mermaid
flowchart TB
    subgraph "1. Capa de Presentación"
        WEB[Web Layer<br/>{COUNT} Controllers]
        API[API Layer<br/>{COUNT} Endpoints]
    end
    
    subgraph "2. Capa de Aplicación"
        SVC[Services<br/>{COUNT} clases]
        HDL[Handlers<br/>{COUNT} clases]
    end
    
    subgraph "3. Capa de Dominio"
        DOM[Domain<br/>{COUNT} entidades]
    end
    
    subgraph "4. Capa de Datos"
        DATA[Repositories<br/>{COUNT} clases]
        DB[(Database)]
    end
    
    WEB --> SVC
    API --> HDL
    SVC --> DOM
    HDL --> DOM
    DOM --> DATA
    DATA --> DB
```

### 1.2 Stack Tecnológico

| Componente | Tecnología | Versión | Estado |
|------------|------------|---------|--------|
| Framework | {FRAMEWORK} | {VERSION} | {STATUS} |
| Lenguaje | {LANGUAGE} | {VERSION} | {STATUS} |
| Base de Datos | {DB} | {VERSION} | {STATUS} |
| ORM | {ORM} | {VERSION} | {STATUS} |
| DI Container | {DI} | {VERSION} | {STATUS} |
| Web Server | {SERVER} | {VERSION} | {STATUS} |

---

## 📊 2. Inventario por Capa

### 2.1 Capa de Presentación

| Proyecto | Tipo | Archivos | Controllers | Observación |
|----------|------|----------|-------------|-------------|
| {PROYECTO} | {TIPO} | {COUNT} | {COUNT} | {OBSERVACION} |

### 2.2 Capa de Aplicación

| Proyecto | Tipo | Archivos | Handlers | Acoplamiento |
|----------|------|----------|----------|--------------|
| {PROYECTO} | {TIPO} | {COUNT} | {COUNT} | {🔴/🟠/🟢} |

### 2.3 Capa de Dominio

| Bounded Context | Proyecto | Entidades | Cohesión | Prioridad Extracción |
|-----------------|----------|-----------|----------|---------------------|
| {CONTEXT} | {PROYECTO} | {COUNT} | {ALTA/MEDIA/BAJA} | {🔴/🟠/🟢} |

### 2.4 Capa de Datos

| Proyecto | Archivos | Tablas | ORM | Observación |
|----------|----------|--------|-----|-------------|
| {PROYECTO} | {COUNT} | {COUNT} | {ORM} | {OBSERVACION} |

---

## 📈 3. Métricas de Acoplamiento

### 3.1 Coupling Between Objects (CBO)

```
┌────────────────────────────────────┬─────────────────────────────────────┐
│ Proyecto con Mayor Acoplamiento    │ Referencias Salientes (EFC)         │
├────────────────────────────────────┼─────────────────────────────────────┤
│ {PROYECTO_1}                       │ {COUNT} proyectos                🔴 │
│ {PROYECTO_2}                       │ {COUNT} proyectos                🔴 │
│ {PROYECTO_3}                       │ {COUNT} proyectos                🟡 │
│ {PROYECTO_4}                       │ {COUNT} proyectos                🟢 │
└────────────────────────────────────┴─────────────────────────────────────┘
```

### 3.2 Hot Spots de Acoplamiento

**{PROYECTO_CRITICO}** depende de:
- ❌ {DEPENDENCIA_PROBLEMATICA_1}
- ❌ {DEPENDENCIA_PROBLEMATICA_2}
- ❌ {DEPENDENCIA_PROBLEMATICA_3}

**Recomendación**: {RECOMENDACION}

### 3.3 Métricas por Módulo

| Módulo | CBO | RFC | LCOM | WMC | Estado |
|--------|-----|-----|------|-----|--------|
| {MODULO_1} | {VALUE} | {VALUE} | {VALUE} | {VALUE} | {🔴/🟠/🟢} |
| {MODULO_2} | {VALUE} | {VALUE} | {VALUE} | {VALUE} | {🔴/🟠/🟢} |

> **Umbrales**: CBO<10 ✅, RFC<50 ✅, LCOM<5 ✅, WMC<50 ✅

---

## 🎯 4. Bounded Contexts Identificados

### 4.1 Mapa de Contextos DDD

```mermaid
graph TB
    subgraph "Core Domain (Alta Complejidad)"
        BC1[{CONTEXT_1}<br/>{COUNT} entidades]
        BC2[{CONTEXT_2}<br/>{COUNT} entidades]
    end
    
    subgraph "Supporting Domain"
        BC3[{CONTEXT_3}<br/>{COUNT} entidades]
        BC4[{CONTEXT_4}<br/>{COUNT} entidades]
    end
    
    subgraph "Generic Domain (Candidatos Prioritarios)"
        BC5[{CONTEXT_5}<br/>{COUNT} entidades]
        BC6[{CONTEXT_6}<br/>{COUNT} entidades]
    end
    
    BC1 --> BC3
    BC2 --> BC4
    BC5 -.-> BC1
    BC6 -.-> BC2
```

### 4.2 Agrupación de Bounded Contexts

| # | Bounded Context | Dominios Incluidos | Prioridad |
|---|-----------------|-------------------|-----------|
| 1 | **{CONTEXT_1}** | {DOMINIOS} | 🟢 P1 - Muy Alta |
| 2 | **{CONTEXT_2}** | {DOMINIOS} | 🟢 P1 |
| 3 | **{CONTEXT_3}** | {DOMINIOS} | 🟡 P2 |
| 4 | **{CONTEXT_4}** | {DOMINIOS} | 🟡 P3 |
| 5 | **{CONTEXT_CORE}** | {DOMINIOS} | 🔴 P5 - Última |

---

## 📦 5. Dependencias

### 5.1 Dependencias Externas Críticas

| Paquete | Versión | Última | Estado | Riesgo Migración |
|---------|---------|--------|--------|------------------|
| {PACKAGE} | {CURRENT} | {LATEST} | {STATUS} | {RIESGO} |

### 5.2 Dependencias Internas

| Paquete | Versión | Función | Impacto |
|---------|---------|---------|---------|
| {PACKAGE} | {VERSION} | {FUNCION} | {IMPACTO} |

### 5.3 Dependencias Obsoletas

| Paquete | Motivo | Alternativa | Esfuerzo |
|---------|--------|-------------|----------|
| {PACKAGE} | {MOTIVO} | {ALTERNATIVA} | {ESFUERZO} |

---

## 🔴 6. Anti-Patterns Detectados

| Anti-Pattern | Ubicación | Severidad | Recomendación |
|--------------|-----------|-----------|---------------|
| **God Class** | {UBICACION} | 🔴 Alta | {RECOMENDACION} |
| **Shared Database** | {UBICACION} | 🔴 Alta | Database-per-service |
| **Tight Coupling** | {UBICACION} | 🔴 Alta | Mediator + Events |
| **Distributed Monolith Risk** | {UBICACION} | 🟡 Media | Event-driven |
| **Legacy Dependencies** | {UBICACION} | 🔴 Alta | Reemplazar antes de migrar |

---

## 🗺️ 7. Roadmap de Descomposición

### 7.1 Estrategia: Strangler Fig Pattern

```
┌─────────────────────────────────────────────────────────────────────┐
│ FASE 1: PREPARACIÓN ({DURACION} meses)                              │
├─────────────────────────────────────────────────────────────────────┤
│ • Crear API Gateway                                                  │
│ • Implementar Event Bus                                              │
│ • Configurar observabilidad                                          │
│ • Migrar libraries comunes                                           │
└─────────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────────┐
│ FASE 2: MICROSERVICIOS PILOTO ({DURACION} meses)                    │
├─────────────────────────────────────────────────────────────────────┤
│ • Microservicio: {CONTEXT_1}                                         │
│ • Microservicio: {CONTEXT_2}                                         │
│ • Microservicio: {CONTEXT_3}                                         │
└─────────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────────┐
│ FASE 3: EXPANSIÓN ({DURACION} meses)                                │
├─────────────────────────────────────────────────────────────────────┤
│ • Extraer dominios Supporting                                        │
│ • Migrar integraciones                                               │
│ • Reemplazar dependencias legacy                                     │
└─────────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────────┐
│ FASE 4: CORE DOMAIN ({DURACION} meses)                              │
├─────────────────────────────────────────────────────────────────────┤
│ • Descomponer núcleo del negocio                                     │
│ • Migrar base de datos                                               │
│ • Decommissioning del monolito                                       │
└─────────────────────────────────────────────────────────────────────┘
```

### 7.2 Arquitectura Objetivo

```mermaid
graph TB
    subgraph "API Gateway"
        GW[Azure APIM / YARP]
    end
    
    subgraph "Microservicios"
        MS1[{CONTEXT_1}<br/>Service]
        MS2[{CONTEXT_2}<br/>Service]
        MS3[{CONTEXT_3}<br/>Service]
    end
    
    subgraph "Event Bus"
        EB[Azure Service Bus]
    end
    
    subgraph "Databases"
        DB1[(DB 1)]
        DB2[(DB 2)]
        DB3[(DB 3)]
    end
    
    GW --> MS1
    GW --> MS2
    GW --> MS3
    MS1 --> EB
    MS2 --> EB
    MS3 --> EB
    MS1 --> DB1
    MS2 --> DB2
    MS3 --> DB3
```

### 7.3 Stack Tecnológico Objetivo

| Componente Actual | Propuesta | Justificación |
|-------------------|-----------|---------------|
| {ACTUAL_1} | {PROPUESTA_1} | {JUSTIFICACION_1} |
| {ACTUAL_2} | {PROPUESTA_2} | {JUSTIFICACION_2} |

---

## 💡 8. Recomendaciones

### 8.1 Quick Wins Inmediatos

| # | Acción | Esfuerzo | Impacto |
|---|--------|----------|---------|
| 1 | {ACCION} | {ESFUERZO} | {IMPACTO} |

### 8.2 Modernización Prioritaria

| # | Componente | Migrar De → A | Prioridad |
|---|------------|---------------|-----------|
| 1 | {COMPONENTE} | {DE} → {A} | 🔴 P1 |

### 8.3 Patrones Recomendados

1. **CQRS + Event Sourcing** para dominios complejos
2. **Saga Pattern** para transacciones distribuidas
3. **API Gateway** para enrutamiento y seguridad
4. **Circuit Breaker** (Polly) para resiliencia
5. **Outbox Pattern** para consistencia eventual

---

## ✅ Próximos Pasos

1. **Inmediato**: Validar Bounded Contexts con stakeholders
2. **Semana 1-2**: POC de API Gateway + primer microservicio
3. **Semana 3-4**: Pipeline CI/CD para microservicios
4. **Mes 1**: Migrar libraries base
5. **Mes 2-3**: Primer microservicio en producción

---

## 📎 Apéndices

### A. Archivos de Configuración Analizados
- {LISTA_ARCHIVOS}

### B. Herramientas de Análisis
- Análisis estático de código
- Búsqueda de patrones
- Métricas de acoplamiento

---

**Generado por**: Agent_Analisis_Monolito v2.0  
**Skill Bundle**: architecture-design + migration-standard  
**Fecha**: {FECHA}
```

---

## 🔗 Skills Relacionados

| Skill | Secciones que Genera |
|-------|---------------------|
| `layer-detection` | Inventario por Capa |
| `dependency-mapping` | Dependencias |
| `coupling-metrics` | Métricas de Acoplamiento |
| `bounded-contexts` | Bounded Contexts |
| `decomposition-strategy` | Roadmap de Descomposición |

---

**Versión**: 1.0.0 | **Actualizado**: 2026-01
