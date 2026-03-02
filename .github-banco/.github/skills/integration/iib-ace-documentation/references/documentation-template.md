# 📋 Plantilla de Documentación — 14 Secciones Obligatorias

## Cabecera del Documento

```markdown
# Documentación Técnica — [NOMBRE_APLICACIÓN]
**Fecha**: [FECHA]
**Versión**: [VERSIÓN]
**Entorno**: [DEV / SIT / UAT / PRD]
**Responsable**: [NOMBRE]
**Clasificación**: Confidencial / Interno
```

---

## Sección 1 — Inventario de Flujos

Tabla maestra de todos los flujos identificados en la aplicación.

```markdown
## 1. Inventario de Flujos

| # | Flujo | Tipo | Dominio | Entrada | Salida | Error Handling |
|---|-------|------|---------|---------|--------|----------------|
| 1 | MainFlow.msgflow | Síncrono (SOAP→MQ) | Pagos | SOAPInput: processPayment | MQOutput: PAYMENT_OUT_Q | Catch → ERROR_Q |
| 2 | RetryFlow.msgflow | Asíncrono (MQ→MQ) | Pagos | MQInput: RETRY_Q | MQOutput: PAYMENT_OUT_Q | TryCatch → DLQ |
| 3 | AuditSubflow.subflow | Subflow | Auditoría | (Subflow Input) | MQOutput: AUDIT_Q | Failure → LOG_Q |
| 4 | TimeoutFlow.msgflow | Reintento (Timeout) | Pagos | TimeoutNotification | MQOutput: RETRY_Q | Catch → ERROR_Q |
```

**Nota**: Si el flujo tiene tipo desconocido → "No determinable sin ejecución en vivo".

---

## Sección 2 — Documentación por Flujo

Repetir subsecciones 2.1–2.5 para cada flujo del inventario.

### 2.1 Descripción General

```markdown
### [NombreFlujo].msgflow

**Propósito**: [Descripción literal extraída de comentarios o nombre del flujo]
**Tipo de integración**: Síncrono / Asíncrono / Híbrido
**Dominio funcional**: [Pagos / Auditoria / Notificaciones / etc.]
**Protocolo de entrada**: SOAP / MQ / HTTP / Timer
**Protocolo de salida**: MQ / SOAP / HTTP
```

### 2.2 Diagrama Textual del Flujo

```markdown
#### Diagrama de Flujo: [NombreFlujo]

SOAPInput (portType: PaymentService, op: processPayment)
   ↓ out
Compute_ValidarEntrada → ESQL: ValidarEntrada_Compute
   ↓ out             ↘ failure
Compute_Transformar    MQOutput_ErrorQ (VALIDATION_ERROR_Q)
   ↓ out
MQOutput_Salida (PAYMENT_OUT_Q)
   ↓
SOAPReply
```

**Regla**: Solo texto. Nunca imágenes ni gráficos. Usar `↓`, `↘`, `→` para conexiones.

### 2.3 Tabla de Nodos

```markdown
#### Nodos del Flujo: [NombreFlujo]

| Orden | Nodo | Tipo IIB/ACE | Propiedad Principal | Valor |
|-------|------|-------------|---------------------|-------|
| 1 | SOAPInput_Entrada | SOAPInput | wsdlUrl | payment.wsdl |
| 1 | SOAPInput_Entrada | SOAPInput | portType | PaymentServicePortType |
| 1 | SOAPInput_Entrada | SOAPInput | operation | processPayment |
| 1 | SOAPInput_Entrada | SOAPInput | endpointUrl | http://host:7800/payment |
| 2 | Compute_Validar | ComputeNode | esqlModule | ValidarEntrada_Compute |
| 3 | MQOutput_Salida | MQOutput | queueName | PAYMENT_OUT_Q |
| 3 | MQOutput_Salida | MQOutput | queueManagerName | QM_PROD |
| 3 | MQOutput_Salida | MQOutput | persistence | MQPER_PERSISTENT |
| 4 | SOAPReply | SOAPReply | transactional | false |
```

### 2.4 Conexiones entre Terminales

