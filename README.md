Clara Onboarding Automation Engine

A zero-cost, version-controlled AI agent provisioning pipeline that automatically:

Extracts structured configuration from demo transcripts

Applies onboarding updates

Generates production-ready AI agent specifications

Tracks changes between versions (v1 → v2)

Produces structured diff reports

🎯 Problem Statement

AI agent configurations are often manually created from demo and onboarding calls, leading to:

Inconsistent configurations

No version tracking

No structured change visibility

High manual effort

This system automates version-controlled AI agent provisioning with structured diff tracking.

🚀 Architecture Overview

dataset
→ extractor.js → v1 memo
→ agentGenerator.js → v1 agent

onboarding
→ onboardingUpdate.js → v2 memo
→ agentGeneratorV2.js → v2 agent

pipeline.js → Orchestrates full system
diffGenerator.js → Compares v1 vs v2


🛠 Tech Stack

Node.js

JavaScript (ES6)

File-system based storage

JSON schema validation

Modular pipeline architecture

Zero-cost tooling (no paid APIs or LLM usage)

📂 Project Structure

clara-onboarding-automation/
│
├── dataset/
│   ├── demo/
│   └── onboarding/
│
├── outputs/
│   └── accounts/
│       └── account_001/
│           ├── v1/
│           ├── v2/
│           ├── changes.json
│           └── diff-report.json
│
├── scripts/
│   ├── extractor.js
│   ├── agentGenerator.js
│   ├── onboardingUpdate.js
│   ├── agentGeneratorV2.js
│   ├── diffGenerator.js
│   ├── logger.js
│   ├── validator.js
│   └── pipeline.js
│
├── workflows/
│   └── node-orchestrator.md
│
└── README.md


⚙️ How It Works
Step 1 — Extract v1 Memo

Parses demo transcripts and generates structured memo.json files.
Only explicitly mentioned data is captured. No hallucinations.

Step 2 — Generate v1 Agent

Builds AI agent system prompt based strictly on demo-derived data.

Step 3 — Apply Onboarding Updates

Processes onboarding instructions and upgrades memo to v2 while preserving unrelated fields.

Step 4 — Generate v2 Agent

Creates updated agent specification reflecting confirmed operational rules.

Step 5 — Generate Diff Report

Automatically compares v1 vs v2 memo and lists changed fields.

▶️ Run Full Pipeline
node scripts/pipeline.js

The pipeline:

Processes all demo files

Applies onboarding updates

Regenerates agents

Produces diff reports

Logs execution time per step


📊 Example Diff Output
{
  "account": "account_001",
  "total_changes": 3,
  "changed_fields": [
    "business_hours.timezone",
    "call_transfer_rules.timeout_seconds",
    "integration_constraints"
  ]
}

🔊 Retell Setup (Free Tier Compatible)

This project generates a Retell Agent Draft Spec JSON.

Because Retell may restrict API-based agent creation on the free tier, this system uses a manual import method.

Manual Import Steps

Create a Retell account (free tier).

Click “Create Agent”.

Open:🔊 Retell Setup (Free Tier Compatible)

This project generates a Retell Agent Draft Spec JSON.

Because Retell may restrict API-based agent creation on the free tier, this system uses a manual import method.

Manual Import Steps

Create a Retell account (free tier).

Click “Create Agent”.

Open:🔊 Retell Setup (Free Tier Compatible)

This project generates a Retell Agent Draft Spec JSON.

Because Retell may restrict API-based agent creation on the free tier, this system uses a manual import method.

Manual Import Steps

Create a Retell account (free tier).

Click “Create Agent”.

Open:
outputs/accounts/<account_id>/v1/agent_spec.json
OR
outputs/accounts/<account_id>/v2/agent_spec.json

Copy the system_prompt section.

Paste it into the Retell agent configuration.

Configure:

Voice style

Business hours

Transfer rules

Timeout settings

Save.

No API keys required.
No paid plan required.
Fully zero-cost compliant



💰 Zero-Cost Compliance

This system:

Uses no paid APIs

Uses no paid LLM calls

Uses rule-based extraction

Runs entirely locally

Requires no subscriptions

Fully compliant with the zero-spend constraint.

🔁 Reproducibility

To reproduce:

Clone the repository

Install Node.js

Place demo transcripts in dataset/demo

Place onboarding transcripts in dataset/onboarding

Run:
node scripts/pipeline.js

Outputs are generated under:
outputs/accounts/


The system is:

Batch-capable

Idempotent

Folder-driven

Version-preserving

Fully logged

🧠 Key Features

Version-controlled configuration (v1 → v2)

Explicit separation of demo assumptions and onboarding confirmations

Structured change tracking

Recursive diff engine

Clean prompt hygiene (business hours + after-hours flows)

Modular architecture

No hardcoded account logic

Safe handling of missing data

No hallucinated configuration

🏗 Engineering Design Decisions

Folder-driven account discovery

Immutable v1 preservation

Patch-based onboarding updates

Recursive object comparison

Failure-safe pipeline execution

Clean modular script separation

This pipeline behaves like a small internal automation product rather than a one-off script.

🔮 Future Improvements

CLI flags (run specific account)

Environment-based configuration

Dashboard for diff visualization

Containerized deployment

Multi-version support (v3, v4…)

Summary metrics dashboard

👩‍💻 Author

Srishti Raj
B.Tech Computer Science
Vellore Institute of Technology