---
name: mcp-chrome
description: Skill para integración con Chrome DevTools usando MCP Server
version: 1.0.0
category: core
tags:
  - mcp
  - chrome
  - devtools
  - debugging
  - performance
triggers:
  - chrome
  - devtools
  - debugging
  - network
  - performance
---

# 🌐 MCP Chrome - DevTools Integration

> **Técnica PAL aplicada**: Genera comandos ejecutables → ejecuta con `run_in_terminal` → valida resultados programáticamente.


## Descripción

Skill especializado en integración con Chrome DevTools para debugging, análisis de performance y automatización del navegador.

## MCP Tools Disponibles

### Navegación

| Tool | Descripción |
|------|-------------|
| `mcp_chrome_navigate` | Navegar a una URL |
| `mcp_chrome_reload` | Recargar la página actual |
| `mcp_chrome_go_back` | Ir a la página anterior |
| `mcp_chrome_go_forward` | Ir a la página siguiente |

### Captura Visual

| Tool | Descripción |
|------|-------------|
| `mcp_chrome_screenshot` | Capturar screenshot de la página |
| `mcp_chrome_screenshot_element` | Capturar screenshot de un elemento |
| `mcp_chrome_pdf` | Generar PDF de la página |

### JavaScript Execution

| Tool | Descripción |
|------|-------------|
| `mcp_chrome_evaluate` | Ejecutar JavaScript en el contexto de la página |
| `mcp_chrome_evaluate_handle` | Ejecutar JS y obtener handle al objeto |
| `mcp_chrome_call_function` | Llamar función con argumentos |

### Network Analysis

| Tool | Descripción |
|------|-------------|
| `mcp_chrome_network` | Obtener requests de red |
| `mcp_chrome_network_enable` | Habilitar captura de red |
| `mcp_chrome_network_disable` | Deshabilitar captura de red |
| `mcp_chrome_network_clear` | Limpiar historial de red |
| `mcp_chrome_intercept` | Interceptar y modificar requests |

### DOM Manipulation

| Tool | Descripción |
|------|-------------|
| `mcp_chrome_query_selector` | Seleccionar elemento por CSS |
| `mcp_chrome_query_selector_all` | Seleccionar múltiples elementos |
| `mcp_chrome_get_html` | Obtener HTML de elemento |
| `mcp_chrome_set_html` | Modificar HTML de elemento |

### Performance

| Tool | Descripción |
|------|-------------|
| `mcp_chrome_performance_metrics` | Obtener métricas de performance |
| `mcp_chrome_trace_start` | Iniciar trace de performance |
| `mcp_chrome_trace_stop` | Detener trace |
| `mcp_chrome_coverage` | Obtener code coverage |

### Console

| Tool | Descripción |
|------|-------------|
| `mcp_chrome_console_messages` | Obtener mensajes de consola |
| `mcp_chrome_console_clear` | Limpiar consola |

---

## Ejemplos de Uso

### Debugging de Aplicación Web

```yaml
# Navegar y capturar estado
- tool: mcp_chrome_navigate
  params:
    url: "https://myapp.com"

# Capturar errores de consola
- tool: mcp_chrome_console_messages
  params:
    level: "error"

# Evaluar estado de la aplicación
- tool: mcp_chrome_evaluate
  params:
    expression: "window.__APP_STATE__"
```

### Análisis de Performance

```yaml
# Obtener métricas de Core Web Vitals
- tool: mcp_chrome_performance_metrics
  params:
    metrics: ["LCP", "FID", "CLS", "TTFB"]

# Iniciar trace detallado
- tool: mcp_chrome_trace_start
  params:
    categories: ["devtools.timeline", "loading"]

# Navegar para capturar carga
- tool: mcp_chrome_navigate
  params:
    url: "https://myapp.com"

# Detener trace
- tool: mcp_chrome_trace_stop
  params:
    output: "./performance-trace.json"
```

### Network Debugging

