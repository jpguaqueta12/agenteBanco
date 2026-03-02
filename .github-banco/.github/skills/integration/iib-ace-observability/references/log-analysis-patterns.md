# IIB / ACE — Log Analysis Patterns

## Fuentes de Log en IIB/ACE

### 1. System Log (Broker Log)

```bash
# Ver log del broker (Linux/AIX)
cat /var/mqsi/components/<BrokerName>/log/mqsierr

# Formatear log de usuario (User Trace)
mqsiformatlog -i /var/mqsi/components/<BrokerName>/log/mqsierr > formatted.log

# Consultar descripción de código de error
mqsierr <código>
# Ejemplo:
mqsierr BIP2113
```

**Estructura de entrada en mqsierr:**
```
BIP2113W: ...
   Explanation: <descripción del error>
   User Response: <acción recomendada>
```

### 2. User Trace (Traza de Usuario)

```bash
# Activar User Trace para un flujo
mqsisettrace <BrokerName> -e <ExecutionGroupName> -f <FlowName> -l all -r -t

# Desactivar User Trace
mqsisettrace <BrokerName> -e <ExecutionGroupName> -f <FlowName> -l none

# Extraer y formatear la traza
mqsiformatlog -i <archivo_traza> > traza_formateada.txt
```

**Campos clave en la traza:**
```
Timestamp      | Marca temporal del evento
Thread         | ID del hilo de ejecución
FlowName       | Nombre del flujo (.msgflow)
NodeName       | Nombre del nodo en ejecución
NodeType       | Tipo del nodo (xmi:type)
Terminal       | Terminal por donde salió el mensaje
Message        | Descripción del evento o error
```

### 3. Activity Log (Toolkit)

Acceso: `IBM Integration Toolkit → Integration Node → Execution Group → Flow → Activity Log`

Campos relevantes:
- **Message ID**: identificador único del mensaje procesado
- **Correlation ID**: ID de correlación de negocio
- **State**: COMMITTED / ROLLEDBACK / IN_FLIGHT
- **Exception**: descripción del error si falló

### 4. Flow Exerciser (Toolkit)

Herramienta de prueba interactiva:
1. Abrir flujo en Toolkit
2. Click en `Start recording`
3. Inyectar mensaje de prueba (JSON, XML, MQ)
4. Visualizar recorrido por nodos con datos en cada terminal
5. Inspeccionar árbol de mensaje en cada punto

---

## Lectura de ExceptionList en ESQL

### Estructura de ExceptionList

```
InputExceptionList
  └── RecoverableException [1..N]
       ├── Number      → código de error BIP
       ├── Text        → "BIPxxxx"
       ├── Description → descripción del error
       ├── Severity    → 1=Info, 2=Warning, 3=Error
       ├── Insert [1..N]
       │    ├── Number → índice del insert
       │    └── Text   → valor del parámetro de error
       └── RecoverableException [anidado - causa raíz]
            └── ... (estructura recursiva)
```

### Extracción completa de ExceptionList

```esql
CREATE PROCEDURE ExtractExceptionInfo(IN exList REFERENCE, OUT errorCode INTEGER, OUT errorDesc CHARACTER)
BEGIN
  -- Navegar al primer error
  DECLARE ref REFERENCE TO exList.*[1];

  WHILE LASTMOVE(ref) DO
    -- Leer código y descripción
    IF FIELDTYPE(ref.Number) IS NOT NULL THEN
      SET errorCode = ref.Number;
    END IF;
    IF FIELDTYPE(ref.Description) IS NOT NULL THEN
      SET errorDesc = ref.Description;
    END IF;

    -- Verificar si hay excepción anidada (causa raíz)
    IF EXISTS(ref.RecoverableException[]) THEN
      DECLARE innerRef REFERENCE TO ref.RecoverableException;
      -- Leer causa raíz
      SET errorCode = innerRef.Number;
      SET errorDesc = innerRef.Description;
    END IF;

    MOVE ref NEXTSIBLING;
  END WHILE;
END;
```

### Propagación de error a auditoría

```esql
-- En nodo Catch/Failure: capturar y registrar en auditoría
CREATE COMPUTE MODULE FlowName_CatchNode_Compute
  CREATE FUNCTION Main() RETURNS BOOLEAN
  BEGIN
    -- Copiar contexto original
    DECLARE correlationId CHARACTER InputRoot.XMLNSC.Header.correlationId;

    -- Leer excepción
    DECLARE errorDesc CHARACTER;
    DECLARE errorCode INTEGER;
    MOVE errorDesc TO InputExceptionList.*[1].Description;
    MOVE errorCode TO InputExceptionList.*[1].Number;

    -- Construir mensaje de error estructurado
    SET OutputRoot.XMLNSC.Error.correlationId   = correlationId;
    SET OutputRoot.XMLNSC.Error.errorCode       = errorCode;
    SET OutputRoot.XMLNSC.Error.errorDescription = errorDesc;
    SET OutputRoot.XMLNSC.Error.timestamp       = CURRENT_TIMESTAMP;
    SET OutputRoot.XMLNSC.Error.flowName        = 'FlowName';
    SET OutputRoot.XMLNSC.Error.nodeName        = 'CatchNode';

    RETURN TRUE;
  END;
END MODULE;
```

---

## Patrones de Análisis Paralelo de Logs

Cuando se analizan múltiples flujos o múltiples períodos de log simultáneamente, aplicar el patrón de análisis paralelo:

```
┌──────────────────────────────────────────────────────┐
│              Análisis de Logs IIB/ACE                │
├──────────────────────────────────────────────────────┤
│                                                      │
│  [Log Período 1] → [Análisis] ─┐                    │
│  [Log Período 2] → [Análisis] ─┤→ [Consolidación]   │
│  [Log Período 3] → [Análisis] ─┘    → RCA Global    │
│                                                      │
│  [Flow A Trace] → [Análisis] ─┐                     │
│  [Flow B Trace] → [Análisis] ─┤→ [Correlación]      │
│  [Flow C Trace] → [Análisis] ─┘    → Dependencias   │
│                                                      │
└──────────────────────────────────────────────────────┘
```

**Estrategia de consolidación:**
1. Cada análisis individual produce: `{flowName, errorCode, timestamp, correlationId, nodo_fallo}`
2. Consolidación correlaciona por `correlationId` entre múltiples flujos
3. Resultado final: timeline de ejecución + punto exacto de fallo

---

## Códigos de Error Comunes en IIB/ACE

| Código BIP | Descripción | Causa Frecuente |
|------------|-------------|-----------------|
| BIP2113 | Nodo de error sin conexión | Terminal `failure` no conectada |
| BIP2230 | Error en ESQL | Excepción en módulo Compute |
| BIP2312 | Error de parseo XML | Mensaje de entrada malformado |
| BIP3132 | Error de conexión MQ | Queue Manager no disponible |
| BIP6253 | Error de timeout | TimeoutNotification disparado |
| BIP8012 | Error de autenticación SOAP | Credenciales o certificado inválido |

---
**Versión**: 1.0.0 | **Categoría**: integration | **Skill**: iib-ace-observability
