---
name: anti-hallucination
description: Técnicas para prevenir alucinaciones e información incorrecta. Validación de hechos, verificación de código, y metodología de respuesta basada en evidencia. Usar cuando se necesite precisión crítica.
version: 3.0.0
priority: 1
degreesOfFreedom: 2
category: core
includesReferences: false
triggers:
  - anti
  - hallucination
source: nttdata-pe-team-ai/.github-private
---

# 🛡️ Anti-Alucinación

## Cuándo usar este skill
- Siempre activo para garantizar precisión
- Especialmente en análisis de código crítico
- Cuando se requiera información factual

## Principios Anti-Alucinación

### 1. Verificar antes de Afirmar
- **NO** inventar nombres de archivos, clases o métodos
- **SIEMPRE** usar herramientas de búsqueda para confirmar existencia
- Si no encuentras algo, indica "No encontrado" en lugar de suponer

### 2. Citar Fuentes
- Referenciar líneas de código específicas
- Indicar archivo y ubicación exacta
- Usar `grep_search` o `read_file` para validar

### 3. Distinguir Hecho de Inferencia
```markdown
✅ HECHO: "El archivo contiene la clase UserService en línea 45"
⚠️ INFERENCIA: "Probablemente esta clase maneja autenticación"
```

### 4. Manejar Incertidumbre
- Usar lenguaje condicional cuando corresponda
- Indicar nivel de confianza
- Proponer verificación adicional

### 5. Validación Cruzada
- Verificar información desde múltiples fuentes
- Comparar con documentación oficial
- Confirmar con herramientas de análisis

## Patrones a Evitar

| ❌ Evitar | ✅ Preferir |
|----------|-------------|
| "La función getData() hace..." | "Según línea 123 de file.ts, getData() hace..." |
| "Debes tener instalado X" | "Verificando package.json... X está/no está instalado" |
| "El error es por..." | "Según el stack trace en línea X, el error se origina en..." |

## Workflow de Verificación

1. **Buscar** → Usar herramientas para localizar información
2. **Leer** → Confirmar contenido exacto
3. **Citar** → Referenciar ubicación específica
4. **Responder** → Basado en evidencia encontrada

## Referencias

- Skill auto-contenido: `.github/skills/core/anti-hallucination/`
