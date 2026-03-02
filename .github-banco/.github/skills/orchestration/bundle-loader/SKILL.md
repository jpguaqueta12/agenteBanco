---
name: bundle-loader
description: Carga dinámica de bundles - core upfront + specialty per-fase + per-agent. Funciones loadCoreBundles(), loadSpecialtyBundles(), resolveAgentBundles() y parseFrontmatter().
version: 3.0.0
priority: 2
degreesOfFreedom: 1
category: orchestration
includesReferences: false
triggers:
  - bundle
  - cargar bundle
  - domain bundle
source: nttdata-pe-team-ai/.github-private
---

# 📦 Bundle Loader Dinámico

Carga de bundles en dos fases: **core upfront** (una sola vez al inicio del PASO 3) + **specialty per-fase** (cargados junto al orquestador de cada fase). Usado por `Agentic_Mode` en PASO 3.

> **Arquitectura**: El mapeo dominio→bundles de especialidad está en `dispatch-table/SKILL.md` (campo `bundles` de cada orquestador). Este loader solo se encarga de la mecánica de carga.

---

## Carga de Core Bundles (Upfront)

Se ejecuta **una sola vez** al inicio del PASO 3. Carga `core-essential` (~16 skills esenciales) para minimizar presión de contexto.
Para tareas de complejidad alta (>0.8), cargar adicionalmente `core-foundation` (~100+ skills).

```typescript
const CORE_BUNDLES = ['bundles/core-essential']; // Ligero: ~16 skills. Para complejidad alta, agregar 'bundles/core-foundation'

async function loadCoreBundles(): Promise<LoadedBundle[]> {
  const results = await Promise.allSettled(
    CORE_BUNDLES.map(async (name) => {
      const content = await read_file(`.github/skills/${name}/SKILL.md`);
      const metadata = parseFrontmatter(content);
      return { name: name.split('/').pop() || name, path: `.github/skills/${name}/SKILL.md`, skills: metadata.includes || [], triggers: metadata.triggers || [], content, type: 'core' as const };
    })
  );
  return results.filter((r): r is PromiseFulfilledResult<LoadedBundle> => r.status === 'fulfilled').map(r => r.value);
}
```

---

## Carga de Specialty Bundles (Per-Fase)

Se ejecuta **por cada fase del workflow**. Recibe los nombres de bundles desde `selectOrchestrator(domain).bundles`.
Usa `_loadedBundleCache` para **deduplicar** bundles ya cargados en fases anteriores, evitando lecturas redundantes y desperdicio de tokens.

```typescript
// Global deduplication cache per execution — prevents re-reading the same bundle SKILL.md
const _loadedBundleCache = new Map<string, LoadedBundle>();

function resetBundleCache(): void { _loadedBundleCache.clear(); }

async function loadSpecialtyBundles(bundleNames: string[]): Promise<LoadedBundle[]> {
  if (!bundleNames || bundleNames.length === 0) return [];
  
  // Filter out already-loaded bundles
  const toLoad = bundleNames.filter(name => {
    const key = name.split('/').pop() || name;
    return !_loadedBundleCache.has(key);
  });
  
  // Return cached results for already-loaded bundles
  const cached = bundleNames
    .map(name => _loadedBundleCache.get(name.split('/').pop() || name))
    .filter(Boolean) as LoadedBundle[];
  
  if (toLoad.length === 0) return cached;
  
  const results = await Promise.allSettled(
    toLoad.map(async (name) => {
      const content = await read_file(`.github/skills/${name}/SKILL.md`);
      const metadata = parseFrontmatter(content);
      const bundle: LoadedBundle = { name: name.split('/').pop() || name, path: `.github/skills/${name}/SKILL.md`, skills: metadata.includes || [], triggers: metadata.triggers || [], content, type: 'specialty' as const };
      _loadedBundleCache.set(bundle.name, bundle); // Cache for future phases
      return bundle;
    })
  );
  const newlyLoaded = results.filter((r): r is PromiseFulfilledResult<LoadedBundle> => r.status === 'fulfilled').map(r => r.value);
  
  return [...cached, ...newlyLoaded];
}
```

---

## Legacy: loadBundlesByDomain (Deprecated)

Mantenido por compatibilidad. Internamente delega a `loadCoreBundles` + `loadSpecialtyBundles`.

