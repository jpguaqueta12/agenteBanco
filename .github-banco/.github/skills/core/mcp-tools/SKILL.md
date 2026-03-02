---
name: mcp-tools
description: Catálogo completo de MCPs y herramientas disponibles para potenciar agentes. Incluye herramientas de seguridad, documentación, testing, browser automation y análisis.
version: 3.0.0
priority: 1
degreesOfFreedom: 2
category: core
includesReferences: false
triggers:
  - mcp
  - tools
source: nttdata-pe-team-ai/.github-private
---

# 🔌 MCP Tools - Catálogo Completo

## Cuándo usar este skill
- Seleccionar MCPs apropiados para tareas específicas
- Integrar herramientas de análisis de código
- Automatizar testing con Playwright
- Obtener documentación actualizada de librerías
- Analizar seguridad de dependencias

---

## MCP Servers Disponibles

| MCP Server | Tipo | Descripción |
|------------|------|-------------|
| `github/github-mcp-server` | http | GitHub API (repos, PRs, issues, code search) |
| `microsoft/playwright-mcp` | stdio | Browser automation y testing |
| `upstash/context7` | http | Documentación de librerías |
| `microsoftdocs/mcp` | http | Microsoft Learn documentation |
| `sequential-thinking` | stdio | Razonamiento secuencial estructurado |
| `com.microsoft/azure` | stdio | Azure resources management |
| `postmanlabs/postman-mcp-server` | stdio | API testing con Postman |
| `figma/mcp-server-guide` | http | Diseño Figma |

---

## MCPs por Categoría

### 🔒 Seguridad y Calidad

| Tool | Descripción | Uso |
|------|-------------|-----|
| `sonarqube_analyze_file` | Análisis estático de archivo | Post-edición de código |
| `sonarqube_list_potential_security_issues` | Security Hotspots y Taint Vulnerabilities | Auditoría de seguridad |
| `mcp_com_sonatype__getComponentVersion` | Análisis de dependencias (quality, license, security) | Evaluar librerías |
| `mcp_com_sonatype__getRecommendedComponentVersions` | Versiones recomendadas por Developer Trust Score | Actualizar dependencias |

### 🌐 GitHub Integration

| Tool | Descripción | Uso |
|------|-------------|-----|
| `mcp_github_search_code` | Búsqueda de código en repositorios | Encontrar patrones/implementaciones |
| `mcp_github_get_commit` | Detalles de commit con diffs | Root Cause Analysis |
| `mcp_github_list_commits` | Listar commits de rama | Análisis de historial |
| `mcp_github_get_file_contents` | Obtener contenido de archivos | Leer código remoto |
| `mcp_github_list_branches` | Listar ramas del repositorio | Gestión de branches |

### 🎭 Browser Automation (Playwright)

| Tool | Descripción | Uso |
|------|-------------|-----|
| `mcp_microsoft_pla_browser_tabs` | Gestionar tabs del browser | Navegación multi-página |
| `mcp_microsoft_pla_browser_evaluate` | Ejecutar JavaScript en página | Testing de UI |
| `mcp_microsoft_pla_browser_console_messages` | Capturar mensajes de consola | Debugging frontend |
| `mcp_microsoft_pla_browser_network_requests` | Capturar network requests | Testing de APIs |
| `mcp_microsoft_pla_browser_run_code` | Ejecutar código Playwright | Automatización E2E |
| `mcp_microsoft_pla_browser_wait_for` | Esperar texto/tiempo | Sincronización de tests |

### 🧠 Razonamiento Estructurado

| Tool | Descripción | Uso |
|------|-------------|-----|
| `mcp_sequential-th_sequentialthinking` | Razonamiento paso a paso estructurado | Análisis complejo, arquitectura, RCA |

### 🔍 Búsqueda y Documentación

| Tool | Descripción | Uso |
|------|-------------|-----|
| `vscode-websearchforcopilot_webSearch` | Búsqueda web actualizada | Información externa |
| `fetch_webpage` | Obtener contenido de URL | Leer documentación web |

### ☕ Java Development

| Tool | Descripción | Uso |
|------|-------------|-----|
| `list_jdks` | Listar JDKs instalados | Verificar ambiente Java |
| `list_mavens` | Listar Maven instalados | Verificar build tools |

### 🐍 Python Environment

| Tool | Descripción | Uso |
|------|-------------|-----|
| `configure_python_environment` | Configurar entorno Python | Setup de proyecto |
| `install_python_packages` | Instalar paquetes pip | Gestión de dependencias |

---

