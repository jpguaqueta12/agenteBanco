# 📦 JSON Patterns — Parseo y Transformación JSON en IIB/ACE

## Árbol de Mensaje JSON en IIB/ACE

IIB/ACE representa los mensajes JSON en el árbol lógico de la siguiente forma:

```
InputRoot
  └── JSON
        └── Data           ← raíz del contenido JSON
              ├── campo1   ← campo simple
              ├── campo2
              ├── objeto    ← objeto anidado
              │     ├── campo_a
              │     └── campo_b
              └── lista    ← array JSON
                    ├── Item[1]
                    ├── Item[2]
                    └── Item[3]
```

**Regla fundamental**: Siempre acceder via `InputRoot.JSON.Data.[campo]`. El nodo `Data` es la raíz del contenido JSON.

---

## Configuración del Nodo de Entrada para JSON

```xml
<!-- En HTTPInput o MQInput para mensajes JSON -->
<nodes xmi:type="ComIbmWSInputNode:HTTPInput"
       messageDomain="JSON"
       ... />
```

Para MQ con mensajes JSON:
```xml
<nodes xmi:type="ComIbmMQInputNode:MQInput"
       messageDomain="JSON"
       queueName="JSON_IN_Q" ... />
```

---

## Lectura de Campos JSON en ESQL

### Campo Simple

```esql
-- JSON: {"codigo": "TRX-001", "monto": 1500.00}
DECLARE v_codigo CHARACTER;
DECLARE v_monto DECIMAL;

SET v_codigo = InputRoot.JSON.Data.codigo;
SET v_monto  = CAST(InputRoot.JSON.Data.monto AS DECIMAL);
```

### Campo Anidado

```esql
-- JSON: {"direccion": {"ciudad": "Bogotá", "pais": "CO"}}
DECLARE v_ciudad CHARACTER;
DECLARE v_pais   CHARACTER;

SET v_ciudad = InputRoot.JSON.Data.direccion.ciudad;
SET v_pais   = InputRoot.JSON.Data.direccion.pais;
```

### Campo Nulo o Ausente

```esql
-- Verificar existencia antes de leer
IF EXISTS(InputRoot.JSON.Data.campoOpcional[]) THEN
  SET v_opcional = InputRoot.JSON.Data.campoOpcional;
ELSE
  SET v_opcional = 'VALOR_DEFAULT';
END IF;

-- O con IS NULL
IF InputRoot.JSON.Data.campoOpcional IS NULL THEN
  SET v_opcional = 'VALOR_DEFAULT';
END IF;
```

---

## Arrays JSON en ESQL

### Lectura con FOR EACH

```esql
-- JSON: {"items": [{"id":"I1","valor":100}, {"id":"I2","valor":200}]}

DECLARE v_totalItems INTEGER;
SET v_totalItems = CARDINALITY(InputRoot.JSON.Data.items.Item[]);

FOR item AS InputRoot.JSON.Data.items.Item[] DO
  DECLARE v_id    CHARACTER;
  DECLARE v_valor DECIMAL;
  SET v_id    = item.id;
  SET v_valor = CAST(item.valor AS DECIMAL);
  -- procesar cada elemento
END FOR;
```

### Acceso por Índice

```esql
-- Acceso al primer elemento del array
DECLARE v_primerItem CHARACTER;
SET v_primerItem = InputRoot.JSON.Data.items.Item[1].id;

-- Acceso al último elemento
DECLARE v_ultimoItem CHARACTER;
SET v_ultimoItem = InputRoot.JSON.Data.items.Item[LAST].id;
```

### Construir Array en Respuesta

```esql
-- Construir array en OutputRoot.JSON.Data
DECLARE i INTEGER;
SET i = 1;

FOR item AS InputRoot.JSON.Data.items.Item[] DO
  SET OutputRoot.JSON.Data.resultados.Item[i].codigo = item.id;
  SET OutputRoot.JSON.Data.resultados.Item[i].estado = 'PROCESADO';
  SET i = i + 1;
END FOR;
```

---

## Escritura de Respuesta JSON

### Respuesta Simple

```esql
-- Limpiar OutputRoot y configurar para JSON
SET OutputRoot = InputRoot;  -- copia headers si es necesario
DELETE FIELD OutputRoot.JSON;

SET OutputRoot.JSON.Data.estado = 'PROCESADO';
SET OutputRoot.JSON.Data.codigo = v_codigo;
SET OutputRoot.JSON.Data.timestamp = CAST(CURRENT_TIMESTAMP AS CHARACTER FORMAT 'IU');
SET OutputRoot.JSON.Data.correlationId = Environment.Variables.correlationId;
```

