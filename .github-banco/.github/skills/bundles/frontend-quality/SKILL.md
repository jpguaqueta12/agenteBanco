---
name: frontend-quality
description: Bundle COMPLETO de skills para desarrollo y análisis Frontend. Incluye TODOS los skills de frontend, accesibilidad y performance.
version: 3.0.0
priority: 3
degreesOfFreedom: 2
category: bundles
includesReferences: false
triggers:
  - frontend
  - quality
source: nttdata-pe-team-ai/.github-private
---

# 🎨 Frontend Quality Bundle

> **Técnica PAL aplicada**: Genera código/comandos ejecutables → ejecuta con `run_in_terminal` → valida resultados programáticamente, en lugar de solo razonar textualmente.


## Descripción

Bundle especializado para **desarrollo y análisis de aplicaciones Frontend**. Combina validaciones de accesibilidad, performance, seguridad y patrones de componentes.

## Skills Incluidos

### Base (Heredados de `core-foundation`)
- `universal-principles`, `anti-hallucination`, `tool-optimization`
- `prompting-techniques`, `memory-system`, `response-format`

### Específicos de Frontend

| Skill | Propósito | Trigger |
|-------|-----------|---------|
| `wcag-validation` | Validación WCAG 2.1 AA | "accesibilidad", "a11y" |
| `core-web-vitals` | LCP, FID, CLS | "performance", "vitals" |
| `xss-csrf-prevention` | Seguridad cliente | "sanitize", "token" |
| `component-patterns` | Atomic Design, Compound | "componente", "pattern" |
| `state-management` | Redux/Zustand/Context | "estado", "store" |
| `responsive-design` | Mobile-first, breakpoints | "responsive", "mobile" |
| `component-testing` | Testing Library, Jest | "test", "spec" |

## Framework Matrix

| Framework | Router | State | Testing | Build |
|-----------|--------|-------|---------|-------|
| **React** | react-router | Redux/Zustand | @testing-library/react | Vite/CRA |
| **Angular** | @angular/router | NgRx/Signals | @angular/testing | Angular CLI |
| **Vue** | vue-router | Pinia/Vuex | @vue/test-utils | Vite |
| **Svelte** | svelte-routing | Stores | @testing-library/svelte | Vite |

## Checklist de Calidad Frontend

### 1. Accesibilidad (WCAG 2.1 AA)

```typescript
const wcagChecklist = {
  // Perceptible
  images: "Todas las imágenes tienen alt descriptivo",
  color: "Contraste mínimo 4.5:1 (texto normal)",
  media: "Videos tienen captions/transcripciones",
  
  // Operable
  keyboard: "Navegación completa por teclado",
  focus: "Indicador de foco visible",
  timing: "No hay límites de tiempo automáticos",
  
  // Comprensible
  language: "lang definido en <html>",
  labels: "Todos los inputs tienen labels asociados",
  errors: "Mensajes de error claros y asociados",
  
  // Robusto
  validation: "HTML válido (W3C)",
  aria: "ARIA usado correctamente"
};
```

### 2. Core Web Vitals

```typescript
const webVitalsThresholds = {
  LCP: { good: 2500, poor: 4000 },   // Largest Contentful Paint
  FID: { good: 100, poor: 300 },     // First Input Delay
  CLS: { good: 0.1, poor: 0.25 },    // Cumulative Layout Shift
  INP: { good: 200, poor: 500 },     // Interaction to Next Paint
  TTFB: { good: 800, poor: 1800 }    // Time to First Byte
};
```

### 3. Seguridad Frontend

```typescript
const securityChecklist = {
  xss: {
    sanitization: "Usar DOMPurify o framework built-in",
    innerHTML: "Evitar innerHTML con datos de usuario",
    eval: "Nunca usar eval() o new Function()"
  },
  csrf: {
    tokens: "Incluir CSRF token en forms/requests",
    sameSite: "Cookies con SameSite=Strict"
  },
  dependencies: {
    audit: "npm audit sin vulnerabilidades altas",
    updates: "Dependencias actualizadas"
  }
};
```

## Workflow de Análisis

```mermaid
graph TD
    A[Detectar Framework] --> B{Framework?}
    B -->|React| C[React patterns]
    B -->|Angular| D[Angular patterns]
    B -->|Vue| E[Vue patterns]
    C --> F[Análisis Componentes]
    D --> F
    E --> F
    F --> G[WCAG Validation]
    G --> H[Core Web Vitals]
    H --> I[Security Check]
    I --> J[Component Testing]
    J --> K[Generar Reporte]
```

## Formato de Reporte

```markdown
# 🎨 Análisis Frontend - [Proyecto]

## Framework Detectado
- **Framework**: React 18.2 / Angular 17 / Vue 3
- **Bundler**: Vite / Webpack
- **Styling**: Tailwind / Styled Components / CSS Modules

## ♿ Accesibilidad (WCAG 2.1 AA)

| Criterio | Estado | Detalle |
|----------|--------|---------|
| 1.1.1 Alt text | ⚠️ | 3 imágenes sin alt |
| 1.4.3 Contraste | ✅ | Ratio 5.2:1 |
| 2.1.1 Keyboard | ✅ | Navegable |

**Score**: 85/100

## ⚡ Core Web Vitals

| Métrica | Valor | Estado |
|---------|-------|--------|
| LCP | 1.8s | ✅ Good |
| FID | 45ms | ✅ Good |
| CLS | 0.15 | ⚠️ Needs Work |

## 🛡️ Seguridad

| Check | Estado | Ubicación |
|-------|--------|-----------|
| XSS (innerHTML) | ⚠️ | UserCard.tsx:32 |
| CSRF Token | ✅ | - |
| npm audit | ✅ | 0 vulns |

## 🧩 Componentes

- **Total**: 45 componentes
- **Atómicos**: 20 (44%)
- **Test Coverage**: 78%

## ✅ Resumen

- **WCAG**: 85/100
- **Performance**: 92/100
- **Security**: 95/100
- **Testing**: 78% coverage
```

## Uso

### En `.agent.md`

```yaml
skills:
  - .github/skills/bundles/frontend-quality
```

### En `_core.instructions.md`

```markdown
---
skills:
  - bundles/frontend-quality
---

# Agent_Analisis_Frontend - Core

> Skills cargados desde bundle. Solo workflows específicos aquí.
```

## Agentes que Usan este Bundle

- `Agent_Analisis_Frontend`
- `Agent_Arquitecto_Frontend`
- `Agent_Desarrollador_Frontend`
- `Agent_QA_Frontend`
