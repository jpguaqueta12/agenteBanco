# 🌐 HTTP & REST Properties — Propiedades Completas

## HTTPInput Node

| Propiedad XML | Descripción | Valores Posibles |
|---------------|-------------|-----------------|
| `listenURI` | URI relativa del endpoint expuesto | String (ej: `/api/payment`) |
| `buildTreeUsingSchema` | Construir árbol con schema MRM | `true` / `false` |
| `messageDomain` | Dominio del parser del mensaje | `JSON`, `XMLNSC`, `BLOB`, `MRM` |
| `messageSet` | Set de mensajes MRM (si aplica) | String |
| `useHTTPS` | Usar HTTPS | `true` / `false` |
| `port` | Puerto HTTP de escucha | Integer (default: 7800) |
| `allowedMethods` | Métodos HTTP permitidos | `GET`, `POST`, `PUT`, `DELETE`, `PATCH` |
| `maxClientWaitTime` | Tiempo máximo espera cliente (ms) | Integer (0 = sin límite) |
| `parseQueryString` | Parsear query string automáticamente | `true` / `false` |
| `generateDefaultHTTPHeaders` | Generar headers HTTP por defecto | `true` / `false` |

```xml
<!-- Ejemplo HTTPInput en .msgflow -->
<nodes xmi:type="ComIbmWSInputNode:HTTPInput"
       xmi:id="HTTPInput_1"
       name="HTTPInput_PaymentEntry"
       listenURI="/api/v1/payment"
       messageDomain="JSON"
       useHTTPS="false"
       allowedMethods="POST" />
```

---

## HTTPReply Node

| Propiedad XML | Descripción |
|---------------|-------------|
| `messageDomain` | Dominio del mensaje de respuesta |
| `generateDefaultHTTPHeaders` | Generar headers HTTP de respuesta |

```xml
<nodes xmi:type="ComIbmWSReplyNode:HTTPReply"
       xmi:id="HTTPReply_1"
       name="HTTPReply_Payment"
       messageDomain="JSON" />
```

---

## RESTInput Node (ACE 11+)

| Propiedad XML | Descripción | Valores Posibles |
|---------------|-------------|-----------------|
| `apiName` | Nombre de la REST API definida en el toolkit | String |
| `basePath` | Path base del API | String (ej: `/api/v1`) |
| `resourcePath` | Path del recurso REST | String (ej: `/payment/{id}`) |
| `operation` | Operación HTTP | `GET`, `POST`, `PUT`, `DELETE`, `PATCH` |
| `inputModel` | Modelo de entrada del OpenAPI | String |
| `outputModel` | Modelo de salida del OpenAPI | String |
| `messageDomain` | Dominio del mensaje | `JSON`, `XMLNSC` |

```xml
<nodes xmi:type="ComIbmRESTInputNode:RESTInput"
       xmi:id="RESTInput_1"
       name="RESTInput_Payment"
       apiName="PaymentAPI"
       basePath="/api/v1"
       resourcePath="/payment"
       operation="POST"
       messageDomain="JSON" />
```

---

## RESTReply Node (ACE 11+)

| Propiedad XML | Descripción |
|---------------|-------------|
| `messageDomain` | Dominio del mensaje de respuesta |
| `statusCode` | Código HTTP de respuesta por defecto |

---

## HTTPRequest Node (Consumo de Servicio HTTP Externo)

| Propiedad XML | Descripción | Valores Posibles |
|---------------|-------------|-----------------|
| `webServiceURL` | URL del servicio externo | String (URL completa) |
| `requestMsgType` | Tipo mensaje de solicitud | `JSON`, `XMLNSC`, `BLOB` |
| `responseMsgType` | Tipo mensaje de respuesta | `JSON`, `XMLNSC`, `BLOB` |
| `useHTTPS` | Usar HTTPS | `true` / `false` |
| `timeoutSecs` | Timeout de la llamada en segundos | Integer (0 = sin timeout) |
| `httpMethod` | Método HTTP de la llamada | `GET`, `POST`, `PUT`, `DELETE`, `PATCH` |
| `compressionTechnique` | Compresión del cuerpo | `none`, `gzip`, `zip`, `zlib` |
| `sslProfile` | Perfil SSL/TLS | String (nombre del policy) |

```xml
<nodes xmi:type="ComIbmHTTPRequestNode:HTTPRequest"
       xmi:id="HTTPRequest_1"
       name="HTTPRequest_BackendService"
       webServiceURL="http://backend-service:8080/api/process"
       requestMsgType="JSON"
       responseMsgType="JSON"
       httpMethod="POST"
       timeoutSecs="30"
       useHTTPS="false" />
```

---

## LocalEnvironment — Configuración HTTP

El nodo HTTPInput escribe información de la petición en `LocalEnvironment`:

```
LocalEnvironment.HTTP.Input.Method          → Método HTTP recibido (GET, POST, etc.)
LocalEnvironment.HTTP.Input.RequestURL      → URL completa de la petición
LocalEnvironment.HTTP.Input.QueryString.*   → Parámetros de query string
LocalEnvironment.HTTP.Input.MessageDomain   → Dominio del mensaje
LocalEnvironment.HTTP.Input.Headers.*       → Headers HTTP de entrada
```

Para HTTPRequest (saliente), se configura el destino en:

```
LocalEnvironment.Destination.HTTP.RequestURL   → Override dinámico de URL
LocalEnvironment.Destination.HTTP.Method       → Override de método HTTP
LocalEnvironment.Destination.HTTP.Headers.*    → Headers a enviar
```

---

## Query String Parsing (GET)

```esql
-- Leer parámetros de query string
DECLARE v_id CHARACTER;
SET v_id = LocalEnvironment.HTTP.Input.QueryString.id;

-- Ejemplo URL: /api/payment?id=TRX-001&tipo=URGENTE
DECLARE v_tipo CHARACTER;
SET v_tipo = LocalEnvironment.HTTP.Input.QueryString.tipo;
```

---

## Path Parameters (RESTInput)

```esql
-- Para URL: /api/payment/{paymentId}
DECLARE v_paymentId CHARACTER;
SET v_paymentId = InputLocalEnvironment.REST.Input.Parameters.paymentId;
```

---

## Headers HTTP de Entrada

```esql
-- Leer headers HTTP
DECLARE v_contentType CHARACTER;
SET v_contentType = InputLocalEnvironment.HTTP.Input.Headers."Content-Type";

DECLARE v_authHeader CHARACTER;
SET v_authHeader = InputLocalEnvironment.HTTP.Input.Headers.Authorization;

DECLARE v_correlId CHARACTER;
SET v_correlId = InputLocalEnvironment.HTTP.Input.Headers."X-Correlation-ID";
```

---

## Headers HTTP de Respuesta (Output)

```esql
-- Establecer headers HTTP en la respuesta
SET OutputLocalEnvironment.Destination.HTTP.ReplyStatusCode = 200;
SET OutputLocalEnvironment.HTTP.ReplyHeaders."Content-Type" = 'application/json';
SET OutputLocalEnvironment.HTTP.ReplyHeaders."X-Correlation-ID" = v_correlId;
```
