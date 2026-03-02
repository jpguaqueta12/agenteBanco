---
name: iib-ace-esql
description: Análisis de módulos ESQL en IBM IIB/ACE. Estructura de módulos, variables, transformaciones de árbol XMLNSC, control de flujo, THROW/SIGNAL/PROPAGATE, patrones de auditoría.
version: 1.0.0
priority: 2
category: integration
includesReferences: true
triggers:
  - esql
  - compute node
  - módulo esql
  - transformación iib
  - xmlnsc
  - inputroot
  - outputroot
  - environment variables iib
  - esql analysis
---

# ⚙️ IIB / ACE — ESQL Analysis

> **Progressive Disclosure**: Patrones completos en `references/`.

## 🎯 Cuándo Usar

- Análisis de módulos `.esql` en flujos IIB/ACE
- Documentación de transformaciones de mensajes
- Extracción de variables DECLARE y EXTERNAL
- Análisis de control de flujo (IF, CASE, THROW, PROPAGATE)
- Identificación de patrones de auditoría y monitoreo en ESQL

## Quick Reference

```sql
-- Estructura básica de un módulo ESQL
CREATE COMPUTE MODULE FlowName_ComputeNodeName_Compute
  -- Variables EXTERNAL (inyectadas desde configuración)
  DECLARE appName EXTERNAL CHARACTER '';
  DECLARE queueManager EXTERNAL CHARACTER '';

  -- Función principal
  CREATE FUNCTION Main() RETURNS BOOLEAN
  BEGIN
    -- Variables locales
    DECLARE correlationId CHARACTER;
    DECLARE timestamp TIMESTAMP;

    -- Lectura de entrada
    SET correlationId = InputRoot.XMLNSC.Request.header.correlationId;

    -- Construcción de árbol de salida
    SET OutputRoot.XMLNSC.Request.header.correlationId = correlationId;
    SET OutputRoot.XMLNSC.Request.body.field = InputRoot.XMLNSC.Request.body.field;

    -- Variables de entorno
    SET Environment.Variables.correlationId = correlationId;
    SET LocalEnvironment.Destination.MQ.DestinationData.queueName = 'TARGET_QUEUE';

    RETURN TRUE;
  END;

END MODULE;
```

```sql
-- Patrones clave de detección:

-- Auditoría
SET OutputRoot.XMLNSC.Auditoria.transactionId = UUIDASCHAR;
SET OutputRoot.XMLNSC.Auditoria.timestamp = CURRENT_TIMESTAMP;

-- Control de error
THROW USER EXCEPTION VALUES ('SVC_ERR', 'Mensaje de error', errorCode);

-- Propagación
PROPAGATE TO TERMINAL 'out';

-- Copia de árbol
SET OutputRoot = InputRoot;
SET OutputRoot.XMLNSC.Request = InputRoot.XMLNSC.Request;
```

→ Guía completa: [references/esql-patterns.md](references/esql-patterns.md)
→ Control de flujo: [references/esql-control-flow.md](references/esql-control-flow.md)

## Checklist

- [ ] Identificar nombre del módulo y función Main()
- [ ] Listar variables DECLARE (locales y EXTERNAL)
- [ ] Documentar uso de InputRoot, OutputRoot, Environment, LocalEnvironment
- [ ] Describir transformaciones: SET, CREATE FIELD, COPY
- [ ] Documentar control de flujo: IF, CASE, THROW, SIGNAL, PROPAGATE, RETURN
- [ ] Identificar patrones de auditoría/monitoreo
- [ ] NO simplificar ESQL complejo — documentar estructura exacta

## Regla Fundamental

> NO resumir ni simplificar ESQL complejo.
> Documentar la estructura exacta implementada.

## Referencias

| Archivo | Contenido |
|---------|-----------|
| [esql-patterns.md](references/esql-patterns.md) | Patrones de transformación, variables, creación de árboles |
| [esql-control-flow.md](references/esql-control-flow.md) | IF/CASE, THROW, SIGNAL, PROPAGATE, RETURN |

---
**Versión**: 1.0.0 | **Categoría**: integration
