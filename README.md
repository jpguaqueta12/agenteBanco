# 🏦 Agentes Banco — IIB/ACE Implementación Progresiva

Sistema de agentes IA especializados en IBM Integration Bus (IIB) y App Connect Enterprise (ACE).
Implementa el flujo de **Implementación Progresiva de Agentes** end-to-end.

## 🎯 Flujo de Agentes

```
Generación Automática de HUs
          ↓
Generación de Diagramas de Arquitectura
          ↓
Generación de Código
          ↓
Diseño de Pruebas
          ↓
Pruebas Unitarias
```

## 🤖 Agentes

| # | Agente | Fase | Propósito |
|---|--------|------|-----------|
| 0 | `Agent_GeneradorHU_IIB_ACE` | Generación Automática de HUs | Genera HUs con criterios Gherkin desde artefactos o descripción funcional |
| 1 | `Agent_Analisis_IIB_ACE` | Análisis | Parsea `.msgflow`, `.esql`, `.wsdl`, `.xsd` |
| 2 | `Agent_Arquitecto_IIB_ACE` | Generación de Diagramas de Arquitectura | Detecta patrones, genera diagramas de arquitectura de integración |
| 3 | `Agent_Desarrollador_IIB_ACE` | Generación de Código | Implementa ESQL, nodos, subflows, overrides |
| 4 | `Agent_QA_IIB_ACE` | Diseño de Pruebas + Pruebas Unitarias | Plan de pruebas, Flow Exerciser, Postman, smoke tests |
| 5 | `Agent_Documentador_IIB_ACE` | Documentación | 14 secciones audit-ready en Markdown |

## 📂 Estructura

```
agentes-banco/
├── .github-banco/                          # Carpeta privada de agentes
│   ├── agents/
│   │   └── Agentic_Mode.agent.md           # Entry point
│   ├── .github/
│   │   ├── agents/
│   │   │   ├── meta/                       # Agent_Task_Analyzer, Agent_Workflow_Composer
│   │   │   ├── orchestrators/
│   │   │   │   └── Orchestrator_IIB_ACE.agent.md
│   │   │   └── specialists/
│   │   │       ├── Agent_GeneradorHU_IIB_ACE.agent.md
│   │   │       ├── Agent_Analisis_IIB_ACE.agent.md
│   │   │       ├── Agent_Arquitecto_IIB_ACE.agent.md
│   │   │       ├── Agent_Desarrollador_IIB_ACE.agent.md
│   │   │       ├── Agent_QA_IIB_ACE.agent.md
│   │   │       └── Agent_Documentador_IIB_ACE.agent.md
│   │   ├── skills/
│   │   │   ├── core/                       # Skills compartidos
│   │   │   ├── orchestration/              # Skills de orquestación
│   │   │   ├── bundles/                    # Bundles de skills
│   │   │   └── integration/               # 10 skills IIB/ACE específicos
│   │   │       ├── iib-ace-flow-analysis/
│   │   │       ├── iib-ace-esql/
│   │   │       ├── iib-ace-mq-soap/
│   │   │       ├── iib-ace-http-rest/
│   │   │       ├── iib-ace-json/
│   │   │       ├── iib-ace-mapping/
│   │   │       ├── iib-ace-deploy/
│   │   │       ├── iib-ace-documentation/
│   │   │       ├── iib-ace-observability/
│   │   │       └── iib-ace-parallel-processing/
│   │   ├── config/
│   │   │   ├── agent-registry.yml
│   │   │   ├── orchestration-rules.yml
│   │   │   └── workflow-templates.yml
│   │   └── scripts/
│   │       └── generate-trace.js
│   └── package.json
├── .github/
│   └── agents/
│       └── Agent_Banco_IIB_ACE.agent.md   # Agente público GitHub Copilot
├── docs/
│   └── Documentación flujos IIB_ACE.md
├── tests/
│   └── HU_prueba.md
└── output/                                 # Trazabilidad generada
```

## 🚀 Uso

### Ciclo Completo
```
@Agent_Banco_IIB_ACE ciclo completo para: {descripción funcional o HU}
```

### Solo Generar HUs
```
@Agent_Banco_IIB_ACE genera HUs para flujo: {descripción}
```

### Documentar Artefactos Existentes
```
@Agent_Banco_IIB_ACE documenta flujo: {path/to/artifacts}
```

### Implementar Flujo desde HU
```
@Agent_Banco_IIB_ACE implementa: {HU-IIB-ACE-XX}
```

## 🎯 Skills IIB/ACE (10 especializados)

| Skill | Propósito |
|-------|-----------|
| `iib-ace-flow-analysis` | Parseo de `.msgflow` XML, nodos y conexiones |
| `iib-ace-esql` | Patrones ESQL, transformaciones, variables |
| `iib-ace-mq-soap` | Configuración MQ y SOAP/WSDL |
| `iib-ace-http-rest` | Nodos HTTP/REST, manejo de errores |
| `iib-ace-json` | Transformaciones JSON |
| `iib-ace-mapping` | Configuración de Mapping nodes |
| `iib-ace-deploy` | BAR files, deployment, environment overrides |
| `iib-ace-observability` | Logging, monitoreo, RCA patterns |
| `iib-ace-documentation` | Plantilla de documentación (14 secciones) |
| `iib-ace-parallel-processing` | Fan Out/Fan In, Router, Splitter |

## 📋 Principios

- **Sin inferencias**: Extracción literal de artefactos
- **Trazabilidad**: Todo entregable trazable al artefacto fuente
- **Audit-ready**: Documentación en formato auditable
- **Quality Gate**: Mínimo 80% de calidad antes de consolidar
