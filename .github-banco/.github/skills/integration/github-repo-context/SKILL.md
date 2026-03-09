# Skill: github-repo-context

> **Tipo**: Integration Skill | **Dominio**: GitHub API + IIB/ACE Context Discovery

---

## Propósito

Verificar autenticación GitHub, descubrir repositorios relacionados con IIB/ACE en la cuenta autenticada y extraer artefactos similares (`.msgflow`, `.esql`, `.subflow`, `.wsdl`, `.xsd`) para usarlos como contexto enriquecido en el análisis y generación de código.

---

## Capacidades

- Verificar estado de autenticación GitHub via `gh auth status`
- Listar repositorios de la organización/usuario con temas IIB/ACE
- Buscar archivos de artefactos similares dentro de cada repositorio
- Descargar contenido de artefactos relevantes para usar como contexto
- Construir mapa de contexto cross-repo para alimentar agentes especialistas

---

## Flujo de Autenticación

```bash
# 1. Verificar autenticación
gh auth status

# Si NO autenticado → salida esperada contiene "not logged in" o error
# Si autenticado → continuar con descubrimiento

# 2. Autenticar si es necesario
gh auth login
# Opciones: GitHub.com | GitHub Enterprise
# Protocolo: HTTPS | SSH
```

### Detección de Estado de Autenticación

```typescript
function checkGitHubAuth(): AuthStatus {
  const result = execute('gh auth status');

  if (result.exitCode !== 0 || result.stderr.includes('not logged in')) {
    return {
      authenticated: false,
      message: 'No hay sesión GitHub activa. Ejecutar: gh auth login'
    };
  }

  // Extraer usuario y organización autenticados
  const userMatch = result.stdout.match(/Logged in to .+ as (.+?) /);
  const orgMatch  = result.stdout.match(/Active account: (.+)/);

  return {
    authenticated: true,
    user: userMatch?.[1] ?? 'unknown',
    org:  orgMatch?.[1]  ?? null
  };
}
```

---

## Descubrimiento de Repositorios

### Palabras Clave para Búsqueda

```yaml
keywords:
  topics:   [iib, ace, ibm-integration-bus, app-connect-enterprise, ibm-ace, integration, esql, msgflow]
  name_patterns: ['*iib*', '*ace*', '*integration*', '*flujo*', '*flow*', '*middleware*', '*esb*']
  file_patterns: ['*.msgflow', '*.esql', '*.subflow', '*.wsdl', '*.bar']
```

### Comandos de Descubrimiento

```bash
# Listar repos del usuario/org autenticado
gh repo list --limit 100 --json name,description,topics,updatedAt

# Buscar repos con topic IIB/ACE
gh repo list --topic iib --limit 50 --json name,description,url
gh repo list --topic ace --limit 50 --json name,description,url
gh repo list --topic ibm-integration-bus --limit 50 --json name,description,url

# Buscar dentro de una org específica
gh repo list {ORG} --limit 100 --json name,description,topics

# Buscar archivos .msgflow en un repo
gh api repos/{owner}/{repo}/git/trees/HEAD --recursive \
  | jq '[.tree[] | select(.path | endswith(".msgflow"))]'

# Buscar archivos .esql en un repo
gh api repos/{owner}/{repo}/git/trees/HEAD --recursive \
  | jq '[.tree[] | select(.path | endswith(".esql"))]'
```

---

## Lectura de Artefactos como Contexto (Contenido Completo)

> Los artefactos se leen en su totalidad para que el LLM pueda usar el contenido
> real como referencia al generar análisis, código y documentación.

### Prioridad de Lectura

| Prioridad | Extensión | Límite por repo | Uso en contexto |
|-----------|-----------|-----------------|-----------------|
| 1 — Alta | `.msgflow` | 3 archivos | Patrones de nodos, conexiones, estructura XML completa |
| 2 — Alta | `.esql` | 3 archivos | Módulos ESQL completos: procedimientos, variables, lógica |
| 3 — Media | `.subflow` | 2 archivos | Subflows reutilizables completos |
| 4 — Media | `.wsdl` | 2 archivos | Contratos de servicio, operaciones, tipos completos |
| 5 — Baja | `.xsd` | 1 archivo | Esquemas de datos completos |

### Leer Contenido Completo de Archivo

```bash
# Leer contenido decodificado de un archivo en un repo
gh api "repos/{owner}/{repo}/contents/{path}" --jq '.content' \
  | base64 --decode

# El contenido se almacena en context_artifacts[].content_full
# y se inyecta en el prompt de cada agente downstream
```

