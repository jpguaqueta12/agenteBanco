---
name: database-development
description: Bundle especializado en desarrollo de bases de datos SQL y NoSQL, incluyendo diseño de esquemas, optimización de queries, stored procedures, ETL y administración.
version: 1.0.0
category: bundle
includesReferences: true
extends: bundles/core-foundation
includes:
  - database/sql-optimization
  - database/data-migration
  - data/data-loading
  - data/data-transformation
triggers:
  - diseño de base de datos
  - SQL
  - stored procedure
  - trigger
  - índices
  - optimización de queries
  - ETL
  - migración de datos
  - NoSQL
  - PostgreSQL
  - SQL Server
  - MySQL
  - Oracle
  - MongoDB
---

# 🗄️ Database Development Bundle

> **Progressive Disclosure**: Este skill usa carga progresiva. Implementaciones completas en `references/`.

## Skills Incluidos

| Skill | Propósito | Activación |
|-------|-----------|------------|
| `sql-optimization` | Optimización de queries | Revisar/crear queries |
| `data-migration` | Migración entre sistemas | Migrar datos |
| `data-loading` | Carga de datos | Ingestar datos |
| `data-transformation` | Transformación y limpieza | Procesar datos |

---

## 🏗️ Diseño de Base de Datos

### Modelado Relacional (3NF)

```sql
-- Entidad con constraints
CREATE TABLE customers (
    customer_id     BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_code   VARCHAR(20) NOT NULL UNIQUE,
    email           VARCHAR(255) NOT NULL UNIQUE,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_active       BOOLEAN DEFAULT TRUE,
    CONSTRAINT chk_email CHECK (email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$')
);

-- Índices para performance
CREATE INDEX idx_customers_email ON customers(email);
```

→ Esquema completo: [references/relational-modeling.md](references/relational-modeling.md)

### Esquema Dimensional (Star Schema)

| Concepto | Descripción |
|----------|-------------|
| **Surrogate Key** | PK artificial (product_key) |
| **Business Key** | ID de negocio (product_id) |
| **SCD Type 2** | Historial con effective/expiration dates |
| **Fact Table** | Métricas + FKs a dimensiones |

```sql
-- Dimensión con SCD Type 2
CREATE TABLE dim_product (
    product_key     BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_id      VARCHAR(50) NOT NULL,
    product_name    VARCHAR(255),
    effective_date  DATE NOT NULL,
    expiration_date DATE DEFAULT '9999-12-31',
    is_current      BOOLEAN DEFAULT TRUE
);

-- Fact table
CREATE TABLE fact_sales (
    date_key        INT REFERENCES dim_date(date_key),
    product_key     BIGINT REFERENCES dim_product(product_key),
    quantity        INT NOT NULL,
    net_amount      DECIMAL(14, 4) NOT NULL
);
```

→ Esquema completo: [references/star-schema.md](references/star-schema.md)

---

## ⚡ Stored Procedures

### Quick Reference

| Operación | Patrón |
|-----------|--------|
| INSERT | Validación + OUT params |
| SELECT | CTE + Window + Paginación |
| SCD2 | Hash comparison + Expire/Insert |

```sql
-- CRUD con validación
CREATE PROCEDURE sp_customer_insert(
    p_email VARCHAR(255),
    OUT p_customer_id BIGINT,
    OUT p_error VARCHAR(500)
) AS $$
BEGIN
    IF EXISTS (SELECT 1 FROM customers WHERE email = p_email) THEN
        p_error := 'Email exists'; RETURN;
    END IF;
    INSERT INTO customers (email) VALUES (p_email)
    RETURNING customer_id INTO p_customer_id;
END; $$ LANGUAGE plpgsql;

-- Search con paginación
CREATE FUNCTION fn_search(p_term VARCHAR, p_page INT)
RETURNS TABLE (id BIGINT, name VARCHAR, total_count BIGINT) AS $$
BEGIN
    RETURN QUERY
    SELECT id, name, COUNT(*) OVER() FROM customers
    WHERE name ILIKE '%' || p_term || '%'
    LIMIT 20 OFFSET (p_page - 1) * 20;
END; $$ LANGUAGE plpgsql;
```

→ Ejemplos completos: [references/stored-procedures.md](references/stored-procedures.md)

---

## 📊 Optimización de Queries

### Tipos de Índices

| Tipo | Uso | Sintaxis |
|------|-----|----------|
| Partial | Filtros comunes | `WHERE is_active = TRUE` |
| Covering | Evitar table access | `INCLUDE (col1, col2)` |
| Composite | Múltiples columnas | `(col1, col2, col3)` |

```sql
-- EXPLAIN para análisis
EXPLAIN (ANALYZE, BUFFERS) SELECT ...;

-- Índice parcial
CREATE INDEX idx_active ON customers(email) WHERE is_active = TRUE;

-- Covering index
CREATE INDEX idx_sales ON fact_sales(date_key) INCLUDE (net_amount);

-- Actualizar estadísticas
ANALYZE fact_sales;
```

→ Patrones completos: [references/query-optimization.md](references/query-optimization.md)

---

## 🔄 ETL Patterns

```sql
-- 1. Staging (UNLOGGED para velocidad)
CREATE UNLOGGED TABLE stg_import (order_id VARCHAR, amount DECIMAL);

-- 2. COPY para carga masiva
COPY stg_import FROM '/data/file.csv' WITH (FORMAT CSV, HEADER TRUE);

-- 3. Merge con ON CONFLICT
INSERT INTO fact_sales SELECT ... FROM stg_import
ON CONFLICT (order_id) DO UPDATE SET amount = EXCLUDED.amount;

-- 4. Cleanup
TRUNCATE stg_import;
```

→ Patrones completos: [references/etl-patterns.md](references/etl-patterns.md)

---

## 🛡️ Seguridad y Auditoría

### Row-Level Security

```sql
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;

CREATE POLICY region_policy ON customers
    FOR ALL TO sales_users
    USING (region = current_setting('app.region'));
```

### Audit Trail

```sql
CREATE TABLE audit_log (
    table_name VARCHAR, operation VARCHAR,
    old_values JSONB, new_values JSONB,
    changed_by VARCHAR DEFAULT current_user,
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

→ Implementación completa: [references/security-audit.md](references/security-audit.md)

---

## Uso en Agentes

```yaml
skills:
  - .github/skills/bundles/core-foundation
  - .github/skills/bundles/database-development
```

## Referencias Detalladas

| Archivo | Contenido |
|---------|-----------|
| [relational-modeling.md](references/relational-modeling.md) | Esquemas 3NF, constraints, triggers |
| [star-schema.md](references/star-schema.md) | Dimensiones, facts, SCD Type 2 |
| [stored-procedures.md](references/stored-procedures.md) | CRUD, paginación, SCD2 upsert |
| [query-optimization.md](references/query-optimization.md) | EXPLAIN, índices, CTEs, Window |
| [etl-patterns.md](references/etl-patterns.md) | Staging, COPY, merge patterns |
| [security-audit.md](references/security-audit.md) | RLS, audit triggers |

---
**Versión**: 1.0.0 | **Líneas**: ~175 (desde 654)
