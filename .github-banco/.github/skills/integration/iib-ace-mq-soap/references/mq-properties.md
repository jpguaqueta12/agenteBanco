# 📨 MQ Properties — Propiedades Completas

## MQInput Node

| Propiedad XML | Descripción | Valores Posibles |
|---------------|-------------|-----------------|
| `queueName` | Nombre de la cola de entrada | String (nombre MQ) |
| `queueManagerName` | Nombre del Queue Manager | String |
| `persistence` | Persistencia del mensaje | `MQPER_PERSISTENT`, `MQPER_NOT_PERSISTENT`, `MQPER_PERSISTENCE_AS_Q_DEF` |
| `transactionMode` | Modo transaccional | `MQTM_YES`, `MQTM_NO`, `MQTM_PASS_THROUGH` |
| `messageDomain` | Dominio del parser | `XMLNSC`, `BLOB`, `JSON`, `MRM`, `MIME` |
| `messageSet` | Set de mensajes (MRM) | String |
| `messageType` | Tipo de mensaje (MRM) | String |
| `messageFormat` | Formato del mensaje (MRM) | String |
| `ccsid` | Character Set ID | Integer (ej: 1208 = UTF-8) |
| `encoding` | Encoding numérico | Integer |
| `expiry` | Tiempo de expiración (ms) | Integer (0 = sin expiración) |
| `backoutThreshold` | Intentos antes de backout | Integer |
| `backoutQueueName` | Cola de backout | String (nombre MQ) |
| `maxMsgLength` | Tamaño máximo del mensaje | Integer (bytes) |
| `selectedMsgIdsOnly` | Solo mensajes específicos | Boolean |
| `selectedMsgId` | ID de mensaje específico | Hex string |
| `recordRejectedMessages` | Registrar mensajes rechazados | Boolean |

## MQOutput Node

| Propiedad XML | Descripción | Valores Posibles |
|---------------|-------------|-----------------|
| `queueName` | Cola de destino | String (nombre MQ) |
| `queueManagerName` | Queue Manager destino | String |
| `remoteMQQMName` | QM remoto (cluster) | String |
| `persistence` | Persistencia | Mismos que MQInput |
| `transactionMode` | Modo transaccional | Mismos que MQInput |
| `messageDomain` | Dominio del parser | Mismos que MQInput |
| `ccsid` | CCSID | Integer |
| `encoding` | Encoding | Integer |
| `expiry` | Expiración | Integer |
| `priority` | Prioridad del mensaje | Integer (0-9) |
| `replyToQ` | Cola de respuesta | String |
| `replyToQMgr` | QM de respuesta | String |

## MQReply Node

| Propiedad XML | Descripción |
|---------------|-------------|
| `copyMQMDAndXMLNSC` | Copia MQMD desde InputRoot |
| `transactionMode` | Modo transaccional |
| `messageDomain` | Dominio del mensaje |

## Configuración de Backout

```
Patrón de Backout en IIB/ACE:
1. MQInput lee mensaje de INPUT_QUEUE
2. Si procesamiento falla → backoutThreshold veces
3. Tras agotar backoutThreshold → mensaje va a backoutQueueName
4. backoutQueueName generalmente es una DLQ (Dead Letter Queue)

Documentar como:
- backoutThreshold: N (número de reintentos)
- backoutQueueName: "NOMBRE_BACKOUT_QUEUE"
- Si ambos ausentes: "No configurado explícitamente en el flujo"
```

## Valores de Persistencia MQ

```
MQPER_PERSISTENT            → Mensaje persistente (sobrevive reinicio QM)
MQPER_NOT_PERSISTENT        → Mensaje no persistente (se pierde en reinicio)
MQPER_PERSISTENCE_AS_Q_DEF  → Hereda persistencia de la cola destino
```

## Valores de Transaction Mode

```
MQTM_YES           → Mensaje bajo control transaccional
MQTM_NO            → Sin transacción
MQTM_PASS_THROUGH  → Hereda transacción del flujo
```