```markdown
#### Conexiones de Terminales

| Nodo Origen | Terminal Salida | Nodo Destino | Terminal Entrada |
|-------------|----------------|--------------|-----------------|
| SOAPInput_Entrada | out | Compute_Validar | in |
| Compute_Validar | out | MQOutput_Salida | in |
| Compute_Validar | failure | MQOutput_ErrorQ | in |
| MQOutput_Salida | out | SOAPReply | in |
```

### 2.5 Subflows Invocados

```markdown
#### Subflows Invocados

| Subflow Invocado | Desde Nodo | Propósito |
|-----------------|------------|-----------|
| AuditSubflow.subflow | SubflowNode_Audit | Registro de auditoría |
| ErrorSubflow.subflow | SubflowNode_Error | Manejo de errores centralizado |
```

Si no hay subflows: "No se identifican subflows invocados en este flujo."

---

## Sección 3 — Documentación por Tipo de Nodo

### 3.1 Nodos SOAPInput / SOAPReply / SOAPRequest

```markdown
### 3.1 Nodos SOAP

#### SOAPInput: [NombreNodo]
| Propiedad | Valor |
|-----------|-------|
| wsdlUrl | payment.wsdl |
| portType | PaymentServicePortType |
| binding | PaymentServiceSOAP11Binding |
| operation | processPayment |
| targetNamespace | http://example.com/payment |
| endpointUrl | http://host:7800/payment |
| useHTTPS | false |
| maxClientWaitTime | 30000 |
| allowQueryWSDL | false |
| transactional | false |
| messageDomain | XMLNSC |
| securityProfile | No configurado explícitamente en el flujo |
```

### 3.2 Nodos MQInput / MQOutput

```markdown
### 3.2 Nodos MQ

#### MQInput: [NombreNodo]
| Propiedad | Valor |
|-----------|-------|
| queueName | PAYMENT_IN_Q |
| queueManagerName | QM_PROD |
| persistence | MQPER_PERSISTENT |
| transactionMode | MQTM_YES |
| messageDomain | XMLNSC |
| ccsid | 1208 |
| encoding | 546 |
| expiry | 0 |
| backoutThreshold | 3 |
| backoutQueueName | PAYMENT_BACKOUT_Q |

#### MQOutput: [NombreNodo]
| Propiedad | Valor |
|-----------|-------|
| queueName | PAYMENT_OUT_Q |
| queueManagerName | QM_PROD |
| persistence | MQPER_PERSISTENCE_AS_Q_DEF |
| transactionMode | MQTM_PASS_THROUGH |
| priority | No configurado explícitamente en el flujo |
| replyToQ | No configurado explícitamente en el flujo |
```

### 3.3 Nodos Compute (ESQL)

```markdown
### 3.3 Nodos Compute

#### ComputeNode: [NombreNodo]
| Propiedad | Valor |
|-----------|-------|
| esqlModule | [NombreModulo]_Compute |
| computeMode | Message |
| messageIndex | No configurado explícitamente en el flujo |

**Módulos ESQL asociados**: [ListarArchivoESQL].esql → [NombreModulo]_Compute
```

### 3.4 Nodos TimeoutControl / TimeoutNotification

```markdown
### 3.4 Nodos Timeout

#### TimeoutControl: [NombreNodo]
| Propiedad | Valor |
|-----------|-------|
| identifier | REINTENTO_PAGO_001 |
| timeoutInterval | 300 |
| persistence | true |

#### TimeoutNotification: [NombreNodo]
| Propiedad | Valor |
|-----------|-------|
| identifier | REINTENTO_PAGO_001 |
```

### 3.5 Nodos de Control de Errores

```markdown
### 3.5 Nodos de Error

| Nodo | Tipo | Configuración |
|------|------|---------------|
| Catch_Principal | Catch | Captura excepciones del flujo principal |
| TryCatch_Retry | TryCatch | Envuelve lógica de reintento |
| Throw_Error | Throw | ESQL: lanzamiento de excepción controlada |
| Failure_Handler | Failure | Captura errores no manejados |
```

---

## Sección 4 — Transformaciones de Datos