### Resultado: context_block Inyectado en Agentes

Una vez leídos los archivos, se construye un bloque markdown estructurado:

```markdown
## Contexto Cross-Repo GitHub (referencia para esta respuesta)

> Los siguientes artefactos provienen de repositorios relacionados en la organización.
> Úsalos como referencia de patrones, estructura y convenciones. No copiar literalmente.

### Flujos de Referencia (.msgflow)

**repo-name/path/FlowName.msgflow** — nodos: [MQInput, Compute, SOAPRequest, TryCatch]
```xml
{contenido completo del .msgflow}
```

### Módulos ESQL de Referencia (.esql)

**repo-name/path/Module_Compute.esql** — módulo: [ModuleName], procs: [Main, buildResponse]
```sql
{contenido completo del .esql}
```
```

Este bloque se antepone al prompt de cada agente como `context_preamble`.

---

## Formato de Salida (Contexto Cross-Repo)

```yaml
github_context:
  auth:
    authenticated: true | false
    user: "nombre-usuario"
    org:  "nombre-org | null"

  repositories_found:
    - name: "repo-name"
      url:  "https://github.com/org/repo"
      relevance: "high | medium | low"
      topics: [iib, integration]
      artifacts:
        msgflows: ["path/to/Flow1.msgflow", "path/to/Flow2.msgflow"]
        esql:     ["path/to/Module1.esql"]
        subflows: []
        wsdl:     ["path/to/service.wsdl"]

  context_artifacts:
    - repo: "repo-name"
      path: "path/to/Flow1.msgflow"
      type: "msgflow"
      content_summary: "Flujo MQ síncrono con nodos SOAPRequest y TryCatch"
      relevant_patterns:
        - "Patrón MQ-SOAP con retry"
        - "Error handling via Catch → MQOutput"

  context_summary: |
    Se encontraron N repositorios relacionados con IIB/ACE.
    Patrones frecuentes detectados: {lista}
    Flujos de referencia disponibles: {lista}
    Módulos ESQL reutilizables: {lista}
```

---

## Comportamiento si NO hay Autenticación

```
⚠️ GitHub no autenticado

Para usar el contexto de repositorios GitHub, necesitas autenticarte:

1. Ejecuta en tu terminal:
   gh auth login

2. Selecciona:
   - ¿Dónde quieres autenticarte? → GitHub.com (o tu GitHub Enterprise)
   - ¿Protocolo preferido? → HTTPS o SSH
   - ¿Autenticar con token? → Sigue las instrucciones

3. Verifica la autenticación:
   gh auth status

4. Una vez autenticado, vuelve a ejecutar tu solicitud.

ℹ️ Sin autenticación, el agente continuará el análisis únicamente
   con los artefactos locales disponibles en el workspace actual.
```

---

## Filtros de Relevancia

```typescript
function scoreRelevance(repo: Repo, currentArtifacts: Artifacts): number {
  let score = 0;

  // Topics IIB/ACE = alta relevancia
  const iibTopics = ['iib', 'ace', 'ibm-integration-bus', 'app-connect-enterprise', 'esql', 'msgflow'];
  score += repo.topics.filter(t => iibTopics.includes(t)).length * 3;

  // Nombre del repo contiene keywords IIB/ACE
  if (/iib|ace|integration|esql|flow/i.test(repo.name)) score += 2;

  // Tiene artefactos del mismo tipo que el proyecto actual
  if (currentArtifacts.hasMsgflow && repo.artifacts.msgflows.length > 0) score += 2;
  if (currentArtifacts.hasEsql    && repo.artifacts.esql.length > 0)     score += 2;
  if (currentArtifacts.hasWsdl    && repo.artifacts.wsdl.length > 0)     score += 1;

  return score; // >= 5 = high, >= 2 = medium, < 2 = low
}
```

---

## Integración con Agentes IIB/ACE

Al encontrar repositorios relevantes, el contexto extraído se pasa a:

| Agente receptor | Uso del contexto |
|-----------------|------------------|
| `Agent_Analisis_IIB_ACE` | Comparar patrones de nodos con repos de referencia |
| `Agent_Arquitecto_IIB_ACE` | Identificar patrones de arquitectura recurrentes en la org |
| `Agent_Desarrollador_IIB_ACE` | Reutilizar módulos ESQL similares como base |
| `Agent_QA_IIB_ACE` | Importar casos de prueba de flujos similares |

---

**Versión**: 1.0.0 | **Dominio**: GitHub + IBM IIB/ACE | **Creado**: 2025-03
