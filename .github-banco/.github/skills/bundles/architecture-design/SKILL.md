---
name: architecture-design
description: Bundle COMPLETO de skills para arquitectura. Incluye TODOS los skills de architecture/ - Clean Architecture, DDD, microservicios, C4, ADR, patrones.
version: 3.0.0
priority: 3
degreesOfFreedom: 2
category: bundles
includesReferences: false
triggers:
  - architecture
  - design
source: nttdata-pe-team-ai/.github-private
---

# 🏛️ Architecture Design Bundle

## Descripción

Bundle especializado en **diseño arquitectónico**. Proporciona patrones de Clean Architecture, DDD, microservicios, documentación ADR y modelado C4.

## Skills Incluidos

### Base (Heredados de `core-foundation`)
- `universal-principles`, `anti-hallucination`, `tool-optimization`
- `prompting-techniques`, `memory-system`, `response-format`

### Específicos de Arquitectura

| Skill | Propósito | Trigger |
|-------|-----------|---------|
| `clean-architecture` | Capas y dependencias | "capas", "hexagonal" |
| `ddd-patterns` | Domain-Driven Design | "domain", "bounded context" |
| `microservices-patterns` | Patrones distribuidos | "microservicio", "saga" |
| `integration-patterns` | Integración empresarial | "API", "messaging" |
| `adr-template` | Architecture Decision Records | "decisión", "ADR" |
| `c4-modeling` | Diagramas C4 | "diagrama", "C4" |
| `event-driven` | Arquitectura event-driven | "evento", "CQRS" |

## Clean Architecture Layers

```
┌─────────────────────────────────────────────────────────┐
│                    FRAMEWORKS & DRIVERS                  │
│  ┌─────────────────────────────────────────────────┐    │
│  │              INTERFACE ADAPTERS                  │    │
│  │  ┌─────────────────────────────────────────┐    │    │
│  │  │           APPLICATION LAYER              │    │    │
│  │  │  ┌─────────────────────────────────┐    │    │    │
│  │  │  │         DOMAIN LAYER            │    │    │    │
│  │  │  │    (Entities, Value Objects)    │    │    │    │
│  │  │  │                                 │    │    │    │
│  │  │  └─────────────────────────────────┘    │    │    │
│  │  │    Use Cases, Application Services      │    │    │
│  │  └─────────────────────────────────────────┘    │    │
│  │     Controllers, Presenters, Gateways          │    │
│  └─────────────────────────────────────────────────┘    │
│        Web, DB, External Services, UI                    │
└─────────────────────────────────────────────────────────┘

DEPENDENCY RULE: Dependencies point inward only ⬅️
```

## Domain-Driven Design Patterns

### Strategic Patterns

```typescript
// Bounded Context
interface OrderContext {
  aggregates: ['Order', 'OrderLine'];
  services: ['OrderService', 'PricingService'];
  events: ['OrderCreated', 'OrderShipped'];
}

interface InventoryContext {
  aggregates: ['Product', 'Stock'];
  services: ['StockService'];
  events: ['StockReserved', 'StockReleased'];
}

// Context Mapping
const contextMap = {
  'Order → Inventory': 'Customer-Supplier',
  'Order → Payment': 'Conformist',
  'Order → Notification': 'Published Language'
};
```

### Tactical Patterns

```typescript
// Aggregate Root
class Order {
  private readonly id: OrderId;
  private status: OrderStatus;
  private lines: OrderLine[] = [];
  
  // Domain Logic encapsulated
  addLine(product: Product, qty: number): void {
    this.lines.push(new OrderLine(product, qty));
    this.raiseEvent(new OrderLineAdded(this.id, product.id, qty));
  }
  
  // Invariant protection
  submit(): void {
    if (this.lines.length === 0) {
      throw new DomainError('Cannot submit empty order');
    }
    this.status = OrderStatus.Submitted;
    this.raiseEvent(new OrderSubmitted(this.id));
  }
}

// Value Object (Immutable)
class Money {
  constructor(
    readonly amount: number,
    readonly currency: Currency
  ) {
    if (amount < 0) throw new Error('Amount cannot be negative');
  }
  
  add(other: Money): Money {
    this.assertSameCurrency(other);
    return new Money(this.amount + other.amount, this.currency);
  }
}
```

## Microservices Patterns

### Communication Patterns

