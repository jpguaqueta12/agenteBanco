---
name: mcp-playwright
description: Skill para automatización de browser con Playwright MCP Server - Incluye Browser Contexts, Isolation y Screenshot por paso
version: 2.0.0
priority: 1
degreesOfFreedom: 2
category: core
includesReferences: true
triggers:
  - playwright mcp
  - browser automation
  - navegación web
  - testing e2e mcp
  - automatizar navegador
source: nttdata-pe-team-ai/.github-private
---

# 🎭 MCP Playwright - Browser Automation

## Descripción

Skill especializado en automatización de navegador usando el MCP Server de Playwright de Microsoft. Implementa **Browser Contexts** para aislamiento de tests y **capturas por cada paso**.

---

## 🔧 Configuración Global

### Timeouts Recomendados

| Contexto | Timeout | Descripción |
|----------|---------|-------------|
| **Test Global** | 60000ms (1 min) | Timeout máximo por test case |
| **Navegación** | 30000ms | Tiempo máximo para cargar página |
| **Espera de elemento** | 10000ms | Tiempo para localizar elementos |
| **Acción** | 5000ms | Click, fill, etc. |

### Configuración MCP Server con Browser Context

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@anthropic-ai/mcp-server-playwright"],
      "env": {
        "PLAYWRIGHT_HEADLESS": "true",
        "PLAYWRIGHT_BROWSER": "chromium",
        "PLAYWRIGHT_TIMEOUT": "60000",
        "PLAYWRIGHT_SCREENSHOT_ON_STEP": "true"
      }
    }
  }
}
```

---

## 🏗️ Browser Contexts - Aislamiento de Tests

### ¿Qué es un Browser Context?

Un **Browser Context** es equivalente a un perfil de incógnito:
- **Aislamiento completo**: cookies, localStorage, sessionStorage separados
- **Sin contaminación**: cada test comienza desde cero
- **Rápido y barato**: crear contextos es más eficiente que crear navegadores

### Beneficios del Aislamiento

| Beneficio | Descripción |
|-----------|-------------|
| **No hay arrastre de fallos** | Si un test falla, no afecta a otros |
| **Fácil debugging** | Puedes ejecutar un solo test múltiples veces |
| **Sin dependencia de orden** | Tests pueden ejecutarse en paralelo |
| **Estado limpio** | Cada test tiene su propio localStorage/cookies |

---

## 📸 Estrategia de Screenshots por Paso

### Patrón: Captura en Cada Paso

```yaml
# PASO 1: Navegar y capturar
- tool: mcp_microsoft_pla_browser_navigate
  params:
    url: "https://app.example.com/login"
    
- tool: mcp_microsoft_pla_browser_take_screenshot
  params:
    path: "screenshots/step-01-navigate-login.png"
    fullPage: true

# PASO 2: Llenar email y capturar
- tool: mcp_microsoft_pla_browser_fill
  params:
    selector: "[data-testid='email-input']"
    value: "user@example.com"
    
- tool: mcp_microsoft_pla_browser_take_screenshot
  params:
    path: "screenshots/step-02-fill-email.png"

# PASO 3: Llenar password y capturar
- tool: mcp_microsoft_pla_browser_fill
  params:
    selector: "[data-testid='password-input']"
    value: "password123"
    
- tool: mcp_microsoft_pla_browser_take_screenshot
  params:
    path: "screenshots/step-03-fill-password.png"

# PASO 4: Submit y capturar resultado
- tool: mcp_microsoft_pla_browser_click
  params:
    selector: "[data-testid='login-button']"

- tool: mcp_microsoft_pla_browser_wait_for
  params:
    text: "Dashboard"
    timeout: 10000
    
- tool: mcp_microsoft_pla_browser_take_screenshot
  params:
    path: "screenshots/step-04-login-success.png"
    fullPage: true
```

---

## 🛠️ MCP Tools Disponibles

### Navegación y Control de Páginas

| Tool | Descripción | Timeout Default |
|------|-------------|-----------------|
| `mcp_microsoft_pla_browser_navigate` | Navegar a URL | 30000ms |
| `mcp_microsoft_pla_browser_go_back` | Página anterior | 5000ms |
| `mcp_microsoft_pla_browser_go_forward` | Página siguiente | 5000ms |
| `mcp_microsoft_pla_browser_close` | Cerrar página | 1000ms |
| `mcp_microsoft_pla_browser_resize` | Redimensionar ventana | 1000ms |
| `mcp_microsoft_pla_browser_tabs` | Gestionar tabs | 5000ms |

### Interacción con Elementos

| Tool | Descripción | Timeout Default |
|------|-------------|-----------------|
| `mcp_microsoft_pla_browser_click` | Click en elemento | 5000ms |
| `mcp_microsoft_pla_browser_type` | Escribir texto | 5000ms |
| `mcp_microsoft_pla_browser_fill` | Llenar campo | 5000ms |
| `mcp_microsoft_pla_browser_select_option` | Seleccionar dropdown | 5000ms |
| `mcp_microsoft_pla_browser_hover` | Hover sobre elemento | 5000ms |
| `mcp_microsoft_pla_browser_drag` | Drag and drop | 10000ms |
| `mcp_microsoft_pla_browser_press_key` | Presionar tecla | 1000ms |

### Captura y Análisis

| Tool | Descripción | Uso Recomendado |
|------|-------------|-----------------|
| `mcp_microsoft_pla_browser_snapshot` | Snapshot de accesibilidad | Verificación A11y |
| `mcp_microsoft_pla_browser_take_screenshot` | Capturar pantalla | **DESPUÉS de cada paso** |
| `mcp_microsoft_pla_browser_console_messages` | Mensajes consola | Debugging |
| `mcp_microsoft_pla_browser_network_requests` | Requests de red | Verificar API calls |

### Ejecución y Esperas

| Tool | Descripción | Timeout Default |
|------|-------------|-----------------|
| `mcp_microsoft_pla_browser_evaluate` | Ejecutar JavaScript | 5000ms |
| `mcp_microsoft_pla_browser_run_code` | Ejecutar código Playwright | 60000ms |
| `mcp_microsoft_pla_browser_wait_for` | Esperar texto/tiempo | Configurable |

### Formularios

| Tool | Descripción | Timeout Default |
|------|-------------|-----------------|
| `mcp_microsoft_pla_browser_fill_form` | Llenar múltiples campos | 10000ms |
| `mcp_microsoft_pla_browser_file_upload` | Subir archivos | 30000ms |
| `mcp_microsoft_pla_browser_handle_dialog` | Manejar diálogos | 5000ms |

---

## 📋 Flujo de Test Case Completo

### Template: Test con Capturas por Paso

```yaml
# ==================================
# TEST CASE: [TC-001] Login exitoso
# Timeout Global: 60 segundos
# ==================================

