# Stored Procedures

CRUD operations y SCD Type 2 implementation.

## CRUD: Insert con Validación

```sql
CREATE OR REPLACE PROCEDURE sp_customer_insert(
    p_customer_code     VARCHAR(20),
    p_first_name        VARCHAR(100),
    p_last_name         VARCHAR(100),
    p_email             VARCHAR(255),
    p_phone             VARCHAR(20) DEFAULT NULL,
    OUT p_customer_id   BIGINT,
    OUT p_error_message VARCHAR(500)
)
LANGUAGE plpgsql
AS $$
BEGIN
    p_error_message := NULL;
    
    -- Validaciones
    IF EXISTS (SELECT 1 FROM customers WHERE email = p_email) THEN
        p_error_message := 'Email already exists';
        RETURN;
    END IF;
    
    IF EXISTS (SELECT 1 FROM customers WHERE customer_code = p_customer_code) THEN
        p_error_message := 'Customer code already exists';
        RETURN;
    END IF;
    
    -- Insert
    INSERT INTO customers (customer_code, first_name, last_name, email, phone)
    VALUES (p_customer_code, p_first_name, p_last_name, p_email, p_phone)
    RETURNING customer_id INTO p_customer_id;
    
EXCEPTION
    WHEN OTHERS THEN
        p_error_message := SQLERRM;
        p_customer_id := NULL;
END;
$$;
```

## CRUD: Search con Paginación

```sql
CREATE OR REPLACE FUNCTION fn_customer_search(
    p_search_term   VARCHAR(100) DEFAULT NULL,
    p_is_active     BOOLEAN DEFAULT NULL,
    p_page          INT DEFAULT 1,
    p_page_size     INT DEFAULT 20
)
RETURNS TABLE (
    customer_id     BIGINT,
    customer_code   VARCHAR(20),
    full_name       VARCHAR(201),
    email           VARCHAR(255),
    is_active       BOOLEAN,
    total_count     BIGINT
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_offset INT;
BEGIN
    v_offset := (p_page - 1) * p_page_size;
    
    RETURN QUERY
    WITH filtered AS (
        SELECT 
            c.customer_id,
            c.customer_code,
            c.first_name || ' ' || c.last_name AS full_name,
            c.email,
            c.is_active
        FROM customers c
        WHERE (p_search_term IS NULL 
               OR c.first_name ILIKE '%' || p_search_term || '%'
               OR c.last_name ILIKE '%' || p_search_term || '%'
               OR c.email ILIKE '%' || p_search_term || '%')
          AND (p_is_active IS NULL OR c.is_active = p_is_active)
    )
    SELECT 
        f.customer_id,
        f.customer_code,
        f.full_name,
        f.email,
        f.is_active,
        COUNT(*) OVER() AS total_count
    FROM filtered f
    ORDER BY f.customer_id
    LIMIT p_page_size
    OFFSET v_offset;
END;
$$;
```

## SCD Type 2: Upsert con Change Detection

```sql
CREATE OR REPLACE PROCEDURE sp_dim_product_upsert(
    p_product_id    VARCHAR(50),
    p_product_name  VARCHAR(255),
    p_category      VARCHAR(100),
    p_subcategory   VARCHAR(100),
    p_brand         VARCHAR(100),
    p_unit_cost     DECIMAL(12, 4),
    p_unit_price    DECIMAL(12, 4)
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_current_hash  CHAR(64);
    v_new_hash      CHAR(64);
    v_existing_key  BIGINT;
BEGIN
    -- Calcular hash del nuevo registro
    v_new_hash := encode(
        sha256(
            (COALESCE(p_product_name, '') || '|' ||
             COALESCE(p_category, '') || '|' ||
             COALESCE(p_subcategory, '') || '|' ||
             COALESCE(p_brand, '') || '|' ||
             COALESCE(p_unit_cost::TEXT, '') || '|' ||
             COALESCE(p_unit_price::TEXT, ''))::bytea
        ),
        'hex'
    );
    
    -- Buscar registro actual
    SELECT product_key, row_hash
    INTO v_existing_key, v_current_hash
    FROM dim_product
    WHERE product_id = p_product_id AND is_current = TRUE;
    
    IF v_existing_key IS NULL THEN
        -- INSERT: Nuevo producto
        INSERT INTO dim_product (
            product_id, product_name, category, subcategory,
            brand, unit_cost, unit_price, effective_date, row_hash
        ) VALUES (
            p_product_id, p_product_name, p_category, p_subcategory,
            p_brand, p_unit_cost, p_unit_price, CURRENT_DATE, v_new_hash
        );
    ELSIF v_new_hash != v_current_hash THEN
        -- UPDATE SCD2: Expirar registro anterior
        UPDATE dim_product
        SET expiration_date = CURRENT_DATE - 1,
            is_current = FALSE
        WHERE product_key = v_existing_key;
        
        -- Insertar nuevo registro
        INSERT INTO dim_product (
            product_id, product_name, category, subcategory,
            brand, unit_cost, unit_price, effective_date, row_hash
        ) VALUES (
            p_product_id, p_product_name, p_category, p_subcategory,
            p_brand, p_unit_cost, p_unit_price, CURRENT_DATE, v_new_hash
        );
    END IF;
    -- Si hash es igual, no hacer nada (no hay cambios)
END;
$$;
```

## Patrones de SP

| Patrón | Uso |
|--------|-----|
| OUT parameters | Retornar ID y errores |
| EXCEPTION handling | Capturar errores SQL |
| CTE + Window | Paginación con total_count |
| Hash comparison | Detectar cambios en SCD2 |
| COALESCE | Manejar NULLs en hash |