```mermaid
graph TB
    subgraph "Synchronous"
        A[API Gateway] --> B[Service A]
        A --> C[Service B]
        B -.-> C
    end
    
    subgraph "Asynchronous"
        D[Service X] --> E[Message Broker]
        E --> F[Service Y]
        E --> G[Service Z]
    end
    
    subgraph "Event Sourcing"
        H[Command] --> I[Event Store]
        I --> J[Read Model]
        I --> K[Projections]
    end
```

### Saga Pattern

```typescript
// Choreography-based Saga
interface OrderSaga {
  steps: [
    { service: 'Order', action: 'create', compensate: 'cancel' },
    { service: 'Inventory', action: 'reserve', compensate: 'release' },
    { service: 'Payment', action: 'charge', compensate: 'refund' },
    { service: 'Shipping', action: 'schedule', compensate: 'cancel' }
  ];
}

// Orchestration-based Saga
class OrderOrchestrator {
  async execute(command: CreateOrderCommand): Promise<Order> {
    const saga = this.sagaManager.start('CreateOrder');
    
    try {
      await saga.step('createOrder', () => this.orderService.create(command));
      await saga.step('reserveStock', () => this.inventoryService.reserve());
      await saga.step('chargePayment', () => this.paymentService.charge());
      
      return saga.complete();
    } catch (error) {
      await saga.compensate(); // Rollback all completed steps
      throw error;
    }
  }
}
```

## C4 Model Template

```mermaid
%% C1 - System Context
graph TB
    subgraph "System Context (C1)"
        U[User] --> S[Our System]
        S --> E1[External System 1]
        S --> E2[External System 2]
    end
```

```mermaid
%% C2 - Container
graph TB
    subgraph "Container Diagram (C2)"
        WA[Web App<br/>React] --> API[API<br/>Node.js]
        API --> DB[(Database<br/>PostgreSQL)]
        API --> MQ[Message Queue<br/>RabbitMQ]
        MQ --> WK[Worker<br/>Python]
    end
```

## ADR Template

```markdown
# ADR-XXX: [Título de la Decisión]

## Status
[Proposed | Accepted | Deprecated | Superseded by ADR-YYY]

## Context
[Descripción del problema y contexto que llevó a esta decisión]

## Decision
[La decisión arquitectónica tomada]

## Consequences

### Positive
- [Beneficio 1]
- [Beneficio 2]

### Negative
- [Trade-off 1]
- [Trade-off 2]

### Neutral
- [Implicación neutral]

## Alternatives Considered
1. [Alternativa 1] - No elegida porque...
2. [Alternativa 2] - No elegida porque...

## References
- [Link a documentación]
- [Link a discusión]
```

## Formato de Documento de Arquitectura

```markdown
# 🏛️ Arquitectura - [Sistema]

## Visión General

[Descripción de alto nivel del sistema]

## Principios Arquitectónicos

1. **Separation of Concerns** - Capas bien definidas
2. **Dependency Inversion** - Dependencias hacia abstracciones
3. **Single Responsibility** - Componentes enfocados
4. **Event-Driven** - Comunicación asíncrona

## Diagrama C4 - Contexto

[Diagrama C1]

## Bounded Contexts

| Context | Responsabilidad | Team |
|---------|-----------------|------|
| Orders | Gestión de pedidos | Team A |
| Inventory | Stock y productos | Team B |
| Payments | Procesamiento de pagos | Team C |

## Stack Tecnológico

| Capa | Tecnología | Justificación |
|------|------------|---------------|
| Frontend | React 18 | Ecosistema maduro |
| API | .NET 8 | Performance + typing |
| Database | PostgreSQL | ACID compliance |
| Messaging | RabbitMQ | Reliable delivery |

## ADRs

| ID | Título | Estado |
|----|--------|--------|
| ADR-001 | Uso de CQRS | Accepted |
| ADR-002 | Estrategia de API versioning | Accepted |

## Quality Attributes

| Attribute | Requirement | Strategy |
|-----------|-------------|----------|
| Availability | 99.9% | Multi-region + failover |
| Latency | P99 < 200ms | Caching + CDN |
| Scalability | 10K RPS | Horizontal scaling |
```

## Uso

### En `.agent.md`

```yaml
skills:
  - .github/skills/bundles/architecture-design
```

## Agentes que Usan este Bundle

- `Agent_Arquitecto_Aplicaciones`
- `Agent_Arquitecto_Backend`
- `Agent_Arquitecto_Frontend`
- `Agent_Arquitecto_CiberSeguridad`
