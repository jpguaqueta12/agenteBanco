# IIB / ACE — Fan Out / Fan In Patterns

## Nodo Fan Out

### Propiedades Clave

| Propiedad | Valores | Descripción |
|-----------|---------|-------------|
| `mode` | `sequential` \| `parallel` | Ejecución secuencial o concurrente de branches |
| `distributionMode` | `message` \| `copy` | Distribuye el mismo mensaje o copia independiente |
| `failureMode` | `failOnAny` \| `failOnAll` \| `ignoreFailure` | Comportamiento ante fallo en un branch |
| `countTerminals` | N | Número de terminales de salida (branches) |

### Modos de Distribución

```
distributionMode="message"  → El mensaje original se pasa a cada branch
                              Los branches comparten la misma instancia de mensaje
                              Modificaciones en un branch afectan a los demás

distributionMode="copy"     → Se crea una copia independiente para cada branch
                              Cada branch trabaja sobre su propia copia
                              Recomendado para procesamiento verdaderamente paralelo
```

### Ejemplo de Configuración en msgflow

```xml
<composition>
  <!-- Nodo de entrada -->
  <nodes xmi:type="ComIbmSOAPInputNode"
         xmi:id="input_001"
         wsdlUrl="service.wsdl" />

  <!-- Fan Out: distribuye a 3 servicios en paralelo -->
  <nodes xmi:type="ComIbmFanOutNode"
         xmi:id="fanout_001"
         mode="parallel"
         distributionMode="copy"
         failureMode="failOnAny"
         countTerminals="3" />

  <!-- Servicios concurrentes (SOAPRequest o HTTPRequest) -->
  <nodes xmi:type="ComIbmSOAPRequestNode"
         xmi:id="service_a_001"
         wsdlUrl="serviceA.wsdl" />
  <nodes xmi:type="ComIbmSOAPRequestNode"
         xmi:id="service_b_001"
         wsdlUrl="serviceB.wsdl" />
  <nodes xmi:type="ComIbmSOAPRequestNode"
         xmi:id="service_c_001"
         wsdlUrl="serviceC.wsdl" />

  <!-- Fan In: espera 3 respuestas con timeout de 30s -->
  <nodes xmi:type="ComIbmFanInNode"
         xmi:id="fanin_001"
         mode="message"
         countSource="constant"
         countConstant="3"
         timeoutInterval="30" />

  <!-- Compute: consolida las 3 respuestas -->
  <nodes xmi:type="ComIbmComputeNode"
         xmi:id="consolidate_001"
         computeExpression="esql/Flow_Consolidate_Compute" />

  <!-- Conexiones Fan Out → Servicios -->
  <connections sourceNode="fanout_001" targetNode="service_a_001"
               sourceTerminalName="OutTerminal.out1" targetTerminalName="InTerminal.in" />
  <connections sourceNode="fanout_001" targetNode="service_b_001"
               sourceTerminalName="OutTerminal.out2" targetTerminalName="InTerminal.in" />
  <connections sourceNode="fanout_001" targetNode="service_c_001"
               sourceTerminalName="OutTerminal.out3" targetTerminalName="InTerminal.in" />

  <!-- Conexiones Servicios → Fan In -->
  <connections sourceNode="service_a_001" targetNode="fanin_001"
               sourceTerminalName="OutTerminal.reply" targetTerminalName="InTerminal.in" />
  <connections sourceNode="service_b_001" targetNode="fanin_001"
               sourceTerminalName="OutTerminal.reply" targetTerminalName="InTerminal.in" />
  <connections sourceNode="service_c_001" targetNode="fanin_001"
               sourceTerminalName="OutTerminal.reply" targetTerminalName="InTerminal.in" />

  <!-- Conexión Fan In → Consolidación -->
  <connections sourceNode="fanin_001" targetNode="consolidate_001"
               sourceTerminalName="OutTerminal.out" targetTerminalName="InTerminal.in" />
</composition>
```

---

## Nodo Fan In

### Propiedades Clave

| Propiedad | Valores | Descripción |
|-----------|---------|-------------|
| `mode` | `message` | Modo de operación del Fan In |
| `countSource` | `constant` \| `xpath` | Fuente del contador de mensajes esperados |
| `countConstant` | N | Número fijo de mensajes a esperar (si `countSource=constant`) |
| `countXPath` | expresión XPath | XPath para obtener el contador dinámicamente |
| `timeoutInterval` | segundos | Tiempo máximo de espera antes de timeout |

### Comportamiento de Fan In

```
Caso 1 — Todos los branches completan exitosamente:
  Fan In recibe N mensajes → consolida → propaga por OutTerminal.out

Caso 2 — Timeout antes de recibir N mensajes:
  Fan In agota el timeoutInterval → propaga por OutTerminal.timeout
  Los mensajes parciales que llegaron están disponibles en InputRoot

Caso 3 — Fan Out configurado con failOnAny y un branch falla:
  El Fan In nunca recibirá N mensajes → timeout → terminal timeout
```

---

## Consolidación de Respuestas en ESQL

### Iterar sobre múltiples mensajes recibidos

```esql
CREATE COMPUTE MODULE Flow_Consolidate_Compute
  CREATE FUNCTION Main() RETURNS BOOLEAN
  BEGIN
    -- En el Fan In, cada mensaje recibido se agrega como elemento en InputRoot
    -- Iterar sobre los mensajes consolidados
    DECLARE idx INTEGER 1;
    DECLARE responseRef REFERENCE TO InputRoot.*[1];

    -- Inicializar estructura de respuesta
    SET OutputRoot.XMLNSC.Response.consolidatedResults = '';

    WHILE LASTMOVE(responseRef) DO
      -- Acceder a la respuesta de cada branch
      DECLARE branchResponse CHARACTER;
      SET branchResponse = responseRef.XMLNSC.ServiceResponse.result;

      -- Agregar a la respuesta consolidada
      SET OutputRoot.XMLNSC.Response.results.item[idx].value = branchResponse;
      SET OutputRoot.XMLNSC.Response.results.item[idx].source = 'Branch_' || CAST(idx AS CHARACTER);

      SET idx = idx + 1;
      MOVE responseRef NEXTSIBLING;
    END WHILE;

    -- Metadata de consolidación
    SET OutputRoot.XMLNSC.Response.totalBranches = idx - 1;
    SET OutputRoot.XMLNSC.Response.timestamp = CURRENT_TIMESTAMP;

    RETURN TRUE;
  END;
END MODULE;
```

---
**Versión**: 1.0.0 | **Categoría**: integration | **Skill**: iib-ace-parallel-processing
