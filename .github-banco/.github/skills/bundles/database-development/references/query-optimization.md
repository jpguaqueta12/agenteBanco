# Query Optimization

Análisis de execution plans, índices y CTEs optimizadas.

## Análisis de Execution Plan

```sql
-- 1. Analizar query problemático
EXPLAIN (ANALYZE, BUFFERS, FORMAT TEXT)
SELECT 
    c.customer_name,
    p.product_name,
    SUM(f.net_amount) as total_sales
FROM fact_sales f
JOIN dim_customer c ON f.customer_key = c.customer_key
JOIN dim_product p ON f.product_key = p.product_key
JOIN dim_date d ON f.date_key = d.date_key
WHERE d.year = 2025
  AND c.region = 'LATAM'
GROUP BY c.customer_name, p.product_name
ORDER BY total_sales DESC
LIMIT 100;

-- 2. Identificar índices existentes
SELECT schemaname, tablename, indexname, indexdef
FROM pg_indexes
WHERE tablename IN ('fact_sales', 'dim_customer', 'dim_product', 'dim_date');

-- 3. Crear índices optimizados
-- Índice parcial para filtros comunes
CREATE INDEX CONCURRENTLY idx_dim_customer_region_current 
ON dim_customer(region) WHERE is_current = TRUE;

-- Índice para join + filtro
CREATE INDEX CONCURRENTLY idx_dim_date_year 
ON dim_date(year, date_key);

-- Covering index para evitar table access
CREATE INDEX CONCURRENTLY idx_fact_sales_covering 
ON fact_sales(date_key, customer_key, product_key) 
INCLUDE (net_amount);

-- 4. Estadísticas actualizadas
ANALYZE fact_sales;
ANALYZE dim_customer;
ANALYZE dim_product;
ANALYZE dim_date;
```

## CTE Materializado

```sql
WITH MATERIALIZED customer_totals AS (
    SELECT 
        customer_key,
        SUM(net_amount) as total_amount,
        COUNT(*) as transaction_count,
        AVG(net_amount) as avg_transaction
    FROM fact_sales
    WHERE date_key BETWEEN 20250101 AND 20251231
    GROUP BY customer_key
),
ranked_customers AS (
    SELECT 
        *,
        NTILE(10) OVER (ORDER BY total_amount DESC) as decile,
        RANK() OVER (ORDER BY total_amount DESC) as rank
    FROM customer_totals
)
SELECT 
    c.customer_name,
    c.segment,
    rc.total_amount,
    rc.decile,
    CASE rc.decile 
        WHEN 1 THEN 'Top 10%'
        WHEN 2 THEN 'Top 20%'
        ELSE 'Others'
    END as customer_tier
FROM ranked_customers rc
JOIN dim_customer c ON rc.customer_key = c.customer_key
WHERE c.is_current = TRUE
ORDER BY rc.rank;
```

## Window Functions

```sql
SELECT 
    date_key,
    product_key,
    net_amount,
    -- Running total
    SUM(net_amount) OVER (
        PARTITION BY product_key 
        ORDER BY date_key 
        ROWS UNBOUNDED PRECEDING
    ) as cumulative_sales,
    -- Moving average (7 días)
    AVG(net_amount) OVER (
        PARTITION BY product_key 
        ORDER BY date_key 
        ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
    ) as moving_avg_7d,
    -- Comparación con período anterior
    LAG(net_amount, 1) OVER (
        PARTITION BY product_key ORDER BY date_key
    ) as prev_day_amount,
    -- Growth rate
    (net_amount - LAG(net_amount, 1) OVER (
        PARTITION BY product_key ORDER BY date_key
    )) / NULLIF(LAG(net_amount, 1) OVER (
        PARTITION BY product_key ORDER BY date_key
    ), 0) * 100 as growth_pct
FROM fact_sales
WHERE date_key BETWEEN 20250101 AND 20250131;
```

## Tipos de Índices

| Tipo | Uso | Sintaxis |
|------|-----|----------|
| B-tree | Default, comparaciones | `CREATE INDEX idx ON t(col)` |
| Partial | Filtros comunes | `WHERE is_active = TRUE` |
| Covering | Evitar table access | `INCLUDE (col1, col2)` |
| Composite | Múltiples columnas | `(col1, col2, col3)` |
| CONCURRENTLY | Sin bloqueo | `CREATE INDEX CONCURRENTLY` |
