# 📋 Catálogo de Tipos de Nodos IIB / ACE

## Nodos de Entrada

| xmi:type | Nombre | Descripción |
|----------|--------|-------------|
| `ComIbmSOAPInputNode:SOAPInput` | SOAPInput | Recibe mensajes SOAP/HTTP |
| `ComIbmMQInputNode:MQInput` | MQInput | Lee mensajes de cola MQ |
| `ComIbmHTTPInputNode:HTTPInput` | HTTPInput | Recibe mensajes HTTP/REST |
| `ComIbmJMSInputNode:JMSInput` | JMSInput | Lee mensajes JMS |
| `ComIbmTimeoutNotificationNode:TimeoutNotification` | TimeoutNotification | Notificación de timeout expirado |

## Nodos de Procesamiento

| xmi:type | Nombre | Descripción |
|----------|--------|-------------|
| `ComIbmComputeNode:Compute` | Compute | Transformaciones ESQL |
| `ComIbmFilterNode:Filter` | Filter | Filtrado condicional (ESQL) |
| `ComIbmRouteNode:Route` | Route | Enrutamiento basado en XPath |
| `ComIbmXSLTransformNode:XSLTransform` | XSLTransform | Transformación XSLT |
| `ComIbmMappingNode:Mapping` | Mapping | Mapeo gráfico de mensajes |
| `ComIbmAggregateControlNode:AggregateControl` | AggregateControl | Control de agregación |
| `ComIbmAggregateReplyNode:AggregateReply` | AggregateReply | Respuesta de agregación |
| `ComIbmCollectorNode:Collector` | Collector | Colector de mensajes |
| `ComIbmSequenceNode:Sequence` | Sequence | Secuenciador de mensajes |

## Nodos de Salida

| xmi:type | Nombre | Descripción |
|----------|--------|-------------|
| `ComIbmSOAPReplyNode:SOAPReply` | SOAPReply | Responde mensajes SOAP |
| `ComIbmSOAPRequestNode:SOAPRequest` | SOAPRequest | Invoca servicio SOAP externo |
| `ComIbmMQOutputNode:MQOutput` | MQOutput | Envía mensajes a cola MQ |
| `ComIbmMQReplyNode:MQReply` | MQReply | Responde a cola MQ de origen |
| `ComIbmHTTPReplyNode:HTTPReply` | HTTPReply | Responde mensajes HTTP |
| `ComIbmHTTPRequestNode:HTTPRequest` | HTTPRequest | Invoca servicio HTTP externo |
| `ComIbmJMSOutputNode:JMSOutput` | JMSOutput | Envía mensajes JMS |

## Nodos de Control de Flujo

| xmi:type | Nombre | Descripción |
|----------|--------|-------------|
| `ComIbmTimeoutControlNode:TimeoutControl` | TimeoutControl | Inicia/cancela timer |
| `ComIbmTryCatchNode:TryCatch` | TryCatch | Captura excepciones en scope |
| `ComIbmThrowNode:Throw` | Throw | Lanza excepción explícita |
| `ComIbmFlowOrderNode:FlowOrder` | FlowOrder | Ejecución secuencial garantizada |
| `ComIbmSubFlowNode:SubFlow` | SubFlow | Invoca subflow embebido |

## Nodos de Subflow

| xmi:type | Nombre | Descripción |
|----------|--------|-------------|
| `ComIbmSubFlowInputTerminal` | SubFlow Input | Terminal de entrada de subflow |
| `ComIbmSubFlowOutputTerminal` | SubFlow Output | Terminal de salida de subflow |

## Nodos de Auditoría / Monitoreo

| xmi:type | Nombre | Descripción |
|----------|--------|-------------|
| `ComIbmTracingNode:Tracing` | Tracing | Genera traza de depuración |
| `ComIbmEventRecordingNode` | EventRecording | Registra eventos de negocio |
| `ComIbmActivityLogNode` | ActivityLog | Log de actividad |

## Propiedades Comunes a Todos los Nodos

```xml
xmi:id         → Identificador único en el flujo
xmi:type       → Tipo de nodo (namespace:NombreNodo)
position       → Posición visual (x,y) — no relevante para análisis
stickyNote     → Comentario del diseñador (útil para contexto)
```
