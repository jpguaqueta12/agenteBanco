---
name: security-complete
description: Bundle completo de seguridad - OWASP Top 10, threat modeling, vulnerability assessment, secure coding, compliance, secrets management, container security, DevSecOps.
version: 3.0.0
priority: 1
degreesOfFreedom: 2
category: bundles
includesReferences: false
triggers:
  - security
  - owasp
  - vulnerability
  - threat
  - compliance
source: nttdata-pe-team-ai/.github-private
---

# 🔒 Security Complete Bundle

Bundle integral para seguridad de aplicaciones. Cubre desde secure coding hasta compliance y DevSecOps.

## 🎯 Skills Incluidos

### OWASP & Vulnerabilities
- `security/owasp-top-10` - OWASP Top 10 actualizado
- `security/owasp-analysis` - Análisis OWASP
- `security/owasp-security` - Prácticas OWASP
- `security/owasp-top10-validation` - Validación OWASP
- `security/vulnerability-assessment` - Evaluación vulnerabilidades
- `security/vulnerability-remediation` - Remediación vulnerabilidades
- `security/vulnerability-testing` - Testing de vulnerabilidades
- `security/vulnerability-scanning` - Escaneo de vulnerabilidades
- `security/cve-analysis` - Análisis CVE

### Threat Modeling & Architecture
- `security/threat-modeling` - Threat modeling
- `security/security-architecture` - Arquitectura segura
- `security/security-by-design` - Security by design
- `security/defense-in-depth` - Defensa en profundidad
- `security/zero-trust` - Zero trust architecture

### Secure Coding & Patterns
- `security/secure-coding` - Secure coding practices
- `security/security-patterns` - Patrones de seguridad
- `security/backend-security-patterns` - Patrones backend security
- `security/frontend-security` - Seguridad frontend
- `security/dotnet-security` - Seguridad .NET

### Secrets & Identity
- `security/secrets-detection` - Detección de secretos
- `security/secrets-management` - Gestión de secretos
- `security/secure-storage` - Almacenamiento seguro
- `security/identity-management` - Identity management

### Compliance & Standards
- `security/compliance-frameworks` - Frameworks compliance
- `security/compliance-standards` - Estándares compliance
- `security/cornucopia-generator` - OWASP Cornucopia

### Network & Container
- `security/network-security` - Seguridad de red
- `security/container-security` - Seguridad contenedores

### DevSecOps & Monitoring
- `security/devsecops` - DevSecOps practices
- `security/siem-analysis` - SIEM y análisis logs
- `security/security-remediation` - Remediación

## 🤖 Agentes que usan este bundle

- `Agent_Analisis_Seguridad` - Análisis de seguridad
- `Agent_Arquitecto_CiberSeguridad` - Arquitectura de ciberseguridad
- `Agent_Resolutor_Vulnerabilidades` - Resolución de vulnerabilidades
- `Agent_DevOps` - DevSecOps

## 📋 Uso en Dispatch Table

```typescript
'security': {
  bundles: ['bundles/security-complete'],
  agents: ['Agent_Analisis_Seguridad', 'Agent_Arquitecto_CiberSeguridad']
},
'support': {
  bundles: ['bundles/backend-security', 'bundles/security-complete'],
  // cuando Agent_Resolutor_Vulnerabilidades está activo
}
```

## 🎯 Contexto de Activación

Este bundle se carga automáticamente cuando:
- Request menciona: OWASP, CVE, vulnerability, security scan
- Request menciona: threat model, secure coding, compliance
- Análisis de seguridad requerido
- Remediación de vulnerabilidades

## 📊 Estimación de Tokens

~22,000 tokens (32 skills × ~688 tokens promedio)
