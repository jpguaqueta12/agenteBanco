---
name: cloud-devops-complete
description: Bundle completo Cloud & DevOps - AWS, Azure, GCP, Kubernetes, Docker, Terraform, CI/CD (GitHub Actions, GitLab), monitoring, infrastructure as code, Linux shell.
version: 3.0.0
priority: 2
degreesOfFreedom: 2
category: bundles
includesReferences: false
triggers:
  - cloud
  - devops
  - kubernetes
  - docker
  - terraform
  - aws
  - azure
source: nttdata-pe-team-ai/.github-private
---

# ☁️ Cloud & DevOps Complete Bundle

Bundle integral para Cloud, DevOps e Infrastructure as Code. Cubre principales clouds, containers y CI/CD.

## 🎯 Skills Incluidos

### AWS
- `cloud/aws` - AWS fundamentals
- `cloud/aws-architecture` - Arquitectura AWS
- `cloud/aws-serverless` - AWS Serverless (Lambda, API Gateway)
- `cloud/aws-containers` - ECS, EKS
- `cloud/aws-storage` - S3, RDS, DynamoDB

### Azure
- `cloud/azure` - Azure fundamentals
- `cloud/azure-architecture` - Arquitectura Azure
- `cloud/azure-functions` - Azure Functions
- `cloud/azure-containers` - AKS, Container Apps
- `cloud/azure-storage` - Blob, Cosmos DB, SQL

### GCP
- `cloud/gcp` - GCP fundamentals
- `cloud/gcp-architecture` - Arquitectura GCP
- `cloud/gcp-serverless` - Cloud Functions, Cloud Run

### Containers & Orchestration
- `devops/docker` - Docker containers
- `devops/docker-patterns` - Patrones Docker
- `devops/kubernetes` - Kubernetes
- `devops/kubernetes-patterns` - K8s patterns
- `devops/helm` - Helm charts

### Infrastructure as Code
- `devops/terraform` - Terraform
- `devops/terraform-patterns` - Terraform patterns
- `devops/ansible` - Ansible
- `devops/pulumi` - Pulumi

### CI/CD
- `devops/github-actions` - GitHub Actions
- `devops/gitlab-ci` - GitLab CI
- `devops/jenkins` - Jenkins
- `devops/azure-devops` - Azure DevOps
- `devops/cicd-patterns` - CI/CD patterns

### Monitoring & Observability
- `devops/monitoring` - Monitoring strategies
- `devops/prometheus` - Prometheus
- `devops/grafana` - Grafana
- `devops/elk-stack` - ELK Stack

### Linux & Shell
- `devops/linux-shell` - Linux shell scripting
- `devops/bash-scripting` - Bash scripting

### DevOps Patterns
- `devops/gitops` - GitOps patterns
- `devops/blue-green-deployment` - Blue-Green deployment
- `devops/canary-deployment` - Canary deployment

## 🤖 Agentes que usan este bundle

- `Agent_DevOps` - DevOps engineer
- `Agent_Arquitecto_Backend` - Backend architecture (cloud patterns)
- `Agent_Arquitecto_Aplicaciones` - Application architecture (cloud native)

## 📋 Uso en Dispatch Table

```typescript
'development': {
  bundles: ['bundles/development-core', 'bundles/cloud-devops-complete'],
  // cuando Agent_DevOps está activo
}
```

## 🎯 Contexto de Activación

Este bundle se carga automáticamente cuando:
- Request menciona: AWS, Azure, GCP, cloud
- Request menciona: Docker, Kubernetes, container
- Request menciona: Terraform, IaC, infrastructure
- Request menciona: CI/CD, GitHub Actions, pipeline
- Request menciona: DevOps, deployment, monitoring

## 📊 Estimación de Tokens

~18,000 tokens (21 skills × ~857 tokens promedio)
