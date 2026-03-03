# Orchestrator Design

This project uses a Node-based local orchestrator instead of n8n.

Reason:
- Zero cost constraint
- Full reproducibility
- No external SaaS dependency
- Cleaner version control inside GitHub

## Execution Flow

pipeline.js executes:

1. extractor.js
2. agentGenerator.js
3. onboardingUpdate.js
4. agentGeneratorV2.js
5. diffGenerator.js

Each step:
- Runs synchronously
- Logs structured output
- Fails safely
- Is idempotent

## Why Not n8n?

n8n was evaluated, but:
- Adds unnecessary Docker setup complexity
- Not required for local file-based orchestration
- Node pipeline provides equivalent automation
- Simpler reproducibility for evaluators

This satisfies the "Automation Orchestrator" requirement using open tools.