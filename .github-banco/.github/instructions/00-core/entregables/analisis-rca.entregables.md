# 📦 Template de Entregables - Root Cause Analysis (RCA)

> **Agente**: `Agent_Analisis_RCA`  
> **Versión**: 1.0.0  
> **Categoría**: Análisis Forense

---

## 📋 Metadata del Entregable

```yaml
name: analisis-rca-entregable
version: 1.0.0
agent: Agent_Analisis_RCA
outputs:
  - postmortem-{incidente}-{fecha}.md
  - timeline-{incidente}-{fecha}.md
  - fishbone-{incidente}-{fecha}.mermaid
  - five-whys-{incidente}-{fecha}.md
  - action-items-{incidente}-{fecha}.md
```

---

## 🏗️ Estructura del Documento

### Secciones Obligatorias

| Sección | Descripción | Prioridad |
|---------|-------------|-----------|
| Resumen del Incidente | Descripción, impacto, duración | 🔴 Alta |
| Timeline | Secuencia cronológica de eventos | 🔴 Alta |
| Análisis 5 Whys | Metodología iterativa de causas | 🔴 Alta |
| Diagrama Ishikawa | Fishbone con categorías de causas | 🔴 Alta |
| Causa Raíz | Identificación de causa fundamental | 🔴 Alta |
| Action Items | Acciones correctivas y preventivas | 🔴 Alta |

### Secciones Opcionales

| Sección | Cuándo Incluir |
|---------|----------------|
| Análisis de Git | Si la causa está en código |
| Logs de Error | Si hay stack traces relevantes |
| Métricas SRE | Si hay SLO/SLI impactados |
| Análisis de Regresión | Si es bug recurrente |
| Lecciones Aprendidas | Para incidentes mayores |

---

## 📝 Template Markdown

```markdown
# 🔍 Postmortem - {TITULO_INCIDENTE}

**ID del Incidente**: {INCIDENT_ID}  
**Fecha del Incidente**: {FECHA_INCIDENTE}  
**Fecha del Análisis**: {FECHA_ANALISIS}  
**Analizado por**: Agent_Analisis_RCA v2.0  
**Severidad**: {P0/P1/P2/P3}

---

## 📋 Resumen Ejecutivo

| Campo | Valor |
|-------|-------|
| **Descripción** | {DESCRIPCION_BREVE} |
| **Impacto** | {DESCRIPCION_IMPACTO} |
| **Usuarios Afectados** | {NUMERO_USUARIOS} |
| **Duración** | {DURACION} |
| **Inicio** | {TIMESTAMP_INICIO} |
| **Detección** | {TIMESTAMP_DETECCION} |
| **Mitigación** | {TIMESTAMP_MITIGACION} |
| **Resolución** | {TIMESTAMP_RESOLUCION} |
| **MTTD** | {TIME_TO_DETECT} |
| **MTTR** | {TIME_TO_RESOLVE} |

### Estado Actual
- **Resuelto**: {SI/NO}
- **Recurrente**: {SI/NO} (#{COUNT} ocurrencia)
- **Relacionado con**: {INCIDENTES_RELACIONADOS}

---

## 📅 1. Timeline del Incidente

### 1.1 Cronología Detallada

| Timestamp | Evento | Actor | Evidencia |
|-----------|--------|-------|-----------|
| {T-30min} | {EVENTO_PRECEDENTE} | {SISTEMA/PERSONA} | {LOG/COMMIT} |
| {T0} | 🔴 **Inicio del incidente** | {SISTEMA} | {EVIDENCIA} |
| {T+5min} | Primeros síntomas observados | {SISTEMA} | {ALERTA/LOG} |
| {T+10min} | Alerta disparada | {MONITORING} | {ALERTA_ID} |
| {T+15min} | Equipo notificado | {ON_CALL} | {TICKET} |
| {T+30min} | Causa identificada | {INGENIERO} | {ANALISIS} |
| {T+45min} | Mitigación aplicada | {INGENIERO} | {COMMIT/CONFIG} |
| {T+60min} | ✅ **Incidente resuelto** | {EQUIPO} | {VERIFICACION} |

### 1.2 Diagrama de Timeline

```mermaid
timeline
    title Timeline del Incidente {INCIDENT_ID}
    section Pre-Incidente
        {T-30min} : {EVENTO}
    section Incidente
        {T0} : 🔴 Inicio
        {T+5min} : Síntomas
        {T+10min} : Alerta
    section Respuesta
        {T+15min} : Notificación
        {T+30min} : Causa identificada
    section Resolución
        {T+45min} : Mitigación
        {T+60min} : ✅ Resuelto
