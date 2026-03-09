# 🔗 Orchestrator IIB / ACE

> **Tipo**: Orchestrator Agent
> **Versión**: 2.0.0
> **Dominio**: Integración Empresarial IBM IIB / ACE
> **Patrón**: Hierarchical

---

## 📋 Descripción

El **Orchestrator de Integración IIB/ACE** cubre el **ciclo de vida completo** de flujos IBM Integration Bus (IIB) y App Connect Enterprise (ACE): desde el análisis de artefactos y diseño de arquitectura, pasando por la implementación y pruebas, hasta la documentación técnica audit-ready y el deployment.

> **Principio fundamental**: Toda salida debe ser trazable al artefacto fuente. Sin inferencias, sin asumir valores por defecto.

---

## 🤖 Agentes Coordinados

| Agente | Rol | Fase | Prioridad |
|--------|-----|------|-----------|
| `Agent_RepoContext_IIB_ACE` | Verifica autenticación GitHub, descubre repos IIB/ACE y extrae artefactos como contexto cross-repo | Context Discovery | -1 |
| `Agent_GeneradorHU_IIB_ACE` | Generación automática de HUs desde artefactos o descripción funcional | Generación HUs | 0 |
| `Agent_Analisis_IIB_ACE` | Análisis estático de artefactos (.msgflow, .esql, .subflow, .wsdl, .xsd) | Análisis | 1 |
| `Agent_Arquitecto_IIB_ACE` | Patrones de integración, resiliencia, diagramas de arquitectura | Arquitectura | 2 |
| `Agent_Desarrollador_IIB_ACE` | Implementación: ESQL, nodos HTTP/MQ/SOAP, error handling, subflows, overrides | Generación Código | 3 |
| `Agent_QA_IIB_ACE` | Diseño de pruebas, casos positivos/negativos, Flow Exerciser, Pruebas Unitarias | QA / Pruebas | 4 |
| `Agent_Documentador_IIB_ACE` | Documentación técnica estructurada en Markdown — 14 secciones audit-ready | Documentación | 5 |

---

## 🔧 Skills Requeridos

```yaml
skills:
  core:
    - core/universal-principles
    - core/context-engineering
    - core/tool-optimization
    - core/anti-hallucination

  orchestration:
    - orchestration/agent-coordination
    - orchestration/result-aggregation
    - orchestration/workflow-standard

  domain:
    - integration/github-repo-context      # ← NUEVO: context cross-repo desde GitHub
    - integration/iib-ace-flow-analysis
    - integration/iib-ace-esql
    - integration/iib-ace-mq-soap
    - integration/iib-ace-http-rest
    - integration/iib-ace-json
    - integration/iib-ace-mapping
    - integration/iib-ace-deploy
    - integration/iib-ace-documentation
    - integration/iib-ace-observability
    - integration/iib-ace-parallel-processing
```

---

## 📊 Workflows

