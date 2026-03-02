---
name: mermaid-validation
description: Validación y verificación de diagramas Mermaid
version: 3.0.0
priority: 1
degreesOfFreedom: 2
category: core
includesReferences: false
triggers:
  - mermaid
  - validation
source: nttdata-pe-team-ai/.github-private
---

# 📊 Mermaid Validation Skill

> **Técnica PAL aplicada**: Genera comandos ejecutables → ejecuta con `run_in_terminal` → valida resultados programáticamente.


## Descripción

Este skill proporciona capacidades para validar diagramas Mermaid antes de mostrarlos al usuario, asegurando sintaxis correcta y cumplimiento de guías de estilo. Incluye dos scripts complementarios.

## Scripts Disponibles

### 1. mermaid-validator.ts (TypeScript)

Validador completo con funciones exportables para uso programático.

```typescript
import { validateMermaid, detectDiagramType } from '.github/scripts/mermaid-validator';

const result = await validateMermaid(`
  flowchart TD
    A --> B
`);

if (!result.valid) {
  console.error(result.errors);
}
```

### 2. validate-mermaid-diagrams.js (Node.js)

Script CLI para validar archivos Markdown con bloques Mermaid.

```bash
# Validar todos los archivos en un directorio
node .github/scripts/validate-mermaid-diagrams.js ./docs

# Validar un archivo específico
node .github/scripts/validate-mermaid-diagrams.js ./docs/architecture.md
```

## Tipos de Diagramas Soportados

| Tipo | Keyword | Descripción |
|------|---------|-------------|
| Flowchart | `flowchart`, `graph` | Diagramas de flujo |
| Sequence | `sequenceDiagram` | Diagramas de secuencia |
| Class | `classDiagram` | Diagramas de clases |
| State | `stateDiagram`, `stateDiagram-v2` | Diagramas de estado |
| ER | `erDiagram` | Diagramas entidad-relación |
| Journey | `journey` | Mapas de viaje de usuario |
| Gantt | `gantt` | Diagramas de Gantt |
| Pie | `pie` | Gráficos circulares |
| Git Graph | `gitGraph` | Historial de Git |
| Mindmap | `mindmap` | Mapas mentales |
| Timeline | `timeline` | Líneas de tiempo |
| C4 | `C4Context`, `C4Container`, etc. | Diagramas C4 |

## Interfaz de Validación

```typescript
interface MermaidValidationResult {
  valid: boolean;           // ¿Es válido el diagrama?
  diagramType: string;      // Tipo detectado
  errors: string[];         // Errores encontrados
  warnings: string[];       // Advertencias
  nodeCount: number;        // Cantidad de nodos
  complexity: 'low' | 'medium' | 'high';  // Complejidad
}

interface ValidationOptions {
  maxNodes?: number;              // Máximo de nodos (default: 50)
  requireDescriptions?: boolean;  // ¿Requiere descripciones?
  allowedTypes?: string[];        // Tipos permitidos
  strictMode?: boolean;           // Modo estricto
}
```

## Validaciones Incluidas

### Sintaxis
- ✅ Estructura de diagrama válida
- ✅ Tipo de diagrama reconocido
- ✅ Balanceo de subgraphs y bloques
- ✅ Sintaxis de conexiones (-->, ---|, etc.)

### Estructura
- ✅ Conteo de nodos (warning si excede límite)
- ✅ Complejidad del diagrama
- ✅ Descripciones en nodos (opcional)

### Estilo
- ⚠️ Caracteres Unicode problemáticos (→ vs -->)
- ⚠️ Nodos sin etiqueta descriptiva
- ⚠️ Demasiados nodos en un subgraph

## Uso en Agentes

### Antes de Mostrar un Diagrama

```markdown
## Instrucciones de Validación de Diagramas

1. Antes de mostrar cualquier diagrama Mermaid al usuario:
   - Ejecutar validación con el script
   - Verificar que `valid === true`
   - Revisar warnings para optimizar

2. Si hay errores:
   - Corregir sintaxis
   - Re-validar
   - Solo mostrar cuando esté válido

3. Ejemplo de validación:
   ```bash
   node .github/scripts/validate-mermaid-diagrams.js diagram.md
   ```
```

### Límites Recomendados

| Métrica | Límite | Razón |
|---------|--------|-------|
| Nodos máximos | 50 | Legibilidad |
| Niveles de profundidad | 5 | Complejidad visual |
| Subgraphs | 8 | Organización |
| Conexiones por nodo | 6 | Claridad |

## Funciones Exportadas (TypeScript)

```typescript
// Validación principal
validateMermaid(diagram: string, options?: ValidationOptions): Promise<MermaidValidationResult>

// Detección de tipo
detectDiagramType(diagram: string): string | null

// Conteo de nodos
countNodes(diagram: string): number

// Cálculo de complejidad
calculateComplexity(nodeCount: number, diagram: string): 'low' | 'medium' | 'high'

// Generación de diagrama válido
generateValidDiagram(type: string, data: any): string
```

## Errores Comunes y Soluciones

| Error | Causa | Solución |
|-------|-------|----------|
| `Faltan 'end' para cerrar subgraphs` | Subgraph no cerrado | Agregar `end` |
| `Tipo de diagrama no reconocido` | Keyword incorrecto | Verificar sintaxis inicial |
| `Usar --> en lugar de →` | Unicode arrow | Cambiar a ASCII |
| `Diagrama vacío` | Sin contenido | Agregar nodos y conexiones |

## Integración con Workflow

El workflow `validate-agents.yml` incluye validación automática de Mermaid:

```yaml
- name: Validate Mermaid diagrams
  run: |
    node .github/scripts/validate-mermaid-diagrams.js ./docs
    node .github/scripts/validate-mermaid-diagrams.js ./.github
```

## Best Practices

1. **Validar antes de commit** usando el script CLI
2. **Limitar complejidad** dividiendo diagramas grandes
3. **Usar descripciones** en nodos importantes
4. **Preferir flowchart TD/LR** sobre graph para claridad
5. **Aplicar estilos consistentes** usando directivas %%{init:...}%%
