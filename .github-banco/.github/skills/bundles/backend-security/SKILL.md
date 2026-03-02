---
name: backend-security
description: Bundle COMPLETO de skills para seguridad. Incluye TODOS los skills de security/ - OWASP, Zero Trust, compliance, vulnerabilidades.
version: 3.0.0
priority: 3
degreesOfFreedom: 2
category: bundles
includesReferences: false
triggers:
  - backend
  - security
source: nttdata-pe-team-ai/.github-private
---

# 🛡️ Backend Security Bundle

## Descripción

Bundle especializado en **seguridad de aplicaciones Backend**. Implementa validaciones OWASP Top 10, detección de secretos, análisis CVE y patrones de seguridad.

## Skills Incluidos

### Base (Heredados de `core-foundation`)
- `universal-principles`, `anti-hallucination`, `tool-optimization`
- `prompting-techniques`, `memory-system`, `response-format`

### Específicos de Seguridad

| Skill | Propósito | Trigger |
|-------|-----------|---------|
| `owasp-top10-validation` | Validación OWASP 2021 | Siempre en análisis |
| `secrets-detection` | Detectar credenciales hardcoded | "secrets", "credentials" |
| `cve-analysis` | Análisis de CVEs en dependencias | "vulnerabilidad", "CVE" |
| `authentication-patterns` | OAuth2, JWT, MFA | "autenticación", "login" |
| `authorization-patterns` | RBAC, ABAC, policies | "autorización", "permisos" |
| `encryption-standards` | AES-256, TLS 1.3, hashing | "cifrado", "encryption" |
| `secure-coding` | Prácticas de código seguro | "secure", "sanitize" |

## OWASP Top 10 (2021)

| ID | Nombre | Validación | Severidad |
|----|--------|------------|-----------|
| A01 | Broken Access Control | Verificar AuthZ en endpoints | CRÍTICO |
| A02 | Cryptographic Failures | TLS, hashing, encryption | CRÍTICO |
| A03 | Injection | SQL, NoSQL, LDAP, OS Command | CRÍTICO |
| A04 | Insecure Design | Threat modeling, secure SDLC | ALTO |
| A05 | Security Misconfiguration | Headers, CORS, defaults | ALTO |
| A06 | Vulnerable Components | CVE en dependencias | ALTO |
| A07 | Auth Failures | Session, brute force, MFA | CRÍTICO |
| A08 | Data Integrity Failures | Deserialización, CI/CD | ALTO |
| A09 | Security Logging Failures | Audit logs, monitoring | MEDIO |
| A10 | SSRF | Server-Side Request Forgery | ALTO |

## Security Checklist

### A03: Injection Prevention

```typescript
// ❌ Vulnerable
const query = `SELECT * FROM users WHERE id = '${userId}'`;

// ✅ Parameterized Query
const query = 'SELECT * FROM users WHERE id = ?';
const result = await db.query(query, [userId]);

// ✅ ORM (TypeORM example)
const user = await userRepo.findOne({ where: { id: userId } });
```

### A07: Authentication Patterns

```typescript
// JWT Best Practices
const jwtConfig = {
  algorithm: 'RS256',           // Asymmetric
  expiresIn: '15m',             // Short-lived access token
  issuer: 'api.myapp.com',      // Validate issuer
  audience: 'myapp-client',     // Validate audience
};

// Password Storage
const hashPassword = async (password: string) => {
  return bcrypt.hash(password, 12); // Cost factor 12+
};
```

### A02: Cryptographic Standards

```typescript
// ✅ Approved
const crypto = {
  symmetric: 'AES-256-GCM',     // Encryption
  asymmetric: 'RSA-2048',       // Minimum
  hashing: 'SHA-256',           // Or SHA-3
  password: 'bcrypt/Argon2id',  // Password hashing
  tls: 'TLS 1.3',               // Transport
};

// ❌ Deprecated
const deprecated = ['MD5', 'SHA1', 'DES', 'RC4', 'TLS 1.0/1.1'];
```

## Workflow de Análisis de Seguridad

```mermaid
graph TD
    A[Código Fuente] --> B[SAST - Static Analysis]
    B --> C{Secrets?}
    C -->|Sí| D[🚨 Alert + Rotate]
    C -->|No| E[OWASP Checks]
    E --> F[Dependency Scan]
    F --> G{CVE?}
    G -->|Crítico| H[🚨 Block Deploy]
    G -->|Alto/Medio| I[⚠️ Create Issue]
    G -->|Bajo/None| J[Continue]
    H --> K[Remediation]
    I --> K
    J --> L[Security Report]
    K --> L
```

## Formato de Reporte de Seguridad

```markdown
# 🛡️ Security Assessment Report

## Resumen Ejecutivo

| Categoría | Crítico | Alto | Medio | Bajo |
|-----------|---------|------|-------|------|
| OWASP | 2 | 3 | 5 | 8 |
| CVE | 1 | 2 | 4 | 10 |
| Secrets | 0 | 0 | 0 | 0 |
| **Total** | **3** | **5** | **9** | **18** |

## 🚨 Hallazgos Críticos

### 1. SQL Injection (A03:2021)

- **Ubicación**: `UserRepository.java:45`
- **Descripción**: Query con concatenación de strings
- **Impacto**: Acceso no autorizado a DB
- **Remediación**: Usar PreparedStatement
- **CVSSv3**: 9.8 CRITICAL

```java
// Vulnerable
String query = "SELECT * FROM users WHERE id = '" + id + "'";

// Remediación
String query = "SELECT * FROM users WHERE id = ?";
PreparedStatement ps = conn.prepareStatement(query);
ps.setString(1, id);
```

### 2. Broken Authentication (A07:2021)

- **Ubicación**: `AuthController.java:78`
- **Descripción**: Sin rate limiting en login
- **Impacto**: Brute force attacks
- **Remediación**: Implementar rate limiter
- **CVSSv3**: 7.5 HIGH

## 📦 Dependencias Vulnerables

| Dependencia | Versión Actual | CVE | Severidad | Versión Fix |
|-------------|----------------|-----|-----------|-------------|
| log4j-core | 2.14.1 | CVE-2021-44228 | CRÍTICO | 2.17.1 |
| spring-boot | 2.5.0 | CVE-2022-22965 | CRÍTICO | 2.6.6 |

## ✅ Recomendaciones

1. **Inmediato (24h)**: Actualizar log4j y spring-boot
2. **Esta semana**: Refactorizar queries a PreparedStatement
3. **Sprint actual**: Implementar rate limiting
4. **Backlog**: Security training para el equipo
```

## Uso

### En `.agent.md`

```yaml
skills:
  - .github/skills/bundles/backend-security
```

## Agentes que Usan este Bundle

- `Agent_Analisis_Seguridad`
- `Agent_Arquitecto_CiberSeguridad`
- `Agent_Resolutor_Vulnerabilidades`
- `Agent_Analisis_BackEnd` (parcial)
