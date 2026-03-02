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
  hu_generation:
    mode: sequential
    agents: [Agent_GeneradorHU_IIB_ACE]
    inputs: [functional_description, artifact_inventory_optional]
    outputs: [hu_backlog, acceptance_criteria, story_points]
    optional: true  # Solo si se parte de descripción funcional o se necesitan HUs formales

  artifact_analysis:
    mode: sequential
    depends_on: [hu_generation]
    agents: [Agent_Analisis_IIB_ACE]
    inputs: [msgflow_files, esql_modules, subflow_files, wsdl_xsd_files, properties_files]
    outputs: [artifact_inventory, node_map, connection_graph, esql_structure, dependency_list]

  architecture_analysis:
    mode: sequential
    depends_on: [artifact_analysis]
    agents: [Agent_Arquitecto_IIB_ACE]
    inputs: [artifact_inventory, node_map, connection_graph]
    outputs: [integration_patterns, resilience_strategy, transaction_model, audit_monitoring_map]

  implementation:
    mode: sequential
    depends_on: [architecture_analysis]
    agents: [Agent_Desarrollador_IIB_ACE]
    inputs: [user_story, integration_patterns, artifact_inventory]
    outputs: [msgflow_structure, esql_modules_code, error_handling_impl, external_variables, override_files]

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

## 🔄 Implementación de Coordinación

> ⚠️ **CRÍTICO**: Este orquestador DEBE delegar a agentes especialistas usando `smartDelegate` (carga `.agent.md` via `read_file` + ejecución inline).
> Los agentes se ejecutan en orden: Análisis → Arquitectura → Documentación.

```typescript
async function coordinateIIBACEDocumentation(task: IIBACETask, config: OrchestratorConfig): Promise<DocumentationResult> {
  // 1. FASE 1: Análisis estático de artefactos
  const analysisResult = await smartDelegate(
    'Agent_Analisis_IIB_ACE',
    'Análisis Estático IIB/ACE',
    buildAnalysisPrompt(task)
  );

  // 2. FASE 2: Análisis de arquitectura e integración
  const architectureResult = await smartDelegate(
    'Agent_Arquitecto_IIB_ACE',
    'Análisis de Arquitectura de Integración',
    buildArchitecturePrompt(task, analysisResult)
  );

  // 3. FASE 3: Implementación (si tarea incluye desarrollo)
  let implementationResult = null;
  if (task.mode === 'full-sdlc' || task.mode === 'development') {
    implementationResult = await smartDelegate(
      'Agent_Desarrollador_IIB_ACE',
      'Implementación de Flujo IIB/ACE',
      buildImplementationPrompt(task, analysisResult, architectureResult)
    );
  }

  // 4. FASE 4: Plan de pruebas QA (si tarea incluye QA)
  let qaResult = null;
  if (task.mode === 'full-sdlc' || task.mode === 'development') {
    qaResult = await smartDelegate(
      'Agent_QA_IIB_ACE',
      'Plan de Pruebas IIB/ACE',
      buildQAPrompt(task, implementationResult)
    );
  }

  // 5. FASE 5: Generación de documentación estructurada
  const documentationResult = await smartDelegate(
    'Agent_Documentador_IIB_ACE',
    'Generación de Documentación Técnica',
    buildDocumentationPrompt(task, analysisResult, architectureResult)
  );

  return consolidateDocumentation([
    analysisResult, architectureResult,
    implementationResult, qaResult,
    documentationResult
  ]);
}

function buildAnalysisPrompt(task: IIBACETask): string {
  return `## Contexto
Orquestado por: Orchestrator_IIB_ACE
Fase: Análisis Estático de Artefactos

## Artefactos a Analizar
${task.artifacts.map(a => `- ${a.type}: ${a.path}`).join('\n')}

## Tu Responsabilidad
1. Identificar TODOS los flujos (.msgflow), subflows, módulos ESQL
2. Mapear nodos y conexiones de cada flujo
3. Extraer configuraciones literales (sin normalizar, sin inferir)
4. Detectar colas MQ, endpoints SOAP, nodos Timeout
5. Catalogar variables Environment, LocalEnvironment, InputRoot, OutputRoot
6. Identificar manejo de errores (Catch, Failure, TryCatch, Throw)
7. Documentar dependencias entre artefactos

## Reglas Obligatorias
- Extracción LITERAL de todas las configuraciones
- Si un atributo no existe: indicar "No configurado explícitamente en el flujo"
- NO inferir valores por defecto
- NO asumir comportamiento no documentado
`;
}

function buildArchitecturePrompt(task: IIBACETask, analysisResult: AgentResult): string {
  return `## Contexto
Orquestado por: Orchestrator_IIB_ACE
Fase: Análisis de Arquitectura de Integración

## Inventario Previo (Agent_Analisis_IIB_ACE)
${analysisResult.summary}

