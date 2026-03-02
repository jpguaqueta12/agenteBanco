# ⚠️ HTTP Error Handling — Manejo de Errores HTTP en IIB/ACE

## Códigos HTTP Estándar en IIB/ACE

| Código | Categoría | Cuándo Usarlo |
|--------|-----------|---------------|
| 200 | Success | Procesamiento exitoso |
| 201 | Created | Recurso creado exitosamente |
| 204 | No Content | Éxito sin cuerpo de respuesta |
| 400 | Bad Request | Mensaje mal formado / validación fallida |
| 401 | Unauthorized | Falta autenticación |
| 403 | Forbidden | Autenticado pero sin permiso |
| 404 | Not Found | Recurso no encontrado |
| 409 | Conflict | Conflicto de estado / duplicado |
| 422 | Unprocessable | Error de negocio (mensaje válido, regla fallida) |
| 500 | Internal Error | Error técnico interno |
| 502 | Bad Gateway | Error en sistema backend |
| 503 | Service Unavailable | Servicio temporalmente no disponible |
| 504 | Gateway Timeout | Timeout esperando respuesta del backend |

---

## Patrón: Respuesta Exitosa (200)

```esql
-- Flujo normal: establecer 200 antes del HTTPReply
SET OutputLocalEnvironment.Destination.HTTP.ReplyStatusCode = 200;
SET OutputRoot.JSON.Data.estado = 'PROCESADO';
SET OutputRoot.JSON.Data.codigo = v_codigo;
SET OutputRoot.JSON.Data.mensaje = 'Solicitud procesada exitosamente';
```

---

## Patrón: Error de Validación (400)

```esql
-- En Compute de validación: si falta campo obligatorio
IF NOT EXISTS(InputRoot.JSON.Data.codigo[]) THEN
  SET OutputLocalEnvironment.Destination.HTTP.ReplyStatusCode = 400;
  SET OutputRoot.JSON.Data.error.codigo = 'VAL-001';
  SET OutputRoot.JSON.Data.error.mensaje = 'Campo obligatorio ausente: codigo';
  SET OutputRoot.JSON.Data.error.timestamp = CAST(CURRENT_TIMESTAMP AS CHARACTER FORMAT 'IU');
  RETURN FALSE;  -- terminar procesamiento
END IF;
```

---

## Patrón: Error de Negocio (422)

```esql
-- Error funcional: regla de negocio no cumplida
SET OutputLocalEnvironment.Destination.HTTP.ReplyStatusCode = 422;
SET OutputRoot.JSON.Data.error.codigo = 'NEG-005';
SET OutputRoot.JSON.Data.error.mensaje = 'Monto excede límite permitido';
SET OutputRoot.JSON.Data.error.detalle = 'El monto máximo es 10000000';
```

---

## Patrón: Error Técnico (500) vía THROW

```esql
-- Lanzar excepción técnica (capturada por nodo Catch/Failure)
THROW USER EXCEPTION
  CATALOG 'IIB_APP'
  MESSAGE 5000
  VALUES ('Error técnico al procesar solicitud: ' || v_errorMsg);
```

```esql
-- En nodo Catch del flujo → establecer 500
-- Módulo ESQL del nodo Compute del Catch:
DECLARE v_errorMsg CHARACTER;
SET v_errorMsg = CAST(FIELDVALUE(InputExceptionList.*[1]) AS CHARACTER);

SET OutputLocalEnvironment.Destination.HTTP.ReplyStatusCode = 500;
SET OutputRoot.JSON.Data.error.codigo = 'TEC-001';
SET OutputRoot.JSON.Data.error.mensaje = 'Error interno del servidor';
SET OutputRoot.JSON.Data.error.correlationId = Environment.Variables.correlationId;
SET OutputRoot.JSON.Data.error.timestamp = CAST(CURRENT_TIMESTAMP AS CHARACTER FORMAT 'IU');
```

---

## Patrón: TryCatch con respuesta HTTP controlada

