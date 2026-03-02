# 📊 Variable Categories — Categorías de Variables IIB/ACE

## Categorías Definidas

| Categoría | Descripción | Scope | Cómo Identificarla |
|-----------|-------------|-------|--------------------|
| `Local` | Variables locales al módulo ESQL | Módulo | `DECLARE v_xxx TYPE` (sin EXTERNAL) |
| `EXTERNAL` | Variables configurables sin redeploy | Broker/EG | `DECLARE xxx EXTERNAL TYPE` |
| `Correlación` | Identificadores de trazabilidad | Flujo completo | Uso en `Environment.Variables` + UUID |
| `MQ Header` | Campos del MQMD / MQRFH2 | Mensaje | `InputRoot.MQMD.*` / `InputRoot.MQRFH2.*` |
| `Environment` | Variables en árbol Environment | Flujo | `Environment.Variables.*` |
| `LocalEnvironment` | Variables de routing y control | Flujo | `LocalEnvironment.*` |
| `Constante` | Literales hard-coded en ESQL | Módulo | String/Número literal en SET |
| `Sistema` | Valores generados por el motor | Motor IIB/ACE | `CURRENT_TIMESTAMP`, `UUIDASCHAR`, etc. |

---

## Tabla de Variables — Plantilla Completa

```markdown
## 7. Tabla Global de Variables

| Variable | Tipo ESQL | Origen | Módulo/Flujo | Uso | Categoría |
|----------|-----------|--------|-------------|-----|-----------|
| v_codigo | CHARACTER | InputRoot.XMLNSC.Req.codigo | Modulo_Compute | Almacena código de transacción | Local |
| v_monto | DECIMAL | InputRoot.XMLNSC.Req.monto | Modulo_Compute | Monto de la operación | Local |
| v_estado | CHARACTER | Literal 'ACTIVO' | Modulo_Compute | Estado inicial | Constante |
| v_ts | TIMESTAMP | CURRENT_TIMESTAMP | Modulo_Compute | Timestamp de procesamiento | Sistema |
| correlationId | CHARACTER | UUIDASCHAR | Flujo_Principal | Trazabilidad end-to-end | Correlación |
| RUTA_AUDITORIA | CHARACTER | Configurable deploy | Todos | Cola destino de auditoría | EXTERNAL |
| SERVER_NAME | CHARACTER | Configurable deploy | Todos | Nombre servidor logs | EXTERNAL |
| LOG_LEVEL | CHARACTER | Configurable deploy | Todos | Nivel de logging | EXTERNAL |
| mqmd_msgId | BLOB | InputRoot.MQMD.MsgId | Flujo_Retry | ID mensaje MQ origen | MQ Header |
| mqmd_corrId | BLOB | InputRoot.MQMD.CorrelId | Flujo_Retry | ID correlación MQ | MQ Header |
| mqmd_replyQ | CHARACTER | InputRoot.MQMD.ReplyToQ | Flujo_Sync | Cola de respuesta MQ | MQ Header |
| env_paso | CHARACTER | Environment.Variables.paso | Flujo_Principal | Paso actual del proceso | Environment |
| env_reintentos | INTEGER | Environment.Variables.reintentos | Flujo_Retry | Contador de reintentos | Environment |
| le_routing | CHARACTER | LocalEnvironment.Destination.* | Flujo_Router | Routing dinámico | LocalEnvironment |
```

---

## Variables EXTERNAL — Guía de Extracción

### Sintaxis en ESQL

```esql
-- Declaración típica de variable EXTERNAL
DECLARE RUTA_AUDITORIA EXTERNAL CHARACTER 'AUDIT_Q_DEFAULT';
DECLARE SERVER_NAME    EXTERNAL CHARACTER '';
DECLARE LOG_LEVEL      EXTERNAL CHARACTER 'INFO';
DECLARE MAX_REINTENTOS EXTERNAL INTEGER 3;
DECLARE TIMEOUT_SEG    EXTERNAL DECIMAL 300.0;
```

### Extracción del artefacto `.msgflow`

Variables EXTERNAL también aparecen como configurables en el BAR file o en overrides de deployment:

```xml
<!-- En archivo .msgflow, nodo Compute con propiedad userDefinedProperty -->
<nodes xmi:type="ComIbmComputeNode:ComputeNode"
       xmi:id="Compute_1"
       esqlModule="MiModulo_Compute">
  <propertyValues name="RUTA_AUDITORIA" value="AUDIT_Q_PROD"/>
</nodes>
```

### Documentación obligatoria

Para cada variable EXTERNAL identificar:
1. Nombre exacto (case-sensitive)
2. Tipo de dato (CHARACTER / INTEGER / DECIMAL / BOOLEAN)
3. Valor por defecto (si está en DECLARE)
4. Descripción funcional
5. Flujos donde se usa

---

## Variables de Correlación — Patrones Comunes

```esql
-- Patrón 1: UUID como correlationId
DECLARE v_corrId CHARACTER;
SET v_corrId = UUIDASCHAR;
SET Environment.Variables.correlationId = v_corrId;
SET OutputRoot.XMLNSC.Respuesta.correlationId = v_corrId;

-- Patrón 2: Propagación desde MQMD
SET Environment.Variables.correlationId =
    CAST(InputRoot.MQMD.MsgId AS CHARACTER);

-- Patrón 3: Desde header SOAP
SET Environment.Variables.correlationId =
    InputRoot.XMLNSC.Header.transactionId;
```

