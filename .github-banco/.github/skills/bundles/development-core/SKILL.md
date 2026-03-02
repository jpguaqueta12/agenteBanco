---
name: development-core
description: Bundle CORE para desarrollo de software. Incluye skills de clean code, testing patterns, git workflow y mejores prácticas de desarrollo.
version: 1.0.0
category: bundle
extends: bundles/core-foundation
includes:
  # Core Foundation (heredado)
  - bundles/core-foundation
  
  # Development Skills
  - development/debugging
  - development/debugging-advanced
  - development/refactoring-patterns
  - development/code-smell-catalog
  - development/technical-debt-resolution
  - development/dependency-update-patterns
  - development/code-smells-refactoring
  - development/testing-patterns
  
  # Framework-specific Development
  - development/angular-development
  - development/dotnet-development
  - development/java-spring-development
  - development/nodejs-development
  - development/php-development
  - development/python-development
  - development/react-development
  - development/svelte-development
  - development/vue-development
  
  # Refactoring
  - refactoring/refactoring-strategies
  
  # Code Review Skills
  - code-review/clean-code
  - code-review/clean-code-principles
  - code-review/refactoring-patterns
  - code-review/refactoring-strategies
  - code-review/anti-patterns
  - code-review/anti-patterns-catalog
  
  # Testing Skills
  - testing/test-strategy
  - testing/unit-testing
  - testing/integration-testing
  - testing/test-automation
  
  # DevOps Skills
  - devops/ci-cd-pipelines
  - devops/git-workflow
  - devops/linux-shell
  
  # Resolution Skills
  - resolution/debt-patterns
  - resolution/incident-management
  - resolution/vulnerability-patterns

triggers:
  - desarrollo
  - implementación
  - coding
  - clean code
  - refactoring
  - debugging
  - testing
  - git
  - CI/CD
  - deuda técnica
---

# 💻 Development Core Bundle

> **Técnica PAL aplicada**: Genera código/comandos ejecutables → ejecuta con `run_in_terminal` → valida resultados programáticamente, en lugar de solo razonar textualmente.


## Descripción

Bundle CORE para **agentes de desarrollo** que proporciona capacidades completas de implementación, debugging, testing y DevOps.

## Skills Incluidos

| Categoría | Skills | Propósito |
|-----------|--------|-----------|
| **Development** | 6 skills | Debugging, refactoring, deuda técnica |
| **Code Review** | 6 skills | Clean code, anti-patterns |
| **Testing** | 4 skills | Estrategia y automatización de tests |
| **DevOps** | 3 skills | CI/CD, Git, Shell |

---

## 🎯 Principios de Desarrollo

### Clean Code Principles

```typescript
// ✅ CORRECTO: Nombres descriptivos
function calculateMonthlyPayment(
  principal: number,
  annualInterestRate: number,
  termInMonths: number
): number {
  const monthlyRate = annualInterestRate / 12 / 100;
  const factor = Math.pow(1 + monthlyRate, termInMonths);
  return principal * (monthlyRate * factor) / (factor - 1);
}

// ❌ INCORRECTO: Nombres crípticos
function calc(p: number, r: number, n: number): number {
  const mr = r / 12 / 100;
  const f = Math.pow(1 + mr, n);
  return p * (mr * f) / (f - 1);
}
```

### SOLID Principles

```yaml
solid_principles:
  S - Single Responsibility:
    description: "Una clase debe tener una sola razón para cambiar"
    smell: "Clase con múltiples responsabilidades"
    fix: "Extraer clases especializadas"
    
  O - Open/Closed:
    description: "Abierto para extensión, cerrado para modificación"
    smell: "Múltiples if/switch para nuevos tipos"
    fix: "Usar polimorfismo y estrategia"
    
  L - Liskov Substitution:
    description: "Subtipos deben ser sustituibles por sus tipos base"
    smell: "Override que lanza excepciones o no-op"
    fix: "Revisar jerarquía de herencia"
    
  I - Interface Segregation:
    description: "Interfaces específicas mejor que una general"
    smell: "Implementaciones con métodos vacíos"
    fix: "Dividir interfaz en más pequeñas"
    
  D - Dependency Inversion:
    description: "Depender de abstracciones, no concreciones"
    smell: "new ConcreteClass() en código de negocio"
    fix: "Inyección de dependencias"
```

---

## 🔧 Patrones de Refactoring

### Catálogo de Code Smells

