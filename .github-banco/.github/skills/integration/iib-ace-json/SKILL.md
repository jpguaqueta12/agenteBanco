---
name: iib-ace-json
description: Parseo y transformación de mensajes JSON en IBM IIB/ACE. Dominio JSON/JSONC, árboles de mensaje, ESQL para JSON, iteración de arrays, conversión JSON-XML, validación de estructura.
version: 1.0.0
priority: 2
category: integration
includesReferences: true
triggers:
  - json iib
  - json ace
  - jsonc
  - json domain
  - json parsing iib
  - json array esql
  - for each json
  - json to xml iib
  - dominio json
  - mensaje json iib
  - json esql
---

# 📦 IIB / ACE — JSON Domain & Patterns

> **Progressive Disclosure**: Patrones completos en `references/`.

## 🎯 Cuándo Usar

- Flujos que procesan mensajes JSON (REST/HTTP)
- Transformaciones entre JSON y XML en ESQL
- Iteración de arrays JSON con FOR EACH
- Acceso a campos JSON via árbol `JSONC`
- Validación de estructura JSON en ESQL

## Quick Reference

```esql
-- Árbol JSON en IIB/ACE (dominio JSONC)
-- InputRoot.JSON.Data.[campo]

-- Leer campo simple
DECLARE v_codigo CHARACTER;
SET v_codigo = InputRoot.JSON.Data.codigo;

-- Leer campo anidado
DECLARE v_ciudad CHARACTER;
SET v_ciudad = InputRoot.JSON.Data.direccion.ciudad;

-- Escribir respuesta JSON
SET OutputRoot.JSON.Data.estado = 'PROCESADO';
SET OutputRoot.JSON.Data.codigo = v_codigo;
SET OutputRoot.JSON.Data.timestamp = CAST(CURRENT_TIMESTAMP AS CHARACTER FORMAT 'IU');
```

```esql
-- Iterar array JSON
FOR item AS InputRoot.JSON.Data.items.Item[] DO
  DECLARE v_id CHARACTER;
  SET v_id = item.id;
  -- procesar cada elemento
END FOR;
```

→ Patrones completos JSON: [references/json-patterns.md](references/json-patterns.md)

## Checklist

- [ ] Confirmar `messageDomain = JSON` en nodo de entrada
- [ ] Acceder a campos via `InputRoot.JSON.Data.[campo]`
- [ ] Verificar si hay arrays y usar FOR EACH / Item[]
- [ ] Usar `CAST` para conversión de tipos (INTEGER, DECIMAL, TIMESTAMP)
- [ ] Configurar `OutputRoot.JSON.Data` para respuesta JSON
- [ ] Para conversión JSON→XML: crear árbol `XMLNSC` desde `JSON.Data`
- [ ] Marcar campos ausentes como "No configurado explícitamente en el flujo"

## Regla Fundamental

> El árbol JSON usa `JSONC` internamente. Acceder siempre via `InputRoot.JSON.Data`.
> NO usar `InputRoot.XMLNSC` para mensajes JSON.

## Referencias

| Archivo | Contenido |
|---------|-----------|
| [json-patterns.md](references/json-patterns.md) | Árbol JSONC, acceso a campos, arrays, conversiones, validación |

---
**Versión**: 1.0.0 | **Categoría**: integration