```

---

## 🔄 2. Análisis 5 Whys

### 2.1 Cadena de Causas

```
🔴 PROBLEMA: {DESCRIPCION_PROBLEMA}
│
├─ Why 1: ¿Por qué ocurrió {SINTOMA}?
│  └─ Respuesta: {CAUSA_1}
│     │
│     ├─ Why 2: ¿Por qué {CAUSA_1}?
│     │  └─ Respuesta: {CAUSA_2}
│     │     │
│     │     ├─ Why 3: ¿Por qué {CAUSA_2}?
│     │     │  └─ Respuesta: {CAUSA_3}
│     │     │     │
│     │     │     ├─ Why 4: ¿Por qué {CAUSA_3}?
│     │     │     │  └─ Respuesta: {CAUSA_4}
│     │     │     │     │
│     │     │     │     └─ Why 5: ¿Por qué {CAUSA_4}?
│     │     │     │        └─ 🎯 CAUSA RAÍZ: {CAUSA_RAIZ}
```

### 2.2 Detalle de Cada Why

| # | Pregunta | Respuesta | Evidencia | Validación |
|---|----------|-----------|-----------|------------|
| 1 | ¿Por qué {SINTOMA}? | {CAUSA_1} | {EVIDENCIA} | ✅ Verificado |
| 2 | ¿Por qué {CAUSA_1}? | {CAUSA_2} | {EVIDENCIA} | ✅ Verificado |
| 3 | ¿Por qué {CAUSA_2}? | {CAUSA_3} | {EVIDENCIA} | ✅ Verificado |
| 4 | ¿Por qué {CAUSA_3}? | {CAUSA_4} | {EVIDENCIA} | ✅ Verificado |
| 5 | ¿Por qué {CAUSA_4}? | **{CAUSA_RAIZ}** | {EVIDENCIA} | ✅ Verificado |

---

## 🐟 3. Diagrama Ishikawa (Fishbone)

### 3.1 Diagrama de Causa-Efecto

```mermaid
flowchart LR
    subgraph Personas
        P1[Falta de training]
        P2[Comunicación deficiente]
        P3[Fatiga/Burnout]
    end
    
    subgraph Procesos
        PR1[Sin code review]
        PR2[Deploy manual]
        PR3[Sin rollback plan]
    end
    
    subgraph Tecnología
        T1[Versión desactualizada]
        T2[Sin monitoring]
        T3[Infraestructura legacy]
    end
    
    subgraph Datos
        D1[Datos corruptos]
        D2[Migración fallida]
        D3[Schema incompatible]
    end
    
    subgraph Ambiente
        A1[Carga inesperada]
        A2[Dependencia externa]
        A3[Configuración incorrecta]
    end
    
    P1 & P2 & P3 --> EFFECT
    PR1 & PR2 & PR3 --> EFFECT
    T1 & T2 & T3 --> EFFECT
    D1 & D2 & D3 --> EFFECT
    A1 & A2 & A3 --> EFFECT
    
    EFFECT[🔴 {INCIDENTE}]
