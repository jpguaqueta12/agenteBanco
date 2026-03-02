# ⚙️ ESQL Control Flow — Estructuras de Control

## IF / ELSEIF / ELSE

```sql
IF InputRoot.XMLNSC.Request.header.codigoRespuesta = '00' THEN
  SET OutputRoot.XMLNSC.Response.estado = 'EXITOSO';
ELSEIF InputRoot.XMLNSC.Request.header.codigoRespuesta = '01' THEN
  SET OutputRoot.XMLNSC.Response.estado = 'ADVERTENCIA';
ELSE
  SET OutputRoot.XMLNSC.Response.estado = 'ERROR';
END IF;
```

## CASE

```sql
CASE InputRoot.XMLNSC.Request.tipoOperacion
  WHEN 'CONSULTA' THEN
    CALL procesarConsulta();
  WHEN 'ACTUALIZACION' THEN
    CALL procesarActualizacion();
  ELSE
    THROW USER EXCEPTION VALUES ('TIPO_NO_SOPORTADO', 'Tipo de operación no reconocido');
END CASE;
```

## NULL Handling

```sql
-- Verificar NULL
IF InputRoot.XMLNSC.Request.campo IS NULL THEN
  SET OutputRoot.XMLNSC.Request.campo = 'VALOR_DEFAULT';
END IF;

-- COALESCE equivalente
DECLARE valor CHARACTER;
SET valor = COALESCE(InputRoot.XMLNSC.Request.campo, 'DEFAULT');
```

## THROW — Excepción de Usuario

```sql
-- Sintaxis básica
THROW USER EXCEPTION VALUES ('ERROR_CODE', 'Mensaje descriptivo del error', additionalData);

-- Patrón común con código de error
DECLARE errorCode CHARACTER;
SET errorCode = InputRoot.XMLNSC.Response.codigoError;
IF errorCode <> '00' THEN
  THROW USER EXCEPTION VALUES ('SVC_ERROR', 'Error en servicio externo', errorCode);
END IF;
```

## SIGNAL — Señal de Excepción

```sql
-- SIGNAL lanza excepción sin detener el flujo padre (en TryCatch)
SIGNAL SQLSTATE '99999' SET MESSAGE_TEXT = 'Mensaje de señal';

-- Con valores adicionales
SIGNAL USER EXCEPTION VALUES ('SIGNAL_CODE', 'descripción');
```

## PROPAGATE — Propagación Explícita

```sql
-- Propagar al terminal 'out' (normal)
PROPAGATE TO TERMINAL 'out';

-- Propagar al terminal 'alternate'
PROPAGATE TO TERMINAL 'alternate';

-- Propagar a múltiples terminales
PROPAGATE TO TERMINAL 'out';
PROPAGATE TO TERMINAL 'alternate';

-- Propagar con nuevo mensaje
PROPAGATE MESSAGE INTO OutputRoot ENVIRONMENT INTO OutputLocalEnvironment TO TERMINAL 'out';
```

## RETURN TRUE / FALSE

```sql
CREATE FUNCTION Main() RETURNS BOOLEAN
BEGIN
  -- RETURN TRUE: continúa la propagación normal
  -- RETURN FALSE: no propaga (descarta el mensaje)

  IF condicionError THEN
    RETURN FALSE;  -- Mensaje descartado
  END IF;

  -- Procesamiento normal...
  RETURN TRUE;  -- Mensaje propagado al terminal 'out'
END;
```

## Procedimientos Internos

```sql
CREATE PROCEDURE procesarRespuesta(IN inputRef REFERENCE, OUT outputRef REFERENCE)
BEGIN
  SET outputRef.campo = inputRef.campo;
  SET outputRef.timestamp = CURRENT_TIMESTAMP;
END;

-- Llamada al procedimiento
CALL procesarRespuesta(InputRoot.XMLNSC.Request, OutputRoot.XMLNSC.Response);
```

## WHILE / LOOP (iteración)

```sql
-- Iteración sobre elementos repetitivos
DECLARE i INTEGER 1;
DECLARE contador INTEGER CARDINALITY(InputRoot.XMLNSC.Request.items[]);
WHILE i <= contador DO
  SET OutputRoot.XMLNSC.Response.items[i].campo =
      InputRoot.XMLNSC.Request.items[i].campo;
  SET i = i + 1;
END WHILE;
```