### Ciclo de Vida Completo (Full SDLC)
```yaml
workflow: iib-ace-full-sdlc
phases:
  github_context_discovery:
    mode: sequential
    priority: -1          # Siempre primero — ninguna otra fase puede ejecutarse antes
    mandatory: true       # ⛔ NO OPCIONAL — no tiene flag optional ni puede ser saltado
    blocking: true        # Si falla o requiere auth → DETENER el pipeline completo
    agents: [Agent_RepoContext_IIB_ACE]
    inputs: []            # Lee gh auth status automáticamente
    outputs:
      - github_context                        # Objeto en memoria para los agentes posteriores
      - output/coincidencias-github.md        # Archivo físico SIEMPRE generado (con o sin resultados)
    precondition_for: [hu_generation, artifact_analysis, architecture_analysis, implementation, qa_testing, documentation_generation]
    on_auth_failure: block_and_request_auth   # ⛔ BLOQUEAR — NO continuar sin decisión explícita del usuario
    user_override: "continuar sin GitHub"     # Única frase que permite continuar sin auth — registrada en el archivo
    description: |
      Verificar autenticación GitHub. Si autenticado, descubrir repos IIB/ACE
      de la organización y extraer artefactos similares (contenido completo) como contexto.
      Si NO autenticado → DETENER pipeline y solicitar gh auth login al usuario.
      El usuario puede responder "continuar sin GitHub" para proceder solo con artefactos locales.
      SIEMPRE genera output/coincidencias-github.md: con repos/artefactos, sin repos, o con decisión del usuario.
      NINGUNA FASE POSTERIOR puede ejecutarse sin que este paso haya completado y creado el archivo.

  hu_generation:
    mode: sequential
    depends_on: [github_context_discovery]   # ← siempre después del contexto GitHub
    agents: [Agent_GeneradorHU_IIB_ACE]
    inputs: [functional_description, artifact_inventory_optional]
    outputs: [hu_backlog, acceptance_criteria, story_points]
    optional: true  # Solo si se parte de descripción funcional o se necesitan HUs formales

  artifact_analysis:
    mode: sequential
    depends_on: [github_context_discovery, hu_generation]   # ← github_context_discovery es REQUERIDO
    agents: [Agent_Analisis_IIB_ACE]
    inputs: [msgflow_files, esql_modules, subflow_files, wsdl_xsd_files, properties_files, github_context]
    outputs: [artifact_inventory, node_map, connection_graph, esql_structure, dependency_list]
    context_injection: |
      Si github_context.has_content = true, incluir al inicio del análisis:
        {github_context.context_block}
      Usar el contenido de los artefactos leídos para:
      - Comparar estructura de nodos con flujos similares encontrados
      - Identificar si el patrón ya existe en la org y referenciarlo
      - Detectar variables EXTERNAL con mismos nombres en otros flujos

  architecture_analysis:
    mode: sequential
    depends_on: [artifact_analysis]
    agents: [Agent_Arquitecto_IIB_ACE]
    inputs: [artifact_inventory, node_map, connection_graph, github_context]
    outputs: [integration_patterns, resilience_strategy, transaction_model, audit_monitoring_map]
    context_injection: |
      Si github_context.has_content = true, incluir al inicio:
        {github_context.context_block}
      Usar el contenido leído para:
      - Identificar patrones arquitectónicos recurrentes en la org
      - Alinear la estrategia de resiliencia con la ya implementada en repos similares
      - Citar repo de referencia al proponer un patrón

  implementation:
    mode: sequential
    depends_on: [architecture_analysis]
    agents: [Agent_Desarrollador_IIB_ACE]
    inputs: [user_story, integration_patterns, artifact_inventory, github_context]
    outputs: [msgflow_structure, esql_modules_code, error_handling_impl, external_variables, override_files]
    context_injection: |
      Si github_context.has_content = true, incluir al inicio:
        {github_context.context_block}
      Usar el contenido leído para:
      - Basar la estructura de módulos ESQL en los encontrados en repos de referencia
      - Reutilizar nombres de variables EXTERNAL si ya existen en la org
      - Citar el archivo de origen cuando se adopte un patrón existente
      - Adaptar (no copiar) el contenido a los requisitos del flujo actual

  qa_testing:
    mode: sequential
    depends_on: [implementation]
    agents: [Agent_QA_IIB_ACE]
    inputs: [user_story, acceptance_criteria, msgflow_structure, input_protocol]
    outputs: [test_plan, test_cases, test_messages, execution_guide, smoke_tests]

  documentation_generation:
    mode: sequential
    depends_on: [artifact_analysis, architecture_analysis]
    agents: [Agent_Documentador_IIB_ACE]
    inputs: [artifact_inventory, node_map, esql_structure, integration_patterns, audit_monitoring_map]
    outputs: [technical_documentation_md, variable_table, flow_inventory_table, io_message_examples]
```

### Solo Análisis y Documentación
```yaml
workflow: iib-ace-full-documentation
phases:
  artifact_analysis:
    agents: [Agent_Analisis_IIB_ACE]
    inputs: [msgflow_files, esql_modules, subflow_files, wsdl_xsd_files]
    outputs: [artifact_inventory, node_map, esql_structure]

  architecture_analysis:
    depends_on: [artifact_analysis]
    agents: [Agent_Arquitecto_IIB_ACE]
    outputs: [integration_patterns, resilience_strategy, audit_monitoring_map]

  documentation_generation:
    depends_on: [artifact_analysis, architecture_analysis]
    agents: [Agent_Documentador_IIB_ACE]
    outputs: [technical_documentation_md, variable_table, flow_inventory_table]
```

