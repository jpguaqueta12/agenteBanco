---
name: iib-ace-mapping
description: Configuración y documentación del Mapping Node (Graphical Data Mapping) en IBM IIB/ACE. Transformaciones visuales, schemas de entrada/salida, diferencias vs ESQL Compute.
version: 1.0.0
priority: 2
category: integration
includesReferences: true
triggers:
  - mapping node
  - graphical data mapping
  - iib mapping
  - ace mapping
  - data mapping iib
  - transformacion grafica
  - mapnode
  - xslt iib
  - message map
---

# 🗺️ IIB / ACE — Mapping Node (Graphical Data Mapping)

> **Progressive Disclosure**: Guía completa del nodo en `references/`.

## 🎯 Cuándo Usar

- Flujos con transformaciones mediante Mapping Node en lugar de ESQL Compute
- Documentación de transformaciones visuales entre estructuras de mensaje
- Identificación de schemas de entrada/salida del Mapping Node
- Comparación de cuándo usar Mapping vs ESQL Compute

## Quick Reference

```xml
<!-- Mapping Node en .msgflow -->
<nodes xmi:type="ComIbmMbMappingNode:MappingNode"
       xmi:id="MappingNode_1"
       name="Transform_Request"
       mapName="TransformRequest.map"
       inputMessageDefinition="InputMsg"
       outputMessageDefinition="OutputMsg"
       messageDomain="XMLNSC"
       messageSet="MyMessageSet" />
```

```markdown
# Documentar Mapping Node como:

| Propiedad | Valor |
|-----------|-------|
| mapName | TransformRequest.map |
| inputMessageDefinition | InputMsg |
| outputMessageDefinition | OutputMsg |
| messageDomain | XMLNSC |
| messageSet | MyMessageSet (si aplica) |

# Transformaciones en el .map (extraer literalmente):
| Campo Destino | Fuente / Expresión | Tipo |
|---------------|-------------------|------|
| Output.estado | Input.status | Direct mapping |
| Output.codigo | Input.transactionId | Direct mapping |
| Output.fecha | CURRENT_DATE | XPath function |
```

→ Guía completa: [references/mapping-node-guide.md](references/mapping-node-guide.md)

## Checklist

- [ ] Identificar archivo `.map` asociado al Mapping Node
- [ ] Extraer `inputMessageDefinition` y `outputMessageDefinition`
- [ ] Documentar `messageDomain` y `messageSet`
- [ ] Listar transformaciones del archivo `.map` (mapeos directos, funciones, condicionales)
- [ ] Identificar si hay transformaciones XSLT embebidas
- [ ] Documentar terminales (out, failure, catch)
- [ ] Marcar propiedades ausentes como "No configurado explícitamente en el flujo"

## Regla Fundamental

> Extraer el mapeo LITERAL del archivo `.map`. NO interpretar la lógica de negocio.
> Si el `.map` no está disponible → "Archivo .map no disponible para análisis estático".

## Referencias

| Archivo | Contenido |
|---------|-----------|
| [mapping-node-guide.md](references/mapping-node-guide.md) | Propiedades del nodo, estructura del .map, XSLT, comparación con Compute |

---
**Versión**: 1.0.0 | **Categoría**: integration
