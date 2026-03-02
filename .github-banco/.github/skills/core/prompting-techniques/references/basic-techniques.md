# 🎯 Técnicas Básicas de Prompting

> **Referencia detallada**: Zero-shot y Few-shot prompting  
> **Skill principal**: [SKILL.md](../SKILL.md)

---

## 📋 Índice

- [Zero-Shot Prompting](#zero-shot-prompting)
- [Few-Shot Prompting](#few-shot-prompting)
- [Ejemplos Prácticos](#ejemplos-prácticos)

---

## Zero-Shot Prompting

Instrucción directa sin ejemplos. Los LLMs modernos están entrenados para seguir instrucciones.

### Estructura Básica

```markdown
# Prompt
Clasifica el siguiente texto como positivo, negativo o neutro:
Texto: "El nuevo sistema funciona mejor de lo esperado"
Sentimiento:
```

### Mejora: Zero-Shot con Instrucción

Agregar "Piensa paso a paso" activa razonamiento:

```markdown
Clasifica el sentimiento del siguiente texto.
Piensa paso a paso antes de dar tu respuesta final.

Texto: "El producto llegó tarde pero funciona perfectamente"
```

### Cuándo Usar

| ✅ Usar Zero-Shot | ❌ No Usar Zero-Shot |
|-------------------|---------------------|
| Tareas simples y bien definidas | Formato de salida complejo |
| Clasificaciones básicas | Categorías múltiples/ambiguas |
| Traducciones directas | Resultados inconsistentes |
| Sin ejemplos disponibles | Necesita calibración |

---

## Few-Shot Prompting

Proporcionar ejemplos (demostraciones) en el prompt para guiar al modelo.

### Estructura Básica

```markdown
# Prompt con ejemplos
Tarea: Identificar si el código tiene vulnerabilidades de seguridad.

Ejemplo 1:
Código: `query = "SELECT * FROM users WHERE id = " + userId`
Análisis: VULNERABLE - SQL Injection por concatenación
Severidad: CRÍTICA

Ejemplo 2:
Código: `query = "SELECT * FROM users WHERE id = ?"; stmt.setString(1, userId)`
Análisis: SEGURO - Uso de prepared statements
Severidad: N/A

Ahora analiza:
Código: `os.system("rm -rf " + userInput)`
Análisis:
```

### Tips para Few-Shot Efectivo (Min et al., 2022)

| Factor | Importancia | Guía |
|--------|-------------|------|
| **Formato** | 🔴 Alta | Consistente entre ejemplos |
| **Espacio de etiquetas** | 🔴 Alta | Categorías claras y completas |
| **Distribución** | 🟡 Media | Representativa de casos reales |
| **Cantidad** | 🟡 Media | 3-5 ejemplos óptimo |
| **Corrección** | 🟢 Baja | Formato > corrección |

### Cuándo Usar

| ✅ Usar Few-Shot | ❌ No Usar Few-Shot |
|------------------|---------------------|
| Formato específico de salida | Tareas muy simples |
| Clasificaciones multi-categoría | Ejemplos no disponibles |
| Zero-shot inconsistente | Context window limitado |
| Calibrar el modelo | Ejemplos podrían sesgar |

---

## Ejemplos Prácticos

### Clasificación de Severidad de Bugs

```markdown
Clasifica la severidad del bug: CRÍTICA, ALTA, MEDIA, BAJA

Ejemplo 1:
Bug: "SQL Injection permite acceso a toda la base de datos"
Severidad: CRÍTICA

Ejemplo 2:
Bug: "El botón de login no tiene hover state"
Severidad: BAJA

Ejemplo 3:
Bug: "El endpoint /users retorna 500 bajo carga alta"
Severidad: ALTA

Ahora clasifica:
Bug: "El formulario no valida email en frontend"
Severidad:
```

### Generación de Código Consistente

```markdown
Genera un método Java siguiendo este patrón:

Ejemplo:
// Input: crear método que valide email
public boolean validateEmail(String email) {
    if (email == null || email.isBlank()) {
        return false;
    }
    return EMAIL_PATTERN.matcher(email).matches();
}

// Input: crear método que valide teléfono
```

### Análisis de Dependencias

```markdown
Analiza la dependencia y determina si necesita actualización:

Ejemplo 1:
Dependencia: lodash@4.17.15
CVEs: CVE-2020-8203 (Prototype Pollution)
Última versión: 4.17.21
Decisión: ACTUALIZAR - CVE crítico disponible fix

Ejemplo 2:
Dependencia: express@4.18.2
CVEs: Ninguno
Última versión: 4.18.2
Decisión: MANTENER - Ya está en última versión

Ahora analiza:
Dependencia: jackson-databind@2.9.8
```

---

## 📚 Referencias

- [Prompt Engineering Guide - Zero-Shot](https://www.promptingguide.ai/techniques/zeroshot)
- [Prompt Engineering Guide - Few-Shot](https://www.promptingguide.ai/techniques/fewshot)
- Min et al. (2022) - Rethinking the Role of Demonstrations

---

*Última actualización: 2026-01-26*
