# IIB / ACE — Root Cause Analysis (RCA) Patterns

## Metodología de RCA para Flujos IIB/ACE

### Proceso Estándar de Investigación

```
PASO 1 — IDENTIFICAR EL INCIDENTE
  ├── ¿Qué flujo falló? (nombre del .msgflow)
  ├── ¿Qué mensaje falló? (correlationId / messageId)
  ├── ¿Cuándo ocurrió? (timestamp del log)
  └── ¿Cuál es el síntoma visible? (mensaje de error, cola bloqueada, timeout)

PASO 2 — RECOLECTAR EVIDENCIA
  ├── Extraer entrada del log mqsierr o User Trace
  ├── Obtener ExceptionList si fue capturada por Catch/Failure
  ├── Revisar Activity Log en Toolkit (si disponible)
  └── Verificar estado de colas MQ relacionadas (mqsc: DISPLAY QSTATUS)

PASO 3 — LOCALIZAR PUNTO DE FALLO
  ├── Identificar el nodo donde ocurrió la excepción (xmi:type + nombre)
  ├── Verificar si el nodo tiene terminal `failure` / `catch` configurada
  ├── Si es nodo Compute → revisar módulo ESQL asociado
  └── Si es nodo MQ → verificar disponibilidad de cola y QueueManager

PASO 4 — DETERMINAR CAUSA RAÍZ
  ├── Leer ExceptionList recursivamente hasta llegar a la causa primaria
  ├── Cruzar BIP code con mqsierr para obtener descripción completa
  ├── Identificar si el error es:
  │    ├── Error de datos (mensaje malformado, campo faltante)
  │    ├── Error de infraestructura (MQ caído, endpoint SOAP no disponible)
  │    ├── Error de lógica ESQL (excepción en transformación)
  │    └── Error de configuración (propiedad incorrecta en nodo)
  └── Documentar causa con evidencia literal

PASO 5 — ACCIÓN CORRECTIVA
  ├── Proponer corrección específica y trazable al artefacto
  ├── Identificar si el flujo tiene mecanismo de reintento
  ├── Verificar si el mensaje debe re-procesarse (backout queue)
  └── Documentar cambio requerido: nodo + propiedad + valor
```

---

## Patrones de Fallo Más Frecuentes

### Patrón 1: Error en Módulo ESQL

**Síntoma:**
```
BIP2230E: Error occurred during ESQL processing.
  Module: FlowName_ComputeNode_Compute
  Function: Main
```

**Investigación:**
```esql
-- Verificar en el módulo ESQL:
-- 1. ¿Existe el campo que se intenta leer?
SET v_campo = InputRoot.XMLNSC.Request.body.campo;  -- ← campo puede no existir

-- Corrección: agregar validación previa
IF EXISTS(InputRoot.XMLNSC.Request.body.campo[]) THEN
  SET v_campo = InputRoot.XMLNSC.Request.body.campo;
ELSE
  THROW USER EXCEPTION VALUES ('VALIDACION', 'Campo requerido ausente: body.campo');
END IF;
```

**Causa raíz típica:** Mensaje de entrada no cumple estructura esperada / campo opcional tratado como obligatorio.

---

### Patrón 2: Fallo de Conexión MQ

**Síntoma:**
```
BIP3132E: Unable to connect to queue manager '<QM_NAME>'.
  Queue: <QUEUE_NAME>
```

**Investigación:**
```bash
# Verificar estado del Queue Manager
dspmq -m <QM_NAME>

# Verificar estado de la cola
echo "DISPLAY QSTATUS(<QUEUE_NAME>)" | runmqsc <QM_NAME>

# Verificar conectividad de red al QM
ping <host_QM>
telnet <host_QM> 1414
```

**Causa raíz típica:** Queue Manager detenido / red no disponible / nombre de cola o QM incorrecto en configuración del nodo.

---

### Patrón 3: Timeout en Flujo Síncrono

**Síntoma:**
```
BIP6253E: The timeout period has expired.
  TimeoutIdentifier: <id>
```

**Investigación:**
```
1. Localizar nodo TimeoutControl en el flujo
2. Verificar propiedad timeoutInterval (valor en segundos)
3. Determinar si el servicio externo respondió fuera del intervalo
4. Revisar si hay nodo TimeoutNotification configurado para manejar el evento
5. Verificar si el mensaje original fue guardado en cola de correlación
```

**Causa raíz típica:** Servicio SOAP/REST externo lento o caído / intervalo de timeout demasiado bajo para la carga actual.

---

### Patrón 4: Error de Parseo de Mensaje

**Síntoma:**
```
BIP2312E: An error occurred while parsing the message.
  Domain: XMLNSC
  Reason: Unexpected character at position N
```

**Investigación:**
```
1. Extraer el mensaje raw de la cola (con MQGET o Activity Log)
2. Verificar que el mensaje es XML/JSON válido
3. Verificar encoding (CCSID configurado en nodo de entrada)
4. Verificar que el messageDomain en el nodo coincide con el formato real
```

**Causa raíz típica:** Mensaje malformado en origen / CCSID incorrecto / messageDomain configurado como XMLNSC cuando el mensaje es JSON.

---

### Patrón 5: Terminal `failure` No Conectada

**Síntoma:**
```
BIP2113W: Unable to route to node.
  No connection from failure terminal of node '<NodeName>'
```

**Investigación:**
```xml
<!-- Verificar en el .msgflow si el nodo tiene conexión desde failure -->
<connections sourceNode="<NodeId>"
             targetNode="<ErrorHandlerNodeId>"
             sourceTerminalName="failure"
             targetTerminalName="InTerminal.in" />
<!-- Si esta línea no existe → el nodo no tiene manejo de error configurado -->
```

**Causa raíz típica:** Terminal `failure` del nodo no conectada a ningún handler de error.

---

## Plantilla de Reporte RCA

```markdown
## RCA — [Nombre del Flujo] — [Fecha]

### Resumen
- **Flujo**: FlowName.msgflow
- **Nodo de fallo**: NombreNodo (ComIbmComputeNode)
- **Código de error**: BIP2230
- **Timestamp**: YYYY-MM-DD HH:mm:ss
- **Correlation ID**: [valor del log]

### Evidencia
```
[Texto literal del log o ExceptionList]
```

### Análisis
1. El mensaje llegó al nodo `NombreNodo` en el flujo `FlowName`
2. El módulo ESQL `FlowName_NombreNodo_Compute` intentó acceder a `InputRoot.XMLNSC.Request.body.campo`
3. El campo no existía en el mensaje de entrada → excepción no controlada

### Causa Raíz
Campo `body.campo` ausente en el mensaje de entrada. El módulo ESQL no valida su existencia antes de leerlo.

### Acción Correctiva
- **Artefacto**: `esql/FlowName_NombreNodo_Compute.esql`
- **Cambio**: Agregar validación `IF EXISTS(...)` antes de leer `body.campo`
- **Responsable**: [equipo de integración]
- **Prioridad**: Alta / Media / Baja

### Estado
- [ ] Análisis completado
- [ ] Corrección implementada
- [ ] Prueba de regresión ejecutada
- [ ] Desplegado en ambiente de producción
```

---
**Versión**: 1.0.0 | **Categoría**: integration | **Skill**: iib-ace-observability
