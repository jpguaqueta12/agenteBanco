---
name: data-architecture
description: Bundle especializado en arquitectura de datos empresarial, incluyendo Data Lakes, Data Warehouses, Data Mesh, gobernanza de datos, linaje y catálogos de datos.
version: 1.0.0
category: bundle
includesReferences: true
extends: bundles/core-foundation
includes:
  - data/data-engineering
  - data/data-transformation
  - database/sql-optimization
  - database/data-migration
  - architecture/decomposition-strategy
  - architecture/dependency-mapping
  - architecture/architecture-patterns
triggers:
  - arquitectura de datos
  - data lake
  - data warehouse
  - data mesh
  - data fabric
  - gobernanza de datos
  - data governance
  - linaje de datos
  - data lineage
  - catálogo de datos
  - data catalog
  - medallion architecture
  - lakehouse
  - Databricks
  - Snowflake
  - Delta Lake
---

# 🏛️ Data Architecture Bundle

> **Progressive Disclosure**: Este skill usa carga progresiva. Implementaciones completas en `references/`.

## Skills Incluidos

| Skill | Propósito | Activación |
|-------|-----------|------------|
| `data-engineering` | Pipelines y procesamiento | Diseño de flujos |
| `data-transformation` | Transformación de datos | Procesamiento |
| `sql-optimization` | Optimización de queries | Acceso a datos |
| `data-migration` | Migración entre sistemas | Cambio de plataforma |
| `decomposition-strategy` | Descomposición de sistemas | Particionamiento |
| `dependency-mapping` | Mapeo de dependencias | Análisis de linaje |
| `architecture-patterns` | Patrones arquitectónicos | Diseño de soluciones |

---

## 🏗️ Medallion Architecture (Bronze/Silver/Gold)

```mermaid
graph LR
    Sources[📥 Fuentes] --> Bronze[🥉 Bronze<br/>Raw Data]
    Bronze --> Silver[🥈 Silver<br/>Cleaned]
    Silver --> Gold[🥇 Gold<br/>Aggregates]
    Gold --> Consumers[📤 BI/ML/Apps]
```

### Quick Reference

| Layer | Propósito | Operaciones |
|-------|-----------|-------------|
| **Bronze** | Raw data, schema-on-read | Ingesta, append only |
| **Silver** | Cleaned, validated | Dedup, transform, merge |
| **Gold** | Business aggregates | Join, aggregate, overwrite |

```python
# Bronze: Ingesta raw
df_bronze = spark.read.json(source) \
    .withColumn("_ingestion_ts", current_timestamp())
df_bronze.write.format("delta").partitionBy("_date").save(bronze_path)

# Silver: Limpieza
df_silver = df_bronze.dropDuplicates(["id"]).filter("status IS NOT NULL")

# Gold: Agregaciones
df_gold = df_silver.groupBy("category").agg(sum("amount").alias("total"))
```

→ Implementación completa: [references/medallion-implementation.md](references/medallion-implementation.md)

---

## 🌐 Data Mesh Architecture

```mermaid
graph TB
    Platform[🔧 Data Platform] --> Sales[📊 Sales Domain]
    Platform --> Marketing[📢 Marketing]
    Platform --> Finance[💰 Finance]
    Sales <-.-> Marketing
```

### Data Product Specification

```yaml
apiVersion: data-mesh/v1
kind: DataProduct
metadata:
  name: customer-360
  domain: sales
  owner: sales-data-team
spec:
  classification: { confidentiality: internal, pii: true }
  schema:
    location: s3://data-lake/gold/sales/customer-360
    columns: [customer_id, full_name, email, lifetime_value, segment]
  inputPorts:
    - { name: transactions, source: finance/transactions }
  outputPorts:
    - { name: api, type: rest, endpoint: "/api/v1/customers/{id}" }
  sla: { freshness: 1h, availability: 99.9% }
  quality:
    - { name: id_not_null, expression: "customer_id IS NOT NULL" }
```

---

## 📊 Data Governance

### Framework de Gobernanza

| Componente | Descripción |
|------------|-------------|
| **Data Catalog** | Inventario de activos de datos |
| **Classification** | PUBLIC, INTERNAL, CONFIDENTIAL, RESTRICTED |
| **PII Types** | NONE, DIRECT, INDIRECT, SENSITIVE |
| **Lineage** | Rastreo upstream/downstream |
| **Impact Analysis** | Análisis de dependientes |

```python
# Registrar activo
catalog.register_asset(DataAsset(
    asset_id="gold.sales.customers",
    name="Customer 360",
    classification=DataClassification.CONFIDENTIAL,
    pii_type=PIIType.DIRECT,
    owner="sales-team"
))

# Buscar activos con PII
pii_assets = catalog.search_assets(has_pii=True)

# Análisis de impacto
impact = catalog.get_impact_analysis("gold.sales.customers")
```

→ Framework completo: [references/data-governance.md](references/data-governance.md)

---

## 🔗 Data Lineage

### Modelo de Linaje

```python
# Crear grafo de linaje
lineage = DataLineageGraph()

# Agregar datasets y transformaciones
lineage.add_dataset(DatasetNode(id="bronze.events", layer="bronze", ...))
lineage.add_transformation(TransformationEdge(
    source_id="bronze.events",
    target_id="silver.events",
    transformation_type="transform"
))

# Consultar linaje
upstream = lineage.get_upstream("gold.metrics")
downstream = lineage.get_downstream("bronze.events")
cycles = lineage.detect_cycles()  # Dependencias circulares

# Exportar a Mermaid
diagram = lineage.export_mermaid()
```

→ Implementación completa: [references/data-lineage.md](references/data-lineage.md)

---

## 🔐 Data Quality Framework

### Dimensiones de Calidad

| Dimensión | Regla Ejemplo | Threshold |
|-----------|---------------|-----------|
| Completeness | `id IS NOT NULL` | 100% |
| Uniqueness | `COUNT = COUNT(DISTINCT)` | 100% |
| Validity | `email RLIKE '^...$'` | 95% |
| Accuracy | `age BETWEEN 0 AND 150` | 100% |
| Consistency | `start_date <= end_date` | 100% |
| Timeliness | `updated_at >= now() - 7 days` | 99% |

```python
# Agregar reglas
dq.add_rule("customers", QualityRule(
    name="customer_id_not_null",
    dimension=QualityDimension.COMPLETENESS,
    expression="customer_id IS NOT NULL",
    threshold=1.0,
    severity="critical"
))

# Validar tabla
result = dq.validate_table("customers", df)
print(f"Quality Score: {result['quality_score']:.1%}")

# Generar reporte
report = dq.generate_quality_report("customers", df)
```

→ Framework completo: [references/data-quality.md](references/data-quality.md)

---

## Uso en Agentes

```yaml
skills:
  - .github/skills/bundles/core-foundation
  - .github/skills/bundles/data-architecture
```

## Referencias Detalladas

| Archivo | Contenido |
|---------|-----------|
| [medallion-implementation.md](references/medallion-implementation.md) | Clase MedallionArchitecture completa |
| [data-governance.md](references/data-governance.md) | DataCatalog, DataAsset, PIIType |
| [data-lineage.md](references/data-lineage.md) | DataLineageGraph con NetworkX |
| [data-quality.md](references/data-quality.md) | DataQualityFramework con reglas |

---
**Versión**: 1.0.0 | **Líneas**: ~180 (desde 794)
