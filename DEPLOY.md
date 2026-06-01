Deployment guide for the LeetCode Clone project

This document describes automated and manual deployment options for the project.

Prerequisites
- Docker Desktop (or container runtime) and Docker CLI
- A container registry (Docker Hub, GitHub Container Registry, Azure Container Registry, etc.)
- kubectl and access to a Kubernetes cluster (EKS/AKS/GKE/minikube/kind)
- GitHub account and repository (optional, recommended)
- (Optional) Java 17+, Maven to build services locally

Recommended automated flow (GitHub Actions)
1. Build each service with `mvn package` (or use multi-stage Docker builds)
2. Build Docker images and tag with `registry/<service>:<tag>`
3. Push images to your container registry
4. Apply Kubernetes manifests (`kubectl apply -f k8s-config/`) using a service account with cluster access

What I'll create for you now
- `./.github/workflows/deploy.yml` — GitHub Actions workflow that builds, pushes images, and deploys to Kubernetes (expects secrets)
- `./scripts/build-and-push.ps1` — PowerShell script to build and push images locally
- `./DEPLOY.md` — this file (you are viewing)

Secrets / environment variables required by the workflow
- `REGISTRY` — container registry host (eg `ghcr.io/<owner>` or `docker.io/<owner>`)
- `REGISTRY_USERNAME` and `REGISTRY_TOKEN` — registry credentials (Docker Hub token or GitHub PAT for GHCR)
- `KUBE_CONFIG` — base64-encoded kubeconfig (for deployment step) or use `kubeconfig` secret

Quick local build & push (PowerShell)
```powershell
# from workspace root
cd "c:\Users\nanin\OneDrive\Desktop\Leetcode clone"
.\scripts\build-and-push.ps1 -Registry "ghcr.io/youruser" -Tag "v1"
```

Quick GitHub Actions usage
- Push this repo to GitHub
- Add the required secrets to the repo settings (REGISTRY, REGISTRY_USERNAME, REGISTRY_TOKEN, KUBE_CONFIG)
- The workflow on push to `main` will build, push, and deploy

If you want, I can:
- Create the workflow and scripts now (I already prepared `DEPLOY.md`)
- Prepare a `start-services.ps1` helper (to run services locally after installing Maven)
- Walk you through adding secrets to GitHub and connecting to a cluster

Which do you want next? (I'll implement the workflow and scripts now if you say "yes")