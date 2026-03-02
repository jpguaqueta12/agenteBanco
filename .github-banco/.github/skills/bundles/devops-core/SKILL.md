---
name: devops-core
description: Bundle CORE para DevOps y Platform Engineering. Incluye CI/CD, containerización, IaC, Kubernetes, monitoreo y prácticas DevSecOps.
version: 1.0.0
category: bundle
extends: bundles/core-foundation
includes:
  # Core Foundation (heredado)
  - bundles/core-foundation
  
  # DevOps Skills existentes
  - devops/ci-cd-pipelines
  - devops/dependency-management
  - devops/git-workflow
  - devops/linux-shell
  
  # Infrastructure as Code
  - devops/terraform-patterns
  - devops/bicep-patterns
  - devops/cloudformation-patterns
  
  # Container & Orchestration
  - devops/docker-patterns
  - devops/kubernetes-patterns
  - devops/helm-charts
  
  # Cloud Platforms
  - devops/azure-devops
  - devops/github-actions
  - devops/aws-services
  
  # Security
  - security/devsecops
  - security/container-security
  - security/secrets-management
  
  # Cloud Services
  - cloud/aws-services
  - cloud/azure-services
  
  # DevOps Patterns
  - devops/container-patterns
  - devops/iac-patterns
  - devops/monitoring-patterns
  - devops/skills-validation
  - devops/ci-cd-patterns
  - devops/log-analysis

triggers:
  - devops
  - CI/CD
  - pipeline
  - kubernetes
  - k8s
  - docker
  - container
  - terraform
  - infrastructure
  - deployment
  - monitoreo
  - observability
---

# ⚙️ DevOps Core Bundle

## Descripción

Bundle CORE para **agentes DevOps y Platform Engineering**. Proporciona capacidades completas de CI/CD, containerización, Infrastructure as Code, orquestación con Kubernetes y prácticas de DevSecOps.

## Jerarquía de Herencia

```
┌─────────────────────────────────────────────────────────────────────┐
│                         devops-core                                  │
│                    (DevOps & Platform Bundle)                        │
├─────────────────────────────────────────────────────────────────────┤
│  Extends: core-foundation                                            │
├─────────────────────────────────────────────────────────────────────┤
│  Includes:                                                           │
│  ├── CI/CD Pipelines (GitHub Actions, Azure DevOps, GitLab CI)     │
│  ├── Containerization (Docker, Buildpacks)                          │
│  ├── Orchestration (Kubernetes, Helm)                               │
│  ├── IaC (Terraform, Bicep, Pulumi)                                │
│  ├── Cloud Services (Azure, AWS, GCP)                               │
│  ├── Monitoring (Prometheus, Grafana, Azure Monitor)               │
│  └── DevSecOps (SAST, DAST, Container Scanning)                    │
└─────────────────────────────────────────────────────────────────────┘
```

## Skills Incluidos

### Base (Heredados de core-foundation)
- `universal-principles`, `anti-hallucination`, `tool-optimization`
- `prompting-techniques`, `memory-system`, `response-format`

### CI/CD Pipelines

| Platform | Skills |
|----------|--------|
| **GitHub Actions** | Workflows, composite actions, reusable workflows |
| **Azure DevOps** | YAML pipelines, classic pipelines, releases |
| **GitLab CI** | .gitlab-ci.yml, stages, jobs |

```yaml
# GitHub Actions Example
ci_pipeline:
  build:
    - checkout
    - setup_environment
    - compile
    - test
    - security_scan
  deploy:
    - build_image
    - push_registry
    - deploy_kubernetes
```

### Container Patterns

```yaml
container_patterns:
  dockerfile:
    - multi_stage_builds
    - layer_optimization
    - security_hardening
  docker_compose:
    - local_development
    - service_orchestration
  buildpacks:
    - cloud_native_buildpacks
    - paketo_buildpacks
```

### Kubernetes Patterns

```yaml
kubernetes:
  resources:
    - deployments
    - services
    - ingress
    - configmaps_secrets
    - persistent_volumes
  patterns:
    - rolling_updates
    - blue_green
    - canary_deployments
  helm:
    - chart_development
    - values_management
    - umbrella_charts
  operators:
    - custom_resources
    - controller_patterns
```

### Infrastructure as Code

| Tool | Use Case |
|------|----------|
| **Terraform** | Multi-cloud provisioning |
| **Bicep** | Azure-native IaC |
| **Pulumi** | Programming language IaC |
| **CloudFormation** | AWS-native IaC |

```hcl
# Terraform Pattern Example
module "kubernetes_cluster" {
  source = "./modules/aks"
  
  cluster_name    = var.cluster_name
  node_count      = var.node_count
  node_size       = var.node_size
  
  tags = local.common_tags
}
```

### Monitoring & Observability

```yaml
monitoring_stack:
  metrics:
    - prometheus
    - azure_monitor
    - cloudwatch
  logging:
    - elasticsearch
    - loki
    - azure_log_analytics
  tracing:
    - jaeger
    - zipkin
    - application_insights
  visualization:
    - grafana
    - azure_dashboards
```

### DevSecOps Practices

```yaml
security_gates:
  sast:
    - sonarqube
    - semgrep
    - codeql
  dast:
    - owasp_zap
    - burp_suite
  container_scanning:
    - trivy
    - grype
    - snyk_container
  secrets_detection:
    - gitleaks
    - trufflehog
  compliance:
    - checkov
    - kics
    - opa_policies
```

### Cloud Services

| Cloud | Key Services |
|-------|--------------|
| **Azure** | AKS, App Service, Functions, ACR, Key Vault |
| **AWS** | EKS, ECS, Lambda, ECR, Secrets Manager |
| **GCP** | GKE, Cloud Run, Cloud Functions, Artifact Registry |

## Uso en Agentes

```yaml
# En Agent_DevOps.agent.md
skills:
  bundles:
    - bundles/devops-core
```

## Workflows Soportados

### 1. CI/CD Pipeline Setup
```yaml
workflow: setup-cicd
steps:
  - analyze_project_structure
  - select_ci_platform
  - generate_pipeline_yaml
  - configure_environments
  - setup_secrets
```

### 2. Kubernetes Deployment
```yaml
workflow: k8s-deployment
steps:
  - containerize_application
  - create_helm_chart
  - configure_ingress
  - setup_monitoring
  - deploy_to_cluster
```

### 3. Infrastructure Provisioning
```yaml
workflow: provision-infra
steps:
  - design_architecture
  - write_terraform_modules
  - plan_and_review
  - apply_with_approval
  - configure_monitoring
```
