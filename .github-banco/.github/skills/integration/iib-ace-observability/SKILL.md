---
name: iib-ace-observability
description: Observabilidad y análisis de logs en IBM IIB/ACE. Monitoreo de flows en ejecución, análisis de causa raíz (RCA), detección de anomalías en trazas, interpretación de logs de sistema y de auditoría.
version: 1.0.0
priority: 2
category: integration
includesReferences: true
triggers:
  - logs iib
  - logs ace
  - monitoreo flujo
  - observabilidad iib
  - rca iib
  - causa raíz iib
  - error iib logs
  - traza ace
  - flow exerciser
  - activity log iib
  - iib monitoring
  - ace observability
  - analizar logs integración
---

# 🔭 IIB / ACE — Observabilidad & Análisis de Logs

> **Progressive Disclosure**: Patrones completos en `references/`.

## 🎯 Cuándo Usar

- Análisis de logs de usuario (`mqsierr`, `stderr`, `User Trace`)
- Identificación de causa raíz (RCA) en flujos fallidos
- Monitoreo de flujos activos con Flow Exerciser o Activity Log
- Detección de anomalías en ejecución de flows IIB/ACE
- Análisis de ExceptionList para diagnóstico de errores

## Quick Reference

```
Fuentes de log en IIB/ACE:
──────────────────────────────────────────────────────────────────
Tipo                  | Ruta / Comando                  | Uso
──────────────────────────────────────────────────────────────────
Error del sistema     | /var/mqsi/components/<broker>/  | Fallos críticos del broker
User Trace activo     | mqsiformatlog -i <mqsi.log>     | Trazas detalladas por flujo
mqsierr               | mqsierr <código>                | Descripción de código de error
Activity Log          | Toolkit → Flow → Activity Log   | Mensajes procesados en vivo
ExceptionList ESQL    | InputExceptionList[]            | Lista de excepciones del flujo
──────────────────────────────────────────────────────────────────
```

```esql
-- Lectura de ExceptionList en nodo Catch/Failure
DECLARE ref REFERENCE TO InputExceptionList.*[1];
WHILE LASTMOVE(ref) DO
  DECLARE errorText CHARACTER;
  DECLARE errorCode INTEGER;
  SET errorText = ref.Description;
  SET errorCode = ref.Number;
  -- propagar a auditoría o log
  MOVE ref NEXTSIBLING;
END WHILE;
```

```
Flujo de RCA (Root Cause Analysis):
1. Identificar mensaje fallido (correlationId / messageId)
2. Localizar traza en User Trace o Activity Log
3. Determinar nodo donde ocurrió el fallo (xmi:type + nombre)
4. Leer ExceptionList si el error fue capturado por Catch/Failure
5. Cruzar con ESQL del nodo Compute asociado
6. Documentar: flujo → nodo → error → causa → acción correctiva
```

→ Análisis de logs: [references/log-analysis-patterns.md](references/log-analysis-patterns.md)
→ Causa raíz: [references/rca-patterns.md](references/rca-patterns.md)

## Checklist

- [ ] Identificar fuente de log correcta (mqsierr / User Trace / Activity Log / ExceptionList)
- [ ] Extraer correlationId o messageId para trazabilidad
- [ ] Localizar el nodo específico donde ocurrió el fallo
- [ ] Leer ExceptionList completa (no solo el primer elemento)
- [ ] Cruzar error con módulo ESQL del nodo Compute involucrado
- [ ] Verificar si hay nodo Catch/Failure configurado en el flujo
- [ ] Documentar causa raíz con evidencia del log (sin inferencia)
- [ ] Proponer acción correctiva trazable al artefacto

## Regla Fundamental

> Toda conclusión de RCA debe estar respaldada por evidencia literal del log o del artefacto.
> NO inferir causa raíz sin evidencia. Si la información es insuficiente → documentar como "No Determinable".

## Referencias

| Archivo | Contenido |
|---------|-----------|
| [log-analysis-patterns.md](references/log-analysis-patterns.md) | Tipos de log, comandos, estructura de trazas, lectura de ExceptionList |
| [rca-patterns.md](references/rca-patterns.md) | Metodología RCA, patrones de fallo comunes, guía de diagnóstico |

---
**Versión**: 1.0.0 | **Categoría**: integration
