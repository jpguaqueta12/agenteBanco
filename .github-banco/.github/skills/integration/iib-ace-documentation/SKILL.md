---
name: iib-ace-documentation
description: Generación de documentación técnica estructurada para flujos IBM IIB/ACE. 14 secciones obligatorias, tablas de inventario, diagramas textuales, tabla de variables, ejemplos de mensajes I/O. Audit-ready.
version: 1.0.0
priority: 2
category: integration
includesReferences: true
triggers:
  - documentar flujo iib
  - documentar flujo ace
  - documentación técnica iib
  - generar documentación integration bus
  - audit ready iib
  - transferencia conocimiento iib
  - documentar msgflow
---

# 📑 IIB / ACE — Technical Documentation

> **Progressive Disclosure**: Plantillas completas en `references/`.

## 🎯 Cuándo Usar

- Generación de documentación técnica de flujos IIB/ACE
- Preparación de documentación para auditoría o gobierno TI
- Transferencia de conocimiento entre equipos
- Documentación de integraciones para soporte o arquitectura

## Quick Reference

```markdown
# Estructura Obligatoria (14 secciones):

1.  Inventario de Flujos (tabla)
2.  Documentación por Flujo (descripción + diagrama + nodos)
3.  Documentación por Tipo de Nodo (SOAPInput, MQ, Compute, Timeout, Error)
4.  Transformaciones de Datos
5.  Dependencias Entre Flujos
6.  Sistema de Auditoría y Monitoreo
7.  Tabla Global de Variables
8.  Mensajes de Entrada y Salida
9.  Arquitectura Detectada
10. Validaciones Obligatorias
```

```markdown
# Tabla de Inventario (Sección 1)
| Flujo | Tipo | Dominio | Entrada | Salida | Manejo de Error |
|-------|------|---------|---------|--------|-----------------|

# Diagrama Textual (Sección 2.2)
NodoOrigen (detalle)
   ↓
NodoIntermedio → ESQL: ModuleName
   ↓
NodoDestino (QUEUE_NAME)

# Tabla de Variables (Sección 7)
| Variable | Tipo | Origen | Flujo | Uso | Categoría |
|----------|------|--------|-------|-----|-----------|
```

→ Plantilla completa: [references/documentation-template.md](references/documentation-template.md)
→ Tabla de variables: [references/variable-categories.md](references/variable-categories.md)

## Checklist

- [ ] Sección 1: Tabla de inventario con todos los flujos
- [ ] Sección 2: Descripción + diagrama textual + nodos por flujo
- [ ] Sección 3: Nodos SOAPInput, MQ, Compute, Timeout, Error documentados
- [ ] Sección 4: Transformaciones de datos completas
- [ ] Sección 5: Dependencias entre flujos
- [ ] Sección 6: Auditoría y monitoreo
- [ ] Sección 7: Tabla global de variables con categorías
- [ ] Sección 8: Ejemplos de mensajes I/O
- [ ] Sección 9: Arquitectura detectada
- [ ] Sección 10: Validaciones ejecutadas + sección `⚠ No Determinable`
- [ ] Todo trazable al código fuente
- [ ] Cero inferencias no respaldadas

## Reglas Estrictas

1. Extracción LITERAL — no normalizar, no inferir
2. Si ausente → "No configurado explícitamente en el flujo"
3. Solo diagramas de texto — nunca gráficos
4. Toda afirmación debe rastrearse al artefacto fuente

## Referencias

| Archivo | Contenido |
|---------|-----------|
| [documentation-template.md](references/documentation-template.md) | Plantilla completa de las 14 secciones |
| [variable-categories.md](references/variable-categories.md) | Categorías de variables y ejemplos de tabla |

---
**Versión**: 1.0.0 | **Categoría**: integration