# SETUP: Crear contexto aislado
- description: "Iniciar browser context aislado"
  tool: mcp_microsoft_pla_browser_navigate
  params:
    url: "about:blank"
    newContext: true  # Nuevo contexto aislado

# PASO 1: Navegación inicial
- step: 1
  description: "Navegar a página de login"
  tool: mcp_microsoft_pla_browser_navigate
  params:
    url: "https://app.example.com/login"
    timeout: 30000
  screenshot: "TC-001/step-01-navigate.png"

# PASO 2: Verificar carga
- step: 2
  description: "Verificar que la página cargó"
  tool: mcp_microsoft_pla_browser_wait_for
  params:
    selector: "[data-testid='login-form']"
    state: "visible"
    timeout: 10000
  screenshot: "TC-001/step-02-page-loaded.png"

# PASO 3: Ingresar credenciales
- step: 3
  description: "Llenar formulario de login"
  actions:
    - tool: mcp_microsoft_pla_browser_fill
      params:
        selector: "[data-testid='email-input']"
        value: "user@example.com"
    - tool: mcp_microsoft_pla_browser_fill
      params:
        selector: "[data-testid='password-input']"
        value: "password123"
  screenshot: "TC-001/step-03-credentials-filled.png"

# PASO 4: Submit
- step: 4
  description: "Hacer click en botón de login"
  tool: mcp_microsoft_pla_browser_click
  params:
    selector: "[data-testid='login-button']"
    timeout: 5000
  screenshot: "TC-001/step-04-click-login.png"

# PASO 5: Verificar resultado
- step: 5
  description: "Verificar redirección a dashboard"
  tool: mcp_microsoft_pla_browser_wait_for
  params:
    url: "**/dashboard"
    timeout: 15000
  screenshot: "TC-001/step-05-dashboard-loaded.png"

# CLEANUP: Cerrar contexto
- description: "Cerrar browser context"
  tool: mcp_microsoft_pla_browser_close
```

---

## 🔄 Flujo de Trabajo

```mermaid
flowchart TD
    A[🆕 Crear Browser Context] --> B[📍 Navegar a URL]
    B --> C[📸 Screenshot Paso 1]
    C --> D{🔧 Interactuar?}
    D -->|Sí| E[⚡ Acción: Click/Fill/etc]
    D -->|No| F[⏳ Esperar elemento]
    E --> G[📸 Screenshot del Paso]
    F --> G
    G --> H{✅ Verificar?}
    H -->|Sí| I[🔍 Assert/Wait]
    H -->|No| J{🔁 Más pasos?}
    I --> K[📸 Screenshot Resultado]
    K --> J
    J -->|Sí| D
    J -->|No| L[🗑️ Cerrar Context]
    L --> M[📊 Generar Reporte]
```

---

## ⚡ Best Practices

### 1. Browser Contexts

| Práctica | Descripción |
|----------|-------------|
| ✅ **Un context por test** | Aislamiento completo entre tests |
| ✅ **Reutilizar browser** | Crear contexts dentro del mismo browser es rápido |
| ✅ **Limpiar al final** | Siempre cerrar el context al terminar |
| ❌ **No compartir state** | Evitar dependencias entre tests |

### 2. Screenshots

| Práctica | Descripción |
|----------|-------------|
| ✅ **Después de cada acción** | Capturar estado post-interacción |
| ✅ **Nombres descriptivos** | `step-XX-descripcion.png` |
| ✅ **fullPage en navegación** | Capturar página completa al navegar |
| ✅ **Organizar por test** | `TC-XXX/step-XX-action.png` |

### 3. Timeouts

| Práctica | Descripción |
|----------|-------------|
| ✅ **Global 60s** | Timeout máximo por test completo |
| ✅ **Navegación 30s** | Permitir tiempo para carga |
| ✅ **Acciones 5s** | Timeout estándar para clicks/fills |
| ✅ **Assertions 10s** | Esperar elementos dinámicos |

### 4. Selectores

| Práctica | Descripción |
|----------|-------------|
| ✅ **data-testid** | Selectores más estables |
| ✅ **role + name** | `getByRole('button', { name: 'Submit' })` |
| ❌ **Evitar XPath** | Frágil ante cambios de estructura |
| ❌ **Evitar CSS complejos** | `.parent > div:nth-child(3)` es frágil |

---

## 📚 Referencias

- [Browser Contexts - Playwright](https://playwright.dev/docs/browser-contexts)
- [Screenshots - Playwright](https://playwright.dev/docs/screenshots)
- [Configuration - Playwright](https://playwright.dev/docs/test-configuration)
- [Test Annotations - Playwright](https://playwright.dev/docs/test-annotations)