## Tu Responsabilidad
1. Identificar patrón de integración (Síncrono / Asíncrono / Híbrido / Reintento / Monitor)
2. Documentar estrategia de resiliencia detectada
3. Analizar mecanismo transaccional
4. Documentar modelo de acoplamiento
5. Identificar sistema de auditoría y monitoreo
6. Mapear dependencias entre flujos
7. Detectar subflows reutilizados

## Restricciones
- Solo describir lo implementado en los artefactos
- No inferir intención de negocio
`;
}

function buildDocumentationPrompt(task: IIBACETask, analysisResult: AgentResult, architectureResult: AgentResult): string {
  return `## Contexto
Orquestado por: Orchestrator_IIB_ACE
Fase: Generación de Documentación Técnica

## Análisis Estático Disponible
${analysisResult.full_output}

## Análisis de Arquitectura Disponible
${architectureResult.full_output}

## Tu Responsabilidad
Generar documentación técnica COMPLETA con las 14 secciones obligatorias:
1. Inventario de Flujos Detectados (tabla)
2. Documentación Detallada por Flujo
3. Documentación por Tipo de Nodo (SOAPInput, MQInput/Output, Compute/ESQL, Timeout, Error)
4. Transformaciones de Datos
5. Dependencias Entre Flujos
6. Sistema de Auditoría y Monitoreo
7. Tabla Global de Variables
8. Mensajes de Entrada y Salida
9. Arquitectura Detectada
10. Validaciones Obligatorias
11. Reglas Estrictas aplicadas
12. Nivel de Detalle
13. Comportamiento aplicado
14. Resultado entregado

## Formato Obligatorio
- Markdown jerárquico con tablas técnicas
- Bloques de código para ESQL y configuraciones
- Diagramas textuales de flujo (NO gráficos)
- Secciones numeradas
- Audit-ready y trazable al código fuente
`;
}
```

---

## 🔄 Flujo de Orquestación — Ciclo de Vida Completo

```
[Descripción Funcional / Artefactos IIB/ACE]
        │
        ▼
Agent_GeneradorHU_IIB_ACE       ← FASE 0: Generación Automática de HUs (opcional)
  ├── Genera HUs desde descripción funcional o artefactos
  ├── Produce criterios de aceptación Gherkin
  └── Entrega backlog priorizable
        │
        ▼
Agent_Analisis_IIB_ACE          ← FASE 1: Análisis
  ├── Parsea .msgflow → nodos y conexiones
  ├── Analiza .esql → variables, transformaciones
  ├── Lee .wsdl/.xsd → contratos de servicio
  └── Inventario MQ, endpoints, subflows
        │
        ▼
Agent_Arquitecto_IIB_ACE        ← FASE 2: Generación de Diagramas de Arquitectura
  ├── Detecta patrón de integración
  ├── Analiza resiliencia y reintentos
  ├── Genera diagramas de arquitectura de integración
  └── Identifica dependencias entre flujos
        │
        ▼
Agent_Desarrollador_IIB_ACE     ← FASE 3: Generación de Código
  ├── Genera estructura del msgflow
  ├── Escribe módulos ESQL (validación, transformación, error)
  ├── Configura nodos HTTP/REST/MQ/SOAP
  ├── Implementa TryCatch y manejo de errores
  ├── Crea subflow de auditoría
  └── Diseña variables EXTERNAL + overrides por entorno
        │
        ▼
Agent_QA_IIB_ACE                ← FASE 4: Diseño de Pruebas + Pruebas Unitarias
  ├── Define plan de pruebas y estrategia (Diseño de pruebas)
  ├── Genera casos de prueba positivos/negativos/borde
  ├── Ejecuta pruebas unitarias con Flow Exerciser (Pruebas Unitarias)
  ├── Genera colección Postman / scripts curl
  └── Define smoke tests post-deployment
        │
        ▼
Agent_Documentador_IIB_ACE      ← FASE 5: Documentación
  ├── Genera 14 secciones de documentación
  ├── Construye tablas de inventario y variables
  ├── Produce diagramas textuales de flujo
  └── Entrega Markdown audit-ready
        │
        ▼
[Flujo Implementado + Tests + Documentación + Overrides]
```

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

- [Agent_Analisis_IIB_ACE](../specialists/Agent_Analisis_IIB_ACE.agent.md)
- [Agent_Arquitecto_IIB_ACE](../specialists/Agent_Arquitecto_IIB_ACE.agent.md)
- [Agent_Desarrollador_IIB_ACE](../specialists/Agent_Desarrollador_IIB_ACE.agent.md)
- [Agent_QA_IIB_ACE](../specialists/Agent_QA_IIB_ACE.agent.md)
- [Agent_Documentador_IIB_ACE](../specialists/Agent_Documentador_IIB_ACE.agent.md)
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
- [Especificación Formal IIB/ACE](../../../../../Documentación flujos IIB_ACE.md)
