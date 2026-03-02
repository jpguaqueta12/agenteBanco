# IIB / ACE — Parallel Message Processing

## Patrón Splitter (División de Mensaje)

Divide un mensaje con múltiples ítems en mensajes individuales para procesar cada uno de forma independiente.

```
[Mensaje con N ítems]
         │
         ▼
   [Compute Node]  ← Splitter: PROPAGATE por cada ítem
    ├── PROPAGATE ítem 1 → [Procesamiento Individual]
    ├── PROPAGATE ítem 2 → [Procesamiento Individual]
    └── PROPAGATE ítem N → [Procesamiento Individual]
```

### Implementación ESQL del Splitter

```esql
CREATE COMPUTE MODULE Flow_Splitter_Compute
  CREATE FUNCTION Main() RETURNS BOOLEAN
  BEGIN
    -- Iterar sobre cada ítem del mensaje de entrada
    DECLARE itemRef REFERENCE TO InputRoot.XMLNSC.Request.items.item[1];

    WHILE LASTMOVE(itemRef) DO
      -- Construir mensaje individual
      SET OutputRoot = InputRoot;
      DELETE FIELD OutputRoot.XMLNSC.Request.items;

      -- Copiar solo el ítem actual
      SET OutputRoot.XMLNSC.Request.item.id      = itemRef.id;
      SET OutputRoot.XMLNSC.Request.item.valor   = itemRef.valor;
      SET OutputRoot.XMLNSC.Request.item.indice  = CAST(CARDINALITY(itemRef[]) AS CHARACTER);

      -- Propagar este mensaje individual al siguiente nodo
      PROPAGATE TO TERMINAL 'out' FINALIZE NONE DELETE NONE;

      MOVE itemRef NEXTSIBLING REPEAT TYPE NAME;
    END WHILE;

    RETURN FALSE; -- No propagar el mensaje original
  END;
END MODULE;
```

---

## Patrón Aggregator (Agregación de Mensajes)

Reúne múltiples mensajes individuales en un único mensaje consolidado.

```
[Mensaje 1] ─┐
[Mensaje 2] ─┤→ [MQ Queue] → [Aggregator Flow] → [Mensaje Consolidado]
[Mensaje N] ─┘
```

### Implementación con MQ como buffer

```esql
-- Flujo Aggregator: Lee mensajes de cola hasta completar lote
CREATE COMPUTE MODULE Aggregator_Compute
  DECLARE totalEsperado EXTERNAL INTEGER 10;
  DECLARE queueAgregacion EXTERNAL CHARACTER 'QUEUE.AGREGACION';

  CREATE FUNCTION Main() RETURNS BOOLEAN
  BEGIN
    -- Contador de mensajes recibidos (via Environment)
    DECLARE contadorActual INTEGER;
    SET contadorActual = Environment.Variables.mensajesRecibidos;
    SET contadorActual = contadorActual + 1;

    -- Agregar ítem al array de consolidación
    SET Environment.Variables.items.item[contadorActual].id    = InputRoot.XMLNSC.Item.id;
    SET Environment.Variables.items.item[contadorActual].valor = InputRoot.XMLNSC.Item.valor;
    SET Environment.Variables.mensajesRecibidos = contadorActual;

    -- Verificar si completamos el lote
    IF contadorActual = totalEsperado THEN
      -- Construir mensaje consolidado
      SET OutputRoot.XMLNSC.Batch.totalItems  = totalEsperado;
      SET OutputRoot.XMLNSC.Batch.timestamp   = CURRENT_TIMESTAMP;
      SET OutputRoot.XMLNSC.Batch.items       = Environment.Variables.items;

      -- Limpiar Environment para el siguiente lote
      DELETE FIELD Environment.Variables.items;
      SET Environment.Variables.mensajesRecibidos = 0;

      RETURN TRUE; -- Propagar el batch consolidado
    END IF;

    RETURN FALSE; -- Aún no completamos el lote
  END;
END MODULE;
```

---

## Procesamiento Paralelo de Análisis (Patrón Observability)

Cuando se necesita analizar múltiples flujos o múltiples logs de IIB/ACE simultáneamente, aplicar el patrón de análisis en paralelo adaptado a las herramientas de IA:

### Estructura de Análisis Paralelo

