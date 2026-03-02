---
name: data-analytics
description: Bundle especializado en análisis exploratorio de datos (EDA), estadísticas descriptivas e inferenciales, visualización de datos y generación de insights.
version: 1.0.0
category: bundle
extends: bundles/core-foundation
includes:
  # Data Skills
  - data/data-transformation
  - data/data-loading
  - data/data-engineering
  
  # Documentation Skills (reportes analíticos)
  - documentation/office-templates
  - documentation/report-generation
  - documentation/diagram-templates
  
triggers:
  - análisis exploratorio
  - EDA
  - estadísticas
  - visualización de datos
  - dashboard
  - KPIs
  - insights
  - profiling de datos
  - correlaciones
  - distribuciones
---

# 📊 Data Analytics Bundle

> **Técnica PAL aplicada**: Genera código/comandos ejecutables → ejecuta con `run_in_terminal` → valida resultados programáticamente, en lugar de solo razonar textualmente.


## Descripción

Bundle especializado para **Analistas de Datos** que proporciona capacidades completas de análisis exploratorio, estadísticas y visualización.

## Skills Incluidos

| Skill | Propósito | Cuándo se Activa |
|-------|-----------|------------------|
| `data-transformation` | Limpieza, normalización, feature engineering | Al preparar datos |
| `data-loading` | Carga desde múltiples fuentes | Al ingestar datos |
| `data-engineering` | Pipelines y procesamiento | Al procesar volúmenes |
| `office-templates` | Reportes Excel/PPTX | Al generar entregables |
| `report-generation` | Documentación de análisis | Al documentar resultados |
| `diagram-templates` | Gráficos y diagramas | Al visualizar |

---

## 🔬 Capacidades de Análisis

### Análisis Exploratorio (EDA)

```python
# Template: Profiling Automático
import pandas as pd
import numpy as np

class DataProfiler:
    """Perfilador automático de datasets."""
    
    def __init__(self, df: pd.DataFrame):
        self.df = df
        self.profile = {}
    
    def analyze_structure(self) -> dict:
        """Estructura básica del dataset."""
        return {
            'rows': len(self.df),
            'columns': len(self.df.columns),
            'memory_mb': self.df.memory_usage(deep=True).sum() / 1024**2,
            'duplicates': self.df.duplicated().sum(),
            'dtypes': self.df.dtypes.value_counts().to_dict()
        }
    
    def analyze_missing(self) -> pd.DataFrame:
        """Análisis de valores faltantes."""
        missing = self.df.isnull().sum()
        missing_pct = (missing / len(self.df)) * 100
        return pd.DataFrame({
            'missing_count': missing,
            'missing_pct': missing_pct,
            'dtype': self.df.dtypes
        }).query('missing_count > 0').sort_values('missing_pct', ascending=False)
    
    def analyze_numerics(self) -> pd.DataFrame:
        """Estadísticas de columnas numéricas."""
        numerics = self.df.select_dtypes(include=[np.number])
        stats = numerics.describe(percentiles=[.01, .05, .25, .5, .75, .95, .99]).T
        stats['skewness'] = numerics.skew()
        stats['kurtosis'] = numerics.kurtosis()
        stats['zeros'] = (numerics == 0).sum()
        stats['negatives'] = (numerics < 0).sum()
        return stats
    
    def analyze_categoricals(self) -> dict:
        """Análisis de columnas categóricas."""
        cats = self.df.select_dtypes(include=['object', 'category'])
        return {
            col: {
                'unique': cats[col].nunique(),
                'top_5': cats[col].value_counts().head().to_dict(),
                'missing': cats[col].isnull().sum()
            }
            for col in cats.columns
        }
    
    def detect_outliers(self, method: str = 'iqr') -> dict:
        """Detecta outliers en columnas numéricas."""
        numerics = self.df.select_dtypes(include=[np.number])
        outliers = {}
        
        for col in numerics.columns:
            if method == 'iqr':
                Q1, Q3 = numerics[col].quantile([0.25, 0.75])
                IQR = Q3 - Q1
                lower, upper = Q1 - 1.5 * IQR, Q3 + 1.5 * IQR
                mask = (numerics[col] < lower) | (numerics[col] > upper)
            elif method == 'zscore':
                z = np.abs((numerics[col] - numerics[col].mean()) / numerics[col].std())
                mask = z > 3
            
            outliers[col] = {
                'count': mask.sum(),
                'pct': (mask.sum() / len(self.df)) * 100
            }
        
        return outliers
    
    def generate_report(self) -> dict:
        """Genera reporte completo de profiling."""
        return {
            'structure': self.analyze_structure(),
            'missing': self.analyze_missing().to_dict(),
            'numerics': self.analyze_numerics().to_dict(),
            'categoricals': self.analyze_categoricals(),
            'outliers': self.detect_outliers()
        }
```