```markdown
## 4. Transformaciones de Datos

### 4.1 [NombreModulo]_Compute — [NombreFlujo]

**Archivo ESQL**: [archivo].esql
**Función principal**: [NombreModulo]_Compute

#### Transformaciones Identificadas

| Campo Destino | Expresión ESQL | Campo Origen |
|---------------|----------------|--------------|
| OutputRoot.XMLNSC.Resp.codigoResp | InputRoot.XMLNSC.Req.codigo | InputRoot |
| OutputRoot.XMLNSC.Resp.estado | 'PROCESADO' | Literal |
| OutputRoot.XMLNSC.Resp.timestamp | CURRENT_TIMESTAMP | Sistema |
| OutputRoot.XMLNSC.Resp.uuid | UUIDASCHAR | Generado |

#### Variables Declaradas

| Variable | Tipo | Ámbito |
|----------|------|--------|
| v_codigo | CHARACTER | Local |
| v_estado | CHARACTER | Local |
| RUTA_AUDITORIA | CHARACTER | EXTERNAL |

#### Lógica Condicional

```esql
IF InputRoot.XMLNSC.Request.tipo = 'URGENTE' THEN
  SET OutputRoot.XMLNSC.Response.prioridad = 'ALTA';
ELSE
  SET OutputRoot.XMLNSC.Response.prioridad = 'NORMAL';
END IF;
```

#### Manejo de Errores en ESQL

```esql
THROW USER EXCEPTION
  MESSAGE 2500
  VALUES ('Error validación: campo obligatorio ausente');
```
```

---

## Sección 5 — Dependencias Entre Flujos

```markdown
## 5. Dependencias Entre Flujos

### 5.1 Mapa de Dependencias

| Flujo Origen | Mecanismo | Flujo / Cola Destino | Tipo |
|-------------|-----------|---------------------|------|
| MainFlow.msgflow | MQOutput | RetryFlow.msgflow (vía RETRY_Q) | Asíncrona |
| MainFlow.msgflow | SubflowNode | AuditSubflow.subflow | Inline |
| RetryFlow.msgflow | TimeoutControl | TimeoutFlow.msgflow | Timer |

### 5.2 Diagrama de Dependencias

MainFlow
  ├── → AuditSubflow (inline, subflow)
  ├── → PAYMENT_OUT_Q → [Sistema Externo]
  └── → RETRY_Q → RetryFlow
            └── → TimeoutFlow (timeout=300s)
                       └── → DLQ (tras N reintentos)
```

---

## Sección 6 — Sistema de Auditoría y Monitoreo

```markdown
## 6. Auditoría y Monitoreo

### 6.1 Eventos de Auditoría Detectados

| Evento | Flujo | Nodo ESQL | Cola / Destino | Campos Capturados |
|--------|-------|-----------|----------------|-------------------|
| Inicio procesamiento | MainFlow | Compute_Audit | AUDIT_Q | uuid, timestamp, input |
| Fin procesamiento | MainFlow | Compute_Audit | AUDIT_Q | uuid, timestamp, estado |
| Error validación | MainFlow | Compute_Error | ERROR_LOG_Q | codigo_error, mensaje |

### 6.2 Trazabilidad

**Identificador de correlación**: `Environment.Variables.correlationId`
**Generación**: `UUIDASCHAR` en primer Compute del flujo principal
**Propagación**: Via `Environment.Variables` a todos los subflows

### 6.3 Logging

**Nodo de log detectado**: [NombreNodo] tipo UserTrace / EventMonitor
**Configuración**: No configurado explícitamente en el flujo (si aplica)
```

---

## Sección 7 — Tabla Global de Variables

```markdown
## 7. Tabla Global de Variables

| Variable | Tipo ESQL | Origen | Flujo | Uso | Categoría |
|----------|-----------|--------|-------|-----|-----------|
| v_codigo | CHARACTER | InputRoot.XMLNSC.Req.codigo | MainFlow | Almacena código de transacción | Local |
| v_estado | CHARACTER | Literal 'ACTIVO' | MainFlow | Estado inicial del proceso | Local |
| correlationId | CHARACTER | UUIDASCHAR | MainFlow | Trazabilidad end-to-end | Correlación |
| RUTA_AUDITORIA | CHARACTER | Configurable deploy | MainFlow | Cola destino de auditoría | EXTERNAL |
| SERVER_NAME | CHARACTER | Configurable deploy | Global | Nombre servidor para logs | EXTERNAL |
| v_timestamp | TIMESTAMP | CURRENT_TIMESTAMP | RetryFlow | Marca de tiempo de reintento | Local |
| mqmd_msgId | BLOB | InputRoot.MQMD.MsgId | RetryFlow | ID mensaje MQ de entrada | MQ Header |
```

