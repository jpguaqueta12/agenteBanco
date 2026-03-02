# Agent Delegation Patterns

## Routing Strategies

### Domain-Based Routing
```python
class AgentRouter:
    def __init__(self):
        self.agents = {
            'security': SecurityAgent(),
            'performance': PerformanceAgent(),
            'database': DatabaseAgent(),
            'frontend': FrontendAgent(),
        }
    
    def route(self, task):
        domain = self.detect_domain(task)
        agent = self.agents.get(domain)
        
        if not agent:
            raise ValueError(f"No agent for domain: {domain}")
        
        return agent.execute(task)
    
    def detect_domain(self, task):
        # Use keywords, ML classifier, or rules
        if 'sql' in task.lower() or 'database' in task.lower():
            return 'database'
        elif 'xss' in task.lower() or 'security' in task.lower():
            return 'security'
        # ... more rules
```

### Priority-Based Routing
```python
class PriorityRouter:
    def route(self, task):
        if task.priority == 'critical':
            # Route to senior agent
            return SeniorAgent().execute(task)
        elif task.complexity > 8:
            # Route to specialist
            return SpecialistAgent().execute(task)
        else:
            # Route to general agent
            return GeneralAgent().execute(task)
```

### Load-Balanced Routing
```python
import random

class LoadBalancedRouter:
    def __init__(self):
        self.agent_pool = [
            Agent('agent-1'),
            Agent('agent-2'),
            Agent('agent-3'),
        ]
        self.current_loads = {agent: 0 for agent in self.agent_pool}
    
    def route(self, task):
        # Pick agent with lowest load
        agent = min(self.current_loads, key=self.current_loads.get)
        self.current_loads[agent] += 1
        
        try:
            result = agent.execute(task)
        finally:
            self.current_loads[agent] -= 1
        
        return result
```

## Orchestration Patterns

### Sequential Workflow
```python
async def sequential_workflow(data):
    # Step 1: Analyze
    analysis = await AnalysisAgent().process(data)
    
    # Step 2: Transform based on analysis
    transformed = await TransformAgent().process(analysis)
    
    # Step 3: Validate
    validated = await ValidationAgent().process(transformed)
    
    return validated
```

### Parallel Execution
```python
import asyncio

async def parallel_workflow(code):
    # Execute multiple agents in parallel
    results = await asyncio.gather(
        SecurityAgent().analyze(code),
        PerformanceAgent().analyze(code),
        QualityAgent().analyze(code),
    )
    
    security_report, perf_report, quality_report = results
    
    # Consolidate results
    return consolidate(security_report, perf_report, quality_report)
```

### Map-Reduce Pattern
```python
async def map_reduce_pattern(large_dataset):
    # Split data into chunks
    chunks = split_into_chunks(large_dataset, chunk_size=100)
    
    # Map: Process each chunk with an agent
    map_results = await asyncio.gather(
        *[ProcessingAgent().process(chunk) for chunk in chunks]
    )
    
    # Reduce: Aggregate results
    final_result = reduce_results(map_results)
    
    return final_result
```

### Decision Tree Pattern
```python
async def decision_tree_workflow(task):
    # Initial triage
    category = await TriageAgent().categorize(task)
    
    if category == 'simple':
        return await SimpleAgent().handle(task)
    elif category == 'complex':
        # Further delegation
        subcategory = await ClassifierAgent().classify(task)
        if subcategory == 'technical':
            return await TechnicalAgent().handle(task)
        else:
            return await BusinessAgent().handle(task)
    else:
        return await EscalationAgent().handle(task)
```

## Coordination Patterns

### Supervisor Pattern
```python
class Supervisor:
    def __init__(self):
        self.workers = [Worker(i) for i in range(5)]
    
    async def execute_task(self, task):
        # Assign to worker
        worker = self.select_worker(task)
        
        try:
            result = await asyncio.wait_for(
                worker.execute(task),
                timeout=30.0
            )
            return result
        except asyncio.TimeoutError:
            # Retry with different worker
            return await self.retry_with_fallback(task)
        except Exception as e:
            # Handle failure
            return await self.handle_failure(task, e)
```

### Consensus Pattern
```python
async def consensus_pattern(task):
    # Get answers from multiple agents
    responses = await asyncio.gather(
        Agent1().answer(task),
        Agent2().answer(task),
        Agent3().answer(task),
    )
    
    # Vote or average
    if all(r == responses[0] for r in responses):
        # Consensus reached
        return responses[0]
    else:
        # Escalate or use majority
        return majority_vote(responses)
```

### Pipeline Pattern
```python
class Pipeline:
    def __init__(self, stages):
        self.stages = stages  # List of agents
    
    async def execute(self, input_data):
        result = input_data
        
        for agent in self.stages:
            result = await agent.process(result)
            
            # Optional: Quality gate
            if not self.validate(result):
                raise ValueError(f"Stage {agent} failed quality check")
        
        return result

# Usage
pipeline = Pipeline([
    DataCleaningAgent(),
    TransformationAgent(),
    ValidationAgent(),
    LoadingAgent(),
])

result = await pipeline.execute(raw_data)
```

## Error Handling & Resilience

### Retry with Exponential Backoff
```python
import asyncio
import random

async def retry_with_backoff(agent, task, max_retries=3):
    for attempt in range(max_retries):
        try:
            result = await agent.execute(task)
            return result
        except Exception as e:
            if attempt == max_retries - 1:
                raise
            
            # Exponential backoff with jitter
            wait_time = (2 ** attempt) + random.uniform(0, 1)
            await asyncio.sleep(wait_time)
```

### Circuit Breaker
```python
class CircuitBreaker:
    def __init__(self, failure_threshold=5, timeout=60):
        self.failure_count = 0
        self.failure_threshold = failure_threshold
        self.timeout = timeout
        self.last_failure_time = None
        self.state = 'closed'  # closed, open, half-open
    
    async def call(self, agent, task):
        if self.state == 'open':
            # Check if timeout expired
            if time.time() - self.last_failure_time > self.timeout:
                self.state = 'half-open'
            else:
                raise Exception("Circuit breaker is open")
        
        try:
            result = await agent.execute(task)
            self.on_success()
            return result
        except Exception as e:
            self.on_failure()
            raise
    
    def on_success(self):
        self.failure_count = 0
        self.state = 'closed'
    
    def on_failure(self):
        self.failure_count += 1
        self.last_failure_time = time.time()
        if self.failure_count >= self.failure_threshold:
            self.state = 'open'
```

## Best Practices

1. **Clear Responsibilities**: Each agent has well-defined domain
2. **Timeout Handling**: All agent calls should have timeouts
3. **Error Propagation**: Define error handling strategy
4. **Result Consolidation**: Have a clear strategy for merging results
5. **Monitoring**: Log agent invocations and performance
6. **Fallback Strategy**: Define what happens when agent fails
7. **Load Balancing**: Distribute work evenly
8. **Idempotency**: Agent calls should be idempotent when possible
