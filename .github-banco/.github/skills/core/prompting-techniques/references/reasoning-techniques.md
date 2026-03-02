# 🔗 Técnicas de Razonamiento

> **Referencia detallada**: CoT, Self-Consistency, ToT, GoT  
> **Skill principal**: [SKILL.md](../SKILL.md)

---

## 📋 Índice

- [Chain of Thought (CoT)](#chain-of-thought-cot)
- [Self-Consistency](#self-consistency)
- [Tree of Thoughts (ToT)](#tree-of-thoughts-tot)
- [Graph of Thoughts (GoT)](#graph-of-thoughts-got)

---

## Chain of Thought (CoT)

Razonamiento paso a paso que descompone problemas complejos (Wei et al., 2022).

### Zero-Shot CoT

```markdown
Pregunta: Tengo 15 archivos en un directorio. Elimino 3 archivos, 
luego copio 7 archivos desde otro directorio. ¿Cuántos archivos tengo?

Pensemos paso a paso:
1. Inicio: 15 archivos
2. Después de eliminar 3: 15 - 3 = 12 archivos
3. Después de copiar 7: 12 + 7 = 19 archivos
Respuesta: 19 archivos
```

### Few-Shot CoT

```markdown
Q: El servicio OrderService llama a PaymentService que llama a NotificationService.
   Si NotificationService tiene latencia de 200ms, PaymentService agrega 150ms,
   y OrderService agrega 100ms, ¿cuál es la latencia total?

A: Analicemos la cadena de llamadas:
1. OrderService procesa: 100ms
2. OrderService llama a PaymentService: 150ms
3. PaymentService llama a NotificationService: 200ms
4. Latencia total = 100 + 150 + 200 = 450ms
La latencia total es 450ms.
```

### Variantes de CoT

| Variante | Descripción | Uso |
|----------|-------------|-----|
| Zero-shot CoT | Agregar "Piensa paso a paso" | Tareas simples |
| Few-shot CoT | Ejemplos con pasos explícitos | Mejor precisión |
| Auto-CoT | Generación automática de cadenas | Automatización |

### Cuándo Usar CoT

- Problemas matemáticos o lógicos
- Análisis arquitectónico
- Debugging complejo
- Decisiones con múltiples factores

---

## Self-Consistency

Generar múltiples caminos y seleccionar la respuesta más consistente (Wang et al., 2022).

### Proceso

```markdown
Problema: ¿Microservicios o monolito para este sistema?

## Razonamiento 1 (enfoque técnico):
- Equipo pequeño (5 devs) → Monolito más manejable
- Sin necesidad de escalar independientemente
→ Recomendación: Monolito

## Razonamiento 2 (enfoque de negocio):
- MVP con tiempo limitado → Monolito más rápido
- Menor complejidad operacional
→ Recomendación: Monolito

## Razonamiento 3 (enfoque de escalabilidad):
- Crecimiento incierto → Monolito modular ahora
- Migrar a microservicios si escala
→ Recomendación: Monolito modular

## Consenso: 3/3 → Monolito modular
```

### Cuándo Usar

- Decisiones arquitectónicas críticas
- Incertidumbre en la respuesta
- Razonamiento aritmético o lógico
- Evaluación de trade-offs

---

## Tree of Thoughts (ToT)

Exploración estructurada con evaluación y backtracking (Yao et al., 2023).

### Prompt ToT

```markdown
Imagina que 3 expertos diferentes están resolviendo este problema.
Cada experto escribirá 1 paso de su razonamiento y lo compartirá.
Si algún experto se da cuenta de que está equivocado, abandona.

Problema: Diseñar endpoint para procesar pagos

Experto 1 (Seguridad): 
- Paso 1: Autenticación OAuth2 + validación de webhook
- Paso 2: Encriptar datos sensibles
- Paso 3: Rate limiting por merchant

Experto 2 (Performance):
- Paso 1: Endpoint async con callback/webhook
- Paso 2: Cola de mensajes para procesar
- Paso 3: Cache de validaciones

Experto 3 (UX Developer):
- Paso 1: Respuesta inmediata con payment_id
- Paso 2: Endpoint de status para polling
- Paso 3: Webhook opcional para notificación

Síntesis: Endpoint async + OAuth2 + cola + webhook
```

### Cuándo Usar

- Exploración de alternativas
- Diseño con múltiples restricciones
- Problemas con backtracking

---

## Graph of Thoughts (GoT)

Razonamiento como grafo con agregación y refinamiento (Besta et al., 2023).

### Evolución

```
CoT (Cadena):     [1] → [2] → [3] → [4]

ToT (Árbol):           [1]
                      / | \
                    [2][3][4]
                    /\    \
                  [5][6]  [7]

GoT (Grafo):       [1] ←→ [2]
                    ↓   ↗  ↓
                   [3] → [4] ← [5]
                     ↘   ↓   ↙
                       [6]  ← feedback loop
```

### Operaciones Clave

| Operación | Descripción | Ejemplo |
|-----------|-------------|---------|
| **Aggregate** | Combinar pensamientos | Fusionar 3 soluciones parciales |
| **Refine** | Mejorar con feedback | Iterar sobre solución |
| **Generate** | Crear desde existentes | Expandir opciones |
| **Score** | Evaluar calidad | Ranking de alternativas |

### Ejemplo: Optimización SQL

```markdown
## Nodo 1: Consulta original
SELECT * FROM orders o JOIN customers c ON o.customer_id = c.id

## Nodo 2: Análisis de índices (desde Nodo 1)
- Falta índice en orders.date
- JOIN puede usar índice existente

## Nodo 3: Análisis de selectividad (desde Nodo 1)
- WHERE filtra 30% de registros
- SELECT * trae columnas innecesarias

## Nodo 4: Propuesta A (agrega Nodos 2+3)
CREATE INDEX idx_orders_date ON orders(date);

## Nodo 5: Propuesta B (desde Nodo 3)
Covering index: (date, customer_id, id, total)

## Nodo 6: Evaluación (score Nodos 4+5)
- Propuesta A: +40% performance, bajo costo
- Propuesta B: +60% performance, alto storage

## Nodo 7: Refinamiento (refine Nodo 4 + feedback Nodo 6)
CREATE INDEX idx_orders_date_customer ON orders(date, customer_id);
→ Balance: +50% performance, costo moderado
```

### Ventajas sobre ToT

- **Agregación**: Combinar múltiples caminos
- **Ciclos de feedback**: Refinar iterativamente
- **Eficiencia**: 62% mejor calidad, 31% menos costo
- **Flexibilidad**: Estructura no limitada a árbol

### Cuándo Usar

- Optimización con múltiples variables
- Síntesis de perspectivas
- Refinamiento iterativo
- Soluciones parciales combinables

---

## 📚 Referencias

- Wei et al. (2022) - Chain-of-Thought Prompting
- Wang et al. (2022) - Self-Consistency
- Yao et al. (2023) - Tree of Thoughts
- Besta et al. (2023) - Graph of Thoughts

---

*Última actualización: 2026-01-26*
