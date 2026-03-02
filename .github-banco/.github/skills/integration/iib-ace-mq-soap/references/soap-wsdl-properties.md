# 🌐 SOAP & WSDL Properties — Propiedades Completas

## SOAPInput Node

| Propiedad XML | Descripción |
|---------------|-------------|
| `wsdlUrl` | Path relativo o URL del archivo WSDL |
| `portType` | PortType del WSDL expuesto |
| `binding` | Binding seleccionado (SOAP11/SOAP12) |
| `operation` | Operación expuesta |
| `targetNamespace` | Namespace del servicio |
| `endpointUrl` | URL base del endpoint HTTP |
| `useHTTPS` | `true` = HTTPS, `false` = HTTP |
| `maxClientWaitTime` | Tiempo máximo espera cliente (ms, 0 = sin límite) |
| `allowQueryWSDL` | Permite `?wsdl` en la URL |
| `transactional` | Habilita modo transaccional |
| `messageDomain` | Dominio del mensaje entrante |
| `messageSet` | Set de mensajes (si aplica) |
| `securityProfile` | Perfil de seguridad WS-Security |

## SOAPReply Node

| Propiedad XML | Descripción |
|---------------|-------------|
| `messageDomain` | Dominio del mensaje de respuesta |
| `transactional` | Modo transaccional |

## SOAPRequest Node (cliente SOAP saliente)

| Propiedad XML | Descripción |
|---------------|-------------|
| `wsdlUrl` | WSDL del servicio externo invocado |
| `portType` | PortType del servicio externo |
| `binding` | Binding utilizado |
| `operation` | Operación invocada |
| `targetNamespace` | Namespace del servicio externo |
| `endpointUrl` | URL del endpoint externo |
| `useHTTPS` | Uso de HTTPS |
| `timeoutSecs` | Timeout de la llamada (segundos) |
| `requestMsgType` | Tipo de mensaje de solicitud |
| `responseMsgType` | Tipo de mensaje de respuesta |

## Estructura WSDL — Elementos a Extraer

```xml
<!-- Extraer de service.wsdl: -->
<definitions xmlns="http://schemas.xmlsoap.org/wsdl/"
             targetNamespace="http://example.com/service"
             name="MyService">

  <!-- Types: referencia al XSD -->
  <types>
    <xs:schema targetNamespace="http://example.com/service">
      <!-- elementos de entrada y salida -->
    </xs:schema>
  </types>

  <!-- Messages -->
  <message name="processRequestRequest">
    <part name="parameters" element="tns:processRequest"/>
  </message>
  <message name="processRequestResponse">
    <part name="parameters" element="tns:processRequestResponse"/>
  </message>

  <!-- PortType (interfaz abstracta) -->
  <portType name="MyServicePortType">
    <operation name="processRequest">
      <input message="tns:processRequestRequest"/>
      <output message="tns:processRequestResponse"/>
    </operation>
  </portType>

  <!-- Binding (protocolo concreto) -->
  <binding name="MyServiceSOAP11Binding" type="tns:MyServicePortType">
    <soap:binding style="document" transport="http://schemas.xmlsoap.org/soap/http"/>
    <operation name="processRequest">
      <soap:operation soapAction="http://example.com/processRequest"/>
    </operation>
  </binding>

  <!-- Service (endpoint) -->
  <service name="MyService">
    <port name="MyServicePort" binding="tns:MyServiceSOAP11Binding">
      <soap:address location="http://host:7800/service"/>
    </port>
  </service>

</definitions>
```

## Extracción Obligatoria del WSDL

Documentar:
1. `targetNamespace` del WSDL
2. Nombre del `portType`
3. Nombre del `binding` (incluye versión SOAP)
4. Cada `operation` expuesta con sus mensajes de entrada/salida
5. `soap:address location` = Endpoint URL
6. Referencias a tipos en XSD (para Sección 8 de mensajes I/O)
