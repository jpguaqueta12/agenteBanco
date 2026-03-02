---
name: iib-ace-parallel-processing
description: Procesamiento paralelo y patrones de fan-out/fan-in en IBM IIB/ACE. Uso de nodos Fan Out, Fan In, agregación de respuestas, procesamiento concurrente de mensajes y coordinación de flujos paralelos.
version: 1.0.0
priority: 2
category: integration
includesReferences: true
triggers:
  - fan out iib
  - fan in iib
  - procesamiento paralelo iib
  - parallel iib
  - agregación mensajes ace
  - scatter gather iib
  - concurrent flows iib
  - fan out ace
  - flujos paralelos iib
  - scatter gather ace
---

# ⚡ IIB / ACE — Parallel Processing & Fan-Out/Fan-In

> **Progressive Disclosure**: Patrones completos en `references/`.

## 🎯 Cuándo Usar

- Implementación de patrón Scatter-Gather (Fan Out + Fan In)
- Procesamiento concurrente de múltiples mensajes independientes
- Agregación de respuestas de múltiples servicios en un único mensaje
- Divisón de un mensaje en múltiples mensajes (splitter)
- Análisis paralelo de múltiples artefactos o logs de integración

## Quick Reference

```
Patrón Scatter-Gather en IIB/ACE:
──────────────────────────────────────────────────────────────────
[Mensaje Entrada]
       │
       ▼
 [Fan Out Node]
  ├── Branch 1 → [Servicio A] → [Respuesta A]
  ├── Branch 2 → [Servicio B] → [Respuesta B]
  └── Branch 3 → [Servicio C] → [Respuesta C]
       │
       ▼
  [Fan In Node]  ← Agrega cuando recibe N respuestas
       │
       ▼
 [Compute Node]  ← Consolida respuestas en mensaje final
       │
       ▼
[Mensaje Salida Consolidado]
──────────────────────────────────────────────────────────────────
```

```xml
<!-- Configuración nodo Fan Out -->
<nodes xmi:type="ComIbmFanOutNode"
       xmi:id="fanout_id"
       mode="sequential | parallel"
       distributionMode="message | copy"
       failureMode="failOnAny | failOnAll | ignoreFailure" />

<!-- Configuración nodo Fan In -->
<nodes xmi:type="ComIbmFanInNode"
       xmi:id="fanin_id"
       mode="message"
       countSource="constant | xpath"
       countConstant="3"
       timeoutInterval="30" />
```

```esql
-- Construcción de correlación en Fan Out (ESQL en Compute antes del Fan Out)
SET LocalEnvironment.Destination.RouterList.DestinationData[1].labelName = 'Branch1';
SET LocalEnvironment.Destination.RouterList.DestinationData[2].labelName = 'Branch2';
SET LocalEnvironment.Destination.RouterList.DestinationData[3].labelName = 'Branch3';
```

→ Patrones de Fan Out/Fan In: [references/fan-out-fan-in-patterns.md](references/fan-out-fan-in-patterns.md)
→ Procesamiento paralelo: [references/parallel-message-processing.md](references/parallel-message-processing.md)

## Checklist

- [ ] Verificar que el nodo Fan Out tiene `mode` definido (sequential/parallel)
- [ ] Confirmar número de branches y su `distributionMode`
- [ ] Verificar configuración de Fan In: `countSource` y `countConstant`
- [ ] Confirmar `timeoutInterval` en Fan In para evitar esperas indefinidas
- [ ] Verificar manejo de `failureMode` en Fan Out
- [ ] Asegurar que cada branch tiene terminal `failure` conectada
- [ ] Confirmar que el Compute post-Fan In itera `InputRoot.*[]` para consolidar
- [ ] Documentar qué pasa si uno de los branches falla (según `failureMode`)

## Regla Fundamental

> En Fan In: el nodo espera exactamente N mensajes (según `countConstant`).
> Si un branch falla y `failureMode=failOnAny`, el Fan In se cancela.
> Siempre documentar el comportamiento ante fallos parciales.

## Referencias

| Archivo | Contenido |
|---------|-----------|
| [fan-out-fan-in-patterns.md](references/fan-out-fan-in-patterns.md) | Configuración de nodos, modos, correlación y agregación |
| [parallel-message-processing.md](references/parallel-message-processing.md) | Splitter, aggregator, análisis paralelo de logs y mensajes |

---
**Versión**: 1.0.0 | **Categoría**: integration
