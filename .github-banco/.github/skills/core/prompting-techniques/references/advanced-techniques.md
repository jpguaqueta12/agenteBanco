# ⚙️ Técnicas Avanzadas y Especializadas

> **Referencia detallada**: ReAct, PAL, Prompt Chaining, Meta Prompting, Reflexion, RAG  
> **Skill principal**: [SKILL.md](../SKILL.md)

---

## 📋 Índice

- [ReAct (Reasoning + Acting)](#react-reasoning--acting)
- [PAL (Program-Aided Language Models)](#pal-program-aided-language-models)
- [Prompt Chaining](#prompt-chaining)
- [Meta Prompting](#meta-prompting)
- [Reflexion](#reflexion)
- [RAG (Retrieval-Augmented Generation)](#rag-retrieval-augmented-generation)

---

## ReAct (Reasoning + Acting)

Combinar razonamiento con acciones/herramientas en ciclo iterativo (Yao et al., 2022).

### Patrón

```markdown
Tarea: Investigar por qué el endpoint /api/orders retorna 500

Thought 1: Necesito ver los logs del servicio
Action 1: grep_search("ERROR.*OrderService", includePattern="logs/**")
Observation 1: NullPointerException en OrderService.java:145

Thought 2: Debo ver el código en esa línea
Action 2: read_file("src/OrderService.java", startLine=140, endLine=155)
Observation 2: customer.getAddress().getCity() sin null-check

Thought 3: El customer o address puede ser null. Verifico origen
Action 3: semantic_search("OrderService getCustomer customer null")
Observation 3: CustomerRepository puede retornar null

Thought 4: Tengo suficiente información. El fix requiere null-check
Action 4: Proponer solución con Optional<Customer>
```

### Cuándo Usar

- Debugging e investigación
- Tareas que requieren herramientas
- Troubleshooting de sistemas
- Análisis exploratorio de código

---

## PAL (Program-Aided Language Models)

Generar código ejecutable para validar razonamiento (Gao et al., 2022).

### Ejemplo

```markdown
Problema: Calcular cobertura de tests necesaria

Planteamiento: El proyecto tiene 150 clases. Hay 45 tests.
El objetivo es 80% de cobertura. ¿Cuántos tests adicionales?
```

```python
def calcular_tests_necesarios():
    total_clases = 150
    tests_actuales = 45
    cobertura_objetivo = 0.80
    
    clases_a_cubrir = int(total_clases * cobertura_objetivo)  # 120
    tests_adicionales = clases_a_cubrir - tests_actuales       # 75
    
    return {
        "clases_objetivo": clases_a_cubrir,
        "tests_adicionales": max(0, tests_adicionales),
        "cobertura_actual": tests_actuales / total_clases
    }

# Resultado: {"clases_objetivo": 120, "tests_adicionales": 75}
```

### Cuándo Usar

- Validación de cálculos
- Transformación de datos
- Generación y ejecución de tests
- Verificación de algoritmos

---

## Prompt Chaining

Dividir tareas en subtareas encadenadas.

### Ejemplo: Análisis de Código

```markdown
## Prompt 1: Extracción
"Extrae todas las dependencias externas del código Java.
Lista solo imports de terceros (no java.*, no clases internas)"

Output 1: ["org.springframework.web", "com.fasterxml.jackson", "org.apache.commons"]

## Prompt 2: Análisis de seguridad
"Para cada dependencia, identifica CVEs conocidos:
Dependencias: ${output1}"

Output 2: [
  {"dep": "com.fasterxml.jackson:2.9.8", "cves": ["CVE-2019-12086"], "severity": "HIGH"}
]

## Prompt 3: Recomendaciones
"Genera recomendaciones de actualización:
${output2}"

Output 3: "Actualizar jackson-databind de 2.9.8 a 2.15.0"
```

### Beneficios

- Mayor transparencia
- Mejor control por paso
- Facilita validación intermedia
- Reduce complejidad por prompt

### Cuándo Usar

- Flujos multi-paso
- Procesamiento de documentos
- Análisis con transformaciones
- Prompts muy complejos

---

## Meta Prompting

Priorizar formato y estructura sobre contenido (Zhang et al., 2024).

### Ejemplo

```markdown
Estructura de análisis:
[COMPONENTE]
├── Propósito: <descripción de responsabilidad>
├── Dependencias: <lista de dependencias>
├── Patrones: <patrones de diseño identificados>
├── Problemas: <issues potenciales>
└── Recomendaciones: <mejoras sugeridas>

Aplica esta estructura a: [CÓDIGO O COMPONENTE]
```

### Características

- Orientado a estructura, no contenido
- Usa sintaxis como plantilla
- Ejemplos abstractos como frameworks
- Versatilidad entre dominios

### Cuándo Usar

- Tareas repetitivas con formato consistente
- Documentación estructurada
- Análisis comparativo
- Eficiencia en tokens

---

## Reflexion

Auto-evaluación y mejora iterativa (Shinn et al., 2023).

### Ciclo

```java
// Intento 1
public void processOrder(Order order) {
    order.setStatus("PROCESSING");
    paymentService.charge(order.getTotal());
    order.setStatus("COMPLETED");
}

// Reflexión sobre Intento 1:
// ❌ No maneja excepciones de pago
// ❌ No hay transaccionalidad
// ❌ Estados hardcodeados como strings
// ⚠️ No valida order null

// Intento 2: Aplicar mejoras
@Transactional
public void processOrder(Order order) {
    Objects.requireNonNull(order, "Order cannot be null");
    order.setStatus(OrderStatus.PROCESSING);
    try {
        paymentService.charge(order.getTotal());
        order.setStatus(OrderStatus.COMPLETED);
    } catch (PaymentException e) {
        order.setStatus(OrderStatus.PAYMENT_FAILED);
        throw new OrderProcessingException("Payment failed", e);
    }
}
```

### Cuándo Usar

- Code review automatizado
- Refactoring iterativo
- Optimización de soluciones
- Mejora de calidad

---

## RAG (Retrieval-Augmented Generation)

Enriquecer contexto con información recuperada.

### Flujo

```markdown
## Paso 1: Recuperar contexto
tools_used:
  - memory("view")  # Cargar memoria del proyecto
  - semantic_search("OrderService payment flow")
  - read_file("docs/architecture.md")

## Paso 2: Construir contexto enriquecido
context = """
Memoria del proyecto: {memory_content}
Código relevante: {search_results}
Documentación: {architecture_doc}
"""

## Paso 3: Generar con contexto completo
prompt = f"""
Basándote en el siguiente contexto del proyecto:
{context}

Pregunta: ¿Cómo modificar el flujo de pagos para soportar refunds?
"""
```

### Cuándo Usar

- **SIEMPRE** como primer paso
- Conocimiento específico del proyecto
- Evitar alucinaciones
- Mantener contexto entre interacciones

---

## 📊 Combinaciones por Tarea

| Tarea | Combinación |
|-------|-------------|
| **Análisis de código** | RAG → CoT → Reflexion |
| **Desarrollo features** | RAG → Few-shot → PAL → Reflexion |
| **Debugging** | RAG → ReAct → CoT → PAL |
| **Diseño arquitectónico** | RAG → ToT → Self-Consistency |
| **Code review** | RAG → CoT → Reflexion → Self-Consistency |
| **Migración** | RAG → Prompt Chaining → PAL → Reflexion |
| **Documentación** | RAG → Meta Prompting → Few-shot |

---

## 📚 Referencias

- Yao et al. (2022) - ReAct
- Gao et al. (2022) - PAL
- Shinn et al. (2023) - Reflexion
- Zhang et al. (2024) - Meta Prompting

---

*Última actualización: 2026-01-26*
