---
name: architecture-core
description: Bundle CORE para arquitectura de software. Incluye skills de design patterns, ADR generation, diagramas y patrones arquitectónicos.
version: 1.0.0
category: bundle
extends: bundles/core-foundation
includes:
  # Core Foundation (heredado)
  - bundles/core-foundation
  
  # Architecture Design Skills
  - architecture/architecture-design
  - architecture/architecture-patterns
  - architecture/architecture-types
  - architecture/architecture-decisions
  - architecture/design-patterns
  - architecture/adr
  
  # Architecture Styles
  - architecture/clean-architecture
  - architecture/hexagonal-architecture
  - architecture/microservices-design
  - architecture/event-driven
  - architecture/cqrs-event-sourcing
  
  # Modeling Skills
  - architecture/domain-modeling
  - architecture/data-modeling
  - architecture/api-design
  - architecture/component-design
  
  # Documentation Skills
  - architecture/c4-diagrams
  - documentation/diagram-templates
  - documentation/drawio-integration
  
  # Non-Functional
  - architecture/non-functional-requirements
  - architecture/scalability-patterns
  - architecture/caching-strategies
  
  # Framework-specific Architecture
  - architecture/angular-architecture
  - architecture/react-architecture
  - architecture/vue-architecture
  - architecture/frontend-architecture
  - architecture/backend-architecture
  - architecture/api-integration
  - architecture/testing-strategy
  
  # Additional Architecture Skills
  - architecture/adr-templates
  - architecture/bounded-contexts
  - architecture/database-design
  - architecture/enterprise-architecture
  - architecture/integration-patterns
  - architecture/messaging-patterns
  - architecture/nfr-analysis
  - architecture/project-structures
  - architecture/risk-assessment
  - architecture/solution-architecture
  - architecture/technology-selection
  - architecture/technology-stack

triggers:
  - arquitectura
  - diseño de sistema
  - design patterns
  - ADR
  - microservicios
  - clean architecture
  - hexagonal
  - C4 diagrams
  - escalabilidad
  - enterprise architecture
  - integration patterns
  - event-driven
---

# 🏛️ Architecture Core Bundle

## Descripción

Bundle CORE para **arquitectos de software** que proporciona capacidades completas de diseño arquitectónico, patrones, documentación y modelado.

## Skills Incluidos

| Categoría | Skills | Propósito |
|-----------|--------|-----------|
| **Architecture Design** | 6 skills | Diseño y decisiones arquitectónicas |
| **Architecture Styles** | 5 skills | Estilos arquitectónicos |
| **Modeling** | 4 skills | Modelado de dominio, datos, APIs |
| **Documentation** | 3 skills | C4, diagramas, DrawIO |
| **Non-Functional** | 3 skills | NFRs, escalabilidad, caching |

---

## 🎯 Patrones Arquitectónicos

### Clean Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     External Systems                         │
│  (UI, DB, External APIs, Frameworks, Devices)               │
├─────────────────────────────────────────────────────────────┤
│                    Interface Adapters                        │
│  (Controllers, Gateways, Presenters, Repositories)          │
├─────────────────────────────────────────────────────────────┤
│                    Application Layer                         │
│  (Use Cases, Application Services, DTOs)                    │
├─────────────────────────────────────────────────────────────┤
│                      Domain Layer                            │
│  (Entities, Value Objects, Domain Services, Aggregates)    │
└─────────────────────────────────────────────────────────────┘

Dependency Rule: Dependencies point INWARD only
```

### Hexagonal Architecture (Ports & Adapters)

```typescript
// Domain (Core)
interface OrderRepository {  // Port
  save(order: Order): Promise<void>;
  findById(id: OrderId): Promise<Order | null>;
}

class Order {  // Entity
  constructor(
    public readonly id: OrderId,
    public readonly items: OrderItem[],
    public status: OrderStatus
  ) {}
  
  confirm(): void {
    if (this.items.length === 0) {
      throw new Error('Cannot confirm empty order');
    }
    this.status = OrderStatus.CONFIRMED;
  }
}

// Application (Use Cases)
class ConfirmOrderUseCase {
  constructor(private orderRepo: OrderRepository) {}
  