### Solo Desarrollo desde HU
```yaml
workflow: iib-ace-development
phases:
  implementation:
    agents: [Agent_Desarrollador_IIB_ACE]
    inputs: [user_story, requirements]
    outputs: [msgflow_structure, esql_modules_code, error_handling_impl, override_files]

  qa_testing:
    depends_on: [implementation]
    agents: [Agent_QA_IIB_ACE]
    outputs: [test_plan, test_cases, execution_guide]
```

### Solo Análisis Estático
```yaml
workflow: iib-ace-static-analysis
phases:
  analysis:
    agents: [Agent_Analisis_IIB_ACE]
    inputs: [msgflow_files, esql_modules]
    outputs: [artifact_inventory, node_map, esql_structure]
```

---

## 📁 Estructura de Output Obligatoria

> ⚠️ **CRÍTICO**: Al coordinar agentes, el orquestador DEBE garantizar que cada agente
> escriba sus entregables en la ruta física correcta con `create_file` / `write_file`.
> Nunca aceptar como "completado" si el contenido solo está en el chat.

```
output/
├── coincidencias-github.md               ← Agent_RepoContext_IIB_ACE (FASE -1, SIEMPRE generado)
└── {HU_ID}/                              ← ID de la HU procesada
    ├── 01_analisis.md                    ← Entregable de Agent_Analisis_IIB_ACE
    ├── 02_arquitectura.md                ← Entregable de Agent_Arquitecto_IIB_ACE
    ├── 03_implementacion/                ← Entregables de Agent_Desarrollador_IIB_ACE
    │   ├── {FlowName}.msgflow.md         ←   Estructura/descripción del msgflow
    │   ├── {Modulo}_Compute.esql         ←   Un archivo por módulo ESQL
    │   └── overrides.properties          ←   Variables EXTERNAL por entorno
    ├── 04_pruebas.md                     ← Entregable de Agent_QA_IIB_ACE
    ├── 05_documentacion.md               ← Entregable de Agent_Documentador_IIB_ACE
    └── trace-{HU_ID}.md                 ← Trazabilidad final
```

> `coincidencias-github.md` se genera **una sola vez por sesión** en la raíz de `output/`. Lista repos y artefactos encontrados o indica explícitamente "Ninguna coincidencia encontrada" si no hay autenticación o repos IIB/ACE disponibles.

**Instrucción al delegar a cada agente especialista**: pasar siempre el parámetro
`output_base_path: output/{HU_ID}/` para que el agente sepa exactamente dónde crear sus archivos.

---

## 📤 Formato de Consolidación

```yaml
iib_ace_documentation_output:
  metadata:
    orchestrator: Orchestrator_IIB_ACE
    workflow: iib-ace-full-documentation
    artefactos_analizados: N
    flujos_documentados: N

  analysis:
    total_flows: N
    total_subflows: N
    total_esql_modules: N
    total_nodes: N
    mq_queues_detected: [lista]
    soap_endpoints_detected: [lista]
    timeout_nodes_detected: [lista]

  architecture:
    integration_pattern: "Síncrono | Asíncrono | Híbrido | Reintento | Monitor"
    resilience_strategy: descripción
    transaction_model: descripción
    coupling_model: "Acoplado | Desacoplado | Semi-desacoplado"

  documentation:
    output_file: "[nombre-flujo]-documentacion.md"
    sections_completed: 14
    variables_catalogued: N
    io_examples_generated: N
    non_determinable_items: N

  quality_gate:
    github_context_file_exists: true | false   # output/coincidencias-github.md debe existir siempre
    all_flows_documented: true | false
    all_nodes_included: true | false
    exceptions_documented: true | false
    retries_documented: true | false
    environment_vars_documented: true | false
    variable_table_included: true | false
    dependencies_included: true | false
```

---

## 🔗 Handoffs

