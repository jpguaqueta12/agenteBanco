---
name: iib-ace-http-rest
description: Configuración y documentación de nodos HTTP/REST en IBM IIB/ACE. HTTPInput, HTTPReply, RESTInput, RESTReply, HTTPRequest. Códigos de estado HTTP, routing dinámico vía LocalEnvironment, manejo de errores 4xx/5xx.
version: 1.0.0
priority: 2
category: integration
includesReferences: true
triggers:
  - httpinput
  - httpreply
  - restinput
  - restreply
  - http request node
  - http iib
  - rest ace
  - http input node
  - localenvironment http
  - codigo http iib
  - http status code iib
  - http error 4xx
  - http error 5xx
  - rest endpoint iib
---

# 🌐 IIB / ACE — HTTP & REST Nodes

> **Progressive Disclosure**: Propiedades completas y patrones de error en `references/`.

## 🎯 Cuándo Usar

- Documentación de flujos con entrada HTTP o REST
- Extracción de propiedades de HTTPInput / RESTInput
- Configuración de HTTPRequest para consumo de servicios externos
- Manejo de códigos de estado HTTP (200, 4xx, 5xx) en ESQL
- Análisis de routing dinámico via LocalEnvironment

## Quick Reference

```yaml
# HTTPInput — Propiedades clave
HTTPInput:
  listenURI: "/api/payment"               # URI relativa del endpoint
  buildTreeUsingSchema: "false"           # o "true" si usa MRM
  messageDomain: "JSON"                   # JSON / XMLNSC / BLOB
  useHTTPS: "false"                       # true = HTTPS
  port: "7800"                            # puerto HTTP (default IIB)
  allowedMethods: "GET,POST"              # métodos permitidos

# HTTPRequest — Consumo de servicio externo
HTTPRequest:
  webServiceURL: "http://backend:8080/api"   # URL del servicio
  requestMsgType: "JSON"                     # tipo mensaje de solicitud
  responseMsgType: "JSON"                    # tipo mensaje de respuesta
  useHTTPS: "false"
  timeoutSecs: "30"
```

```esql
-- Establecer código HTTP de respuesta en ESQL
SET OutputLocalEnvironment.Destination.HTTP.ReplyStatusCode = 200;

-- Para error 400 Bad Request
SET OutputLocalEnvironment.Destination.HTTP.ReplyStatusCode = 400;

-- Para error 500 Internal Server Error
SET OutputLocalEnvironment.Destination.HTTP.ReplyStatusCode = 500;
```

→ Propiedades completas: [references/http-rest-properties.md](references/http-rest-properties.md)
→ Manejo de errores HTTP: [references/http-error-handling.md](references/http-error-handling.md)

## Checklist

- [ ] Extraer `listenURI` y métodos HTTP permitidos
- [ ] Documentar `messageDomain` (JSON / XMLNSC / BLOB)
- [ ] Identificar nodo HTTPRequest si hay consumo de backend
- [ ] Verificar configuración HTTPS (`useHTTPS`, certificados)
- [ ] Documentar código HTTP de respuesta exitosa y de error
- [ ] Identificar cómo se establece `ReplyStatusCode` en ESQL
- [ ] Marcar propiedades ausentes como "No configurado explícitamente en el flujo"

## Regla Fundamental

> NO asumir puerto por defecto. NO asumir método HTTP si no está configurado.
> El código de respuesta HTTP solo existe si se asigna explícitamente en `LocalEnvironment`.

## Referencias

| Archivo | Contenido |
|---------|-----------|
| [http-rest-properties.md](references/http-rest-properties.md) | Propiedades HTTPInput/Reply/Request y RESTInput/Reply |
| [http-error-handling.md](references/http-error-handling.md) | Patrones de error HTTP, status codes, respuestas de error |

---
**Versión**: 1.0.0 | **Categoría**: integration
