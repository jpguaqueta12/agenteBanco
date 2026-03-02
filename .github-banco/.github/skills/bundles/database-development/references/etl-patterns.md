# ETL Patterns

Bulk loading y merge patterns para carga de datos de alto rendimiento.

## Staging Table

```sql
-- Staging table sin log para carga rápida
CREATE UNLOGGED TABLE stg_sales_import (
    order_number    VARCHAR(50),
    line_number     SMALLINT,
    order_date      DATE,
    product_code    VARCHAR(50),
    customer_code   VARCHAR(50),
    quantity        INT,
    unit_price      DECIMAL(12, 4),
    discount_pct    DECIMAL(5, 4)
);
```

## COPY para Carga Rápida

```sql
COPY stg_sales_import 
FROM '/data/imports/sales_20250117.csv'
WITH (
    FORMAT CSV,
    HEADER TRUE,
    DELIMITER ',',
    NULL '',
    ENCODING 'UTF8'
);
```

## Merge a Tabla de Hechos

```sql
INSERT INTO fact_sales (
    date_key, product_key, customer_key,
    order_number, line_number,
    quantity, unit_price, discount_amount,
    gross_amount, net_amount
)
SELECT 
    TO_CHAR(s.order_date, 'YYYYMMDD')::INT as date_key,
    p.product_key,
    c.customer_key,
    s.order_number,
    s.line_number,
    s.quantity,
    s.unit_price,
    s.quantity * s.unit_price * s.discount_pct as discount_amount,
    s.quantity * s.unit_price as gross_amount,
    s.quantity * s.unit_price * (1 - s.discount_pct) as net_amount
FROM stg_sales_import s
JOIN dim_product p ON s.product_code = p.product_id AND p.is_current = TRUE
JOIN dim_customer c ON s.customer_code = c.customer_id AND c.is_current = TRUE
ON CONFLICT (order_number, line_number) DO UPDATE SET
    quantity = EXCLUDED.quantity,
    unit_price = EXCLUDED.unit_price,
    discount_amount = EXCLUDED.discount_amount,
    gross_amount = EXCLUDED.gross_amount,
    net_amount = EXCLUDED.net_amount;

-- Cleanup
TRUNCATE TABLE stg_sales_import;
```

## Patrones ETL

| Patrón | Descripción | Uso |
|--------|-------------|-----|
| UNLOGGED | Sin WAL, más rápido | Staging tables |
| COPY | Carga masiva nativa | CSV, archivos grandes |
| INSERT...SELECT | Transformación en carga | Staging → Fact |
| ON CONFLICT | Upsert nativo | Deduplicación |
| TRUNCATE | Limpieza rápida | Post-carga staging |
