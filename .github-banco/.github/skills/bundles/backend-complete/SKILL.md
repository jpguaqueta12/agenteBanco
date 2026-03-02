---
name: backend-complete
description: Bundle completo backend - Node.js, Python, Java, PHP, Go, API design, microservices, messaging (RabbitMQ, Kafka), caching (Redis), async patterns, performance.
version: 3.0.0
priority: 2
degreesOfFreedom: 2
category: bundles
includesReferences: false
triggers:
  - backend
  - api
  - microservices
  - nodejs
  - python
  - java
source: nttdata-pe-team-ai/.github-private
---

# ⚙️ Backend Complete Bundle

Bundle integral para desarrollo backend moderno. Cubre múltiples lenguajes, frameworks y patrones arquitectónicos.

## 🎯 Skills Incluidos

### Node.js
- `backend/nodejs` - Node.js fundamentals
- `backend/nodejs-patterns` - Patrones Node.js
- `backend/express` - Express framework
- `backend/nestjs` - NestJS framework
- `backend/fastify` - Fastify framework

### Python
- `backend/python` - Python fundamentals
- `backend/python-patterns` - Patrones Python
- `backend/django` - Django framework
- `backend/fastapi` - FastAPI framework
- `backend/flask` - Flask framework
- `backend/python-async` - Async Python

### Java
- `backend/java` - Java fundamentals
- `backend/java-patterns` - Patrones Java
- `backend/spring-boot` - Spring Boot
- `backend/spring-cloud` - Spring Cloud

### Other Languages
- `backend/php` - PHP development
- `backend/golang` - Go development

### API Design & REST
- `backend/api-design` - API design patterns
- `backend/rest-api` - REST API best practices
- `backend/graphql` - GraphQL
- `backend/grpc` - gRPC

### Microservices & Architecture
- `backend/microservices` - Microservices patterns
- `backend/microservices-patterns` - Advanced patterns
- `backend/service-mesh` - Service mesh
- `backend/api-gateway` - API Gateway patterns

### Messaging & Events
- `backend/rabbitmq` - RabbitMQ messaging
- `backend/kafka` - Apache Kafka
- `backend/event-driven` - Event-driven architecture
- `backend/message-queues` - Message queues

### Caching & Performance
- `backend/redis` - Redis caching
- `backend/caching-strategies` - Caching strategies
- `backend/performance-optimization` - Performance optimization

### Legacy & Analysis
- `backend/backend-analysis` - Backend analysis
- `backend/analysis-framework` - Framework de análisis
- `backend/analysis-patterns` - Patrones de análisis
- `backend/clean-architecture` - Clean architecture backend
- `backend/cqrs-patterns` - CQRS patterns
- `backend/database-design` - Diseño de base de datos
- `backend/database-patterns` - Patrones de BD
- `backend/error-handling` - Manejo de errores
- `backend/java-spring` - Java Spring framework
- `backend/messaging-patterns` - Patrones de mensajería
- `backend/php-laravel` - PHP Laravel framework

## 🤖 Agentes que usan este bundle

- `Agent_Desarrollador_Backend` - Desarrollo backend
- `Agent_Arquitecto_Backend` - Arquitectura backend
- `Agent_Migracion_Backend` - Migración backend
- `Agent_QA_Backend` - Testing backend
- `Agent_Analisis_BackEnd` - Análisis backend

## 📋 Uso en Dispatch Table

```typescript
'development': {
  bundles: ['bundles/development-core', 'bundles/backend-complete'],
  // cuando Agent_Desarrollador_Backend está activo
},
'migration': {
  bundles: ['bundles/migration-standard', 'bundles/backend-complete'],
  // cuando Agent_Migracion_Backend está activo
}
```

## 🎯 Contexto de Activación

Este bundle se carga automáticamente cuando:
- Request menciona: API, REST, GraphQL, microservices
- Request menciona: Node.js, Python, Java, PHP, Go
- Request menciona: RabbitMQ, Kafka, Redis
- Desarrollo/migración backend

## 📊 Estimación de Tokens

~15,000 tokens (20 skills × ~750 tokens promedio)