### Respuesta con Objeto Anidado

```esql
SET OutputRoot.JSON.Data.resultado.codigo    = v_codigo;
SET OutputRoot.JSON.Data.resultado.estado    = 'APROBADO';
SET OutputRoot.JSON.Data.resultado.monto     = v_monto;
SET OutputRoot.JSON.Data.metadata.procesadoEn = CAST(CURRENT_TIMESTAMP AS CHARACTER FORMAT 'IU');
SET OutputRoot.JSON.Data.metadata.servidor   = Environment.Variables.SERVER_NAME;
```

---

## Conversión JSON → XML (XMLNSC)

```esql
-- Cuando el backend espera XML pero la entrada es JSON
-- Crear árbol XMLNSC desde datos JSON

DECLARE v_codigo CHARACTER;
SET v_codigo = InputRoot.JSON.Data.codigo;

-- Construir árbol XML de salida
CREATE LASTCHILD OF OutputRoot DOMAIN('XMLNSC');
SET OutputRoot.XMLNSC.Request.codigo   = v_codigo;
SET OutputRoot.XMLNSC.Request.estado   = 'PENDIENTE';
SET OutputRoot.XMLNSC.Request.ts       = CAST(CURRENT_TIMESTAMP AS CHARACTER FORMAT 'IU');
```

---

## Conversión XML → JSON (XMLNSC → JSON)

```esql
-- Cuando la entrada es XML y la respuesta debe ser JSON

-- Leer desde XML
DECLARE v_codigoResp CHARACTER;
SET v_codigoResp = InputRoot.XMLNSC.Response.codigo;

-- Escribir en JSON
DELETE FIELD OutputRoot.XMLNSC;
CREATE LASTCHILD OF OutputRoot DOMAIN('JSON');
SET OutputRoot.JSON.Data.codigo  = v_codigoResp;
SET OutputRoot.JSON.Data.estado  = InputRoot.XMLNSC.Response.estado;
```

---

## Validación de Estructura JSON

```esql
-- Validar campos obligatorios
DECLARE v_errores CHARACTER DEFAULT '';

IF NOT EXISTS(InputRoot.JSON.Data.codigo[]) OR InputRoot.JSON.Data.codigo IS NULL THEN
  SET v_errores = v_errores || 'codigo:requerido;';
END IF;

IF NOT EXISTS(InputRoot.JSON.Data.monto[]) OR InputRoot.JSON.Data.monto IS NULL THEN
  SET v_errores = v_errores || 'monto:requerido;';
END IF;

IF CAST(InputRoot.JSON.Data.monto AS DECIMAL) <= 0 THEN
  SET v_errores = v_errores || 'monto:debe-ser-positivo;';
END IF;

IF v_errores <> '' THEN
  THROW USER EXCEPTION
    MESSAGE 4000
    VALUES ('Validación fallida: ' || v_errores);
END IF;
```

---

## Tipos de Datos JSON → ESQL

| Tipo JSON | Tipo ESQL | Ejemplo de Conversión |
|-----------|-----------|----------------------|
| `string` | `CHARACTER` | `SET v_s = InputRoot.JSON.Data.campo;` |
| `number (int)` | `INTEGER` | `SET v_i = CAST(InputRoot.JSON.Data.num AS INTEGER);` |
| `number (decimal)` | `DECIMAL` | `SET v_d = CAST(InputRoot.JSON.Data.num AS DECIMAL);` |
| `boolean` | `BOOLEAN` | `SET v_b = CAST(InputRoot.JSON.Data.flag AS BOOLEAN);` |
| `null` | `NULL` | Verificar con `IS NULL` o `EXISTS()` |
| `array` | `REFERENCE[]` | Usar `Item[]` y `FOR EACH` |

---

## Diagrama de Flujo JSON Típico

```
HTTPInput (messageDomain=JSON)
    ↓
Compute_ValidarJSON
    ├── Verifica campos obligatorios
    ├── Valida tipos de dato
    └── Lanza THROW si inválido
    ↓
Compute_Transformar
    ├── Lee InputRoot.JSON.Data.*
    ├── Transforma a XML (si backend SOAP)
    └── Escribe OutputRoot.XMLNSC.* o JSON.Data.*
    ↓
HTTPRequest_Backend (o SOAPRequest, MQOutput)
    ↓
Compute_BuildResponse
    ├── Lee respuesta del backend
    └── Construye OutputRoot.JSON.Data.*
    ↓
HTTPReply (status 200)
```