**Categorías**:
- `Local` — DECLARE v_xxx TYPE dentro del módulo
- `EXTERNAL` — DECLARE xxx EXTERNAL (configurable sin redeploy)
- `Correlación` — Identificadores de trazabilidad
- `MQ Header` — Campos del MQMD/MQRFH2
- `Environment` — Variables en `Environment.Variables.*`
- `LocalEnvironment` — Variables en `LocalEnvironment.*`

---

## Sección 8 — Mensajes de Entrada y Salida

```markdown
## 8. Mensajes de Entrada y Salida

### 8.1 [NombreFlujo] — Mensaje de Entrada

**Protocolo**: SOAP 1.1
**Operación**: processPayment
**Namespace**: http://example.com/payment
**Dominio parser**: XMLNSC

```xml
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:pay="http://example.com/payment">
  <soapenv:Header/>
  <soapenv:Body>
    <pay:processPayment>
      <pay:codigo>TRX-001</pay:codigo>
      <pay:monto>1500.00</pay:monto>
      <pay:moneda>COP</pay:moneda>
      <pay:tipo>URGENTE</pay:tipo>
    </pay:processPayment>
  </soapenv:Body>
</soapenv:Envelope>
```

### 8.2 [NombreFlujo] — Mensaje de Salida (Cola MQ)

**Destino**: PAYMENT_OUT_Q
**QueueManager**: QM_PROD
**Dominio parser**: XMLNSC
**Persistencia**: MQPER_PERSISTENT

```xml
<Respuesta xmlns="http://example.com/payment">
  <codigoResp>TRX-001</codigoResp>
  <estado>PROCESADO</estado>
  <timestamp>2024-01-15T10:30:00</timestamp>
  <uuid>550e8400-e29b-41d4-a716-446655440000</uuid>
  <prioridad>ALTA</prioridad>
</Respuesta>
```

### 8.3 Mensaje de Error

**Destino**: PAYMENT_ERROR_Q
**Escenario**: Validación fallida

```xml
<Error xmlns="http://example.com/payment">
  <codigoError>2500</codigoError>
  <mensaje>Error validación: campo obligatorio ausente</mensaje>
  <correlationId>550e8400-e29b-41d4-a716-446655440000</correlationId>
  <timestamp>2024-01-15T10:30:01</timestamp>
</Error>
```
```

---

## Sección 9 — Arquitectura Detectada

```markdown
## 9. Arquitectura Detectada

### 9.1 Patrón de Integración

| Dimensión | Valor Detectado | Evidencia |
|-----------|----------------|-----------|
| Patrón principal | Híbrido (SOAP→MQ) | SOAPInput + MQOutput en MainFlow |
| Modelo transaccional | XA / No-XA | transactionMode en nodos MQ |
| Acoplamiento | Loose (via MQ) | Comunicación asíncrona cola |
| Resiliencia | Backout + Timeout Retry | backoutThreshold=3, TimeoutControl |
| Auditoría | Cola dedicada | MQOutput → AUDIT_Q |

### 9.2 Patrones de Resiliencia

| Patrón | Implementación | Configuración |
|--------|---------------|---------------|
| MQ Backout | MQInput.backoutThreshold=3 | backoutQueueName=PAYMENT_BACKOUT_Q |
| Dead Letter Queue | MQOutput → DLQ | PAYMENT_DLQ |
| Timeout Retry | TimeoutControl (id=REINTENTO_001) | interval=300s, persistence=true |
| TryCatch | TryCatch node en RetryFlow | Catch → ERROR_Q |

### 9.3 Topología de Colas MQ

| Cola | Tipo | Propósito | QueueManager |
|------|------|-----------|-------------|
| PAYMENT_IN_Q | Entrada | Mensajes entrantes | QM_PROD |
| PAYMENT_OUT_Q | Salida | Mensajes procesados | QM_PROD |
| RETRY_Q | Reintento | Cola de reintentos | QM_PROD |
| PAYMENT_BACKOUT_Q | Backout | Mensajes en backout | QM_PROD |
| PAYMENT_DLQ | Dead Letter | Mensajes no procesables | QM_PROD |
| AUDIT_Q | Auditoría | Registros de auditoría | QM_PROD |
```

