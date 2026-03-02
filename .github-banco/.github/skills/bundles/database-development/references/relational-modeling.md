# Relational Modeling

Esquemas relacionales normalizados (3NF) con constraints, índices y triggers.

## Esquema Normalizado (3NF)

```sql
-- Entidad Principal
CREATE TABLE customers (
    customer_id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_code       VARCHAR(20) NOT NULL UNIQUE,
    first_name          VARCHAR(100) NOT NULL,
    last_name           VARCHAR(100) NOT NULL,
    email               VARCHAR(255) NOT NULL UNIQUE,
    phone               VARCHAR(20),
    created_at          TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at          TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    is_active           BOOLEAN DEFAULT TRUE,
    
    -- Constraints
    CONSTRAINT chk_email CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

-- Entidad Relacionada
CREATE TABLE addresses (
    address_id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id         BIGINT NOT NULL REFERENCES customers(customer_id) ON DELETE CASCADE,
    address_type        VARCHAR(20) NOT NULL CHECK (address_type IN ('billing', 'shipping', 'both')),
    street_line_1       VARCHAR(255) NOT NULL,
    street_line_2       VARCHAR(255),
    city                VARCHAR(100) NOT NULL,
    state_province      VARCHAR(100),
    postal_code         VARCHAR(20) NOT NULL,
    country_code        CHAR(2) NOT NULL,
    is_default          BOOLEAN DEFAULT FALSE,
    
    -- Un solo default por tipo
    CONSTRAINT uq_default_address UNIQUE (customer_id, address_type, is_default) 
        WHERE is_default = TRUE
);

-- Índices para performance
CREATE INDEX idx_customers_email ON customers(email);
CREATE INDEX idx_customers_code ON customers(customer_code);
CREATE INDEX idx_addresses_customer ON addresses(customer_id);
CREATE INDEX idx_addresses_country ON addresses(country_code);
```

## Trigger para updated_at

```sql
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_customers_timestamp
    BEFORE UPDATE ON customers
    FOR EACH ROW EXECUTE FUNCTION update_timestamp();
```

## Patrones de Diseño

| Patrón | Uso | Ejemplo |
|--------|-----|---------|
| Identity PK | Auto-increment seguro | `BIGINT GENERATED ALWAYS AS IDENTITY` |
| Business Key | Identificador de negocio | `customer_code VARCHAR(20) UNIQUE` |
| Soft Delete | Borrado lógico | `is_active BOOLEAN DEFAULT TRUE` |
| Timestamps | Auditoría automática | `created_at`, `updated_at` |
| Check Constraint | Validación de datos | `CHECK (email ~* '^...$')` |
