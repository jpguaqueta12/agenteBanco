---
name: iib-ace-deploy
description: Despliegue de aplicaciones en IBM IIB/ACE. BAR file creation, mqsicreatebar, mqsideploy, override de variables EXTERNAL por entorno (DEV/SIT/UAT/PRD), policy configuration, Integration Server management.
version: 1.0.0
priority: 2
category: integration
includesReferences: true
triggers:
  - deploy iib
  - deploy ace
  - bar file
  - mqsicreatebar
  - mqsideploy
  - integration node deployment
  - override iib
  - variables entorno iib
  - policy iib
  - integration server
  - despliegue iib
  - empaquetar iib
---

# 🚀 IIB / ACE — Deployment & BAR File

> **Progressive Disclosure**: Comandos y overrides completos en `references/`.

## 🎯 Cuándo Usar

- Empaquetamiento de flujos en BAR file para deployment
- Configuración de overrides de variables EXTERNAL por entorno
- Deployment a Integration Node / Integration Server
- Gestión de policies (credenciales, endpoints, TLS)
- Troubleshooting de despliegues fallidos

## Quick Reference

```bash
# 1. Crear BAR file
mqsicreatebar -data /workspace -b MyApp.bar \
  -a MyApp \
  -p "myflow.msgflow,MyModule.esql"

# 2. Aplicar overrides por entorno
mqsiapplybaroverride -b MyApp.bar \
  -p overrides/production.properties

# 3. Desplegar al Integration Server
mqsideploy -n IIB_NODE -e IntegrationServer \
  -a MyApp.bar -w 60

# 4. Verificar estado
mqsilist IIB_NODE -e IntegrationServer -r
```

```properties
# overrides/production.properties — Variables EXTERNAL
MyApp#MyFlow#Compute_Transform#RUTA_AUDITORIA=AUDIT_Q_PRD
MyApp#MyFlow#Compute_Transform#SERVER_NAME=iib-prd-01
MyApp#MyFlow#Compute_Transform#LOG_LEVEL=ERROR
MyApp#MyFlow#HTTPInput_Entrada#listenURI=/api/v1/payment
```

→ BAR file completo: [references/bar-deployment.md](references/bar-deployment.md)
→ Override por entorno: [references/environment-overrides.md](references/environment-overrides.md)

## Checklist

- [ ] Identificar artefactos incluidos en el BAR (flows, esql, subflows, wsdl, xsd)
- [ ] Listar todas las variables EXTERNAL que requieren override
- [ ] Crear archivo de overrides por entorno (DEV / SIT / UAT / PRD)
- [ ] Verificar policies requeridas (credenciales, endpoints externos)
- [ ] Confirmar Integration Node e Integration Server destino
- [ ] Validar con `mqsilist` tras el deployment
- [ ] Documentar comandos exactos de deployment en runbook

## Regla Fundamental

> NUNCA hardcodear valores de producción en el flujo.
> Toda configuración de entorno debe ir en variables EXTERNAL + override file.

## Referencias

| Archivo | Contenido |
|---------|-----------|
| [bar-deployment.md](references/bar-deployment.md) | Estructura BAR, comandos mqsicreatebar/mqsideploy, validación |
| [environment-overrides.md](references/environment-overrides.md) | Formato overrides, política por entorno, variables EXTERNAL |

---
**Versión**: 1.0.0 | **Categoría**: integration
