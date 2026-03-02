---
name: scripts-toolkit
description: Bundle con todas las herramientas de scripts para agentes (validación, generación de documentos, helpers)
version: 3.0.0
priority: 3
degreesOfFreedom: 2
category: bundles
includesReferences: false
triggers:
  - scripts
  - toolkit
source: nttdata-pe-team-ai/.github-private
---

# 🧰 Scripts Toolkit Bundle

> **Técnica PAL aplicada**: Genera código/comandos ejecutables → ejecuta con `run_in_terminal` → valida resultados programáticamente, en lugar de solo razonar textualmente.


## Descripción

Bundle que agrupa todas las herramientas de scripts disponibles para los agentes. Incluye validadores, generadores de documentos y funciones helper.

## Skills Incluidos

| Skill | Categoría | Script | Descripción |
|-------|-----------|--------|-------------|
| [agent-helpers](../core/agent-helpers/SKILL.md) | core | `agent-helpers.ts` | Funciones helper para memoria y delegación |
| [mermaid-validation](../core/mermaid-validation/SKILL.md) | core | `mermaid-validator.ts`, `validate-mermaid-diagrams.js` | Validación de diagramas Mermaid |
| [document-generator](../../documentation/document-generator/SKILL.md) | documentation | `document-generator.py` | Generador de Word, PDF, Excel |
| [cornucopia-generator](../../security/cornucopia-generator/SKILL.md) | security | `cornucopia-generator.py` | Generador de documentos Cornucopia/OWASP |
| [skills-validation](../../devops/skills-validation/SKILL.md) | devops | `validate-skills.ts` | Validación de estructura de skills |
| [python-binary-reader](../../scripts/python-binary-reader/SKILL.md) | scripts | `read_binary_file.py` | Lectura de Excel, Word, PPT, PDF |
| [python-project-scanner](../../scripts/python-project-scanner/SKILL.md) | scripts | `scan_project.py` | Escaneo de proyectos grandes con estimación de tokens |
| [large-analysis-chunking](../../scripts/large-analysis-chunking/SKILL.md) | scripts | `chunk_and_analyze.py` | Chunking + Map-Reduce para análisis >500K tokens |

## Uso Rápido

### Validación

> **⚡ PAL — Ejecutar** con `run_in_terminal` y procesar output:

```bash
# Validar skills
npx ts-node .github/scripts/validate-skills.ts --verbose

# Validar diagramas Mermaid
node .github/scripts/validate-mermaid-diagrams.js ./docs
```

### Generación de Documentos

```bash
# Documento Word
python .github/scripts/document-generator.py --format word --template security-report --output report.docx

# Documento Cornucopia
python .github/scripts/cornucopia-generator.py --input data.json --output-dir ./output
```

### Lectura de Archivos Binarios (🆕)

```bash
# Leer Excel (con límite de filas)
python .github/scripts/read_binary_file.py --file datos.xlsx --max-rows 100

# Leer Word
python .github/scripts/read_binary_file.py --file documento.docx

# Leer PDF (con límite de páginas)
python .github/scripts/read_binary_file.py --file reporte.pdf --max-pages 20

# Leer PowerPoint
python .github/scripts/read_binary_file.py --file presentacion.pptx
```

### Escaneo de Proyectos (🆕)

```bash
# Resumen rápido de un proyecto
python .github/scripts/scan_project.py --path /ruta/proyecto --output summary

# Generar chunks para análisis map-reduce
python .github/scripts/scan_project.py --path /ruta/proyecto --output chunks --chunk-tokens 30000
```

### Chunking de Archivos Grandes (🆕)

```bash
# Dividir archivo grande en chunks
python .github/scripts/chunk_and_analyze.py --file archivo-grande.ts --chunk-size 30000

# Dividir directorio completo
python .github/scripts/chunk_and_analyze.py --dir src/ --chunk-size 30000 --include ".ts,.tsx"
```

## Agentes Recomendados

Este bundle es útil para los siguientes agentes:

| Agente | Uso Principal |
|--------|---------------|
| Agent_Analisis_Seguridad | Cornucopia Generator, Document Generator |
| Agent_CodeReview | Document Generator |
| Agent_Arquitecto_* | Mermaid Validation, Document Generator |
| Agent_QA_* | Document Generator |
| Todos | Agent Helpers, Skills Validation |

## Requisitos

- Node.js 18+
- Python 3.9+
- Dependencias npm: `mermaid`, `@types/node`
- Dependencias pip: `pip install -r .github/scripts/requirements.txt`
  - Incluye: `openpyxl`, `python-docx`, `python-pptx`, `PyPDF2`, `pdfplumber`, `pandas`, `tiktoken`, `chardet`, `reportlab`

## Estructura de Scripts

```
.github/scripts/
├── agent-helpers.ts          # TypeScript - Funciones helper
├── mermaid-validator.ts      # TypeScript - Validador Mermaid
├── validate-mermaid-diagrams.js  # JavaScript - CLI Mermaid
├── document-generator.py     # Python - Generador multi-formato
├── cornucopia-generator.py   # Python - Generador Cornucopia
├── validate-skills.ts        # TypeScript - Validador Skills
├── read_binary_file.py       # Python - Lector de Excel/Word/PPT/PDF (🆕)
├── scan_project.py           # Python - Scanner de proyectos grandes (🆕)
├── chunk_and_analyze.py      # Python - Chunking + Map-Reduce (🆕)
└── requirements.txt          # Python - Dependencias centralizadas (🆕)
```

## Extensibilidad

Para agregar un nuevo script al toolkit:

1. Crear el script en `.github/scripts/`
2. Crear SKILL.md en la categoría apropiada
3. Agregar referencia en este bundle
4. Actualizar documentación
