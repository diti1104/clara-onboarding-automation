# Clara Onboarding Automation Engine

## 1. Overview

Clara Onboarding Automation Engine is a zero-cost, version-controlled AI agent provisioning pipeline that automatically:

1. Extracts structured configuration from demo transcripts  
2. Applies onboarding updates  
3. Generates production-ready AI agent specifications  
4. Tracks changes between versions (v1 → v2)  
5. Produces structured diff reports  

---

## 2. Problem Statement

AI agent configurations are often manually created from demo and onboarding calls, leading to:

1. Inconsistent configurations  
2. No version tracking  
3. No structured change visibility  
4. High manual effort  

This system automates version-controlled AI agent provisioning with structured diff tracking.

---

## 3. Architecture Overview

### 3.1 Demo Flow

dataset  
→ extractor.js → v1 memo  
→ agentGenerator.js → v1 agent  

### 3.2 Onboarding Flow

onboarding  
→ onboardingUpdate.js → v2 memo  
→ agentGeneratorV2.js → v2 agent  

### 3.3 Orchestration

1. pipeline.js → Orchestrates full system  
2. diffGenerator.js → Compares v1 vs v2  

---

## 4. Tech Stack

1. Node.js  
2. JavaScript (ES6)  
3. File-system based storage  
4. JSON schema validation  
5. Modular pipeline architecture  
6. Zero-cost tooling (no paid APIs or LLM usage)  

---

## 5. Dataset

The dataset contains example demo and onboarding transcripts simulating real client onboarding conversations.  
These transcripts represent configuration discussions used to generate structured AI agent specifications and track configuration updates between versions.

---

## 6. Project Structure

```
clara-onboarding-automation/

├── dataset/
│   ├── demo/
│   └── onboarding/

├── outputs/
│   └── accounts/
│       └── account_001/
│           ├── v1/
│           ├── v2/
│           ├── changes.json
│           └── diff-report.json

├── scripts/
│   ├── extractor.js
│   ├── agentGenerator.js
│   ├── onboardingUpdate.js
│   ├── agentGeneratorV2.js
│   ├── diffGenerator.js
│   ├── logger.js
│   ├── validator.js
│   └── pipeline.js

├── workflows/
│   └── node-orchestrator.md

└── dashboard/
    └── index.html
```

---

## 7. How It Works

### Step 1 — Extract v1 Memo

1. Parses demo transcripts  
2. Generates structured memo.json files  
3. Captures only explicitly mentioned data  
4. Avoids hallucination  

### Step 2 — Generate v1 Agent

1. Builds AI agent system prompt  
2. Based strictly on demo-derived data  

### Step 3 — Apply Onboarding Updates

1. Processes onboarding instructions  
2. Upgrades memo to v2  
3. Preserves unrelated fields  
4. Applies patch-based updates  

### Step 4 — Generate v2 Agent

1. Regenerates agent specification  
2. Reflects confirmed operational rules  

### Step 5 — Generate Diff Report

1. Recursively compares v1 vs v2  
2. Outputs changed fields  
3. Stores structured diff-report.json  
4. Updates summary metrics  

---

## 8. Run Full Pipeline

Run from project root:

```
node scripts/pipeline.js
```

The pipeline:

1. Processes all demo files  
2. Applies onboarding updates  
3. Regenerates agents  
4. Produces diff reports  
5. Logs execution time per step  
6. Generates summary.json  

---

## 9. Example Diff Output

```json
{
  "account": "account_001",
  "total_changes": 3,
  "changed_fields": [
    "business_hours.timezone",
    "call_transfer_rules.timeout_seconds",
    "integration_constraints"
  ]
}
```

---

## 10. Retell Setup (Free Tier Compatible)

This project generates a Retell Agent Draft Spec JSON.

Because Retell may restrict API-based agent creation on the free tier, a manual import method is used.

### Manual Import Steps

1. Create a Retell account (free tier)  
2. Click “Create Agent”  
3. Open:

```
outputs/accounts/<account_id>/v1/agent_spec.json
OR
outputs/accounts/<account_id>/v2/agent_spec.json
```

4. Copy the **system_prompt** section  
5. Paste into the Retell agent configuration  
6. Configure:

- Voice style  
- Business hours  
- Transfer rules  
- Timeout settings  

7. Save  

No API keys required.  
No paid plan required.  
Fully zero-cost compliant.

---

## 11. Zero-Cost Compliance

This system:

1. Uses no paid APIs  
2. Uses no paid LLM calls  
3. Uses rule-based extraction  
4. Runs entirely locally  
5. Requires no subscriptions  
6. Fully complies with zero-spend constraint  

---

## 12. Reproducibility

To reproduce:

1. Clone the repository  
2. Install Node.js  
3. Place demo transcripts in dataset/demo  
4. Place onboarding transcripts in dataset/onboarding  
5. Run:

```
node scripts/pipeline.js
```

Outputs are generated under:

```
outputs/accounts/
```

System properties:

1. Batch-capable  
2. Idempotent  
3. Folder-driven  
4. Version-preserving  
5. Fully logged  

---

## 13. Key Features

1. Version-controlled configuration (v1 → v2)  
2. Explicit separation of demo assumptions and onboarding confirmations  
3. Structured change tracking  
4. Recursive diff engine  
5. Clean prompt hygiene (business hours + after-hours flows)  
6. Modular architecture  
7. No hardcoded account logic  
8. Safe handling of missing data  
9. No hallucinated configuration  

---

## 14. Engineering Design Decisions

1. Folder-driven account discovery  
2. Immutable v1 preservation  
3. Patch-based onboarding updates  
4. Recursive object comparison  
5. Failure-safe pipeline execution  
6. Clean modular script separation  

This pipeline behaves like a small internal automation product rather than a one-off script.

---

## 15. Dashboard (Bonus Feature)

This project includes a lightweight web-based dashboard for:

1. Viewing batch summary metrics  
2. Browsing processed accounts  
3. Visualizing v1 → v2 changes  
4. Inspecting structured diff reports  

### Run Dashboard

```
npx serve .
```

Open in browser:

```
http://localhost:3000/dashboard/index.html
```

Dashboard provides:

1. Summary metrics  
2. Clickable account list  
3. Visual diff viewer  
4. Structured field change display  
5. Zero backend (static JSON-driven UI)

---

## 16. Dashboard Preview

### Summary Metrics
![Dashboard Summary](dashboard1.png)

### Accounts List
![Dashboard Accounts](dashboard2.png)

The dashboard enables quick inspection of configuration evolution across accounts and provides visibility into system outputs.

---

---

## 17. Project Demo Video

Loom demonstration of the Clara Onboarding Automation Engine:

https://drive.google.com/file/d/15sYUBubxgu3BmFjuh0d8QeCg0dvZESHQ/view?usp=sharing

The video demonstrates:

1. Project structure overview  
2. Dataset used for demo and onboarding transcripts  
3. Running the full automation pipeline  
4. Generated v1 and v2 agent configurations  
5. Structured diff report generation  
6. Dashboard preview for inspecting outputs  

---

## 18. Future Improvements

1. CLI flags (run specific account)  
2. Environment-based configuration  
3. Enhanced diff visualization  
4. Containerized deployment  
5. Multi-version support (v3, v4…)  
6. Advanced metrics dashboard  

---


## 19. Author

Srishti Raj  
B.Tech Computer Science  
Vellore Institute of Technology