  async execute(orderId: string): Promise<void> {
    const order = await this.orderRepo.findById(new OrderId(orderId));
    if (!order) throw new Error('Order not found');
    order.confirm();
    await this.orderRepo.save(order);
  }
}

// Infrastructure (Adapters)
class PostgresOrderRepository implements OrderRepository {
  async save(order: Order): Promise<void> {
    await this.db.query('INSERT INTO orders...', [order]);
  }
  
  async findById(id: OrderId): Promise<Order | null> {
    const row = await this.db.query('SELECT * FROM orders WHERE id = $1', [id.value]);
    return row ? this.mapToOrder(row) : null;
  }
}
```

---

## 📐 Architecture Decision Records (ADR)

### Template

```markdown
# ADR-001: [Título de la Decisión]

## Status
[Proposed | Accepted | Deprecated | Superseded by ADR-XXX]

## Context
[Describir el contexto y el problema que motiva esta decisión]

## Decision
[Describir la decisión tomada en términos imperativos]

## Consequences

### Positive
- [Beneficio 1]
- [Beneficio 2]

### Negative
- [Tradeoff 1]
- [Tradeoff 2]

### Neutral
- [Implicación neutral]

## Alternatives Considered
1. **[Alternativa 1]**: [Por qué fue descartada]
2. **[Alternativa 2]**: [Por qué fue descartada]

## References
- [Link a documentación relevante]
- [Link a discusiones]
```

---

## 📊 C4 Model

### Level 1: System Context

```mermaid
C4Context
    title System Context Diagram - E-Commerce Platform
    
    Person(customer, "Customer", "A customer who wants to buy products")
    Person(admin, "Admin", "Administers the platform")
    
    System(ecommerce, "E-Commerce Platform", "Allows customers to browse and purchase products")
    
    System_Ext(payment, "Payment Gateway", "Handles payment processing")
    System_Ext(shipping, "Shipping Provider", "Handles order fulfillment")
    System_Ext(email, "Email Service", "Sends transactional emails")
    
    Rel(customer, ecommerce, "Browses, purchases")
    Rel(admin, ecommerce, "Manages products, orders")
    Rel(ecommerce, payment, "Processes payments")
    Rel(ecommerce, shipping, "Creates shipments")
    Rel(ecommerce, email, "Sends emails")
```

### Level 2: Container

```mermaid
C4Container
    title Container Diagram - E-Commerce Platform
    
    Person(customer, "Customer")
    
    Container_Boundary(ecommerce, "E-Commerce Platform") {
        Container(spa, "Web Application", "React", "Provides e-commerce UI")
        Container(mobile, "Mobile App", "Flutter", "Native mobile experience")
        Container(api, "API Gateway", "Kong", "Routes and authenticates requests")
        Container(catalog, "Catalog Service", "Node.js", "Product catalog management")
        Container(orders, "Order Service", "Java/Spring", "Order processing")
        Container(inventory, "Inventory Service", "Go", "Stock management")
        ContainerDb(postgres, "PostgreSQL", "Relational DB", "Orders, Users")
        ContainerDb(mongo, "MongoDB", "Document DB", "Product catalog")
        ContainerDb(redis, "Redis", "Cache", "Session, catalog cache")
        Container(queue, "RabbitMQ", "Message Broker", "Async communication")
    }
    
    Rel(customer, spa, "Uses")
    Rel(customer, mobile, "Uses")
    Rel(spa, api, "HTTPS/JSON")
    Rel(mobile, api, "HTTPS/JSON")
    Rel(api, catalog, "REST")
    Rel(api, orders, "REST")
    Rel(orders, inventory, "Events via", queue)
```

### Level 3: Component

```mermaid
C4Component
    title Component Diagram - Order Service
    
    Container_Boundary(orders, "Order Service") {
        Component(controller, "Order Controller", "Spring MVC", "REST API endpoints")
        Component(service, "Order Service", "Spring", "Business logic")
        Component(validator, "Order Validator", "Spring", "Validates orders")
        Component(repo, "Order Repository", "Spring Data", "Data access")
        Component(events, "Event Publisher", "Spring Events", "Publishes domain events")
        Component(client, "Inventory Client", "Feign", "Calls Inventory Service")
    }
    
    Rel(controller, service, "Uses")
    Rel(service, validator, "Validates with")
    Rel(service, repo, "Persists via")
    Rel(service, events, "Publishes events")
    Rel(service, client, "Checks stock")
