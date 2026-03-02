# ⚙️ ESQL Patterns — Patrones de Transformación

## Variables

### Variables Locales
```sql
DECLARE varName CHARACTER;
DECLARE counter INTEGER;
DECLARE timestamp TIMESTAMP;
DECLARE xmlRef REFERENCE TO InputRoot.XMLNSC;
```

### Variables EXTERNAL
```sql
-- Inyectadas desde bar-override-file o configuración del servidor
DECLARE queueName EXTERNAL CHARACTER '';
DECLARE appName EXTERNAL CHARACTER '';
DECLARE endpointUrl EXTERNAL CHARACTER '';
```

Documentar: nombre, tipo, valor por defecto (si está en el ESQL).

## Árbol de Mensajes IIB/ACE

### Estructura del Árbol
```
InputRoot
 ├── MQMD          (MQ Message Descriptor)
 ├── MQRFH2        (MQ RFH2 header)
 ├── XMLNSC        (XML namespace compliant)
 │   └── [elemento raíz del XML]
 ├── BLOB          (datos binarios)
 ├── JSON          (mensajes JSON)
 └── MRM           (mensajes MRM/DFDL)

Environment
 └── Variables     (variables de usuario)

LocalEnvironment
 └── Destination
     └── MQ
         └── DestinationData
             └── queueName
```

## Transformaciones Comunes

### Copia Completa
```sql
SET OutputRoot = InputRoot;
```

### Copia de Subárbol
```sql
SET OutputRoot.XMLNSC.Response = InputRoot.XMLNSC.Request;
```

### Mapeo Campo a Campo
```sql
SET OutputRoot.XMLNSC.{namespace}Request.header.correlationId =
    InputRoot.XMLNSC.{namespace}Request.header.id;

SET OutputRoot.XMLNSC.{namespace}Request.body.amount =
    CAST(InputRoot.XMLNSC.{namespace}Request.body.valor AS DECIMAL);
```

### Creación de Árbol con CREATE FIELD
```sql
DECLARE outRef REFERENCE TO OutputRoot;
CREATE FIRSTCHILD OF outRef DOMAIN 'XMLNSC' NAME 'Response';
CREATE LASTCHILD OF OutputRoot.XMLNSC.Response NAME 'header';
SET OutputRoot.XMLNSC.Response.header.status = '00';
```

### Construcción de Headers MQ
```sql
CREATE FIELD OutputRoot.MQMD.MsgType VALUE MQMT_DATAGRAM;
SET OutputRoot.MQMD.ReplyToQ = InputRoot.MQMD.ReplyToQ;
SET OutputRoot.MQMD.CorrelId = InputRoot.MQMD.MsgId;
```

## Patrones de Auditoría en ESQL

### Generación de Identificador Único
```sql
DECLARE correlationId CHARACTER UUIDASCHAR;
-- o
DECLARE correlationId CHARACTER CAST(CURRENT_TIMESTAMP AS CHARACTER FORMAT 'yyyyMMddHHmmssSSS');
```

### Construcción Mensaje de Auditoría
```sql
SET OutputRoot.XMLNSC.Auditoria.transactionId = correlationId;
SET OutputRoot.XMLNSC.Auditoria.fechaHora     = CURRENT_TIMESTAMP;
SET OutputRoot.XMLNSC.Auditoria.sistema       = 'NOMBRE_SISTEMA';
SET OutputRoot.XMLNSC.Auditoria.operacion     = 'NOMBRE_OPERACION';
SET OutputRoot.XMLNSC.Auditoria.estado        = 'INICIO';
SET OutputRoot.XMLNSC.Auditoria.usuario       = InputRoot.XMLNSC.Request.header.usuario;
```

### Enrutamiento Dinámico a Cola de Auditoría
```sql
SET LocalEnvironment.Destination.MQ.DestinationData.queueName = 'AUDIT_QUEUE';
SET LocalEnvironment.Destination.MQ.DestinationData.queueManagerName = queueManager;
```

## Uso del Environment

```sql
-- Escritura en Environment
SET Environment.Variables.correlationId = correlationId;
SET Environment.Variables.requestTimestamp = CURRENT_TIMESTAMP;
SET Environment.Variables.codigoRespuesta = '00';

-- Lectura del Environment en otro Compute del mismo flujo
SET correlationId = Environment.Variables.correlationId;
```
