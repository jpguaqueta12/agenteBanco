# Data Lineage Graph

Modelo de linaje de datos con grafo de dependencias usando NetworkX.

## Data Classes

```python
from dataclasses import dataclass
from typing import Optional
import networkx as nx
from datetime import datetime

@dataclass
class DatasetNode:
    """Nodo de dataset en el grafo de linaje."""
    id: str
    name: str
    type: str  # table, view, file, api
    location: str
    schema: dict
    layer: str  # bronze, silver, gold
    domain: str

@dataclass  
class TransformationEdge:
    """Arista de transformación en el grafo de linaje."""
    source_id: str
    target_id: str
    transformation_type: str  # join, filter, aggregate, etc.
    transformation_logic: str
    job_name: str
    schedule: str
    last_run: Optional[datetime] = None
```

## Data Lineage Graph Class

```python
class DataLineageGraph:
    """Grafo de linaje de datos."""
    
    def __init__(self):
        self.graph = nx.DiGraph()
        self.datasets: dict[str, DatasetNode] = {}
        self.transformations: list[TransformationEdge] = []
    
    def add_dataset(self, dataset: DatasetNode) -> None:
        """Añade un dataset al grafo."""
        self.datasets[dataset.id] = dataset
        self.graph.add_node(
            dataset.id,
            **{
                "name": dataset.name,
                "type": dataset.type,
                "layer": dataset.layer,
                "domain": dataset.domain
            }
        )
    
    def add_transformation(self, edge: TransformationEdge) -> None:
        """Añade una transformación (arista) al grafo."""
        self.transformations.append(edge)
        self.graph.add_edge(
            edge.source_id,
            edge.target_id,
            transformation_type=edge.transformation_type,
            job_name=edge.job_name
        )
    
    def get_upstream(self, dataset_id: str, depth: int = None) -> list[str]:
        """Obtiene todos los datasets upstream (ancestros)."""
        if depth:
            return list(nx.ancestors(self.graph, dataset_id))[:depth]
        return list(nx.ancestors(self.graph, dataset_id))
    
    def get_downstream(self, dataset_id: str, depth: int = None) -> list[str]:
        """Obtiene todos los datasets downstream (descendientes)."""
        if depth:
            return list(nx.descendants(self.graph, dataset_id))[:depth]
        return list(nx.descendants(self.graph, dataset_id))
    
    def get_critical_path(self, source_id: str, target_id: str) -> list[str]:
        """Obtiene el camino crítico entre dos datasets."""
        try:
            return nx.shortest_path(self.graph, source_id, target_id)
        except nx.NetworkXNoPath:
            return []
    
    def detect_cycles(self) -> list[list[str]]:
        """Detecta ciclos en el grafo (dependencias circulares)."""
        try:
            return list(nx.simple_cycles(self.graph))
        except:
            return []
    
    def export_mermaid(self) -> str:
        """Exporta el grafo a formato Mermaid."""
        lines = ["graph LR"]
        
        # Agrupar por layer
        layers = {}
        for node_id, data in self.graph.nodes(data=True):
            layer = data.get("layer", "unknown")
            if layer not in layers:
                layers[layer] = []
            layers[layer].append((node_id, data))
        
        # Generar subgrafos por layer
        layer_styles = {
            "bronze": "fill:#cd7f32",
            "silver": "fill:#c0c0c0", 
            "gold": "fill:#ffd700"
        }
        
        for layer, nodes in layers.items():
            lines.append(f"    subgraph {layer.upper()}")
            for node_id, data in nodes:
                lines.append(f"        {node_id}[{data['name']}]")
            lines.append("    end")
            if layer in layer_styles:
                lines.append(f"    style {layer.upper()} {layer_styles[layer]}")
        
        # Generar aristas
        for edge in self.transformations:
            arrow = "-->" if edge.transformation_type == "load" else f"-.->|{edge.transformation_type}|"
            lines.append(f"    {edge.source_id} {arrow} {edge.target_id}")
        
        return "\n".join(lines)
```

## Uso

```python
lineage = DataLineageGraph()

# Agregar datasets
lineage.add_dataset(DatasetNode(
    id="bronze.events",
    name="Raw Events",
    type="table",
    location="s3://data-lake/bronze/events",
    schema={"event_id": "string", "timestamp": "datetime"},
    layer="bronze",
    domain="analytics"
))

lineage.add_dataset(DatasetNode(
    id="silver.events",
    name="Cleaned Events",
    type="table",
    location="s3://data-lake/silver/events",
    schema={"event_id": "string", "event_date": "date"},
    layer="silver",
    domain="analytics"
))

# Agregar transformación
lineage.add_transformation(TransformationEdge(
    source_id="bronze.events",
    target_id="silver.events",
    transformation_type="transform",
    transformation_logic="clean + dedupe + validate",
    job_name="events_bronze_to_silver",
    schedule="@hourly"
))

# Obtener linaje upstream/downstream
upstream = lineage.get_upstream("gold.metrics")
downstream = lineage.get_downstream("bronze.events")

# Detectar ciclos
cycles = lineage.detect_cycles()

# Exportar a Mermaid
mermaid_diagram = lineage.export_mermaid()
```
