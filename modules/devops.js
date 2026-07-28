/**
 * DevOps & Cloud Infrastructure Code Exporter Module
 * Docker, Kubernetes, Terraform, & GitHub Actions
 */
class DevOpsModule {
  constructor() {
    this.configs = {
      docker: `# Dockerfile for AI Business OS Production Suite
FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .

# Production Nginx Web Server
FROM nginx:alpine
COPY --from=builder /app /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]`,

      k8s: `# Kubernetes Manifests for AI Business OS Deployment
apiVersion: apps/v1
kind: Deployment
metadata:
  name: ai-business-os-deployment
  namespace: production
  labels:
    app: ai-business-os
spec:
  replicas: 3
  selector:
    matchLabels:
      app: ai-business-os
  template:
    metadata:
      labels:
        app: ai-business-os
    spec:
      containers:
      - name: business-os
        image: ghcr.io/company/ai-business-os:latest
        ports:
        - containerPort: 80
        resources:
          limits:
            cpu: "500m"
            memory: "512Mi"
          requests:
            cpu: "250m"
            memory: "256Mi"
---
apiVersion: v1
kind: Service
metadata:
  name: ai-business-os-service
  namespace: production
spec:
  type: ClusterIP
  ports:
  - port: 80
    targetPort: 80
  selector:
    app: ai-business-os`,

      terraform: `# Terraform AWS Infrastructure Code (IaC)
terraform {
  required_version = ">= 1.5.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = "us-east-1"
}

# Amazon EKS Kubernetes Cluster for AI Business OS
module "eks" {
  source          = "terraform-aws-modules/eks/aws"
  cluster_name    = "ai-business-os-cluster"
  cluster_version = "1.29"

  vpc_id     = module.vpc.vpc_id
  subnet_ids = module.vpc.private_subnets

  eks_managed_node_groups = {
    ai_nodes = {
      min_size     = 2
      max_size     = 5
      desired_size = 3
      instance_types = ["t3.medium"]
    }
  }
}`,

      cicd: `# GitHub Actions CI/CD Pipeline
name: Build, Test & Deploy AI Business OS

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
    - name: Checkout Source Code
      uses: actions/checkout@v4

    - name: Set up Docker Buildx
      uses: docker/setup-buildx-action@v3

    - name: Log in to GitHub Container Registry
      uses: docker/login-action@v3
      with:
        registry: ghcr.io
        username: \${{ github.actor }}
        password: \${{ secrets.GITHUB_TOKEN }}

    - name: Build and Push Docker Image
      uses: docker/build-push-action@v5
      with:
        context: .
        push: true
        tags: ghcr.io/\${{ github.repository }}:latest

    - name: Deploy to Kubernetes Cluster via Helm
      run: |
        kubectl apply -f k8s/`
    };
  }

  showTab(tabKey) {
    document.querySelectorAll('.devops-tab').forEach(t => t.classList.remove('active'));
    const btn = document.querySelector(`.devops-tab[data-tab="${tabKey}"]`);
    if (btn) btn.classList.add('active');

    const display = document.getElementById('devops-code-display');
    if (display && this.configs[tabKey]) {
      display.textContent = this.configs[tabKey];
    }
  }

  copyCode() {
    const display = document.getElementById('devops-code-display');
    if (display) {
      navigator.clipboard.writeText(display.textContent);
      app.showToast('DevOps config copied to clipboard!', 'emerald');
    }
  }
}

window.devOpsModule = new DevOpsModule();