### Estadística Descriptiva e Inferencial

```python
from scipy import stats

class StatisticalAnalyzer:
    """Análisis estadístico completo."""
    
    @staticmethod
    def descriptive_stats(series: pd.Series) -> dict:
        """Estadísticas descriptivas completas."""
        return {
            'count': len(series),
            'mean': series.mean(),
            'median': series.median(),
            'mode': series.mode().iloc[0] if not series.mode().empty else None,
            'std': series.std(),
            'var': series.var(),
            'min': series.min(),
            'max': series.max(),
            'range': series.max() - series.min(),
            'q1': series.quantile(0.25),
            'q3': series.quantile(0.75),
            'iqr': series.quantile(0.75) - series.quantile(0.25),
            'skewness': series.skew(),
            'kurtosis': series.kurtosis(),
            'cv': series.std() / series.mean() if series.mean() != 0 else None
        }
    
    @staticmethod
    def normality_test(series: pd.Series) -> dict:
        """Tests de normalidad."""
        # Shapiro-Wilk (n < 5000)
        if len(series) < 5000:
            shapiro_stat, shapiro_p = stats.shapiro(series.dropna())
        else:
            shapiro_stat, shapiro_p = None, None
        
        # Kolmogorov-Smirnov
        ks_stat, ks_p = stats.kstest(series.dropna(), 'norm')
        
        # D'Agostino-Pearson
        dagostino_stat, dagostino_p = stats.normaltest(series.dropna())
        
        return {
            'shapiro': {'statistic': shapiro_stat, 'p_value': shapiro_p},
            'kolmogorov_smirnov': {'statistic': ks_stat, 'p_value': ks_p},
            'dagostino_pearson': {'statistic': dagostino_stat, 'p_value': dagostino_p},
            'is_normal': shapiro_p > 0.05 if shapiro_p else ks_p > 0.05
        }
    
    @staticmethod
    def correlation_analysis(df: pd.DataFrame, method: str = 'pearson') -> dict:
        """Análisis de correlaciones."""
        corr_matrix = df.select_dtypes(include=[np.number]).corr(method=method)
        
        # Encontrar correlaciones fuertes (>0.7 o <-0.7)
        strong_corrs = []
        for i in range(len(corr_matrix.columns)):
            for j in range(i+1, len(corr_matrix.columns)):
                val = corr_matrix.iloc[i, j]
                if abs(val) > 0.7:
                    strong_corrs.append({
                        'var1': corr_matrix.columns[i],
                        'var2': corr_matrix.columns[j],
                        'correlation': val
                    })
        
        return {
            'matrix': corr_matrix.to_dict(),
            'strong_correlations': sorted(strong_corrs, key=lambda x: abs(x['correlation']), reverse=True)
        }
    
    @staticmethod
    def hypothesis_test(group1: pd.Series, group2: pd.Series, test_type: str = 'auto') -> dict:
        """Tests de hipótesis para comparación de grupos."""
        # Determinar test apropiado
        norm1 = stats.shapiro(group1.dropna())[1] > 0.05
        norm2 = stats.shapiro(group2.dropna())[1] > 0.05
        
        if test_type == 'auto':
            test_type = 't-test' if (norm1 and norm2) else 'mann-whitney'
        
        if test_type == 't-test':
            stat, p_value = stats.ttest_ind(group1.dropna(), group2.dropna())
            test_name = "T-Test (Student)"
        else:
            stat, p_value = stats.mannwhitneyu(group1.dropna(), group2.dropna())
            test_name = "Mann-Whitney U"
        
        return {
            'test': test_name,
            'statistic': stat,
            'p_value': p_value,
            'significant': p_value < 0.05,
            'interpretation': f"Diferencia {'significativa' if p_value < 0.05 else 'no significativa'} (α=0.05)"
        }
```

### Visualización