## Uso por Tipo de Agente

### Agentes de Seguridad
```typescript
// Análisis de seguridad obligatorio
await sonarqube_analyze_file({ filePath: "path/to/file" });
await sonarqube_list_potential_security_issues({ filePath: "path/to/file" });
await mcp_com_sonatype__getComponentVersion({ packageUrls: ["pkg:npm/express@4.18.0"] });
```

### Agentes de QA Frontend
```typescript
// Testing con Playwright
await mcp_microsoft_pla_browser_evaluate({ function: "() => document.title" });
await mcp_microsoft_pla_browser_console_messages({ level: "error" });
await mcp_microsoft_pla_browser_network_requests({ includeStatic: false });
```

### Agentes de Análisis/Arquitectura
```typescript
// Razonamiento estructurado
await mcp_sequential-th_sequentialthinking({
  thought: "Analizando arquitectura del sistema...",
  thoughtNumber: 1,
  totalThoughts: 5,
  nextThoughtNeeded: true
});
```

### Agentes de RCA
```typescript
// Análisis de commits
await mcp_github_list_commits({ owner: "org", repo: "repo", sha: "main" });
await mcp_github_get_commit({ owner: "org", repo: "repo", sha: "abc123" });
```

---

## Recomendación de Tools por Agente

| Categoría | Tools Recomendadas |
|-----------|-------------------|
| Análisis | `sonarqube_analyze_file`, `mcp_sequential-th_sequentialthinking` |
| Arquitectura | `mcp_sequential-th_sequentialthinking`, `mcp_com_sonatype__*` |
| Desarrollo | `sonarqube_analyze_file`, `runTests` |
| Seguridad | `sonarqube_list_potential_security_issues`, `mcp_com_sonatype__getComponentVersion` |
| QA Frontend | `mcp_microsoft_pla_browser_*` |
| QA Backend | `mcp_microsoft_pla_browser_network_requests` |
| Migración | `mcp_com_sonatype__getRecommendedComponentVersions` |
| RCA | `mcp_github_get_commit`, `mcp_github_list_commits` |

---

## Skills Especializados por MCP

Para documentación detallada de cada MCP, consulta los skills dedicados:

| MCP Server | Skill Especializado | Descripción |
|------------|---------------------|-------------|
| Playwright | `core/mcp-playwright` | Browser automation, testing E2E, form filling |
| Figma | `core/mcp-figma` | Design integration, tokens, components |
| Chrome | `core/mcp-chrome` | DevTools, debugging, performance |

---

## 🎨 Figma Integration

| Tool | Descripción | Uso |
|------|-------------|-----|
| `mcp_figma_get_file` | Obtener estructura de archivo Figma | Análisis de diseño |
| `mcp_figma_get_node` | Obtener nodo específico | Inspección de componente |
| `mcp_figma_get_images` | Exportar imágenes de nodos | Generación de assets |
| `mcp_figma_get_comments` | Obtener comentarios del archivo | Revisión de feedback |
| `mcp_figma_get_file_components` | Obtener componentes | Design system sync |
| `mcp_figma_get_file_styles` | Obtener estilos | Design tokens |

### Uso típico
```typescript
// Obtener componentes de un archivo Figma
await mcp_figma_get_file({ fileKey: "abc123" });
await mcp_figma_get_images({ fileKey: "abc123", ids: ["1:2"], format: "svg" });
```

---

## 🌐 Chrome DevTools

| Tool | Descripción | Uso |
|------|-------------|-----|
| `mcp_chrome_navigate` | Navegar a URL | Testing de navegación |
| `mcp_chrome_screenshot` | Capturar screenshot | Visual testing |
| `mcp_chrome_evaluate` | Ejecutar JavaScript | Debugging de estado |
| `mcp_chrome_network` | Capturar network requests | API debugging |
| `mcp_chrome_console_messages` | Obtener mensajes consola | Error tracking |
| `mcp_chrome_performance_metrics` | Métricas de performance | Core Web Vitals |

### Uso típico
```typescript
// Debugging de performance
await mcp_chrome_navigate({ url: "https://myapp.com" });
await mcp_chrome_performance_metrics({ metrics: ["LCP", "CLS", "FID"] });
await mcp_chrome_console_messages({ level: "error" });
```

---

## Referencias
- **Skill Playwright**: `core/mcp-playwright`
- **Skill Figma**: `core/mcp-figma`
- **Skill Chrome**: `core/mcp-chrome`
- Inventario completo: `output/inventario-mcp-tools.md`
- Configuración MCP: `.vscode/mcp.json`
