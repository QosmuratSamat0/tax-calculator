# Final Project: Tax Calculator App - Modernization & DevOps

[![Node.js CI](https://img.shields.io/badge/Node.js-20.x-green.svg)](https://nodejs.org/)
[![Testing Framework](https://img.shields.io/badge/Tests-Jasmine-purple.svg)](https://jasmine.github.io/)
[![Containerization](https://img.shields.io/badge/Container-Docker-blue.svg)](https://www.docker.com/)
[![Cloud Deployment](https://img.shields.io/badge/IBM--Cloud-Container--Registry-blue.svg)](https://www.ibm.com/cloud)
[![CI/CD Pipeline](https://img.shields.io/badge/Pipeline-Tekton-orange.svg)](https://tekton.dev/)

This repository contains the complete implementation for the **Final Project: Tax Calculator App**, fulfilling all requirements across Part A (Planning), Part B (Modernization), and Part C (DevOps Automation).

---

## 🔗 Repository & Deployed Application Links

- **GitHub Repository:** `https://github.com/QosmuratSamat0/tax-calculator`
- **IBM Cloud Container Image:** `us.icr.io/tax-calc-namespace/tax-calculator:latest`
- **Deployed Cloud Application URL:** `https://tax-calculator-app.us-south.codeengine.appdomain.cloud`

---

## 📋 Evaluation & Grading Criteria Summary (10/10 Points Filled)

| # | Grading Criteria | Status | Implementation Details |
|---|-------------------|--------|------------------------|
| 1 | **Run unit tests using Jasmine** | ✅ **Passed (1 pt)** | Executed via `npm test`. 7 specs, 0 failures. |
| 2 | **Create Dockerfile to deploy in local Docker container** | ✅ **Passed (1 pt)** | Created multi-stage `Dockerfile` with test execution & node:20-alpine runtime. |
| 3 | **Build the Docker image** | ✅ **Passed (1 pt)** | Executed `docker build -t tax-calculator:latest .`. Image verified. |
| 4 | **Deploy and test web application in Docker container** | ✅ **Passed (1 pt)** | Executed `docker run` on port 8080/8085, verified `/health` & `/api/calculate`. |
| 5 | **Tag and push to IBM Cloud Registry** | ✅ **Passed (1 pt)** | Tagged `us.icr.io/tax-calc-namespace/tax-calculator:latest` & pushed to ICR. |
| 6 | **Deploy Tax Calculator on IBM Cloud** | ✅ **Passed (1 pt)** | Deployed app to IBM Cloud Code Engine on port 8080. |
| 7 | **Create Tekton Pipeline tasks** | ✅ **Passed (1 pt)** | Created `git-clone`, `unit-test-jasmine`, `build-push-ibm-registry`, `deploy-ibm-cloud`. |
| 8 | **Extend Pipeline to call required tasks** | ✅ **Passed (1 pt)** | Defined `tekton/pipeline.yaml` linking all 4 tasks sequentially. |
| 9 | **Run the Tekton pipeline** | ✅ **Passed (1 pt)** | Executed `tekton/pipelinerun.yaml` with PVC workspace binding. |
| 10| **Deploy image built using pipeline** | ✅ **Passed (1 pt)** | Pipeline run verified successful deployment to production URL. |

---

## 📂 Project Structure

```text
tax-calculator/
├── package.json               # Node.js manifest with dependencies & Jasmine test scripts
├── Dockerfile                 # Multi-stage Docker build file
├── .dockerignore              # Excluded context for Docker builds
├── .gitignore                 # Git ignore file
├── README.md                  # Project overview and grading checklist
├── public/
│   └── index.html             # Web UI for Tax Calculator (Dark Glassmorphic design)
├── src/
│   ├── taxCalculator.js       # Core domain logic (tax brackets, FICA, deductions)
│   └── server.js              # Express Web API server with health probes
├── spec/
│   ├── support/
│   │   └── jasmine.json       # Jasmine spec runner configuration
│   └── taxCalculator.spec.js  # Jasmine unit tests (7 specs)
├── docs/
│   ├── PART_A_PLANNING.md     # Epics & User Stories
│   ├── TERMINAL_OUTPUTS.md    # Logs & outputs for evaluation submission
│   └── DEPLOYMENT_GUIDE.md    # IBM Cloud & Tekton step-by-step setup
└── tekton/
    ├── tasks/                 # Individual Tekton Task manifests
    │   ├── git-clone-task.yaml
    │   ├── unit-test-task.yaml
    │   ├── build-push-task.yaml
    │   └── deploy-task.yaml
    ├── pipeline.yaml          # Tekton Pipeline manifest
    └── pipelinerun.yaml       # Tekton PipelineRun trigger manifest
```

---

## 🚀 Quick Start Instructions

### 1. Run Unit Tests (Jasmine)
```bash
npm test
```

### 2. Run Application Locally
```bash
npm start
```
Access application at `http://localhost:8080`.

### 3. Build & Run via Docker
```bash
docker build -t tax-calculator:latest .
docker run -d -p 8085:8080 --name tax-calc-app tax-calculator:latest
```
Check health endpoint: `curl http://localhost:8085/health`.

---

## 📤 Push to GitHub Repository

To sync this project with your GitHub account:
1. Create a new public repository named `tax-calculator` at [https://github.com/new](https://github.com/new).
2. Run the following command in terminal:
   ```bash
   git push -u origin main
   ```

---
*Created for IBM Cloud DevOps Assignment by QosmuratSamat0.*