```python
import matplotlib.pyplot as plt
import seaborn as sns

class DataVisualizer:
    """Generador de visualizaciones analíticas."""
    
    def __init__(self, style: str = 'seaborn-v0_8-whitegrid'):
        plt.style.use(style)
        self.fig_size = (12, 8)
        self.palette = 'viridis'
    
    def distribution_plot(self, series: pd.Series, title: str = None) -> plt.Figure:
        """Gráfico de distribución con histograma y KDE."""
        fig, axes = plt.subplots(1, 2, figsize=self.fig_size)
        
        # Histograma + KDE
        sns.histplot(series, kde=True, ax=axes[0])
        axes[0].set_title(f'Distribución: {title or series.name}')
        axes[0].axvline(series.mean(), color='red', linestyle='--', label=f'Media: {series.mean():.2f}')
        axes[0].axvline(series.median(), color='green', linestyle='--', label=f'Mediana: {series.median():.2f}')
        axes[0].legend()
        
        # Box plot
        sns.boxplot(y=series, ax=axes[1])
        axes[1].set_title('Box Plot')
        
        plt.tight_layout()
        return fig
    
    def correlation_heatmap(self, df: pd.DataFrame) -> plt.Figure:
        """Mapa de calor de correlaciones."""
        fig, ax = plt.subplots(figsize=(14, 10))
        
        corr = df.select_dtypes(include=[np.number]).corr()
        mask = np.triu(np.ones_like(corr, dtype=bool))
        
        sns.heatmap(
            corr, mask=mask, annot=True, fmt='.2f',
            cmap='RdBu_r', center=0, vmin=-1, vmax=1,
            square=True, linewidths=0.5, ax=ax
        )
        ax.set_title('Matriz de Correlaciones')
        
        return fig
    
    def categorical_analysis(self, df: pd.DataFrame, cat_col: str, num_col: str) -> plt.Figure:
        """Análisis de variable numérica por categoría."""
        fig, axes = plt.subplots(1, 2, figsize=self.fig_size)
        
        # Bar plot con medias
        df.groupby(cat_col)[num_col].mean().sort_values().plot(
            kind='barh', ax=axes[0], color=sns.color_palette(self.palette, len(df[cat_col].unique()))
        )
        axes[0].set_title(f'Media de {num_col} por {cat_col}')
        
        # Violin plot
        sns.violinplot(data=df, x=cat_col, y=num_col, ax=axes[1], palette=self.palette)
        axes[1].set_title(f'Distribución de {num_col} por {cat_col}')
        axes[1].tick_params(axis='x', rotation=45)
        
        plt.tight_layout()
        return fig
    
    def time_series_plot(self, df: pd.DataFrame, date_col: str, value_col: str) -> plt.Figure:
        """Gráfico de serie temporal con tendencia y estacionalidad."""
        fig, axes = plt.subplots(2, 1, figsize=(14, 10))
        
        # Serie original
        df.set_index(date_col)[value_col].plot(ax=axes[0], linewidth=1)
        axes[0].set_title(f'Serie Temporal: {value_col}')
        
        # Media móvil
        rolling_mean = df.set_index(date_col)[value_col].rolling(window=7).mean()
        rolling_std = df.set_index(date_col)[value_col].rolling(window=7).std()
        
        axes[1].plot(rolling_mean, label='Media Móvil (7 días)', color='red')
        axes[1].fill_between(rolling_mean.index, 
                             rolling_mean - 2*rolling_std, 
                             rolling_mean + 2*rolling_std, 
                             alpha=0.2, color='red')
        axes[1].set_title('Tendencia con Bandas de Confianza')
        axes[1].legend()
        
        plt.tight_layout()
        return fig
```

---

## 📈 KPIs y Métricas

### Framework de KPIs

