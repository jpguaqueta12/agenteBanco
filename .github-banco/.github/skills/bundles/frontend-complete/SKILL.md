---
name: frontend-complete
description: Bundle completo de skills frontend - frameworks (React, Vue, Angular, Svelte), arquitectura de componentes, performance, accesibilidad, state management, routing, i18n, testing frontend.
version: 3.0.0
priority: 2
degreesOfFreedom: 2
category: bundles
includesReferences: false
triggers:
  - frontend
  - react
  - vue
  - angular
  - component
  - spa
source: nttdata-pe-team-ai/.github-private
---

# 📦 Frontend Complete Bundle

Bundle integral para desarrollo frontend moderno. Incluye frameworks, arquitectura, performance y testing.

## 🎯 Skills Incluidos

### Frameworks & Libraries
- `frontend/react` - Patrones React, hooks, context
- `frontend/react-patterns` - Patrones avanzados React
- `frontend/vue` - Vue 3 composition API
- `frontend/vue-patterns` - Patrones Vue avanzados
- `frontend/angular` - Angular moderno
- `frontend/angular-patterns` - Patrones Angular
- `frontend/svelte` - Svelte framework
- `frontend/svelte-patterns` - Patrones Svelte
- `frontend/javascript` - JavaScript moderno
- `frontend/javascript-patterns` - Patrones JavaScript

### Arquitectura & Componentes
- `frontend/component-architecture` - Arquitectura de componentes
- `frontend/component-patterns` - Patrones de componentes
- `frontend/component-analysis` - Análisis de componentes
- `frontend/component-design` - Diseño de componentes
- `frontend/architecture-patterns` - Patrones arquitectónicos
- `frontend/architecture-types` - Tipos de arquitectura
- `frontend/design-system` - Design systems

### State Management & Routing
- `frontend/state-management` - Redux, Zustand, Pinia, NgRx
- `frontend/routing-navigation` - Routing y navegación
- `frontend/routing-patterns` - Patrones de routing

### Performance & Optimization
- `frontend/performance-optimization` - Optimización frontend
- `frontend/bundling-optimization` - Webpack, Vite, Rollup
- `frontend/bundle-analysis` - Análisis de bundles
- `frontend/core-web-vitals` - Web vitals, LCP, FID, CLS

### Accesibilidad & Validación
- `frontend/accessibility` - WCAG, ARIA
- `frontend/accessibility-design` - Diseño accesible
- `frontend/wcag-validation` - Validación WCAG
- `frontend/xss-csrf-validation` - Seguridad XSS/CSRF

### Internacionalización & Forms
- `frontend/i18n-support` - i18n, localización
- `frontend/form-validation` - Validación de formularios
- `frontend/responsive-design` - Diseño responsivo

### Legacy & Migration
- `frontend/jquery` - jQuery legacy
- `frontend/jquery-patterns` - Patrones jQuery
- `frontend/migration-types` - Tipos de migración
- `frontend/framework-types` - Tipos de frameworks

### Analysis & Tooling
- `frontend/frontend-analysis` - Análisis de código frontend
- `frontend/analysis-framework` - Framework de análisis
- `frontend/figma-to-code` - Figma a código

### Accessibility (top-level)
- `accessibility/wcag-guidelines` - WCAG guidelines
- `accessibility/wcag-testing` - Testing de accesibilidad
- `accessibility/wcag-validation` - Validación WCAG

### Performance
- `performance/application-profiling` - Profiling de aplicaciones
- `performance/frontend-optimization` - Optimización frontend
- `performance/frontend-performance-optimization` - Performance avanzada
- `performance/lighthouse-audits` - Auditorías Lighthouse

### Security
- `security/xss-csrf-validation` - Validación XSS/CSRF

## 🤖 Agentes que usan este bundle

- `Agent_Desarrollador_Frontend` - Desarrollo frontend
- `Agent_Arquitecto_Frontend` - Arquitectura frontend
- `Agent_Migracion_Frontend` - Migración frontend
- `Agent_QA_Frontend` - Testing frontend
- `Agent_Analisis_Frontend` - Análisis frontend

## 📋 Uso en Dispatch Table

```typescript
'development': {
  bundles: ['bundles/development-core', 'bundles/frontend-complete'],
  // cuando Agent_Desarrollador_Frontend está activo
},
'migration': {
  bundles: ['bundles/migration-standard', 'bundles/frontend-complete'],
  // cuando Agent_Migracion_Frontend está activo
}
```

## 🎯 Contexto de Activación

Este bundle se carga automáticamente cuando:
- Request menciona frameworks: React, Vue, Angular, Svelte
- Request menciona: SPA, PWA, component, frontend
- Fase de desarrollo/migración con foco frontend

## 📊 Estimación de Tokens

~28,000 tokens (38 skills × ~736 tokens promedio)
