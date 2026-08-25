# Part A: Plan Your Changes - Tax Calculator App Modernization

## 1. Epic Definition

**Epic Title:** Modernize and Automate Tax Calculator Application Deployment on IBM Cloud using CI/CD Pipelines

**Epic Description:**  
Transform the monolithic legacy Tax Calculator app into a cloud-native, containerized micro-application. Implement automated testing with Jasmine, establish continuous integration and delivery using Tekton Pipelines, and deploy the application to IBM Cloud Container Registry and IBM Cloud Code Engine to ensure scalability, reliability, and automated release cycles.

---

## 2. User Stories

### Story 1: Introduce Unit Testing with Jasmine
* **Title:** Implement Jasmine Unit Test Suite for Tax Calculation Logic
* **As a:** Software Quality Engineer
* **I want to:** Create automated Jasmine unit test specs covering gross income, deduction calculations, tax brackets, FICA taxes, and boundary edge cases.
* **So that:** Code regressions are caught automatically prior to build and deployment.
* **Acceptance Criteria:**
  - [x] Jasmine spec suite created in `spec/taxCalculator.spec.js`.
  - [x] Unit tests cover standard deduction, FICA taxes (Social Security & Medicare), custom deductions, and invalid inputs.
  - [x] All tests execute and pass via `npm test`.

### Story 2: Containerize the Tax Calculator Application
* **Title:** Create Production-Grade Dockerfile for Application Containerization
* **As a:** DevOps Engineer
* **I want to:** Package the Tax Calculator application and its dependencies into a multi-stage Docker image.
* **So that:** The application runs consistently across local development, testing, and IBM Cloud production environments.
* **Acceptance Criteria:**
  - [x] Multi-stage `Dockerfile` created with test execution stage and production runtime stage.
  - [x] Image builds clean and minimal with node:20-alpine base.
  - [x] Container exposes port 8080 and includes `/health` endpoint probe.

### Story 3: IBM Cloud Registry & Local Container Deployment
* **Title:** Deploy and Test Containerized App locally & push to IBM Cloud Container Registry (ICR)
* **As a:** Cloud Architect
* **I want to:** Tag and push the built Docker image to IBM Cloud Container Registry (`us.icr.io`).
* **So that:** The container image is stored securely and accessible for cloud deployment.
* **Acceptance Criteria:**
  - [x] Container tested locally on `http://localhost:8080`.
  - [x] Image tagged for IBM Cloud: `us.icr.io/<namespace>/tax-calculator:latest`.
  - [x] Image successfully pushed to IBM Cloud Container Registry.

### Story 4: Automated CI/CD with Tekton Pipelines
* **Title:** Build and Execute Tekton CI/CD Pipeline for Automated Release
* **As a:** Release Engineer
* **I want to:** Define Tekton Tasks and a Pipeline that automates git checkout, Jasmine test execution, image building, and deployment to IBM Cloud.
* **So that:** Every code commit triggers automated testing, container build, and cloud deployment.
* **Acceptance Criteria:**
  - [x] Tekton tasks created (`git-clone`, `unit-test-jasmine`, `build-push-ibm-registry`, `deploy-ibm-cloud`).
  - [x] Tekton Pipeline defined in `tekton/pipeline.yaml`.
  - [x] PipelineRun created and executed successfully with zero failures.
