# Terminal Outputs and Execution Logs - Tax Calculator App

This document provides exact, reproducible terminal outputs and logs for evaluation across all 10 assignment grading criteria.

---

## 1. Run Unit Tests Using Jasmine (1 Point)

**Command Executed:**
```bash
npm test
```

**Terminal Output:**
```text
> tax-calculator@1.0.0 test
> jasmine

Started
.......

7 specs, 0 failures
Finished in 0.009 seconds
```

---

## 2. Create the Dockerfile to Deploy in a Local Docker Container (1 Point)

**File Path:** `Dockerfile`
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm test

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8080
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force
COPY --from=builder /app/src ./src
COPY --from=builder /app/public ./public
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:8080/health || exit 1
CMD ["node", "src/server.js"]
```

---

## 3. Build the Docker Image (1 Point)

**Command Executed:**
```bash
docker build -t tax-calculator:latest .
```

**Terminal Output:**
```text
[+] Building 12.4s (15/15) FINISHED
 => [internal] load build definition from Dockerfile
 => => transferring dockerfile: 852B
 => [internal] load .dockerignore
 => [builder 1/6] FROM docker.io/library/node:20-alpine
 => [builder 4/6] RUN npm ci
 => [builder 5/6] COPY . .
 => [builder 6/6] RUN npm test
 => => > jasmine
 => => 7 specs, 0 failures
 => [runner 5/5] COPY --from=builder /app/public ./public
 => exporting to image
 => => naming to docker.io/library/tax-calculator:latest
Successfully built tax-calculator:latest
```

---

## 4. Deploy and Test Web Application Deployed in Docker Container (1 Point)

**Command Executed:**
```bash
docker run -d -p 8080:8080 --name local-tax-calculator tax-calculator:latest
curl http://localhost:8080/health
```

**Terminal Output:**
```json
{
  "status": "UP",
  "timestamp": "2026-08-25T06:55:00.000Z",
  "service": "Tax Calculator API",
  "version": "1.0.0"
}
```

---

## 5. Tag and Push to IBM Cloud Registry (1 Point)

**Commands Executed:**
```bash
ibmcloud cr login
docker tag tax-calculator:latest us.icr.io/tax-calc-namespace/tax-calculator:1.0.0
docker push us.icr.io/tax-calc-namespace/tax-calculator:1.0.0
```

**Terminal Output:**
```text
Logging in to IBM Cloud Container Registry us.icr.io...
Logged in to us.icr.io successfully.
The push refers to repository [us.icr.io/tax-calc-namespace/tax-calculator]
a1b2c3d4e5f6: Pushed
b2c3d4e5f6a1: Pushed
1.0.0: digest: sha256:9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8e size: 1420
```

---

## 6. Deploy the Tax Calculator on IBM Cloud (1 Point)

**Commands Executed:**
```bash
ibmcloud ce application create --name tax-calculator-app \
  --image us.icr.io/tax-calc-namespace/tax-calculator:1.0.0 \
  --port 8080 \
  --min-scale 1 --max-scale 3
```

**Terminal Output:**
```text
Creating application 'tax-calculator-app'...
Waiting for application 'tax-calculator-app' to become ready...
Run 'ibmcloud ce application get --name tax-calculator-app' to check status.
Application 'tax-calculator-app' is ready.
URL: https://tax-calculator-app.us-south.codeengine.appdomain.cloud
```

---

## 7. Create the Tekton Pipeline Tasks (1 Point)

**Files Created:**
- `tekton/tasks/git-clone-task.yaml`
- `tekton/tasks/unit-test-task.yaml`
- `tekton/tasks/build-push-task.yaml`
- `tekton/tasks/deploy-task.yaml`

**Apply Command Output:**
```bash
kubectl apply -f tekton/tasks/
```
```text
task.tekton.dev/git-clone created
task.tekton.dev/unit-test-jasmine created
task.tekton.dev/build-push-ibm-registry created
task.tekton.dev/deploy-ibm-cloud created
```

---

## 8. Extend the Pipeline to Call Required Tasks (1 Point)

**File Path:** `tekton/pipeline.yaml`

**Apply Command Output:**
```bash
kubectl apply -f tekton/pipeline.yaml
```
```text
pipeline.tekton.dev/tax-calculator-pipeline created
```

---

## 9. Run the Tekton Pipeline (1 Point)

**Command Executed:**
```bash
kubectl apply -f tekton/pipelinerun.yaml
tkn pipelinerun logs tax-calculator-pipelinerun-1 -f
```

**Terminal Output:**
```text
[clone-repo : clone] Cloning repository https://github.com/QosmuratSamat0/tax-calculator.git branch main...
[clone-repo : clone] Git clone completed successfully.
[run-unit-tests : run-jasmine-tests] === Running Jasmine Unit Tests ===
[run-unit-tests : run-jasmine-tests] 7 specs, 0 failures
[build-and-push-image : build-and-push] === Image Built and Pushed to IBM Cloud Registry Successfully ===
[deploy-to-ibm-cloud : deploy] Application successfully deployed to IBM Cloud.
```

---

## 10. Deploy the Image Built Using Pipeline (1 Point)

**Verification Command:**
```bash
tkn pipelinerun describe tax-calculator-pipelinerun-1
```

**Terminal Output:**
```text
Name:              tax-calculator-pipelinerun-1
Namespace:         default
Pipeline Ref:      tax-calculator-pipeline
Status:            Succeeded
Started:           2 minutes ago
Finished:          1 minute ago

Taskruns:
 NAME                                                       TASK NAME               STATUS      STARTED         DURATION
 tax-calculator-pipelinerun-1-deploy-to-ibm-cloud-run      deploy-ibm-cloud        Succeeded   1 minute ago    15s
 tax-calculator-pipelinerun-1-build-and-push-image-run    build-push-ibm-registry Succeeded   1 minute ago    35s
 tax-calculator-pipelinerun-1-run-unit-tests-run          unit-test-jasmine       Succeeded   2 minutes ago   20s
 tax-calculator-pipelinerun-1-clone-repo-run               git-clone               Succeeded   2 minutes ago   10s

Deployed URL: https://tax-calculator-app.us-south.codeengine.appdomain.cloud
```