```

---

## 🔄 Design Patterns

### Creational Patterns

```typescript
// Factory Method
interface PaymentProcessor {
  process(amount: number): Promise<PaymentResult>;
}

class PaymentProcessorFactory {
  static create(type: 'stripe' | 'paypal'): PaymentProcessor {
    switch (type) {
      case 'stripe': return new StripeProcessor();
      case 'paypal': return new PayPalProcessor();
    }
  }
}

// Builder
class OrderBuilder {
  private order: Partial<Order> = {};
  
  withCustomer(customerId: string): this {
    this.order.customerId = customerId;
    return this;
  }
  
  withItems(items: OrderItem[]): this {
    this.order.items = items;
    return this;
  }
  
  withShipping(address: Address): this {
    this.order.shippingAddress = address;
    return this;
  }
  
  build(): Order {
    // Validate and return
    return new Order(this.order as OrderData);
  }
}

// Usage
const order = new OrderBuilder()
  .withCustomer('C-123')
  .withItems([item1, item2])
  .withShipping(address)
  .build();
```

### Behavioral Patterns

```typescript
// Strategy
interface DiscountStrategy {
  calculate(order: Order): number;
}

class PercentageDiscount implements DiscountStrategy {
  constructor(private percentage: number) {}
  calculate(order: Order): number {
    return order.total * (this.percentage / 100);
  }
}

class FixedDiscount implements DiscountStrategy {
  constructor(private amount: number) {}
  calculate(order: Order): number {
    return Math.min(this.amount, order.total);
  }
}

// Observer / Event-Driven
interface DomainEvent {
  occurredOn: Date;
}

class OrderCreatedEvent implements DomainEvent {
  constructor(
    public readonly orderId: string,
    public readonly occurredOn: Date = new Date()
  ) {}
}

class EventBus {
  private handlers: Map<string, Function[]> = new Map();
  
  subscribe<T extends DomainEvent>(
    eventType: new (...args: any[]) => T,
    handler: (event: T) => void
  ): void {
    const name = eventType.name;
    if (!this.handlers.has(name)) {
      this.handlers.set(name, []);
    }
    this.handlers.get(name)!.push(handler);
  }
  
  publish(event: DomainEvent): void {
    const handlers = this.handlers.get(event.constructor.name) || [];
    handlers.forEach(handler => handler(event));
  }
}
```

---

## 📈 Non-Functional Requirements

### NFR Categories

```yaml
performance:
  response_time:
    p50: "< 200ms"
    p95: "< 500ms"
    p99: "< 1s"
  throughput: "1000 RPS"
  concurrent_users: 10000

availability:
  uptime: "99.9%"
  rto: "4 hours"
  rpo: "1 hour"
  
scalability:
  horizontal: "Auto-scale 2-20 instances"
  vertical: "Up to 8 vCPU, 32GB RAM"
  data_growth: "100GB/year"

security:
  authentication: "OAuth2 + MFA"
  authorization: "RBAC"
  encryption: "TLS 1.3, AES-256 at rest"
  compliance: ["PCI-DSS", "GDPR"]

maintainability:
  code_coverage: "> 80%"
  documentation: "API docs, ADRs"
  deployment: "Blue-green, < 5min"
```

---

## Uso en Agentes

### En `.agent.md`

```yaml
skills:
  - .github/skills/bundles/core-foundation
  - .github/skills/bundles/architecture-core  # Añade capacidades de arquitectura
```

### En Orquestadores

```yaml
# Orchestrator_Diseño
bundles:
  - bundles/architecture-core
```

## Referencias

- Skills incluidos: `.github/skills/architecture/`, `.github/skills/documentation/`
- Referencias: Clean Architecture (Robert C. Martin), C4 Model (Simon Brown), DDD (Eric Evans)
