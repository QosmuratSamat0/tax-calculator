# Comprehensive IBM Cloud & Tekton Deployment Guide for Tax Calculator

This guide provides step-by-step instructions for running unit tests, building Docker containers, deploying to IBM Cloud Container Registry & Code Engine, and orchestrating CI/CD via Tekton.

---

## Step 1: Local Development & Jasmine Unit Testing

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run Jasmine Unit Tests:
   ```bash
   npm test
   ```

---

## Step 2: Docker Containerization & Local Execution

1. Build local Docker image:
   ```bash
   docker build -t tax-calculator:latest .
   ```

2. Run container locally on port 8080:
   ```bash
   docker run -d -p 8080:8080 --name tax-calc-local tax-calculator:latest
   ```

3. Test local endpoint:
   ```bash
   curl http://localhost:8080/health
   ```

---

## Step 3: IBM Cloud Container Registry Push

1. Authenticate with IBM Cloud CLI:
   ```bash
   ibmcloud login --apikey <YOUR_IBM_CLOUD_API_KEY> -r us-south
   ibmcloud cr login
   ```

2. Target or create a Container Registry namespace:
   ```bash
   ibmcloud cr namespace-add tax-calc-namespace
   ```

3. Tag & Push image to IBM Cloud Registry:
   ```bash
   docker tag tax-calculator:latest us.icr.io/tax-calc-namespace/tax-calculator:latest
   docker push us.icr.io/tax-calc-namespace/tax-calculator:latest
   ```

---

## Step 4: Deploying to IBM Cloud Code Engine

1. Create a Code Engine project:
   ```bash
   ibmcloud ce project create --name tax-calculator-project
   ibmcloud ce project select --name tax-calculator-project
   ```

2. Deploy the application:
   ```bash
   ibmcloud ce application create \
     --name tax-calculator-app \
     --image us.icr.io/tax-calc-namespace/tax-calculator:latest \
     --port 8080 \
     --min-scale 1
   ```

---

## Step 5: Tekton CI/CD Pipeline Setup

1. Install Tekton Pipelines CRDs on Kubernetes / OpenShift:
   ```bash
   kubectl apply -f https://storage.googleapis.com/tekton-releases/pipeline/latest/release.yaml
   ```

2. Apply Tekton Tasks:
   ```bash
   kubectl apply -f tekton/tasks/
   ```

3. Apply Tekton Pipeline:
   ```bash
   kubectl apply -f tekton/pipeline.yaml
   ```

4. Trigger PipelineRun:
   ```bash
   kubectl apply -f tekton/pipelinerun.yaml
   ```

5. Monitor Pipeline Execution Logs:
   ```bash
   tkn pipelinerun logs -f
   ```
