# 🚀 BAR File & Deployment — IBM IIB/ACE

## ¿Qué es un BAR File?

Un **BAR (Broker Archive)** es el artefacto de deployment de IIB/ACE. Contiene todos los artefactos compilados de una aplicación (flows, ESQL, subflows, schemas, WSDLs) listos para desplegarse en un Integration Server.

---

## Estructura del Proyecto IIB/ACE para Deployment

```
MyApp/                          ← Proyecto IIB/ACE
  ├── MyFlow.msgflow
  ├── MySubflow.subflow
  ├── PaymentTransform.esql
  ├── payment.wsdl
  ├── payment-types.xsd
  ├── deploy.properties          ← No va en el BAR (overrides externos)
  └── META-INF/
        └── manifest.mf
```

---

## Comandos de Creación del BAR

### Desde línea de comandos (mqsicreatebar)

```bash
# Sintaxis básica
mqsicreatebar \
  -data /ruta/workspace \        # Path al workspace IIB/ACE
  -b /output/MyApp.bar \         # Path del BAR de salida
  -a MyApp \                     # Nombre del proyecto a empaquetar
  -cleanBuild                    # Limpiar antes de compilar

# Con múltiples proyectos
mqsicreatebar \
  -data /workspace \
  -b /output/MyApp.bar \
  -a "MyApp,SharedLib,CommonFlows" \
  -cleanBuild

# Incluir solo flujos específicos
mqsicreatebar \
  -data /workspace \
  -b /output/PaymentFlow.bar \
  -a MyApp \
  -p "MyFlow.msgflow,PaymentTransform.esql" \
  -cleanBuild
```

### Desde Maven (CI/CD)

```xml
<!-- pom.xml para build de BAR -->
<plugin>
  <groupId>com.ibm.broker</groupId>
  <artifactId>broker-maven-plugin</artifactId>
  <executions>
    <execution>
      <id>package-bar</id>
      <phase>package</phase>
      <goals><goal>createbar</goal></goals>
      <configuration>
        <applicationName>MyApp</applicationName>
        <barName>MyApp-${version}.bar</barName>
        <cleanBuild>true</cleanBuild>
      </configuration>
    </execution>
  </executions>
</plugin>
```

---

## Aplicar Overrides al BAR

```bash
# Aplicar archivo de overrides por entorno antes del deployment
mqsiapplybaroverride \
  -b /output/MyApp.bar \
  -p /overrides/production.properties \
  -v  # verbose output

# Verificar contenido del BAR
mqsireadbar -b /output/MyApp.bar -v
```

---

## Deployment al Integration Server

### Deployment básico

```bash
# Desplegar BAR a un Integration Server
mqsideploy \
  -n IIB_PROD_NODE \              # Integration Node
  -e PaymentServer \              # Integration Server
  -a /output/MyApp.bar \          # BAR a desplegar
  -w 120 \                        # Timeout en segundos
  -v                              # Verbose

# Verificar estado del deployment
mqsilist IIB_PROD_NODE \
  -e PaymentServer \
  -r                              # Recursive (muestra todos los flows)
```

### Deployment con START inmediato

```bash
mqsideploy \
  -n IIB_PROD_NODE \
  -e PaymentServer \
  -a /output/MyApp.bar \
  -w 120 \
  -f                              # Force: detener y redeploy si ya existe
```

### Undeploy (remover aplicación)

```bash
# Remover aplicación del servidor
mqsideploy \
  -n IIB_PROD_NODE \
  -e PaymentServer \
  -d MyApp \                      # Nombre de la aplicación a remover
  -w 60
```

---

## Ciclo Completo de Deployment

```
1. Build del BAR
   mqsicreatebar -data /ws -b MyApp.bar -a MyApp -cleanBuild

2. Aplicar overrides de entorno
   mqsiapplybaroverride -b MyApp.bar -p overrides/prd.properties

3. Verificar contenido del BAR
   mqsireadbar -b MyApp.bar -v

4. Backup del deployment actual
   mqsilist IIB_NODE -e Server -r > pre-deploy-state.txt

5. Desplegar
   mqsideploy -n IIB_NODE -e Server -a MyApp.bar -w 120

6. Verificar post-deployment
   mqsilist IIB_NODE -e Server -r
   mqsichangeflowstate -n IIB_NODE -e Server -k MyApp -f MyFlow -c active

7. Smoke test
   curl -X POST http://iib-server:7800/api/payment -d '{"test":"ping"}'
```

---

## Contenido del BAR (mqsireadbar output)

```
Nombre del BAR: MyApp.bar
Versión compilada: ACE 11.0.0.10
Compilado con: IBM Integration Bus Toolkit 11.0

Artefactos incluidos:
  MyApp.msgflow              → Flujo principal
  PaymentTransform.esql      → Módulo ESQL
  AuditSubflow.subflow       → Subflow de auditoría
  payment.wsdl               → Contrato SOAP
  payment-types.xsd          → Schemas XML

Propiedades configurables (EXTERNAL):
  MyApp#MyFlow#Compute_Transform#RUTA_AUDITORIA = AUDIT_Q_DEFAULT
  MyApp#MyFlow#Compute_Transform#SERVER_NAME    =
  MyApp#MyFlow#Compute_Transform#LOG_LEVEL      = INFO
```

---

## Troubleshooting de Deployment

| Error | Causa | Solución |
|-------|-------|---------|
| `BIP2230E: Compilation error` | Error de compilación en ESQL | Revisar ESQL en el Toolkit |
| `BIP2048E: Insufficient resources` | Timeout del deployment | Aumentar `-w` (timeout) |
| `BIP2655E: Application already exists` | Aplicación ya desplegada | Usar `-f` para force undeploy |
| `BIP2073E: Override property not found` | Property en override no existe en BAR | Verificar nombre exacto de la property |
| `BIP3132E: Queue not found` | Cola MQ no existe en QM | Crear cola en Queue Manager antes del deploy |

---

## Documentación del BAR (para Sección 13 del documento)

```markdown
## 13. Artefactos de Deployment

### BAR File: MyApp-1.0.0.bar

| Artefacto | Tipo | Incluido en BAR |
|-----------|------|----------------|
| MyFlow.msgflow | Flujo principal | ✅ |
| PaymentTransform.esql | Módulo ESQL | ✅ |
| AuditSubflow.subflow | Subflow | ✅ |
| payment.wsdl | Contrato SOAP | ✅ |
| payment-types.xsd | Schema XML | ✅ |
| overrides/prd.properties | Overrides entorno | ❌ (externo al BAR) |

### Comandos de Deployment (Runbook)

\```bash
# 1. Build
mqsicreatebar -data /workspace -b MyApp-1.0.0.bar -a MyApp -cleanBuild

# 2. Overrides
mqsiapplybaroverride -b MyApp-1.0.0.bar -p overrides/prd.properties

# 3. Deploy
mqsideploy -n IIB_PRD_NODE -e PaymentServer -a MyApp-1.0.0.bar -w 120
\```
```