---

## Sección 10 — Validaciones Obligatorias

```markdown
## 10. Validaciones Ejecutadas

### ✅ Validaciones Completadas

| # | Validación | Resultado | Evidencia |
|---|-----------|-----------|-----------|
| V01 | Todos los flujos del inventario documentados | ✅ PASS | Secciones 2.1–2.5 por flujo |
| V02 | Propiedades MQ extraídas literalmente | ✅ PASS | Sección 3.2 |
| V03 | Propiedades SOAP extraídas literalmente | ✅ PASS | Sección 3.1 |
| V04 | Todos los módulos ESQL identificados | ✅ PASS | Sección 4 |
| V05 | Variables EXTERNAL registradas en Sección 7 | ✅ PASS | 2 variables EXTERNAL |
| V06 | Ejemplos de mensajes I/O incluidos | ✅ PASS | Sección 8 |
| V07 | Dependencias entre flujos mapeadas | ✅ PASS | Sección 5 |
| V08 | Patrones de resiliencia identificados | ✅ PASS | Sección 9.2 |
| V09 | Diagramas solo texto (sin gráficos) | ✅ PASS | Secciones 2.2, 5.2 |
| V10 | Toda afirmación trazable al artefacto fuente | ✅ PASS | Evidencias incluidas |

### ⚠ No Determinable

Sección obligatoria. Listar todo lo que no pudo ser determinado sin ejecución:

| # | Elemento | Razón | Artefacto |
|---|---------|-------|-----------|
| ND01 | Volumen de mensajes por hora | Requiere monitoreo en vivo | N/A |
| ND02 | Tiempo de procesamiento promedio | Requiere ejecución | N/A |
| ND03 | Comportamiento bajo carga | Requiere pruebas de rendimiento | N/A |
| ND04 | [Propiedad ausente en XML] | No configurado explícitamente en el flujo | [archivo.msgflow] |
```

---

## Secciones 11–14 (Extendidas)

```markdown
## 11. Configuración de Entorno

| Variable EXTERNAL | Valor DEV | Valor PRD | Flujo |
|------------------|-----------|-----------|-------|
| RUTA_AUDITORIA | AUDIT_Q_DEV | AUDIT_Q_PRD | MainFlow |
| SERVER_NAME | iib-dev-01 | iib-prd-01 | Global |

## 12. Dependencias Externas

| Sistema | Protocolo | Endpoint / Cola | Dirección |
|---------|-----------|----------------|-----------|
| Sistema Pagos | SOAP | http://pagos:8080/ws | Saliente |
| Sistema Auditoría | MQ | AUDIT_Q @ QM_AUDIT | Saliente |

## 13. Artefactos del Proyecto

| Tipo | Nombre | Propósito |
|------|--------|-----------|
| .msgflow | MainFlow.msgflow | Flujo principal de pagos |
| .esql | PaymentTransform.esql | Transformaciones ESQL |
| .subflow | AuditSubflow.subflow | Auditoría reutilizable |
| .wsdl | payment.wsdl | Contrato SOAP del servicio |
| .xsd | payment-types.xsd | Tipos de datos XML |
| .properties | deploy.properties | Variables de entorno |

## 14. Glosario y Referencias

| Término | Definición |
|---------|-----------|
| ESQL | Extended Structured Query Language — lenguaje de IBM IIB/ACE |
| MQInput | Nodo que lee mensajes de una cola IBM MQ |
| MQPER_PERSISTENT | Mensaje que sobrevive reinicio del Queue Manager |
| backoutThreshold | Número de intentos antes de mover mensaje a backout queue |
| MQTM_YES | Modo transaccional activo en nodo MQ |
| correlationId | Identificador único de trazabilidad end-to-end |
```