```typescript
async function loadBundlesByDomain(domains: string[]): Promise<LoadedBundle[]> {
  const coreBundles = await loadCoreBundles();
  const specialtyNames = new Set<string>();
  domains.forEach(d => {
    const orch = selectOrchestrator(d); // from dispatch-table
    orch.bundles.forEach(b => specialtyNames.add(b));
  });
  const specialtyBundles = await loadSpecialtyBundles(Array.from(specialtyNames));
  return [...coreBundles, ...specialtyBundles];
}
```

---

## Resolución de Bundles por Agente (Per-Agent)

Lee la sección `## 📋 Skills` de cada agente especialista, extrae los bundles declarados (formato `- .github/skills/bundles/xxx`), y los mezcla con los bundles de fase evitando duplicados. Etiqueta los bundles nuevos como `type: 'agent'` para trazabilidad.

```typescript
async function resolveAgentBundles(agentId: string, phaseBundles: LoadedBundle[]): Promise<LoadedBundle[]> {
  // Buscar agente en múltiples subdirectorios (specialists, orchestrators, meta)
  const AGENT_SUBDIRS = ['specialists', 'orchestrators', 'meta'];
  let agentContent: string | null = null;
  
  for (const subdir of AGENT_SUBDIRS) {
    const candidatePath = `.github/agents/${subdir}/${agentId}.agent.md`;
    try {
      agentContent = await read_file(candidatePath);
      break; // Encontrado, salir del loop
    } catch {
      continue; // No existe en este subdirectorio, probar siguiente
    }
  }
  
  if (!agentContent) return phaseBundles; // Agente no encontrado en ningún subdirectorio
  
  try {
    
    // Extraer bloque YAML de la sección ## 📋 Skills
    const skillsSection = agentContent.match(/## 📋 Skills[\s\S]*?```yaml\s*\n([\s\S]*?)```/);
    if (!skillsSection) return phaseBundles;
    
    // Extraer referencias a bundles: "- .github/skills/bundles/xxx"
    const bundleRefs = skillsSection[1]
      .split('\n')
      .map(line => line.match(/^\s*-\s+\.github\/skills\/(bundles\/[\w-]+)/)?.[1])
      .filter(Boolean) as string[];
    
    if (bundleRefs.length === 0) return phaseBundles;
    
    // Deduplicar: solo cargar bundles que no estén ya en phaseBundles
    const existingNames = new Set(phaseBundles.map(b => b.name));
    const newBundleNames = bundleRefs.filter(ref => !existingNames.has(ref.split('/').pop() || ref));
    
    if (newBundleNames.length === 0) return phaseBundles;
    
    // Cargar bundles nuevos del agente
    const agentBundles = await Promise.allSettled(
      newBundleNames.map(async (name) => {
        const content = await read_file(`.github/skills/${name}/SKILL.md`);
        const metadata = parseFrontmatter(content);
        return { name: name.split('/').pop() || name, path: `.github/skills/${name}/SKILL.md`, skills: metadata.includes || [], triggers: metadata.triggers || [], content, type: 'agent' as const };
      })
    );
    
    const loaded = agentBundles
      .filter((r): r is PromiseFulfilledResult<LoadedBundle> => r.status === 'fulfilled')
      .map(r => r.value);
    
    return [...phaseBundles, ...loaded];
  } catch {
    // Si el agente no tiene archivo o falla lectura, devolver bundles de fase sin cambios
    return phaseBundles;
  }
}
```

---

## Parser de Frontmatter

```typescript
function parseFrontmatter(content: string): { includes: string[]; triggers: string[] } {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return { includes: [], triggers: [] };
  
  const extract = (key: string) => {
    const m = match[1].match(new RegExp(`${key}:\\n((?:\\s+-\\s+.+\\n?)+)`));
    return m ? m[1].split('\n').map(l => l.match(/^\s+-\s+(.+)/)?.[1]?.trim()).filter(Boolean) as string[] : [];
  };
  
  return { includes: extract('includes'), triggers: extract('triggers') };
}
```

---

## Referencia

- Consumido por: `Agentic_Mode.agent.md` PASO 3
- Core bundles: Se cargan una vez al inicio con `loadCoreBundles()`
- Specialty bundles: Se cargan per-fase con `loadSpecialtyBundles(orchestrator.bundles)`
- Agent bundles: Se resuelven per-agente con `resolveAgentBundles(agentId, phaseBundles)`
- Mapeo dominio→bundles: `dispatch-table/SKILL.md` (campo `bundles` de `ORCHESTRATOR_DISPATCH`)
- Bundles en: `.github/skills/bundles/`
