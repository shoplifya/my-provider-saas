# Deployment Guide

## Local Development (Docker Compose)

### Start All Services
```bash
cd infrastructure/docker
cp .env.example .env
# Edit .env with your values
docker-compose up -d
```

### Start Infrastructure Only
```bash
docker-compose up -d postgres redis mongo rabbitmq
```

### View Logs
```bash
docker-compose logs -f api-gateway
docker-compose logs -f auth-service
```

### Stop All
```bash
docker-compose down
# To remove volumes too:
docker-compose down -v
```

## Kubernetes Deployment

### Prerequisites
- Kubernetes cluster (EKS, GKE, AKS, or local minikube)
- `kubectl` configured
- Container registry access

### 1. Create Namespace
```bash
kubectl apply -f infrastructure/kubernetes/namespace.yaml
```

### 2. Create Secrets
```bash
# From .env file
kubectl create secret generic provider-secrets \
  --from-env-file=.env \
  -n provider-saas

# Or apply template (update values first!)
kubectl apply -f infrastructure/kubernetes/secrets.yaml
```

### 3. Apply ConfigMap
```bash
kubectl apply -f infrastructure/kubernetes/configmap.yaml
```

### 4. Deploy Infrastructure
```bash
kubectl apply -f infrastructure/kubernetes/deployments/postgres.yaml
kubectl apply -f infrastructure/kubernetes/deployments/redis.yaml
```

### 5. Deploy Services
```bash
kubectl apply -f infrastructure/kubernetes/deployments/api-gateway.yaml
kubectl apply -f infrastructure/kubernetes/deployments/auth-service.yaml
# ... other services
```

### 6. Verify
```bash
kubectl get pods -n provider-saas
kubectl get services -n provider-saas
```

## CI/CD Pipeline

The project uses GitHub Actions for CI/CD:

### CI Pipeline (`.github/workflows/ci.yml`)
- Triggered on push to `main`/`develop` and PRs
- Runs Node.js lint and type checks
- Runs Python lint and type checks
- Builds Docker images (on main only)

### Deploy Pipeline (`.github/workflows/deploy.yml`)
- Triggered on push to `main` (staging) and tags (production)
- Deploys to the appropriate environment

## Production Checklist

- [ ] Change all default secrets and passwords
- [ ] Configure SSL certificates
- [ ] Set up monitoring (Prometheus, Grafana)
- [ ] Configure log aggregation (ELK stack)
- [ ] Set up database backups
- [ ] Configure auto-scaling
- [ ] Set up health check alerts
- [ ] Review rate limiting configuration
- [ ] Enable CORS for production domains only
- [ ] Configure CDN for static assets
