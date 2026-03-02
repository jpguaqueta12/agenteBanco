# ⏱️ Timeout Configuration — TimeoutControl & TimeoutNotification

## TimeoutControl Node

Inicia o cancela un timer de timeout. Se usa en patrones de reintento y control de tiempo.

| Propiedad XML | Descripción |
|---------------|-------------|
| `identifier` | Identificador único del timer (correlaciona con TimeoutNotification) |
| `timeoutInterval` | Intervalo en segundos (0 = cancelar timer activo) |
| `persistence` | Persistencia del timer (`true` = sobrevive reinicio) |
| `outputNotificationTerminalName` | Terminal por donde sale la notificación |

```xml
<!-- Ejemplo de configuración -->
<nodes xmi:type="ComIbmTimeoutControlNode:TimeoutControl"
       xmi:id="TimeoutControl_1"
       identifier="REINTENTO_PAGO_001"
       timeoutInterval="300"
       persistence="true" />
```

## TimeoutNotification Node

Recibe la notificación cuando el timer expira.

| Propiedad XML | Descripción |
|---------------|-------------|
| `identifier` | Debe coincidir con el de TimeoutControl |
| `outputNotificationTerminalName` | Terminal de notificación |

## Patrón de Reintento con Timeout

```
Flujo Principal:
  MQInput (ENTRADA_QUEUE)
    ↓
  Compute (IniciarProceso)
    ↓
  TimeoutControl (identifier="REINTENTO_001", interval=300s)
    ↓
  MQOutput (PROCESO_QUEUE)

Flujo de Reintento/Timeout:
  TimeoutNotification (identifier="REINTENTO_001")
    ↓
  Compute (VerificarEstado)
    ↓ [si no respondió]
  MQOutput (PROCESO_QUEUE)   ← reintento
    ↓ [si agotó reintentos]
  MQOutput (ERROR_QUEUE)     ← escalación
```

## Documentación del Patrón

Cuando se detecta TimeoutControl + TimeoutNotification:

```yaml
timeout_pattern:
  identifier: "REINTENTO_001"
  interval_seconds: 300
  persistence: true
  retry_flow: "RetryFlow.msgflow"
  retry_queue: "PROCESO_QUEUE"
  escalation_queue: "ERROR_QUEUE"
  max_retries: "No configurado explícitamente en el flujo"
```
