# 📦 Templates de Entregables para Agentes de Análisis

> **Propósito**: Módulos reutilizables de templates de entregables que estandarizan la salida de los agentes de análisis.
> 
> **Uso**: Los agentes de análisis referencian estos templates para generar outputs consistentes y estructurados.

## 📋 Índice de Entregables

| Archivo | Agente | Descripción |
|---------|--------|-------------|
| [analisis-backend.entregables.md](analisis-backend.entregables.md) | `Agent_Analisis_BackEnd` | Templates para análisis de APIs y servicios backend |
| [analisis-frontend.entregables.md](analisis-frontend.entregables.md) | `Agent_Analisis_Frontend` | Templates para análisis de UI/UX y componentes |
| [analisis-funcional.entregables.md](analisis-funcional.entregables.md) | `Agent_Analisis_Funcional` | Templates para requisitos e historias de usuario |
| [analisis-monolito.entregables.md](analisis-monolito.entregables.md) | `Agent_Analisis_Monolito` | Templates para análisis de monolitos y descomposición |
| [analisis-net.entregables.md](analisis-net.entregables.md) | `Agent_Analisis_NET` | Templates para análisis específico .NET |
| [analisis-rca.entregables.md](analisis-rca.entregables.md) | `Agent_Analisis_RCA` | Templates para Root Cause Analysis y postmortems |
| [analisis-seguridad.entregables.md](analisis-seguridad.entregables.md) | `Agent_Analisis_Seguridad` | Templates para análisis de ciberseguridad |

## 🏗️ Estructura de un Entregable

Cada archivo de entregables contiene:

1. **Metadata del Entregable**: Nombre, versión, descripción
2. **Secciones Obligatorias**: Estructura mínima requerida
3. **Secciones Opcionales**: Extensiones según contexto
4. **Template Markdown**: Plantilla lista para usar
5. **Ejemplos de Uso**: Casos concretos de aplicación

## 📝 Cómo Usar

Los agentes deben:

1. Importar el entregable correspondiente al inicio del análisis
2. Completar las secciones obligatorias
3. Agregar secciones opcionales según hallazgos
4. Guardar el documento con nomenclatura estándar: `{tipo}-{proyecto}-{fecha}.md`

## 🔗 Referencias

- Skills de documentación: `.github/skills/documentation/`
- Bundles de reporting: `.github/skills/bundles/reporting/`

---

**Versión**: 1.0.0 | **Actualizado**: 2026-01
