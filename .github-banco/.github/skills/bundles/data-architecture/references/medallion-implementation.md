# Medallion Architecture Implementation

Implementación completa de arquitectura Medallion (Bronze/Silver/Gold) en Databricks/Delta Lake.

## Clase MedallionArchitecture

```python
from pyspark.sql import SparkSession
from pyspark.sql.functions import *
from delta.tables import DeltaTable
from datetime import datetime

class MedallionArchitecture:
    """Implementación de arquitectura Medallion."""
    
    def __init__(self, spark: SparkSession, base_path: str):
        self.spark = spark
        self.base_path = base_path
        self.bronze_path = f"{base_path}/bronze"
        self.silver_path = f"{base_path}/silver"
        self.gold_path = f"{base_path}/gold"
    
    # ===== BRONZE LAYER =====
    def ingest_to_bronze(
        self,
        source_path: str,
        table_name: str,
        source_format: str = "json"
    ) -> None:
        """Ingesta datos crudos a Bronze."""
        
        # Leer datos crudos
        df = self.spark.read.format(source_format).load(source_path)
        
        # Agregar metadatos de ingesta
        df_bronze = df \
            .withColumn("_ingestion_timestamp", current_timestamp()) \
            .withColumn("_source_file", input_file_name()) \
            .withColumn("_ingestion_date", current_date())
        
        # Escribir a Bronze (append)
        df_bronze.write \
            .format("delta") \
            .mode("append") \
            .partitionBy("_ingestion_date") \
            .save(f"{self.bronze_path}/{table_name}")
        
        print(f"✅ Bronze: {df_bronze.count()} registros ingestados a {table_name}")
    
    # ===== SILVER LAYER =====
    def process_to_silver(
        self,
        table_name: str,
        transformations: dict,
        dedup_columns: list,
        quality_rules: list
    ) -> None:
        """Procesa datos de Bronze a Silver con deduplicación y validación."""
        
        # Leer desde Bronze
        df_bronze = self.spark.read.format("delta").load(f"{self.bronze_path}/{table_name}")
        
        # Aplicar transformaciones
        df_transformed = df_bronze
        for col_name, transform_expr in transformations.items():
            df_transformed = df_transformed.withColumn(col_name, expr(transform_expr))
        
        # Deduplicación
        window_spec = Window.partitionBy(dedup_columns).orderBy(col("_ingestion_timestamp").desc())
        df_deduped = df_transformed \
            .withColumn("_row_num", row_number().over(window_spec)) \
            .filter(col("_row_num") == 1) \
            .drop("_row_num")
        
        # Validación de calidad
        for rule in quality_rules:
            df_deduped = df_deduped.withColumn(
                f"_quality_{rule['name']}",
                expr(rule['expression'])
            )
        
        # Agregar metadatos Silver
        df_silver = df_deduped \
            .withColumn("_silver_timestamp", current_timestamp()) \
            .withColumn("_is_valid", 
                reduce(
                    lambda a, b: a & b,
                    [col(f"_quality_{r['name']}") for r in quality_rules],
                    lit(True)
                )
            )
        
        # Merge a Silver (upsert)
        silver_path = f"{self.silver_path}/{table_name}"
        
        if DeltaTable.isDeltaTable(self.spark, silver_path):
            delta_table = DeltaTable.forPath(self.spark, silver_path)
            
            merge_condition = " AND ".join([
                f"target.{col} = source.{col}" for col in dedup_columns
            ])
            
            delta_table.alias("target").merge(
                df_silver.alias("source"),
                merge_condition
            ).whenMatchedUpdateAll() \
             .whenNotMatchedInsertAll() \
             .execute()
        else:
            df_silver.write.format("delta").save(silver_path)
        
        print(f"✅ Silver: {table_name} procesado con {df_silver.count()} registros")
    
    # ===== GOLD LAYER =====
    def create_gold_aggregate(
        self,
        table_name: str,
        source_tables: list,
        join_conditions: list,
        aggregations: dict,
        dimensions: list
    ) -> None:
        """Crea agregaciones en Gold."""
        
        # Cargar tablas Silver
        dfs = {t: self.spark.read.format("delta").load(f"{self.silver_path}/{t}") 
               for t in source_tables}
        
        # Construir joins
        result_df = dfs[source_tables[0]]
        for i, join_cond in enumerate(join_conditions):
            right_table = source_tables[i + 1]
            result_df = result_df.join(
                dfs[right_table],
                expr(join_cond['condition']),
                join_cond.get('type', 'inner')
            )
        
        # Agregar
        agg_exprs = []
        for agg_name, agg_expr in aggregations.items():
            agg_exprs.append(expr(agg_expr).alias(agg_name))
        
        df_gold = result_df \
            .groupBy(*dimensions) \
            .agg(*agg_exprs) \
            .withColumn("_gold_timestamp", current_timestamp())
        
        # Escribir a Gold (overwrite por partición de fecha)
        df_gold.write \
            .format("delta") \
            .mode("overwrite") \
            .option("replaceWhere", f"_gold_date = '{datetime.now().date()}'") \
            .save(f"{self.gold_path}/{table_name}")
        
        print(f"✅ Gold: {table_name} creado con {df_gold.count()} registros")
```

## Uso

```python
# Inicializar
spark = SparkSession.builder.appName("Medallion").getOrCreate()
medallion = MedallionArchitecture(spark, "s3://data-lake")

# Bronze: Ingesta raw
medallion.ingest_to_bronze("s3://source/events/", "events")

# Silver: Limpieza y validación
medallion.process_to_silver(
    table_name="events",
    transformations={"event_date": "to_date(event_timestamp)"},
    dedup_columns=["event_id"],
    quality_rules=[{"name": "not_null", "expression": "event_id IS NOT NULL"}]
)

# Gold: Agregaciones
medallion.create_gold_aggregate(
    table_name="daily_metrics",
    source_tables=["events", "users"],
    join_conditions=[{"condition": "events.user_id = users.id"}],
    aggregations={"total_events": "count(*)", "unique_users": "count(distinct user_id)"},
    dimensions=["event_date", "event_type"]
)
```
