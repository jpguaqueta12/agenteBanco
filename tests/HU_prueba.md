# HU-IIB-ACE-05 — Orquestación Asíncrona con MQ, Transformación, Validación y Manejo de Reintentos

---

## 1. Historia de Usuario

**Como** sistema core transaccional
**Quiero** enviar solicitudes a través de una cola MQ para que IIB/ACE las procese, valide, transforme y orqueste múltiples servicios backend
**Para** garantizar procesamiento desacoplado, tolerante a fallos y con trazabilidad completa.

---

## 2. Objetivo

Implementar un flujo empresarial en **IBM Integration Bus / IBM App Connect Enterprise** que:

* Consuma mensajes desde IBM MQ.
* Valide estructura y reglas de negocio.
* Orqueste múltiples servicios REST/SOAP.
* Aplique transformación compleja (JSON ↔ XML ↔ Canonical).
* Maneje errores técnicos y funcionales.
* Reprocese automáticamente errores transitorios.
* Envíe a Dead Letter Queue (DLQ) si falla definitivamente.
* Registre auditoría en base de datos.
* Publique evento de resultado en otra cola MQ.

---

## 3. Arquitectura de Alto Nivel

```
Sistema Core
   ↓
MQ Input Queue
   ↓
IIB/ACE Flow
   ├── Validación ESQL
   ├── Transformación Canonical
   ├── Orquestación Servicios A y B
   ├── Auditoría DB
   ├── Reintentos Automáticos
   ├── Error Handling (TryCatch)
   ↓
MQ Output Queue / DLQ
```

---

## 4. Alcance Funcional

### 4.1 Recepción Asíncrona

* El flujo debe consumir mensajes desde una cola MQ configurada.
* Debe soportar mensajes en formato JSON.

### 4.2 Validación

* Validación estructural (Schema).
* Validación reglas de negocio:

  * Campos obligatorios.
  * Rangos permitidos.
  * Estados válidos.

### 4.3 Transformación

* Conversión a modelo canónico interno.
* Enriquecimiento de datos.
* Mapeo a formato requerido por cada backend.

### 4.4 Orquestación

* Invocar Servicio A (REST).
* Si respuesta OK → Invocar Servicio B (SOAP).
* Si falla Servicio A → no invocar Servicio B.
* Manejar timeout configurable.

### 4.5 Manejo de Errores

* Errores técnicos → reintentar 3 veces.
* Si supera reintentos → enviar a DLQ.
* Errores funcionales → no reintentar, enviar a cola de rechazo.

### 4.6 Auditoría

Registrar en base de datos:

* ID Transacción.
* Payload recibido.
* Timestamp inicio/fin.
* Estado final.
* Código error si aplica.

---

## 5. Criterios de Aceptación

| ID   | Criterio                                              |
| ---- | ----------------------------------------------------- |
| CA01 | El mensaje debe consumirse desde MQ correctamente     |
| CA02 | Si el JSON es inválido, debe enviarse a cola de error |
| CA03 | Debe aplicar modelo canónico interno                  |
| CA04 | Debe invocar ambos servicios en orden correcto        |
| CA05 | Debe reintentar 3 veces errores técnicos              |
| CA06 | Debe enviar a DLQ tras fallar reintentos              |
| CA07 | Debe registrar auditoría en BD                        |
| CA08 | Debe publicar resultado final en MQ de salida         |

---

## 6. Alcance Técnico

### Componentes del Flow

* MQ Input Node
* Compute Node (ESQL validación)
* Mapping Node (Canonical)
* HTTP Request Node
* SOAP Request Node
* TryCatch Node
* Timeout Control
* Database Node (Auditoría)
* MQ Output Node
* MQ Error / DLQ

---

## 7. Requerimientos No Funcionales

* Alta disponibilidad.
* Idempotencia.
* Tiempo máximo procesamiento < 5 segundos (sin backend).
* Logs estructurados.
* Soporte para rollback transaccional.

---

## 8. No Incluye

* Cambios en servicios backend.
* Implementación de API Gateway.
* Monitoreo en AppDynamics.

---

## 9. Complejidad Técnica

🔴 Alta

Incluye:

* Asincronía
* Orquestación condicional
* Reintentos automáticos
* DLQ
* Canonical Model
* Persistencia
* Control transaccional

---

Si quieres puedo darte ahora:

* 🔥 Un ejemplo real de ESQL para esta HU
* 🔥 Un diagrama tipo arquitectura C4
* 🔥 Una estimación en semanas
* 🔥 Una HU de migración de IIB a ACE basada en esta
* 🔥 Cómo convertir esta HU en épica + subtareas

¿Hacia dónde lo llevamos?