**Documentar como**:
```
correlationId | CHARACTER | UUIDASCHAR | MainFlow | Trazabilidad end-to-end | Correlación
```

---

## Variables MQ Header — Campos Comunes

| Campo MQMD | Tipo ESQL | Descripción |
|-----------|-----------|-------------|
| `InputRoot.MQMD.MsgId` | BLOB | ID único del mensaje |
| `InputRoot.MQMD.CorrelId` | BLOB | ID de correlación |
| `InputRoot.MQMD.ReplyToQ` | CHARACTER | Cola de respuesta |
| `InputRoot.MQMD.ReplyToQMgr` | CHARACTER | QM de respuesta |
| `InputRoot.MQMD.Persistence` | INTEGER | Persistencia del mensaje |
| `InputRoot.MQMD.Expiry` | INTEGER | Tiempo de expiración |
| `InputRoot.MQMD.Priority` | INTEGER | Prioridad 0-9 |
| `InputRoot.MQMD.MsgType` | INTEGER | Tipo de mensaje |
| `InputRoot.MQMD.Backout­Count` | INTEGER | Número de backoutes |

---

## Variables Environment vs LocalEnvironment

### Environment.Variables.*

```esql
-- Uso: almacenar datos entre nodos del mismo flujo
SET Environment.Variables.correlationId = UUIDASCHAR;
SET Environment.Variables.paso = 'VALIDACION';
SET Environment.Variables.reintentos = 0;

-- Acceso en cualquier nodo posterior del mismo flujo
DECLARE v_paso CHARACTER;
SET v_paso = Environment.Variables.paso;
```

**Documentar en Sección 7 como categoría `Environment`**.

### LocalEnvironment.*

```esql
-- Uso: control de routing y configuración de nodos destino
SET LocalEnvironment.Destination.MQ.DestinationData[1].queueName = v_rutaDinamica;
SET LocalEnvironment.WrittenDestination.MQ.DestinationData[1].queueName
    = Environment.Variables.RUTA_SALIDA;

-- Para HTTP routing
SET LocalEnvironment.Destination.HTTP.RequestURL = v_endpointUrl;
```

**Documentar en Sección 7 como categoría `LocalEnvironment`**.

---

## Reglas de Documentación de Variables

1. **Nombre literal**: Copiar exactamente como aparece en ESQL (case-sensitive)
2. **Si ausente del artefacto**: No incluir en tabla; marcar como "No configurado explícitamente en el flujo"
3. **Variables EXTERNAL sin valor override**: Registrar valor por defecto del DECLARE
4. **Variables del sistema** (`CURRENT_TIMESTAMP`, `UUIDASCHAR`): Categoría `Sistema`, origen `Motor IIB/ACE`
5. **Variables duplicadas en múltiples módulos**: Listar una fila por módulo/flujo
6. **No inferir tipo**: Si el tipo no está en DECLARE, usar "No determinable sin análisis ESQL completo"

---

## Ejemplo de Tabla Completa — Aplicación de Referencia

```markdown
| Variable | Tipo ESQL | Origen | Módulo/Flujo | Uso | Categoría |
|----------|-----------|--------|-------------|-----|-----------|
| v_codigoTrx | CHARACTER | InputRoot.XMLNSC.Request.codigo | PagoTransform_Compute | Código de transacción | Local |
| v_montoOp | DECIMAL | InputRoot.XMLNSC.Request.monto | PagoTransform_Compute | Monto de operación | Local |
| v_estadoIni | CHARACTER | Literal 'PENDIENTE' | PagoTransform_Compute | Estado inicial | Constante |
| v_tsInicio | TIMESTAMP | CURRENT_TIMESTAMP | PagoTransform_Compute | Timestamp inicio | Sistema |
| correlationId | CHARACTER | UUIDASCHAR | PagoValidar_Compute | Trazabilidad | Correlación |
| COLA_AUDITORIA | CHARACTER | Configurable BAR | MainFlow.msgflow | Cola de auditoría | EXTERNAL |
| COLA_ERRORES | CHARACTER | Configurable BAR | MainFlow.msgflow | Cola de errores | EXTERNAL |
| SERVER_ENDPOINT | CHARACTER | Configurable BAR | SOAPCallFlow.msgflow | URL servicio externo | EXTERNAL |
| mqmd_msgId | BLOB | InputRoot.MQMD.MsgId | RetryFlow.msgflow | ID mensaje origen | MQ Header |
| mqmd_backout | INTEGER | InputRoot.MQMD.BackoutCount | RetryFlow.msgflow | Contador backout | MQ Header |
| env_paso | CHARACTER | Environment.Variables.paso | MainFlow.msgflow | Control de paso actual | Environment |
| env_uuid | CHARACTER | Environment.Variables.uuid | MainFlow.msgflow | UUID propagado | Environment |
| le_qDest | CHARACTER | LocalEnvironment.Dest.MQ | RouterFlow.msgflow | Cola destino dinámico | LocalEnvironment |
```
