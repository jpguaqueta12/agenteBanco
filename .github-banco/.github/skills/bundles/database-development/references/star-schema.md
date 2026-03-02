# Star Schema (Data Warehouse)

Diseño dimensional para Data Warehouse con dimensiones y tablas de hechos.

## Dimensión: Tiempo

```sql
CREATE TABLE dim_date (
    date_key            INT PRIMARY KEY,  -- YYYYMMDD format
    full_date           DATE NOT NULL UNIQUE,
    day_of_week         SMALLINT NOT NULL,
    day_name            VARCHAR(10) NOT NULL,
    day_of_month        SMALLINT NOT NULL,
    day_of_year         SMALLINT NOT NULL,
    week_of_year        SMALLINT NOT NULL,
    month_number        SMALLINT NOT NULL,
    month_name          VARCHAR(10) NOT NULL,
    quarter             SMALLINT NOT NULL,
    year                SMALLINT NOT NULL,
    is_weekend          BOOLEAN NOT NULL,
    is_holiday          BOOLEAN DEFAULT FALSE,
    fiscal_year         SMALLINT,
    fiscal_quarter      SMALLINT
);
```

## Dimensión: Producto (con SCD Type 2)

```sql
CREATE TABLE dim_product (
    product_key         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_id          VARCHAR(50) NOT NULL,  -- Business key
    product_name        VARCHAR(255) NOT NULL,
    category            VARCHAR(100),
    subcategory         VARCHAR(100),
    brand               VARCHAR(100),
    unit_cost           DECIMAL(12, 4),
    unit_price          DECIMAL(12, 4),
    
    -- SCD Type 2 fields
    effective_date      DATE NOT NULL,
    expiration_date     DATE DEFAULT '9999-12-31',
    is_current          BOOLEAN DEFAULT TRUE,
    row_hash            CHAR(64)  -- SHA-256 for change detection
);
```

## Dimensión: Cliente (con SCD Type 2)

```sql
CREATE TABLE dim_customer (
    customer_key        BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id         VARCHAR(50) NOT NULL,  -- Business key
    customer_name       VARCHAR(255) NOT NULL,
    customer_type       VARCHAR(50),
    segment             VARCHAR(50),
    region              VARCHAR(100),
    country             VARCHAR(100),
    city                VARCHAR(100),
    
    -- SCD Type 2 fields
    effective_date      DATE NOT NULL,
    expiration_date     DATE DEFAULT '9999-12-31',
    is_current          BOOLEAN DEFAULT TRUE
);
```

## Tabla de Hechos: Ventas

```sql
CREATE TABLE fact_sales (
    sale_key            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    
    -- Claves foráneas a dimensiones
    date_key            INT NOT NULL REFERENCES dim_date(date_key),
    product_key         BIGINT NOT NULL REFERENCES dim_product(product_key),
    customer_key        BIGINT NOT NULL REFERENCES dim_customer(customer_key),
    
    -- Claves degeneradas
    order_number        VARCHAR(50) NOT NULL,
    line_number         SMALLINT NOT NULL,
    
    -- Métricas
    quantity            INT NOT NULL,
    unit_price          DECIMAL(12, 4) NOT NULL,
    discount_amount     DECIMAL(12, 4) DEFAULT 0,
    gross_amount        DECIMAL(14, 4) NOT NULL,
    net_amount          DECIMAL(14, 4) NOT NULL,
    tax_amount          DECIMAL(12, 4) DEFAULT 0,
    
    -- Métricas derivadas
    margin_amount       DECIMAL(14, 4),
    margin_pct          DECIMAL(5, 4),
    
    -- Auditoría
    load_date           TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    source_system       VARCHAR(50)
);

-- Índices optimizados para BI queries
CREATE INDEX idx_fact_sales_date ON fact_sales(date_key);
CREATE INDEX idx_fact_sales_product ON fact_sales(product_key);
CREATE INDEX idx_fact_sales_customer ON fact_sales(customer_key);
CREATE INDEX idx_fact_sales_composite ON fact_sales(date_key, product_key, customer_key);
```

## Patrones Dimensionales

| Concepto | Descripción |
|----------|-------------|
| **Surrogate Key** | PK artificial (product_key) |
| **Business Key** | ID de negocio (product_id) |
| **Degenerate Dimension** | FK sin tabla (order_number) |
| **SCD Type 2** | Historial con effective/expiration dates |
| **Additive Metrics** | Métricas que se pueden sumar (quantity, amount) |
