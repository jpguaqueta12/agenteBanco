# ⚙️ Environment Overrides — Variables por Entorno en IIB/ACE

## Concepto

Las variables `EXTERNAL` en ESQL se sobreescriben **sin necesidad de recompilar** el BAR file. Cada entorno (DEV, SIT, UAT, PRD) tiene su propio archivo `.properties` de overrides que se aplica al BAR antes del deployment.

---

## Formato del Archivo de Overrides

```properties
# Formato de la propiedad override:
# {NombreAplicacion}#{NombreFlujo}#{NombreNodo}#{NombreVariable}={Valor}

# Sintaxis para Variable EXTERNAL en Compute Node:
MyApp#MyFlow#Compute_Transform#RUTA_AUDITORIA=AUDIT_Q_PRD
MyApp#MyFlow#Compute_Transform#SERVER_NAME=iib-prd-01
MyApp#MyFlow#Compute_Transform#LOG_LEVEL=ERROR

# Sintaxis para propiedades del nodo (HTTPInput, MQInput, etc.):
MyApp#MyFlow#HTTPInput_Entrada#listenURI=/api/v2/payment
MyApp#MyFlow#MQInput_Entrada#queueManagerName=QM_PROD_01

# Sintaxis para MessageFlow (flow-level):
MyApp#MyFlow#additionalInstances=5
MyApp#MyFlow#commitCount=1
MyApp#MyFlow#commitInterval=0
```

---

## Archivos de Overrides por Entorno

### `overrides/dev.properties`

```properties
# === DEVELOPMENT ===
MyApp#MyFlow#Compute_Transform#RUTA_AUDITORIA=AUDIT_Q_DEV
MyApp#MyFlow#Compute_Transform#SERVER_NAME=iib-dev-01
MyApp#MyFlow#Compute_Transform#LOG_LEVEL=DEBUG
MyApp#MyFlow#Compute_Transform#ENDPOINT_BACKEND=http://backend-dev:8080/api
MyApp#MyFlow#HTTPInput_Entrada#listenURI=/api/v1/payment
MyApp#MyFlow#MQInput_Entrada#queueManagerName=QM_DEV
MyApp#MyFlow#additionalInstances=1
```

### `overrides/sit.properties`

```properties
# === SYSTEM INTEGRATION TESTING ===
MyApp#MyFlow#Compute_Transform#RUTA_AUDITORIA=AUDIT_Q_SIT
MyApp#MyFlow#Compute_Transform#SERVER_NAME=iib-sit-01
MyApp#MyFlow#Compute_Transform#LOG_LEVEL=INFO
MyApp#MyFlow#Compute_Transform#ENDPOINT_BACKEND=http://backend-sit:8080/api
MyApp#MyFlow#HTTPInput_Entrada#listenURI=/api/v1/payment
MyApp#MyFlow#MQInput_Entrada#queueManagerName=QM_SIT
MyApp#MyFlow#additionalInstances=2
```

### `overrides/uat.properties`

```properties
# === USER ACCEPTANCE TESTING ===
MyApp#MyFlow#Compute_Transform#RUTA_AUDITORIA=AUDIT_Q_UAT
MyApp#MyFlow#Compute_Transform#SERVER_NAME=iib-uat-01
MyApp#MyFlow#Compute_Transform#LOG_LEVEL=INFO
MyApp#MyFlow#Compute_Transform#ENDPOINT_BACKEND=http://backend-uat:8080/api
MyApp#MyFlow#HTTPInput_Entrada#listenURI=/api/v1/payment
MyApp#MyFlow#MQInput_Entrada#queueManagerName=QM_UAT
MyApp#MyFlow#additionalInstances=3
```

### `overrides/prd.properties`

```properties
# === PRODUCTION ===
MyApp#MyFlow#Compute_Transform#RUTA_AUDITORIA=AUDIT_Q_PRD
MyApp#MyFlow#Compute_Transform#SERVER_NAME=iib-prd-01
MyApp#MyFlow#Compute_Transform#LOG_LEVEL=ERROR
MyApp#MyFlow#Compute_Transform#ENDPOINT_BACKEND=http://backend-prd:8080/api
MyApp#MyFlow#HTTPInput_Entrada#listenURI=/api/v1/payment
MyApp#MyFlow#MQInput_Entrada#queueManagerName=QM_PRD
MyApp#MyFlow#additionalInstances=5
MyApp#MyFlow#commitCount=1
```

---

## Identificar Variables EXTERNAL en ESQL

Para generar el archivo de overrides, primero identificar todas las variables EXTERNAL en los módulos ESQL:

```esql
-- Buscar en todos los .esql:
DECLARE RUTA_AUDITORIA    EXTERNAL CHARACTER 'AUDIT_Q_DEFAULT';
DECLARE SERVER_NAME       EXTERNAL CHARACTER '';
DECLARE LOG_LEVEL         EXTERNAL CHARACTER 'INFO';
DECLARE ENDPOINT_BACKEND  EXTERNAL CHARACTER 'http://localhost:8080/api';
DECLARE MAX_REINTENTOS    EXTERNAL INTEGER 3;
DECLARE TIMEOUT_SEGUNDOS  EXTERNAL DECIMAL 30.0;
```

Para cada `DECLARE xxx EXTERNAL` → crear una entrada en el archivo de overrides.

---

## Tabla de Mapeo Variables → Overrides (Documentación)

```markdown
## 11. Configuración de Entorno

### Variables EXTERNAL y Overrides por Entorno

| Variable EXTERNAL | Tipo | DEV | SIT | UAT | PRD |
|------------------|------|-----|-----|-----|-----|
| RUTA_AUDITORIA | CHARACTER | AUDIT_Q_DEV | AUDIT_Q_SIT | AUDIT_Q_UAT | AUDIT_Q_PRD |
| SERVER_NAME | CHARACTER | iib-dev-01 | iib-sit-01 | iib-uat-01 | iib-prd-01 |
| LOG_LEVEL | CHARACTER | DEBUG | INFO | INFO | ERROR |
| ENDPOINT_BACKEND | CHARACTER | http://dev:8080/api | http://sit:8080/api | http://uat:8080/api | http://prd:8080/api |
| MAX_REINTENTOS | INTEGER | 1 | 3 | 3 | 5 |
| TIMEOUT_SEGUNDOS | DECIMAL | 10 | 30 | 30 | 60 |

### Overrides de Nodos por Entorno

| Nodo | Propiedad | DEV | PRD |
|------|-----------|-----|-----|
| MQInput_Entrada | queueManagerName | QM_DEV | QM_PRD |
| HTTPInput_Entrada | listenURI | /api/v1/payment | /api/v1/payment |
| MQOutput_Auditoria | queueManagerName | QM_DEV | QM_PRD |
```

---

## Policy Configuration (Seguridad y Credenciales)

Para credenciales, TLS y endpoints seguros, IIB/ACE usa **Policies** (no hardcodear en el BAR):

```bash
# Crear policy project
mqsicreateconfigurableservice \
  -n IIB_NODE \
  -c PolicyProject \
  -o PaymentPolicies

# Crear política de endpoint HTTP (con credenciales)
mqsisetdbparms \
  -n IIB_NODE \
  -q PaymentPolicies::HTTPEndpoint \
  -u serviceUser \
  -p servicePassword

# Crear política SSL
mqsichangeproperties \
  -n IIB_NODE \
  -c SslProfile \
  -o TLSProfile_PRD \
  -n sslProtocol \
  -v TLSv1.2
```

**Documentar en Sección 11:**

```markdown
### Policies Requeridas

| Policy | Tipo | Propósito |
|--------|------|-----------|
| PaymentPolicies::BackendHTTP | HTTPEndpoint | Credenciales backend service |
| TLSProfile_PRD | SslProfile | Certificado TLS para HTTPS |
| MQConnectivity::QM_PRD | MQConnectivity | Conexión al Queue Manager PRD |
```

---

## Pipeline CI/CD — Flujo Completo

```yaml
# Ejemplo pipeline (Jenkins / GitLab CI)

stages:
  - build
  - test
  - deploy-dev
  - deploy-sit
  - deploy-uat
  - deploy-prd

build-bar:
  stage: build
  script:
    - mqsicreatebar -data $WORKSPACE -b MyApp-$VERSION.bar -a MyApp -cleanBuild
  artifacts:
    paths: [MyApp-$VERSION.bar]

deploy-dev:
  stage: deploy-dev
  script:
    - mqsiapplybaroverride -b MyApp-$VERSION.bar -p overrides/dev.properties
    - mqsideploy -n $IIB_DEV_NODE -e DevServer -a MyApp-$VERSION.bar -w 120
    - mqsilist $IIB_DEV_NODE -e DevServer -r
  environment: development

deploy-prd:
  stage: deploy-prd
  when: manual
  script:
    - mqsiapplybaroverride -b MyApp-$VERSION.bar -p overrides/prd.properties
    - mqsideploy -n $IIB_PRD_NODE -e PrdServer -a MyApp-$VERSION.bar -w 120 -f
    - mqsilist $IIB_PRD_NODE -e PrdServer -r
  environment: production
```