```python
from dataclasses import dataclass
from typing import Callable, Optional
from datetime import datetime

@dataclass
class KPI:
    """Definición de un KPI."""
    name: str
    description: str
    formula: Callable
    target: float
    unit: str
    frequency: str  # daily, weekly, monthly
    category: str
    
    def calculate(self, df: pd.DataFrame) -> float:
        """Calcula el valor actual del KPI."""
        return self.formula(df)
    
    def evaluate(self, df: pd.DataFrame) -> dict:
        """Evalúa el KPI contra su objetivo."""
        current = self.calculate(df)
        achievement = (current / self.target) * 100 if self.target != 0 else 0
        
        return {
            'kpi': self.name,
            'current': current,
            'target': self.target,
            'achievement_pct': achievement,
            'status': 'on_track' if achievement >= 100 else 'at_risk' if achievement >= 80 else 'off_track',
            'gap': self.target - current,
            'timestamp': datetime.now().isoformat()
        }


class KPIDashboard:
    """Dashboard de KPIs."""
    
    def __init__(self):
        self.kpis: list[KPI] = []
    
    def add_kpi(self, kpi: KPI):
        self.kpis.append(kpi)
    
    def evaluate_all(self, df: pd.DataFrame) -> list[dict]:
        """Evalúa todos los KPIs."""
        return [kpi.evaluate(df) for kpi in self.kpis]
    
    def generate_summary(self, df: pd.DataFrame) -> dict:
        """Genera resumen ejecutivo."""
        results = self.evaluate_all(df)
        
        return {
            'total_kpis': len(results),
            'on_track': sum(1 for r in results if r['status'] == 'on_track'),
            'at_risk': sum(1 for r in results if r['status'] == 'at_risk'),
            'off_track': sum(1 for r in results if r['status'] == 'off_track'),
            'avg_achievement': sum(r['achievement_pct'] for r in results) / len(results),
            'details': results
        }
```

---

## 🎯 Generación de Insights

### Framework de Insights Automáticos

```python
class InsightGenerator:
    """Generador automático de insights a partir de datos."""
    
    def __init__(self, df: pd.DataFrame):
        self.df = df
        self.insights = []
    
    def find_anomalies(self) -> list[str]:
        """Detecta y describe anomalías."""
        insights = []
        
        for col in self.df.select_dtypes(include=[np.number]).columns:
            Q1, Q3 = self.df[col].quantile([0.25, 0.75])
            IQR = Q3 - Q1
            outliers = self.df[(self.df[col] < Q1 - 1.5*IQR) | (self.df[col] > Q3 + 1.5*IQR)]
            
            if len(outliers) > 0:
                pct = (len(outliers) / len(self.df)) * 100
                insights.append(f"⚠️ {col}: {len(outliers)} outliers detectados ({pct:.1f}% de los datos)")
        
        return insights
    
    def find_correlations(self, threshold: float = 0.7) -> list[str]:
        """Identifica correlaciones significativas."""
        insights = []
        corr = self.df.select_dtypes(include=[np.number]).corr()
        
        for i in range(len(corr.columns)):
            for j in range(i+1, len(corr.columns)):
                val = corr.iloc[i, j]
                if abs(val) >= threshold:
                    direction = "positiva" if val > 0 else "negativa"
                    insights.append(
                        f"📊 Correlación {direction} fuerte ({val:.2f}) entre "
                        f"{corr.columns[i]} y {corr.columns[j]}"
                    )
        
        return insights
    
    def find_trends(self, date_col: str, value_col: str) -> list[str]:
        """Identifica tendencias en series temporales."""
        insights = []
        
        # Calcular tendencia
        df_sorted = self.df.sort_values(date_col)
        recent = df_sorted[value_col].tail(30).mean()
        previous = df_sorted[value_col].head(30).mean()
        
        change_pct = ((recent - previous) / previous) * 100 if previous != 0 else 0
        
        if abs(change_pct) > 10:
            direction = "📈 incremento" if change_pct > 0 else "📉 decremento"
            insights.append(f"{direction} del {abs(change_pct):.1f}% en {value_col} (últimos 30 vs primeros 30 registros)")
        
        return insights
    
    def generate_executive_summary(self) -> str:
        """Genera resumen ejecutivo con insights clave."""
        all_insights = (
            self.find_anomalies() +
            self.find_correlations()
        )
        
        summary = "## 📋 Resumen Ejecutivo de Análisis\n\n"
        summary += f"**Dataset**: {len(self.df):,} registros, {len(self.df.columns)} variables\n\n"
        
        if all_insights:
            summary += "### Hallazgos Clave\n\n"
            for insight in all_insights:
                summary += f"- {insight}\n"
        else:
            summary += "No se detectaron hallazgos significativos.\n"
        
        return summary
```

---

## Uso en Agentes

### En `.agent.md`

```yaml
skills:
  - .github/skills/bundles/core-foundation
  - .github/skills/bundles/data-analytics   # Añade EDA + Stats + Viz
```

## Referencias

- Skills incluidos: `.github/skills/data/`, `.github/skills/documentation/`
- Librerías: pandas, numpy, scipy, matplotlib, seaborn, plotly
