# Data Quality Framework

Framework de calidad de datos con reglas, validación y reportes.

## Quality Rule Model

```python
from dataclasses import dataclass
from enum import Enum
from typing import Callable

class QualityDimension(Enum):
    COMPLETENESS = "completeness"
    ACCURACY = "accuracy"
    CONSISTENCY = "consistency"
    TIMELINESS = "timeliness"
    UNIQUENESS = "uniqueness"
    VALIDITY = "validity"

@dataclass
class QualityRule:
    """Regla de calidad de datos."""
    name: str
    dimension: QualityDimension
    expression: str  # SQL expression
    threshold: float
    severity: str  # critical, warning, info
    
    def to_expectation(self) -> dict:
        """Convierte a Great Expectations format."""
        return {
            "expectation_type": "expect_column_values_to_match_regex" 
                if "RLIKE" in self.expression else "expect_custom_expectation",
            "kwargs": {
                "meta": {
                    "dimension": self.dimension.value,
                    "threshold": self.threshold,
                    "severity": self.severity
                }
            }
        }
```

## Data Quality Framework Class

```python
class DataQualityFramework:
    """Framework de calidad de datos."""
    
    def __init__(self, spark):
        self.spark = spark
        self.rules: dict[str, list[QualityRule]] = {}
        self.results: list[dict] = []
    
    def add_rule(self, table_name: str, rule: QualityRule) -> None:
        """Añade una regla de calidad."""
        if table_name not in self.rules:
            self.rules[table_name] = []
        self.rules[table_name].append(rule)
    
    def validate_table(self, table_name: str, df) -> dict:
        """Valida una tabla contra sus reglas."""
        if table_name not in self.rules:
            return {"table": table_name, "status": "no_rules", "score": 1.0}
        
        results = []
        total_records = df.count()
        
        for rule in self.rules[table_name]:
            # Ejecutar validación
            valid_count = df.filter(rule.expression).count()
            pass_rate = valid_count / total_records if total_records > 0 else 0
            passed = pass_rate >= rule.threshold
            
            results.append({
                "rule": rule.name,
                "dimension": rule.dimension.value,
                "threshold": rule.threshold,
                "actual": pass_rate,
                "passed": passed,
                "severity": rule.severity,
                "failed_records": total_records - valid_count
            })
        
        # Calcular score general
        passed_rules = sum(1 for r in results if r["passed"])
        score = passed_rules / len(results) if results else 1.0
        
        return {
            "table": table_name,
            "total_records": total_records,
            "rules_evaluated": len(results),
            "rules_passed": passed_rules,
            "quality_score": score,
            "status": "passed" if score >= 0.95 else "warning" if score >= 0.80 else "failed",
            "details": results
        }
    
    def generate_quality_report(self, table_name: str, df) -> str:
        """Genera reporte de calidad en Markdown."""
        validation = self.validate_table(table_name, df)
        
        report = f"""# 📊 Data Quality Report: {table_name}

## Summary
- **Total Records**: {validation['total_records']:,}
- **Quality Score**: {validation['quality_score']:.1%}
- **Status**: {'✅' if validation['status'] == 'passed' else '⚠️' if validation['status'] == 'warning' else '❌'} {validation['status'].upper()}

## Rule Results

| Rule | Dimension | Threshold | Actual | Status |
|------|-----------|-----------|--------|--------|
"""
        for r in validation['details']:
            status_icon = "✅" if r['passed'] else "❌"
            report += f"| {r['rule']} | {r['dimension']} | {r['threshold']:.1%} | {r['actual']:.1%} | {status_icon} |\n"
        
        # Resumen por dimensión
        report += "\n## Quality by Dimension\n\n"
        dimensions = {}
        for r in validation['details']:
            dim = r['dimension']
            if dim not in dimensions:
                dimensions[dim] = {'passed': 0, 'total': 0}
            dimensions[dim]['total'] += 1
            if r['passed']:
                dimensions[dim]['passed'] += 1
        
        for dim, counts in dimensions.items():
            pct = counts['passed'] / counts['total'] * 100
            report += f"- **{dim}**: {pct:.0f}% ({counts['passed']}/{counts['total']} rules passed)\n"
        
        return report
```

## Uso

```python
from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("DataQuality").getOrCreate()
dq = DataQualityFramework(spark)

# Agregar reglas
dq.add_rule("customers", QualityRule(
    name="customer_id_not_null",
    dimension=QualityDimension.COMPLETENESS,
    expression="customer_id IS NOT NULL",
    threshold=1.0,
    severity="critical"
))

dq.add_rule("customers", QualityRule(
    name="valid_email",
    dimension=QualityDimension.VALIDITY,
    expression="email RLIKE '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'",
    threshold=0.95,
    severity="warning"
))

dq.add_rule("customers", QualityRule(
    name="positive_ltv",
    dimension=QualityDimension.ACCURACY,
    expression="lifetime_value >= 0",
    threshold=1.0,
    severity="critical"
))

# Validar tabla
df = spark.read.format("delta").load("s3://data-lake/gold/customers")
result = dq.validate_table("customers", df)
print(f"Quality Score: {result['quality_score']:.1%}")

# Generar reporte
report = dq.generate_quality_report("customers", df)
print(report)
```

## Reglas Comunes por Dimensión

| Dimensión | Regla Ejemplo |
|-----------|---------------|
| Completeness | `column IS NOT NULL` |
| Uniqueness | `COUNT(*) = COUNT(DISTINCT id)` |
| Validity | `email RLIKE '^[a-z]+@...'` |
| Accuracy | `age BETWEEN 0 AND 150` |
| Consistency | `start_date <= end_date` |
| Timeliness | `updated_at >= current_date - 7` |