```
┌─────────────────────────────────────────────────────────────────┐
│              Análisis Paralelo de Flujos IIB/ACE                │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  FASE 1 — DISTRIBUCIÓN                                          │
│  ─────────────────────────────────────────────────────────────  │
│  Input: [FlowA.msgflow, FlowB.msgflow, FlowC.msgflow]           │
│                                                                 │
│  Tarea 1A: Analizar FlowA → nodos, conexiones, ESQL            │
│  Tarea 1B: Analizar FlowB → nodos, conexiones, ESQL            │
│  Tarea 1C: Analizar FlowC → nodos, conexiones, ESQL            │
│                                                                 │
│  FASE 2 — CONSOLIDACIÓN                                         │
│  ─────────────────────────────────────────────────────────────  │
│  Combinar inventarios → detectar dependencias cruzadas          │
│  Identificar subflows compartidos entre múltiples flujos        │
│  Construir mapa de dependencias global del proyecto             │
│                                                                 │
│  FASE 3 — SÍNTESIS                                              │
│  ─────────────────────────────────────────────────────────────  │
│  Generar documentación técnica consolidada                      │
│  Tabla global de variables                                      │
│  Inventario completo de colas y endpoints                       │
└─────────────────────────────────────────────────────────────────┘
```

### Criterios de Paralelización

```
PARALELIZAR cuando:
  ✓ Los flujos son independientes (no comparten estado mutable)
  ✓ Los artefactos a analizar no tienen dependencias directas entre sí
  ✓ El análisis de cada artefacto puede completarse de forma autónoma
  ✓ Hay más de 3 flujos a analizar (vale la pena el overhead de coordinación)

SECUENCIALIZAR cuando:
  ✓ FlowB depende del resultado del análisis de FlowA
  ✓ Un subflow es compartido y debe analizarse una sola vez
  ✓ La documentación final requiere orden específico de secciones
  ✓ Hay menos de 3 flujos (la secuencialización es más simple)
```

---

## Patrón Routing (Enrutamiento Dinámico)

Dirige mensajes a diferentes handlers según el contenido del mensaje.

```
[Mensaje Entrada]
       │
       ▼
 [Compute/Router]  ← Evalúa tipo o contenido del mensaje
  ├── tipo=A → [Handler A] → [Cola A]
  ├── tipo=B → [Handler B] → [Cola B]
  └── tipo=C → [Handler C] → [Cola C] (default)
```

### Implementación ESQL del Router

```esql
CREATE COMPUTE MODULE Flow_Router_Compute
  CREATE FUNCTION Main() RETURNS BOOLEAN
  BEGIN
    DECLARE tipoMensaje CHARACTER;
    SET tipoMensaje = InputRoot.XMLNSC.Request.header.tipo;

    -- Determinar destino según tipo de mensaje
    IF tipoMensaje = 'CONSULTA' THEN
      SET LocalEnvironment.Destination.RouterList.DestinationData[1].labelName = 'HandlerConsulta';
    ELSEIF tipoMensaje = 'ACTUALIZACION' THEN
      SET LocalEnvironment.Destination.RouterList.DestinationData[1].labelName = 'HandlerActualizacion';
    ELSEIF tipoMensaje = 'ELIMINACION' THEN
      SET LocalEnvironment.Destination.RouterList.DestinationData[1].labelName = 'HandlerEliminacion';
    ELSE
      -- Tipo desconocido → error controlado
      THROW USER EXCEPTION VALUES ('ROUTER_ERR', 'Tipo de mensaje no reconocido: ' || tipoMensaje);
    END IF;

    RETURN TRUE;
  END;
END MODULE;
```

### Configuración del Nodo Route

```xml
<nodes xmi:type="ComIbmRouteNode"
       xmi:id="router_001"
       distributionMode="first | all | copy"
       filterPattern="LocalEnvironment.Destination.RouterList.DestinationData[1].labelName">
  <filterTable>
    <filters xmi:type="ecore:EObject"
             pattern="HandlerConsulta"
             labelName="OutTerminal.Consulta" />
    <filters xmi:type="ecore:EObject"
             pattern="HandlerActualizacion"
             labelName="OutTerminal.Actualizacion" />
    <filters xmi:type="ecore:EObject"
             pattern="HandlerEliminacion"
             labelName="OutTerminal.Eliminacion" />
  </filterTable>
</nodes>
```

---
**Versión**: 1.0.0 | **Categoría**: integration | **Skill**: iib-ace-parallel-processing
