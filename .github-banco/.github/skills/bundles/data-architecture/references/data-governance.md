# Data Governance Framework

Framework completo de gobernanza de datos empresarial con catálogo, clasificación y análisis de impacto.

## Enums y Data Classes

```python
from dataclasses import dataclass, field
from enum import Enum
from typing import Optional
from datetime import datetime

class DataClassification(Enum):
    PUBLIC = "public"
    INTERNAL = "internal"
    CONFIDENTIAL = "confidential"
    RESTRICTED = "restricted"

class PIIType(Enum):
    NONE = "none"
    DIRECT = "direct"           # Nombre, email, teléfono
    INDIRECT = "indirect"       # Fecha nacimiento, género
    SENSITIVE = "sensitive"     # Salud, finanzas, religión

@dataclass
class DataAsset:
    """Representación de un activo de datos."""
    
    asset_id: str
    name: str
    description: str
    domain: str
    owner: str
    steward: str
    classification: DataClassification
    pii_type: PIIType
    
    # Ubicación
    storage_location: str
    format: str
    
    # Retención
    retention_days: int
    archival_policy: str
    
    # Calidad
    quality_score: float = 0.0
    last_profiled: Optional[datetime] = None
    
    # Linaje
    upstream_assets: list = field(default_factory=list)
    downstream_assets: list = field(default_factory=list)
    
    # Metadata
    tags: list = field(default_factory=list)
    created_at: datetime = field(default_factory=datetime.now)
    updated_at: datetime = field(default_factory=datetime.now)
```

## Data Catalog

```python
class DataCatalog:
    """Catálogo de datos empresarial."""
    
    def __init__(self):
        self.assets: dict[str, DataAsset] = {}
        self.glossary: dict[str, str] = {}
    
    def register_asset(self, asset: DataAsset) -> None:
        """Registra un activo en el catálogo."""
        self.assets[asset.asset_id] = asset
        print(f"✅ Registrado: {asset.name} ({asset.asset_id})")
    
    def search_assets(
        self,
        query: str = None,
        domain: str = None,
        classification: DataClassification = None,
        has_pii: bool = None
    ) -> list[DataAsset]:
        """Busca activos en el catálogo."""
        results = list(self.assets.values())
        
        if query:
            results = [a for a in results if query.lower() in a.name.lower() 
                       or query.lower() in a.description.lower()]
        if domain:
            results = [a for a in results if a.domain == domain]
        if classification:
            results = [a for a in results if a.classification == classification]
        if has_pii is not None:
            results = [a for a in results if (a.pii_type != PIIType.NONE) == has_pii]
        
        return results
    
    def get_lineage(self, asset_id: str, direction: str = "both", depth: int = 3) -> dict:
        """Obtiene el linaje de un activo."""
        if asset_id not in self.assets:
            return {}
        
        asset = self.assets[asset_id]
        lineage = {"asset": asset, "upstream": [], "downstream": []}
        
        def trace_lineage(current_id: str, current_depth: int, upstream: bool) -> list:
            if current_depth >= depth or current_id not in self.assets:
                return []
            
            current = self.assets[current_id]
            related = current.upstream_assets if upstream else current.downstream_assets
            
            result = []
            for related_id in related:
                if related_id in self.assets:
                    result.append({
                        "asset": self.assets[related_id],
                        "depth": current_depth + 1,
                        "children": trace_lineage(related_id, current_depth + 1, upstream)
                    })
            return result
        
        if direction in ("both", "upstream"):
            lineage["upstream"] = trace_lineage(asset_id, 0, True)
        if direction in ("both", "downstream"):
            lineage["downstream"] = trace_lineage(asset_id, 0, False)
        
        return lineage
    
    def add_glossary_term(self, term: str, definition: str) -> None:
        """Añade un término al glosario de negocio."""
        self.glossary[term.lower()] = definition
    
    def get_impact_analysis(self, asset_id: str) -> dict:
        """Análisis de impacto para cambios en un activo."""
        lineage = self.get_lineage(asset_id, direction="downstream", depth=10)
        
        def count_downstream(items: list) -> int:
            count = len(items)
            for item in items:
                count += count_downstream(item.get("children", []))
            return count
        
        downstream_count = count_downstream(lineage.get("downstream", []))
        
        return {
            "asset_id": asset_id,
            "direct_dependents": len(lineage.get("downstream", [])),
            "total_impacted": downstream_count,
            "risk_level": "high" if downstream_count > 10 else "medium" if downstream_count > 3 else "low",
            "downstream_tree": lineage.get("downstream", [])
        }
```

## Uso

```python
catalog = DataCatalog()

# Registrar activo
asset = DataAsset(
    asset_id="gold.sales.customers",
    name="Customer 360",
    description="Vista unificada del cliente",
    domain="sales",
    owner="sales-team",
    steward="data-steward",
    classification=DataClassification.CONFIDENTIAL,
    pii_type=PIIType.DIRECT,
    storage_location="s3://data-lake/gold/sales/customers",
    format="delta",
    retention_days=2555,
    archival_policy="glacier_after_1y"
)
catalog.register_asset(asset)

# Buscar activos con PII
pii_assets = catalog.search_assets(has_pii=True)

# Análisis de impacto
impact = catalog.get_impact_analysis("gold.sales.customers")
```