```yaml
# Habilitar captura de red
- tool: mcp_chrome_network_enable

# Navegar
- tool: mcp_chrome_navigate
  params:
    url: "https://myapp.com/api-heavy-page"

# Obtener todas las requests
- tool: mcp_chrome_network
  params:
    filter:
      type: "XHR"
      status: "failed"

# Resultado:
# [
#   { url: "/api/users", status: 500, duration: 234 },
#   { url: "/api/products", status: 404, duration: 45 }
# ]
```

### DOM Inspection

```yaml
# Obtener HTML de un componente
- tool: mcp_chrome_query_selector
  params:
    selector: ".main-content"

- tool: mcp_chrome_get_html
  params:
    selector: ".main-content"
    outerHTML: true
```

---

## Flujo de Trabajo: Performance Audit

```mermaid
flowchart TD
    A[Iniciar trace] --> B[Navegar a página]
    B --> C[Capturar métricas]
    C --> D[Analizar network]
    D --> E[Verificar consola]
    E --> F[Detener trace]
    F --> G{¿Issues?}
    G -->|Sí| H[Documentar problemas]
    G -->|No| I[Generar reporte OK]
    H --> J[Recomendar fixes]
```

---

## Métricas de Performance

### Core Web Vitals

| Métrica | Descripción | Umbral Bueno |
|---------|-------------|--------------|
| **LCP** | Largest Contentful Paint | < 2.5s |
| **FID** | First Input Delay | < 100ms |
| **CLS** | Cumulative Layout Shift | < 0.1 |
| **TTFB** | Time to First Byte | < 800ms |
| **FCP** | First Contentful Paint | < 1.8s |

### Ejemplo de Análisis

```typescript
// Evaluar Core Web Vitals
const expression = `
  new Promise((resolve) => {
    const metrics = {};
    
    // LCP
    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      metrics.lcp = entries[entries.length - 1].startTime;
    }).observe({ entryTypes: ['largest-contentful-paint'] });
    
    // CLS
    let cls = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) {
          cls += entry.value;
        }
      }
      metrics.cls = cls;
    }).observe({ entryTypes: ['layout-shift'] });
    
    setTimeout(() => resolve(metrics), 3000);
  });
`;
```

---

## Configuración del MCP Server

```json
{
  "mcpServers": {
    "chrome": {
      "command": "npx",
      "args": ["@anthropic-ai/mcp-server-chrome"],
      "env": {
        "CHROME_PATH": "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "CHROME_HEADLESS": "true"
      }
    }
  }
}
```

### Opciones de Chrome

```bash
# Modo headless (sin UI)
CHROME_HEADLESS=true

# Con UI visible (debugging)
CHROME_HEADLESS=false

# Puerto de debugging
CHROME_DEBUG_PORT=9222

# Deshabilitar GPU (para CI)
CHROME_DISABLE_GPU=true
```

---

## Casos de Uso Comunes

### 1. Debugging de SPA

```yaml
# Verificar estado de React/Vue/Angular
- tool: mcp_chrome_evaluate
  params:
    expression: |
      // React
      window.__REACT_DEVTOOLS_GLOBAL_HOOK__?.renderers?.size > 0 
      // Vue
      || window.__VUE_DEVTOOLS_GLOBAL_HOOK__
      // Angular
      || window.ng?.getComponent
```

### 2. Captura de Errores

```yaml
# Obtener stack traces completos
- tool: mcp_chrome_console_messages
  params:
    level: "error"
    includeStackTrace: true
```

### 3. Testing Visual

```yaml
# Screenshot para comparación visual
- tool: mcp_chrome_screenshot
  params:
    fullPage: true
    format: "png"
    quality: 100
```

---

## Best Practices

| Practice | Description |
|----------|-------------|
| **Headless** | Usar modo headless en CI/CD |
| **Timeouts** | Configurar timeouts apropiados |
| **Cleanup** | Limpiar network/console después de tests |
| **Isolation** | Usar perfiles de Chrome aislados |
| **Metrics** | Capturar métricas antes/después de cambios |
| **Screenshots** | Documentar estados visuales importantes |
