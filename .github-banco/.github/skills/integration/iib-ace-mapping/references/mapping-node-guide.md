# 🗺️ Mapping Node Guide — Graphical Data Mapping en IIB/ACE

## ¿Qué es el Mapping Node?

El **Mapping Node** (ComIbmMbMappingNode) permite realizar transformaciones de mensajes de forma visual en el IBM Integration Toolkit, sin escribir ESQL. Las transformaciones se almacenan en un archivo `.map` que el nodo referencia.

**Cuándo usar Mapping vs Compute/ESQL:**

| Criterio | Mapping Node | Compute (ESQL) |
|----------|-------------|----------------|
| Transformaciones simples campo a campo | ✅ Ideal | Posible |
| Lógica condicional compleja | Limitado | ✅ Ideal |
| Iteración de arrays | Limitado | ✅ Ideal |
| Acceso a MQ Headers | No soportado | ✅ Soportado |
| Variables EXTERNAL | No directo | ✅ Soportado |
| Transformaciones XPath | ✅ Soportado | Via ESQL |
| Curva de aprendizaje | Baja (visual) | Media (ESQL) |

---

## Propiedades XML del Mapping Node

| Propiedad XML | Descripción |
|---------------|-------------|
| `mapName` | Nombre del archivo `.map` asociado |
| `inputMessageDefinition` | Tipo de mensaje de entrada (del Message Set) |
| `outputMessageDefinition` | Tipo de mensaje de salida (del Message Set) |
| `messageDomain` | Dominio del mensaje de entrada |
| `messageSet` | Message Set que define la estructura |
| `inputMapping` | Dominio para el mensaje de entrada |
| `outputMapping` | Dominio para el mensaje de salida |

```xml
<!-- Ejemplo completo en .msgflow -->
<nodes xmi:type="ComIbmMbMappingNode:MappingNode"
       xmi:id="MappingNode_1"
       name="Transform_PaymentRequest"
       mapName="TransformPaymentRequest.map"
       inputMessageDefinition="PaymentRequest"
       outputMessageDefinition="BackendRequest"
       messageDomain="XMLNSC"
       messageSet="PaymentMessageSet" />
```

---

## Estructura del Archivo `.map`

El archivo `.map` es XML y contiene las asignaciones campo a campo:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<mapping:Mapping xmlns:mapping="http://www.ibm.com/mapping"
                 name="TransformPaymentRequest"
                 version="1.0">

  <!-- Definición del mensaje de entrada -->
  <mapping:Input name="Input" type="PaymentRequest"
                 messageModel="PaymentMessageSet::PaymentRequest"/>

  <!-- Definición del mensaje de salida -->
  <mapping:Output name="Output" type="BackendRequest"
                  messageModel="PaymentMessageSet::BackendRequest"/>

  <!-- Transformaciones / Asignaciones -->
  <mapping:Move>
    <!-- Mapeo directo: campo a campo -->
    <mapping:From variable="Input" path="/PaymentRequest/codigo"/>
    <mapping:To   variable="Output" path="/BackendRequest/transactionCode"/>
  </mapping:Move>

  <mapping:Move>
    <!-- Campo con valor fijo / literal -->
    <mapping:From>
      <mapping:Literal value="PROCESANDO"/>
    </mapping:From>
    <mapping:To variable="Output" path="/BackendRequest/estado"/>
  </mapping:Move>

  <mapping:Move>
    <!-- Función XPath para fecha -->
    <mapping:From>
      <mapping:XPathExpression expression="fn:current-dateTime()"/>
    </mapping:From>
    <mapping:To variable="Output" path="/BackendRequest/timestamp"/>
  </mapping:Move>

  <mapping:Move>
    <!-- Concatenación -->
    <mapping:From>
      <mapping:XPathExpression
        expression="fn:concat($Input/PaymentRequest/tipo, '-', $Input/PaymentRequest/codigo)"/>
    </mapping:From>
    <mapping:To variable="Output" path="/BackendRequest/referencia"/>
  </mapping:Move>

</mapping:Mapping>
```

---

## Tipos de Transformaciones en `.map`

| Tipo | Descripción | Ejemplo |
|------|-------------|---------|
| Direct mapping | Campo a campo | `Input.codigo → Output.transactionCode` |
| Literal | Valor fijo | `'PROCESANDO' → Output.estado` |
| XPath function | Función XPath | `fn:current-dateTime() → Output.ts` |
| Concatenation | Concatenar campos | `fn:concat(campo1, '-', campo2)` |
| Substring | Subcadena | `fn:substring($Input/campo, 1, 10)` |
| Type conversion | Conversión de tipo | `xs:integer($Input/monto)` |
| Conditional | Condicional XPath | `if (condición) then valor1 else valor2` |

---

## Documentación del Mapping Node (Sección 4 de documentación)

```markdown
### 4.X [NombreMappingNode] — [NombreFlujo]

**Tipo**: Mapping Node (Graphical Data Mapping)
**Archivo .map**: TransformPaymentRequest.map
**Mensaje entrada**: PaymentRequest (MessageSet: PaymentMessageSet)
**Mensaje salida**: BackendRequest (MessageSet: PaymentMessageSet)
**Dominio**: XMLNSC

#### Transformaciones Identificadas

| Campo Destino | Campo Origen / Expresión | Tipo Transformación |
|---------------|--------------------------|---------------------|
| BackendRequest.transactionCode | PaymentRequest.codigo | Direct mapping |
| BackendRequest.estado | 'PROCESANDO' | Literal |
| BackendRequest.timestamp | fn:current-dateTime() | XPath function |
| BackendRequest.referencia | fn:concat(tipo, '-', codigo) | Concatenation |
| BackendRequest.montoInt | xs:integer(PaymentRequest.monto) | Type conversion |

**Nota**: Si el archivo .map no está disponible: "Archivo .map no disponible para análisis estático."
```

---

## Terminales del Mapping Node

| Terminal | Descripción |
|----------|-------------|
| `in` | Entrada del mensaje |
| `out` | Salida exitosa |
| `failure` | Error durante la transformación |

---

## Mapping Node vs Compute — Cuándo Documentar Diferente

```
Si el flujo usa Compute (ESQL):
  → Documentar módulo ESQL en Sección 4 con tabla de transformaciones ESQL
  → Usar skill: iib-ace-esql

Si el flujo usa Mapping Node:
  → Documentar archivo .map en Sección 4 con tabla de transformaciones .map
  → Usar skill: iib-ace-mapping
  → Si ambos están presentes: documentar los dos por separado
```

---

## Consideraciones de Análisis Estático

1. **El `.map` es un artefacto separado**: Si no se provee junto con el `.msgflow`, indicar: "Archivo .map no disponible — transformaciones no determinables sin el artefacto".

2. **Message Set requerido**: Sin el Message Set asociado no es posible determinar la estructura completa de campos.

3. **El Mapping Node NO accede a Environment/LocalEnvironment** directamente — si el flujo requiere routing dinámico, habrá un nodo Compute adicional.

4. **Terminales de error**: El terminal `failure` del Mapping Node se activa si la transformación falla (ej: tipo incompatible). Si no hay nodo conectado al `failure`, los errores son silenciosos.