```python
CODE_SMELLS = {
    "bloaters": {
        "long_method": {
            "threshold": 20,  # líneas
            "refactoring": ["Extract Method", "Decompose Conditional"]
        },
        "large_class": {
            "threshold": 500,  # líneas
            "refactoring": ["Extract Class", "Extract Subclass"]
        },
        "primitive_obsession": {
            "indicator": "Múltiples primitivos relacionados",
            "refactoring": ["Replace Data Value with Object", "Introduce Parameter Object"]
        },
        "long_parameter_list": {
            "threshold": 4,  # parámetros
            "refactoring": ["Introduce Parameter Object", "Preserve Whole Object"]
        }
    },
    "oo_abusers": {
        "switch_statements": {
            "indicator": "switch/if-else extensos por tipo",
            "refactoring": ["Replace Conditional with Polymorphism", "Replace Type Code with Subclasses"]
        },
        "refused_bequest": {
            "indicator": "Subclase no usa métodos heredados",
            "refactoring": ["Replace Inheritance with Delegation"]
        }
    },
    "change_preventers": {
        "divergent_change": {
            "indicator": "Una clase cambia por múltiples razones",
            "refactoring": ["Extract Class"]
        },
        "shotgun_surgery": {
            "indicator": "Un cambio requiere modificar muchas clases",
            "refactoring": ["Move Method", "Inline Class"]
        }
    },
    "dispensables": {
        "dead_code": {
            "indicator": "Código no ejecutado",
            "refactoring": ["Remove Dead Code"]
        },
        "speculative_generality": {
            "indicator": "Abstracciones sin uso real",
            "refactoring": ["Collapse Hierarchy", "Inline Class"]
        },
        "duplicate_code": {
            "indicator": "Código repetido",
            "refactoring": ["Extract Method", "Pull Up Method", "Form Template Method"]
        }
    },
    "couplers": {
        "feature_envy": {
            "indicator": "Método usa más datos de otra clase",
            "refactoring": ["Move Method"]
        },
        "inappropriate_intimacy": {
            "indicator": "Clases muy acopladas",
            "refactoring": ["Move Method", "Change Bidirectional to Unidirectional"]
        }
    }
}
```

---

## 🧪 Testing Patterns

### Test Strategy

```yaml
test_pyramid:
  unit_tests:
    coverage_target: 80%
    scope: "Funciones y clases individuales"
    speed: "< 10ms por test"
    isolation: "Mocks para dependencias externas"
    
  integration_tests:
    coverage_target: 60%
    scope: "Interacción entre componentes"
    speed: "< 1s por test"
    real_dependencies: ["database", "cache"]
    mocked: ["external APIs", "message queues"]
    
  e2e_tests:
    coverage_target: "Critical paths"
    scope: "Flujos completos de usuario"
    speed: "< 30s por test"
    environment: "Production-like"

test_patterns:
  arrange_act_assert:
    - arrange: "Setup preconditions and inputs"
    - act: "Execute the code under test"
    - assert: "Verify expected outcomes"
    
  given_when_then:
    - given: "Initial context"
    - when: "Action or event"
    - then: "Expected outcome"
```

### Test Doubles

```typescript
// Mock: Verifica interacciones
const mockEmailService = jest.fn();
mockEmailService.mockReturnValue(true);

// Stub: Retorna valores predefinidos
const stubUserRepository = {
  findById: () => ({ id: 1, name: 'Test User' })
};

// Spy: Observa llamadas reales
const spyLogger = jest.spyOn(console, 'log');

// Fake: Implementación simplificada
class FakeDatabase {
  private data: Map<string, any> = new Map();
  
  save(key: string, value: any) {
    this.data.set(key, value);
  }
  
  find(key: string) {
    return this.data.get(key);
  }
}
```

---

## 🔄 Git Workflow

### Conventional Commits

```bash
# Format: <type>(<scope>): <subject>

# Types
feat:     # Nueva funcionalidad
fix:      # Corrección de bug
docs:     # Cambios en documentación
style:    # Formato (no afecta código)
refactor: # Refactoring
perf:     # Mejoras de performance
test:     # Añadir tests
chore:    # Tareas de mantenimiento
ci:       # Cambios en CI/CD

# Ejemplos
git commit -m "feat(auth): add OAuth2 login support"
git commit -m "fix(api): handle null response from payment service"
git commit -m "refactor(core): extract validation logic to separate module"
```

### Branch Strategy (GitFlow)

```yaml
branches:
  main:
    purpose: "Producción estable"
    protection: "Requiere PR + approvals"
    
  develop:
    purpose: "Integración de features"
    base: main
    
  feature/*:
    purpose: "Desarrollo de nuevas funcionalidades"
    base: develop
    naming: "feature/JIRA-123-description"
    
  release/*:
    purpose: "Preparación de release"
    base: develop
    naming: "release/v1.2.0"
    
  hotfix/*:
    purpose: "Correcciones urgentes en producción"
    base: main
    naming: "hotfix/JIRA-456-critical-fix"
```

---

## 🚀 CI/CD Patterns

### Pipeline Template

```yaml
# .github/workflows/ci.yml
name: CI Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Lint
        run: npm run lint
      
      - name: Test
        run: npm run test:coverage
      
      - name: Build
        run: npm run build
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3

  security:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run security audit
        run: npm audit --audit-level=high
```

---

## Uso en Agentes

### En `.agent.md`

```yaml
skills:
  - .github/skills/bundles/core-foundation
  - .github/skills/bundles/development-core  # Añade capacidades de desarrollo
```

### En Orquestadores

```yaml
# Orchestrator_Desarrollo
bundles:
  - bundles/development-core
```

## Referencias

- Skills incluidos: `.github/skills/development/`, `.github/skills/code-review/`, `.github/skills/testing/`, `.github/skills/devops/`
