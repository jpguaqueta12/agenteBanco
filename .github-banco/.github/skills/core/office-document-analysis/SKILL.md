---
name: office-document-analysis
description: Skill para office document analysis
version: 3.0.0
priority: 1
degreesOfFreedom: 2
category: core
includesReferences: false
triggers:
  - office
  - document
  - analysis
source: nttdata-pe-team-ai/.github-private
---

# 📄 Skill: Análisis de Documentos Office

> **Técnica PAL aplicada**: Genera comandos ejecutables → ejecuta con `run_in_terminal` → valida resultados programáticamente.


```yaml
id: office-document-analysis
version: 1.0.0
category: core
triggers:
  - analizar documento office
  - analizar docx
  - analizar xlsx
  - analizar pptx
  - extraer texto word
  - leer excel
  - procesar powerpoint
  - documentos microsoft
```

---

## 📋 Descripción

Skill para análisis y extracción de información de documentos Microsoft Office (.docx, .xlsx, .pptx) y formatos compatibles.

---

## 🎯 Capacidades

### Formatos Soportados

| Formato | Extensiones | Capacidades |
|---------|-------------|-------------|
| **Word** | `.docx`, `.doc` | Texto, tablas, imágenes, estilos |
| **Excel** | `.xlsx`, `.xls`, `.csv` | Hojas, celdas, fórmulas, gráficos |
| **PowerPoint** | `.pptx`, `.ppt` | Diapositivas, notas, texto |
| **PDF** | `.pdf` | Texto, tablas (con limitaciones) |

---

## 🔧 Métodos de Análisis

### 1. Análisis de Word (.docx)

```markdown
## Extracción de Contenido Word

### Estructura del Documento
- **Títulos y encabezados**: Jerarquía H1-H6
- **Párrafos**: Texto principal
- **Tablas**: Datos estructurados
- **Listas**: Numeradas y con viñetas
- **Imágenes**: Descripción y contexto

### Metadatos
- Autor
- Fecha de creación/modificación
- Versión
- Comentarios y revisiones
```

### 2. Análisis de Excel (.xlsx)

```markdown
## Extracción de Contenido Excel

### Por Hoja
1. Nombre de la hoja
2. Rango de datos (A1:Z100)
3. Encabezados de columnas
4. Tipos de datos por columna
5. Fórmulas importantes

### Análisis de Datos
- Identificar tablas estructuradas
- Detectar patrones de datos
- Extraer valores clave
- Identificar relaciones entre hojas
```

### 3. Análisis de PowerPoint (.pptx)

```markdown
## Extracción de Contenido PowerPoint

### Por Diapositiva
1. Título
2. Contenido textual
3. Notas del presentador
4. Elementos visuales (descripción)

### Estructura
- Número total de diapositivas
- Flujo de la presentación
- Puntos clave por sección
```

---

## 📋 Workflow de Análisis

```mermaid
graph TD
    A[Documento Office] --> B{Tipo?}
    B -->|.docx| C[Extraer Texto Word]
    B -->|.xlsx| D[Procesar Hojas Excel]
    B -->|.pptx| E[Analizar Diapositivas]
    B -->|.pdf| F[Extraer Texto PDF]
    
    C --> G[Estructurar Contenido]
    D --> G
    E --> G
    F --> G
    
    G --> H[Generar Resumen]
    H --> I[Identificar Requisitos/Info Clave]
```

---

## 🔍 Patrones de Extracción

### Requisitos desde Documentos

```markdown
## Identificación de Requisitos

### Patrones de Búsqueda
- "El sistema debe..."
- "Se requiere que..."
- "Es necesario..."
- "RF-XXX:", "RNF-XXX:"
- Tablas con columnas: ID, Descripción, Prioridad

### Clasificación Automática
- **Funcionales**: Comportamiento del sistema
- **No Funcionales**: Performance, seguridad, usabilidad
- **Restricciones**: Limitaciones técnicas
```

### Especificaciones Técnicas

```markdown
## Extracción de Especificaciones

### Elementos a Identificar
- Diagramas de arquitectura (descripción)
- Tablas de configuración
- Endpoints de API documentados
- Esquemas de base de datos
- Flujos de proceso
```

---

## 📝 Formato de Salida

```markdown
# Análisis de Documento: [nombre_archivo]

## 📋 Metadatos
- **Tipo**: Word/Excel/PowerPoint
- **Páginas/Hojas/Diapositivas**: X
- **Autor**: [autor]
- **Última modificación**: [fecha]

## 📄 Resumen Ejecutivo
[Resumen de 2-3 párrafos del contenido principal]

## 🔑 Puntos Clave
1. [Punto clave 1]
2. [Punto clave 2]
3. [Punto clave 3]

## 📊 Datos Estructurados Encontrados
[Tablas o datos importantes extraídos]

## ✅ Requisitos Identificados
| ID | Tipo | Descripción | Prioridad |
|----|------|-------------|-----------|
| RF-01 | Funcional | ... | Alta |

## ⚠️ Información Pendiente de Clarificar
- [Ambigüedad 1]
- [Información faltante]
```

---

## 🛠️ Herramientas Recomendadas

### Para Procesamiento
- **fetch_webpage**: Para documentos en URLs
- **read_file**: Para archivos locales (texto plano)
- **run_in_terminal**: Para herramientas CLI de conversión

### Comandos Útiles (si están disponibles)
```bash
# Convertir docx a texto
pandoc documento.docx -t plain -o documento.txt

# Extraer texto de PDF
pdftotext documento.pdf documento.txt
```

---

## 🎯 Casos de Uso

1. **Análisis de Requisitos**: Extraer RFs/RNFs de documentos de especificación
2. **Migración de Documentación**: Convertir documentación legacy
3. **Extracción de Datos**: Obtener información de hojas de cálculo
4. **Análisis de Presentaciones**: Entender propuestas o diseños
5. **Auditoría Documental**: Revisar documentación existente
