---
name: iib-ace-mq-soap
description: Configuración y documentación de nodos MQ (MQInput/MQOutput) y SOAP (SOAPInput/SOAPReply/SOAPRequest) en IBM IIB/ACE. Extracción literal de propiedades, backout, persistencia, WSDL, operaciones.
version: 1.0.0
priority: 2
category: integration
includesReferences: true
triggers:
  - mq configuration
  - mqinput
  - mqoutput
  - soap iib
  - soapinput
  - wsdl iib
  - queue manager
  - backout queue
  - persistencia mq
  - timeout iib
---

# 📨 IIB / ACE — MQ & SOAP Configuration

> **Progressive Disclosure**: Propiedades completas en `references/`.

## 🎯 Cuándo Usar

- Documentación de nodos MQInput / MQOutput
- Extracción de configuración SOAP (WSDL, operaciones, endpoints)
- Análisis de configuración de backout y persistencia MQ
- Documentación de nodos TimeoutControl / TimeoutNotification
- Identificación de estrategias de resiliencia basadas en MQ

## Quick Reference

```yaml
# MQInput — Propiedades clave a extraer
MQInput:
  queueName: "INPUT_QUEUE"           # Obligatorio
  queueManagerName: "QM_PROD"        # Obligatorio
  persistence: "MQPER_PERSISTENT"    # o "No configurado explícitamente"
  transactionMode: "MQTM_YES"        # o "No configurado explícitamente"
  messageDomain: "XMLNSC"            # o BLOB, JSON, MRM
  ccsid: "1208"                      # o "No configurado explícitamente"
  encoding: "546"                    # o "No configurado explícitamente"
  expiry: "0"                        # 0 = sin expiración
  backoutThreshold: "3"              # o "No configurado explícitamente"
  backoutQueueName: "BACKOUT_QUEUE"  # o "No configurado explícitamente"

# SOAPInput — Propiedades clave a extraer
SOAPInput:
  wsdlUrl: "myservice.wsdl"
  portType: "MyServicePortType"
  binding: "MyServiceSOAP11Binding"
  operation: "processRequest"
  targetNamespace: "http://example.com/service"
  endpointUrl: "http://host:7800/service"
  useHTTPS: "false"
  maxClientWaitTime: "0"
  allowQueryWSDL: "false"
  transactional: "false"
```

→ Propiedades completas MQ: [references/mq-properties.md](references/mq-properties.md)
→ Propiedades SOAP: [references/soap-wsdl-properties.md](references/soap-wsdl-properties.md)
→ Timeout config: [references/timeout-configuration.md](references/timeout-configuration.md)

## Checklist

- [ ] Extraer nombre de cola y queue manager (MQ)
- [ ] Documentar persistencia y modo transaccional
- [ ] Verificar configuración de backout (umbral + cola)
- [ ] Extraer WSDL, PortType, Binding, Operation (SOAP)
- [ ] Documentar endpoint URL y configuración HTTPS
- [ ] Identificar nodos Timeout y sus identificadores
- [ ] Marcar propiedades ausentes como "No configurado explícitamente en el flujo"

## Regla Fundamental

> NO asumir persistencia si no está configurada.
> NO asumir QM por defecto. Extraer SOLO lo que está en el artefacto.

## Referencias

| Archivo | Contenido |
|---------|-----------|
| [mq-properties.md](references/mq-properties.md) | Todas las propiedades MQInput/MQOutput |
| [soap-wsdl-properties.md](references/soap-wsdl-properties.md) | Propiedades SOAPInput/Reply/Request y WSDL |
| [timeout-configuration.md](references/timeout-configuration.md) | TimeoutControl y TimeoutNotification |

---
**Versión**: 1.0.0 | **Categoría**: integration