```

### 3.2 Análisis por Categoría

| Categoría | Causas Contribuyentes | Peso |
|-----------|----------------------|------|
| **Personas** | {CAUSAS_PERSONAS} | {PESO}% |
| **Procesos** | {CAUSAS_PROCESOS} | {PESO}% |
| **Tecnología** | {CAUSAS_TECNOLOGIA} | {PESO}% |
| **Datos** | {CAUSAS_DATOS} | {PESO}% |
| **Ambiente** | {CAUSAS_AMBIENTE} | {PESO}% |

---

## 🎯 4. Causa Raíz Identificada

### 4.1 Causa Raíz Principal

> **{DESCRIPCION_CAUSA_RAIZ}**

### 4.2 Factores Contribuyentes

| Factor | Descripción | Impacto | Controlable |
|--------|-------------|---------|-------------|
| {FACTOR_1} | {DESCRIPCION} | {ALTO/MEDIO/BAJO} | {SI/NO} |
| {FACTOR_2} | {DESCRIPCION} | {ALTO/MEDIO/BAJO} | {SI/NO} |
| {FACTOR_3} | {DESCRIPCION} | {ALTO/MEDIO/BAJO} | {SI/NO} |

### 4.3 Evidencia

| Tipo | Ubicación | Descripción |
|------|-----------|-------------|
| Commit | `{COMMIT_SHA}` | {DESCRIPCION_CAMBIO} |
| Log | `{LOG_FILE}:{LINE}` | {MENSAJE_ERROR} |
| Métrica | {DASHBOARD} | {ANOMALIA_DETECTADA} |
| Config | `{CONFIG_FILE}` | {CONFIGURACION_ERRONEA} |

---

## 🛠️ 5. Action Items

### 5.1 Acciones Correctivas (Fix Inmediato)

| # | Acción | Owner | Deadline | Estado | Ticket |
|---|--------|-------|----------|--------|--------|
| 1 | {ACCION_CORRECTIVA_1} | {OWNER} | {FECHA} | ✅/⏳/🔴 | {TICKET} |
| 2 | {ACCION_CORRECTIVA_2} | {OWNER} | {FECHA} | ✅/⏳/🔴 | {TICKET} |

### 5.2 Acciones Preventivas (Evitar Recurrencia)

| # | Acción | Owner | Deadline | Estado | Ticket |
|---|--------|-------|----------|--------|--------|
| 1 | {ACCION_PREVENTIVA_1} | {OWNER} | {FECHA} | ✅/⏳/🔴 | {TICKET} |
| 2 | {ACCION_PREVENTIVA_2} | {OWNER} | {FECHA} | ✅/⏳/🔴 | {TICKET} |
| 3 | {ACCION_PREVENTIVA_3} | {OWNER} | {FECHA} | ✅/⏳/🔴 | {TICKET} |

### 5.3 Mejoras de Proceso

| # | Mejora | Categoría | Prioridad | Owner |
|---|--------|-----------|-----------|-------|
| 1 | Agregar alertas para {METRICA} | Monitoring | 🔴 Alta | {OWNER} |
| 2 | Implementar {PROCESO} | CI/CD | 🟠 Media | {OWNER} |
| 3 | Documentar {RUNBOOK} | Documentation | 🟡 Baja | {OWNER} |

---

## 📊 6. Análisis de Git (Si Aplica)

### 6.1 Commits Relacionados

| Commit | Autor | Fecha | Mensaje | Impacto |
|--------|-------|-------|---------|---------|
| `{SHA_1}` | {AUTOR} | {FECHA} | {MENSAJE} | 🔴 Introdujo bug |
| `{SHA_2}` | {AUTOR} | {FECHA} | {MENSAJE} | ✅ Fix aplicado |

### 6.2 Git Blame

```
{FILE}:{LINE}
├── Commit: {SHA}
├── Autor: {AUTOR}
├── Fecha: {FECHA}
├── Mensaje: {MENSAJE}
└── Contexto: {LINEAS_ALREDEDOR}
```

### 6.3 Cambios Entre Versiones

| Archivo | Líneas Modificadas | Tipo de Cambio |
|---------|-------------------|----------------|
| {FILE_1} | +{ADD} / -{DEL} | {TIPO} |
| {FILE_2} | +{ADD} / -{DEL} | {TIPO} |

---

## 📈 7. Impacto SRE (Si Aplica)

### 7.1 SLOs Impactados

| SLO | Target | Actual (periodo) | Impacto |
|-----|--------|------------------|---------|
| Disponibilidad | 99.9% | {VALUE}% | -{IMPACTO}% |
| Latencia P99 | <500ms | {VALUE}ms | +{IMPACTO}ms |
| Error Rate | <0.1% | {VALUE}% | +{IMPACTO}% |

### 7.2 Error Budget Consumido

| Periodo | Budget Total | Consumido Antes | Consumido por Incidente | Restante |
|---------|--------------|-----------------|-------------------------|----------|
| {MES} | {TOTAL}min | {ANTES}min | {INCIDENTE}min | {RESTANTE}min |

---

## 📚 8. Lecciones Aprendidas

### 8.1 Qué Funcionó Bien

- ✅ {ASPECTO_POSITIVO_1}
- ✅ {ASPECTO_POSITIVO_2}
- ✅ {ASPECTO_POSITIVO_3}

### 8.2 Qué Se Puede Mejorar

- ⚠️ {MEJORA_1}
- ⚠️ {MEJORA_2}
- ⚠️ {MEJORA_3}

### 8.3 Donde Tuvimos Suerte

- 🍀 {SUERTE_1}
- 🍀 {SUERTE_2}

---

## 📎 Apéndices

### A. Logs Relevantes

```
{TIMESTAMP} [{LEVEL}] {MESSAGE}
{TIMESTAMP} [{LEVEL}] {MESSAGE}
{STACK_TRACE}
```

### B. Screenshots/Dashboards

- [Link a Dashboard]({URL_DASHBOARD})
- [Link a Alertas]({URL_ALERTAS})

### C. Comunicaciones

| Timestamp | Canal | Mensaje |
|-----------|-------|---------|
| {TIMESTAMP} | {SLACK/EMAIL} | {MENSAJE} |

### D. Referencias

- Runbook: {LINK_RUNBOOK}
- Documentación: {LINK_DOCS}
- Incidentes similares: {INC_IDS}

---

## 🔄 Revisiones

| Versión | Fecha | Autor | Cambios |
|---------|-------|-------|---------|
| 1.0 | {FECHA} | {AUTOR} | Versión inicial |
| 1.1 | {FECHA} | {AUTOR} | {CAMBIOS} |

---

**Generado por**: Agent_Analisis_RCA v2.0  
**Skill Bundle**: rca-analysis  
**Fecha**: {FECHA}
```

---

## 🔗 Skills Relacionados

| Skill | Secciones que Genera |
|-------|---------------------|
| `five-whys-analysis` | Análisis 5 Whys |
| `fishbone-diagram` | Diagrama Ishikawa |
| `git-forensics` | Análisis de Git |
| `timeline-reconstruction` | Timeline del Incidente |
| `postmortem-generation` | Documento Postmortem completo |
| `log-analysis` | Análisis de Logs |

---

**Versión**: 1.0.0 | **Actualizado**: 2026-01
