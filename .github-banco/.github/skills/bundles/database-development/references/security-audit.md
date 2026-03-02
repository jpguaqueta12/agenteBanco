# Security and Audit

Row-Level Security (RLS) y Audit Trail implementation.

## Row-Level Security (RLS)

```sql
-- Habilitar RLS
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;

-- Política: Usuarios solo ven clientes de su región
CREATE POLICY customer_region_policy ON customers
    FOR ALL
    TO sales_users
    USING (
        region = current_setting('app.current_region', true)
    );

-- Política: Admins ven todo
CREATE POLICY customer_admin_policy ON customers
    FOR ALL
    TO admin_users
    USING (TRUE);
```

## Audit Trail

```sql
-- Tabla de auditoría
CREATE TABLE audit_log (
    audit_id        BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    table_name      VARCHAR(100) NOT NULL,
    operation       VARCHAR(10) NOT NULL,
    record_id       BIGINT,
    old_values      JSONB,
    new_values      JSONB,
    changed_by      VARCHAR(100) DEFAULT current_user,
    changed_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    client_ip       INET DEFAULT inet_client_addr()
);

-- Trigger de auditoría
CREATE OR REPLACE FUNCTION fn_audit_trigger()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'DELETE' THEN
        INSERT INTO audit_log (table_name, operation, record_id, old_values)
        VALUES (TG_TABLE_NAME, TG_OP, OLD.customer_id, to_jsonb(OLD));
        RETURN OLD;
    ELSIF TG_OP = 'UPDATE' THEN
        INSERT INTO audit_log (table_name, operation, record_id, old_values, new_values)
        VALUES (TG_TABLE_NAME, TG_OP, NEW.customer_id, to_jsonb(OLD), to_jsonb(NEW));
        RETURN NEW;
    ELSIF TG_OP = 'INSERT' THEN
        INSERT INTO audit_log (table_name, operation, record_id, new_values)
        VALUES (TG_TABLE_NAME, TG_OP, NEW.customer_id, to_jsonb(NEW));
        RETURN NEW;
    END IF;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_customers_audit
    AFTER INSERT OR UPDATE OR DELETE ON customers
    FOR EACH ROW EXECUTE FUNCTION fn_audit_trigger();
```

## Patrones de Seguridad

| Patrón | Descripción | Uso |
|--------|-------------|-----|
| RLS | Filtrado a nivel de fila | Multi-tenant |
| current_setting | Variables de sesión | Contexto de usuario |
| JSONB audit | Valores antes/después | Compliance |
| inet_client_addr | IP del cliente | Trazabilidad |
