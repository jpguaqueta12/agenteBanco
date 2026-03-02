---
name: dotnet-complete
description: Bundle completo .NET - .NET Core moderno, .NET Framework legacy, Entity Framework, async patterns, Azure integration, migración VB6/VB.NET, análisis y testing .NET.
version: 3.0.0
priority: 2
degreesOfFreedom: 2
category: bundles
includesReferences: false
triggers:
  - dotnet
  - .net
  - csharp
  - vb.net
  - entity framework
source: nttdata-pe-team-ai/.github-private
---

# 🔷 .NET Complete Bundle

Bundle integral para ecosistema .NET. Cubre desde .NET Core moderno hasta legacy Framework y migraciones.

## 🎯 Skills Incluidos

### .NET Core & Modern
- `dotnet/dotnet-core` - .NET Core fundamentals
- `dotnet/dotnet-modern` - .NET moderno (6+)
- `dotnet/net-core-modern` - .NET Core patterns
- `dotnet/net-latest` - Latest .NET features
- `dotnet/dotnet-development` - Desarrollo .NET

### .NET Framework & Legacy
- `dotnet/dotnet-framework` - .NET Framework
- `dotnet/dotnet-framework-legacy` - Legacy Framework
- `dotnet/net-framework-legacy` - Framework legacy patterns
- `dotnet/vb6` - VB6 legacy
- `dotnet/vbnet` - VB.NET

### Patterns & Practices
- `dotnet/csharp-patterns` - Patrones C#
- `dotnet/entity-framework-patterns` - EF patterns
- `dotnet/async-performance` - Async/await patterns

### Azure Integration
- `dotnet/azure-integration` - Integración Azure
- `dotnet/batch-processing` - Batch processing

### Analysis & Security
- `dotnet/dotnet-analysis` - Análisis .NET
- `dotnet/security-validation` - Validación seguridad
- `dotnet/version-detection` - Detección versiones
- `dotnet/framework-versions` - Versiones framework

## 🤖 Agentes que usan este bundle

- `Agent_Desarrollador_NET` - Desarrollo .NET
- `Agent_Migracion_NET` - Migración .NET
- `Agent_Analisis_NET` - Análisis .NET

## 📋 Uso en Dispatch Table

```typescript
'development': {
  bundles: ['bundles/development-core', 'bundles/dotnet-complete'],
  // cuando Agent_Desarrollador_NET está activo
},
'migration': {
  bundles: ['bundles/migration-standard', 'bundles/dotnet-complete'],
  // cuando Agent_Migracion_NET está activo
}
```

## 🎯 Contexto de Activación

Este bundle se carga automáticamente cuando:
- Request menciona: .NET, C#, VB.NET, Entity Framework
- Request menciona: .NET Core, .NET Framework
- Request menciona: Azure .NET integration
- Migración desde VB6 o legacy .NET

## 📊 Estimación de Tokens

~14,000 tokens (19 skills × ~737 tokens promedio)