```yaml
handoffs:
  from_external:
    receives:
      - msgflow_files
      - esql_modules
      - subflow_files
      - wsdl_xsd_schemas
      - properties_files

  to_arquitectura:
    trigger: "documentation complete"
    target: Orchestrator_Diseño
    payload:
      integration_patterns: [...]
      architecture_findings: [...]

  to_soporte:
    trigger: "critical issues found"
    target: Orchestrator_Soporte
    payload:
      missing_error_handling: [...]
      undocumented_queues: [...]
```

---

## ⚙️ Configuración de Integración

```yaml
iib_ace_config:
  analysis_rules:
    literal_extraction: true
    no_inference: true
    no_default_assumption: true
    no_business_logic_interpretation: true

  quality_gate:
    all_flows_required: true
    all_nodes_required: true
    exceptions_required: true
    variable_table_required: true
    min_sections: 14

  output_format:
    type: markdown
    hierarchical: true
    audit_ready: true
    traceable_to_source: true

  non_determinable_policy:
    action: document_explicitly
    format: |
      # ⚠ Información No Determinable
      - Elemento:
      - Motivo:
      - Archivo faltante:
```

---

## 📚 Instrucciones de Uso

### Documentación Completa de Proyecto IIB/ACE
```
@Orchestrator_IIB_ACE documenta flujos IIB/ACE en: {path/to/artifacts}
```

### Solo Análisis de Artefactos
```
@Orchestrator_IIB_ACE analiza flujos: {path/to/msgflow}
```

### Documentar Flujo Específico
```
@Orchestrator_IIB_ACE documenta flujo: {FlowName.msgflow}
```

### Implementar Flujo desde HU
```
@Orchestrator_IIB_ACE implementa HU: {descripción o archivo HU}
```

### Generar Plan de Pruebas
```
@Orchestrator_IIB_ACE genera pruebas para: {FlowName} con criterios: {criterios}
```

### Ciclo Completo (SDLC)
```
@Orchestrator_IIB_ACE ciclo completo para HU: {archivo HU} sobre flujo: {FlowName}
```

### Auditoría de Integración
```
@Orchestrator_IIB_ACE audita integración: {project_path}
```

---

## 🔗 Referencias

- [Agent_RepoContext_IIB_ACE](../specialists/Agent_RepoContext_IIB_ACE.agent.md)
- [Agent_Analisis_IIB_ACE](../specialists/Agent_Analisis_IIB_ACE.agent.md)
- [Agent_Arquitecto_IIB_ACE](../specialists/Agent_Arquitecto_IIB_ACE.agent.md)
- [Agent_Desarrollador_IIB_ACE](../specialists/Agent_Desarrollador_IIB_ACE.agent.md)
- [Agent_QA_IIB_ACE](../specialists/Agent_QA_IIB_ACE.agent.md)
- [Agent_Documentador_IIB_ACE](../specialists/Agent_Documentador_IIB_ACE.agent.md)
- [Skill: github-repo-context](../../skills/integration/github-repo-context/SKILL.md)
- [Skill: iib-ace-flow-analysis](../../skills/integration/iib-ace-flow-analysis/SKILL.md)
- [Skill: iib-ace-esql](../../skills/integration/iib-ace-esql/SKILL.md)
- [Skill: iib-ace-mq-soap](../../skills/integration/iib-ace-mq-soap/SKILL.md)
- [Skill: iib-ace-http-rest](../../skills/integration/iib-ace-http-rest/SKILL.md)
- [Skill: iib-ace-json](../../skills/integration/iib-ace-json/SKILL.md)
- [Skill: iib-ace-mapping](../../skills/integration/iib-ace-mapping/SKILL.md)
- [Skill: iib-ace-deploy](../../skills/integration/iib-ace-deploy/SKILL.md)
- [Skill: iib-ace-documentation](../../skills/integration/iib-ace-documentation/SKILL.md)
- [Skill: iib-ace-observability](../../skills/integration/iib-ace-observability/SKILL.md)
- [Skill: iib-ace-parallel-processing](../../skills/integration/iib-ace-parallel-processing/SKILL.md)
- Especificación Formal IIB/ACE: `docs/Documentación flujos IIB_ACE.md`
