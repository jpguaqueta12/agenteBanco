---
name: mcp-figma
description: Skill para integración con Figma Design usando MCP Server
version: 1.0.0
category: core
tags:
  - mcp
  - figma
  - design
  - ui
  - components
triggers:
  - figma
  - diseño
  - design system
  - componentes ui
---

# 🎨 MCP Figma - Design Integration

> **Técnica PAL aplicada**: Genera comandos ejecutables → ejecuta con `run_in_terminal` → valida resultados programáticamente.


## Descripción

Skill especializado en integración con Figma para acceder a diseños, componentes, estilos y comentarios.

## MCP Tools Disponibles

### Acceso a Archivos

| Tool | Descripción |
|------|-------------|
| `mcp_figma_get_file` | Obtener estructura completa de un archivo Figma |
| `mcp_figma_get_file_nodes` | Obtener nodos específicos de un archivo |
| `mcp_figma_get_file_versions` | Listar versiones del archivo |
| `mcp_figma_get_file_components` | Obtener componentes del archivo |
| `mcp_figma_get_file_styles` | Obtener estilos definidos |

### Nodos y Elementos

| Tool | Descripción |
|------|-------------|
| `mcp_figma_get_node` | Obtener un nodo específico por ID |
| `mcp_figma_get_node_children` | Obtener hijos de un nodo |
| `mcp_figma_get_images` | Exportar imágenes de nodos |

### Comentarios y Colaboración

| Tool | Descripción |
|------|-------------|
| `mcp_figma_get_comments` | Obtener comentarios del archivo |
| `mcp_figma_post_comment` | Agregar comentario a un archivo |
| `mcp_figma_get_team_projects` | Listar proyectos del equipo |

### Design Tokens

| Tool | Descripción |
|------|-------------|
| `mcp_figma_get_local_variables` | Obtener variables locales (tokens) |
| `mcp_figma_get_published_variables` | Obtener variables publicadas |

---

## Ejemplos de Uso

### Obtener Estructura del Diseño

```yaml
# Obtener archivo completo
- tool: mcp_figma_get_file
  params:
    fileKey: "abc123XYZ"
    depth: 2  # Profundidad de nodos

# Respuesta incluye:
# - document: Estructura del documento
# - components: Componentes definidos
# - styles: Estilos (colores, textos, efectos)
```

### Exportar Assets

```yaml
# Exportar imágenes de componentes
- tool: mcp_figma_get_images
  params:
    fileKey: "abc123XYZ"
    ids: ["1:2", "1:3", "1:4"]  # IDs de nodos
    format: "png"  # png, jpg, svg, pdf
    scale: 2  # @2x para retina
```

### Extraer Design Tokens

```yaml
# Obtener variables/tokens
- tool: mcp_figma_get_local_variables
  params:
    fileKey: "abc123XYZ"

# Resultado típico:
# {
#   "colors": {
#     "primary": "#0066FF",
#     "secondary": "#6B7280"
#   },
#   "spacing": {
#     "xs": "4px",
#     "sm": "8px",
#     "md": "16px"
#   }
# }
```

### Sincronizar Comentarios

```yaml
# Obtener comentarios de revisión
- tool: mcp_figma_get_comments
  params:
    fileKey: "abc123XYZ"

# Agregar comentario de implementación
- tool: mcp_figma_post_comment
  params:
    fileKey: "abc123XYZ"
    message: "✅ Componente implementado en React"
    nodeId: "1:2"
```

---

## Flujo de Trabajo: Figma to Code

```mermaid
flowchart TD
    A[Obtener archivo Figma] --> B[Extraer componentes]
    B --> C[Extraer estilos/tokens]
    C --> D[Exportar assets]
    D --> E[Generar código]
    E --> F{¿Revisar?}
    F -->|Sí| G[Agregar comentario]
    G --> H[Notificar diseñador]
    F -->|No| I[Implementar]
```

---

## Mapeo Figma → Código

### Componentes

| Figma | React | Vue | Angular |
|-------|-------|-----|---------|
| Frame | `<div>` | `<div>` | `<div>` |
| Rectangle | `<div>` con styles | `<div>` | `<div>` |
| Text | `<span>` / `<p>` | `<span>` | `<span>` |
| Group | `<div>` | `<div>` | `<div>` |
| Component | React Component | Vue Component | Angular Component |
| Instance | Component usage | Component usage | Component usage |

### Estilos

| Figma Property | CSS |
|----------------|-----|
| `fills` | `background-color`, `background-image` |
| `strokes` | `border` |
| `effects` | `box-shadow`, `filter` |
| `cornerRadius` | `border-radius` |
| `opacity` | `opacity` |
| `blendMode` | `mix-blend-mode` |

---

## Configuración del MCP Server

```json
{
  "mcpServers": {
    "figma": {
      "command": "npx",
      "args": ["@anthropic-ai/mcp-server-figma"],
      "env": {
        "FIGMA_PERSONAL_ACCESS_TOKEN": "${FIGMA_TOKEN}"
      }
    }
  }
}
```

### Variables de Entorno

```bash
# Token de acceso personal de Figma
export FIGMA_TOKEN="figd_xxxxxxxxxxxx"

# Obtener en: Figma > Settings > Personal Access Tokens
```

---

## Generación de Design Tokens

```typescript
// Convertir Figma styles a CSS variables
interface FigmaColor {
  name: string;
  value: string;
}

function generateCSSVariables(colors: FigmaColor[]): string {
  let css = ':root {\n';
  
  for (const color of colors) {
    const varName = `--color-${color.name.toLowerCase().replace(/\s+/g, '-')}`;
    css += `  ${varName}: ${color.value};\n`;
  }
  
  css += '}\n';
  return css;
}

// Resultado:
// :root {
//   --color-primary: #0066FF;
//   --color-secondary: #6B7280;
//   --color-success: #10B981;
// }
```

---

## Best Practices

| Practice | Description |
|----------|-------------|
| **Naming** | Usar nombres consistentes en Figma |
| **Components** | Diseñar componentes reutilizables |
| **Auto Layout** | Usar para layouts responsivos |
| **Tokens** | Definir variables para colores, spacing |
| **Versioning** | Mantener versiones del archivo |
| **Comments** | Documentar decisiones de diseño |
