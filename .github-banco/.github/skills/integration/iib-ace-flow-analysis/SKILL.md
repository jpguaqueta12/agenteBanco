---
name: iib-ace-flow-analysis
description: Análisis estático de flujos IBM IIB/ACE. Parseo de .msgflow, identificación de nodos, extracción literal de conexiones y propiedades, inventario de artefactos.
version: 1.0.0
priority: 2
category: integration
includesReferences: true
triggers:
  - iib flow
  - ace flow
  - msgflow
  - flujo integración
  - integration bus
  - app connect enterprise
  - analizar flujo iib
  - parsear msgflow
---

# 🔗 IIB / ACE — Flow Analysis

> **Progressive Disclosure**: Patrones completos en `references/`.

## 🎯 Cuándo Usar

- Análisis de archivos `.msgflow` (XML interno)
- Inventario de nodos en flujos IIB/ACE
- Extracción de conexiones entre nodos
- Identificación de tipo de flujo (Síncrono/Asíncrono/Híbrido)
- Catalogación de subflows y dependencias

## Quick Reference

```xml
<!-- Estructura básica msgflow (XML) -->
<composition xmi:type="ecore:EObject" xmi:version="2.0">
  <nodes xmi:type="ComIbmSOAPInputNode"
         xmi:id="unique_id"
         position="x,y"
         wsdlUrl="service.wsdl"
         portType="ServicePortType" />

  <nodes xmi:type="ComIbmComputeNode"
         xmi:id="unique_id"
         computeExpression="esql/ModuleName_Compute" />

  <nodes xmi:type="ComIbmMQOutputNode"
         xmi:id="unique_id"
         queueName="QUEUE_NAME"
         queueManagerName="QM_NAME" />

  <connections sourceNode="node_id_1"
               targetNode="node_id_2"
               sourceTerminalName="OutTerminal.out"
               targetTerminalName="InTerminal.in" />
</composition>
```

```
Clasificación de tipo de flujo:
SOAPInput + SOAPReply                     → Síncrono
MQInput (sin MQGet/Reply síncrono)        → Asíncrono
SOAPInput + MQOutput + MQInput + SOAPReply → Híbrido
TimeoutControl + TimeoutNotification       → Reintento
Solo construcción mensajes auditoría/log  → Monitor
Insuficiente evidencia                    → No Determinable
```

→ Guía completa: [references/msgflow-parsing.md](references/msgflow-parsing.md)
→ Tipos de nodos: [references/node-types-catalog.md](references/node-types-catalog.md)

## Checklist

- [ ] Listar todos los archivos `.msgflow` del proyecto
- [ ] Extraer todos los nodos con sus `xmi:type` y propiedades
- [ ] Mapear conexiones entre nodos (sourceTerminalName → targetTerminalName)
- [ ] Clasificar tipo de flujo con justificación
- [ ] Identificar subflows referenciados
- [ ] Catalogar colas MQ y endpoints SOAP
- [ ] Documentar terminales de error (Catch/Failure)

## Regla Fundamental

> Si un atributo no está presente en el XML del msgflow → indicar:
> **"No configurado explícitamente en el flujo"**

## Referencias

| Archivo | Contenido |
|---------|-----------|
| [msgflow-parsing.md](references/msgflow-parsing.md) | Estructura XML, extracción de nodos y conexiones |
| [node-types-catalog.md](references/node-types-catalog.md) | Catálogo completo de tipos de nodos IIB/ACE |

---
**Versión**: 1.0.0 | **Categoría**: integration
