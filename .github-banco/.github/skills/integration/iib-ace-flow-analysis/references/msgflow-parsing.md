# 📂 Msgflow Parsing — Guía Completa

## Estructura XML del `.msgflow`

Un archivo `.msgflow` es XML con namespaces específicos de IIB/ACE:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<ecore:EPackage xmi:version="2.0"
  xmlns:xmi="http://www.omg.org/XMI"
  xmlns:ecore="http://www.eclipse.org/emf/2002/Ecore"
  xmlns:ComIbmSOAPInputNode="..."
  ...>

  <composition xmi:type="ecore:EObject">

    <!-- NODOS -->
    <nodes xmi:type="ComIbmSOAPInputNode:SOAPInput"
           xmi:id="SOAPInput_1"
           position="20.0,100.0"
           wsdlUrl="myservice.wsdl"
           portType="MyServicePortType"
           binding="MyServiceSOAP11Binding"
           operation="processRequest"
           targetNamespace="http://example.com/service"
           endpointUrl="http://host:7800/service"
           useHTTPS="false"
           maxClientWaitTime="0"
           allowQueryWSDL="false"
           transactional="false" />

    <!-- NODO COMPUTE -->
    <nodes xmi:type="ComIbmComputeNode:Compute"
           xmi:id="Compute_1"
           position="200.0,100.0"
           computeExpression="esql/MyFlow_TransformRequest_Compute" />

    <!-- CONEXIONES -->
    <connections xmi:type="ecore:EObject"
                 xmi:id="conn_1"
                 sourceNode="SOAPInput_1"
                 targetNode="Compute_1"
                 sourceTerminalName="OutTerminal.out"
                 targetTerminalName="InTerminal.in" />

    <!-- CONEXIÓN DE ERROR -->
    <connections xmi:type="ecore:EObject"
                 xmi:id="conn_err"
                 sourceNode="SOAPInput_1"
                 targetNode="ErrorHandler_1"
                 sourceTerminalName="OutTerminal.catch"
                 targetTerminalName="InTerminal.in" />

  </composition>
</ecore:EPackage>
```

## Extracción de Propiedades por Nodo

### Algoritmo de Extracción

1. Leer el XML completo del `.msgflow`
2. Iterar todos los elementos `<nodes>`
3. Por cada nodo: capturar `xmi:type`, `xmi:id` y TODOS los atributos
4. Iterar todos los elementos `<connections>`
5. Por cada conexión: capturar `sourceNode`, `targetNode`, `sourceTerminalName`, `targetTerminalName`
6. Resolver nombres de nodos por `xmi:id`

### Terminales Estándar

| Terminal | Significado |
|----------|-------------|
| `OutTerminal.out` | Flujo normal / éxito |
| `OutTerminal.failure` | Fallo no recuperable |
| `OutTerminal.catch` | Excepción capturada |
| `OutTerminal.alternate` | Flujo alternativo |
| `OutTerminal.timeout` | Timeout alcanzado |
| `InTerminal.in` | Entrada del nodo |

## Construcción del Diagrama Lógico

Usar las conexiones para determinar orden de ejecución:

```python
# Pseudocódigo
connections_map = {}
for conn in connections:
    source = resolve_node_name(conn.sourceNode)
    target = resolve_node_name(conn.targetNode)
    terminal = conn.sourceTerminalName
    connections_map[source][terminal] = target

# Construir diagrama textual
diagram = build_text_diagram(start_node, connections_map)
```

Resultado esperado:
```
SOAPInput (MyOperation)
   ↓ [out]
Compute (TransformRequest)
   ↓ [out]
MQOutput (REQUEST_QUEUE)

SOAPInput → [catch] → ErrorHandler
```