```
Flujo con TryCatch:

HTTPInput (POST /api/payment)
    ↓ out
TryCatch
    ├── [try] Compute_Validar
    │            ↓ out
    │         HTTPRequest_Backend
    │            ↓ out
    │         Compute_BuildResponse (status=200)
    │            ↓
    │         HTTPReply
    │
    └── [catch] Compute_HandleError (status=500/502/504)
                    ↓
                 HTTPReply
```

```esql
-- En Compute_HandleError (módulo del nodo Catch del TryCatch):
DECLARE v_exceptionType CHARACTER;
SET v_exceptionType = CAST(FIELDVALUE(InputExceptionList.*[1].*[1]) AS CHARACTER);

-- Clasificar tipo de error para código HTTP apropiado
IF v_exceptionType = 'TIMEOUT' THEN
  SET OutputLocalEnvironment.Destination.HTTP.ReplyStatusCode = 504;
  SET OutputRoot.JSON.Data.error.codigo = 'TEC-TIMEOUT';
ELSEIF v_exceptionType = 'CONNECTION_REFUSED' THEN
  SET OutputLocalEnvironment.Destination.HTTP.ReplyStatusCode = 502;
  SET OutputRoot.JSON.Data.error.codigo = 'TEC-BACKEND';
ELSE
  SET OutputLocalEnvironment.Destination.HTTP.ReplyStatusCode = 500;
  SET OutputRoot.JSON.Data.error.codigo = 'TEC-INTERNAL';
END IF;

SET OutputRoot.JSON.Data.error.correlationId = Environment.Variables.correlationId;
SET OutputRoot.JSON.Data.error.timestamp = CAST(CURRENT_TIMESTAMP AS CHARACTER FORMAT 'IU');
```

---

## Patrón: Respuesta de Error Estructurada (JSON)

```json
// Estructura estándar de respuesta de error
{
  "error": {
    "codigo": "VAL-001",
    "mensaje": "Campo obligatorio ausente: codigo",
    "detalle": "El campo 'codigo' es requerido en el body de la solicitud",
    "correlationId": "550e8400-e29b-41d4-a716-446655440000",
    "timestamp": "2024-01-15T10:30:01.123Z"
  }
}
```

---

## Patrón: Routing de Error con HTTPRequest fallido

```esql
-- Leer estado HTTP de la respuesta del backend (HTTPRequest)
DECLARE v_backendStatus INTEGER;
SET v_backendStatus = InputLocalEnvironment.HTTP.Response.StatusCode;

IF v_backendStatus >= 400 THEN
  -- Propagar error del backend hacia el cliente
  IF v_backendStatus >= 500 THEN
    SET OutputLocalEnvironment.Destination.HTTP.ReplyStatusCode = 502;
    SET OutputRoot.JSON.Data.error.codigo = 'BACKEND-ERROR';
  ELSE
    -- Re-emitir código 4xx del backend
    SET OutputLocalEnvironment.Destination.HTTP.ReplyStatusCode = v_backendStatus;
  END IF;
  SET OutputRoot.JSON.Data.error.backendStatus = v_backendStatus;
  RETURN FALSE;
END IF;
```

---

## Documentación de Errores HTTP (Sección 3 de la documentación)

```markdown
#### Manejo de Errores HTTP — [NombreFlujo]

| Escenario | Código HTTP | Nodo Responsable | Módulo ESQL |
|-----------|-------------|-----------------|-------------|
| Éxito | 200 | Compute_BuildResponse | BuildResponse_Compute |
| Campo obligatorio ausente | 400 | Compute_Validar | Validar_Compute |
| Error de negocio | 422 | Compute_Validar | Validar_Compute |
| Timeout backend | 504 | Compute_ErrorHandler | ErrorHandler_Compute |
| Error backend | 502 | Compute_ErrorHandler | ErrorHandler_Compute |
| Error técnico interno | 500 | Catch → Compute_Error | Error_Compute |
```
