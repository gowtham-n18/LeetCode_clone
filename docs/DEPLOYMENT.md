# Deployment Guide

## Local Development

See [SETUP.md](./SETUP.md) for detailed setup instructions.

## Docker Deployment

### Build Docker Images

```bash
# Build all services
cd backend
mvn clean package -DskipTests

# For each service
for service in api-gateway auth-service problem-service submission-service contest-service; do
  docker build -t leetcode/$service:latest \
    -f backend/Dockerfile \
    --build-arg SERVICE_NAME=$service \
    --build-arg JAR_FILE=backend/$service/target/$service-1.0.0.jar .
done

# Build frontend
cd frontend
npm run build
docker build -t leetcode/frontend:latest .
```

### Docker Compose Deployment

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## Kubernetes Deployment

### Prerequisites
- Kubernetes cluster (Minikube, EKS, AKS, GKE)
- kubectl configured
- Docker images pushed to registry

### Setup

1. **Create namespace and secrets**
   ```bash
   kubectl apply -f k8s-config/namespace.yaml
   kubectl create secret generic service-secrets \
     --from-literal=POSTGRES_PASSWORD=leetcode123 \
     --from-literal=JWT_SECRET=your-secret-key \
     -n leetcode
   ```

2. **Deploy infrastructure**
   ```bash
   kubectl apply -f k8s-config/postgres-deployment.yaml
   kubectl apply -f k8s-config/redis-deployment.yaml
   kubectl apply -f k8s-config/kafka-deployment.yaml
   ```

3. **Wait for infrastructure**
   ```bash
   kubectl wait --for=condition=ready pod \
     -l app=postgres -n leetcode --timeout=300s
   ```

4. **Initialize database**
   ```bash
   kubectl exec -it postgres-pod -n leetcode -- \
     psql -U leetcode -d leetcode_db < database-init.sql
   ```

5. **Deploy services**
   ```bash
   kubectl apply -f k8s-config/services-deployment.yaml
   ```

6. **Deploy API Gateway**
   ```bash
   kubectl apply -f k8s-config/api-gateway-deployment.yaml
   ```

### Access Services

```bash
# Port forward to API Gateway
kubectl port-forward svc/api-gateway-service 8080:80 -n leetcode

# Port forward to frontend
kubectl port-forward svc/frontend-service 3000:80 -n leetcode

# Access
- Frontend: http://localhost:3000
- API: http://localhost:8080/api
```

### Check Status

```bash
# View pods
kubectl get pods -n leetcode

# View services
kubectl get svc -n leetcode

# View logs
kubectl logs -f deployment/api-gateway -n leetcode
```

### Scaling

```bash
# Scale a service
kubectl scale deployment problem-service --replicas=5 -n leetcode

# Autoscaling
kubectl autoscale deployment submission-service \
  --min=2 --max=10 \
  --cpu-percent=70 -n leetcode
```

## AWS Deployment

### Using ECS

1. Create ECR repository
2. Push Docker images
3. Create ECS task definitions
4. Create ECS service
5. Configure RDS for PostgreSQL
6. Configure ElastiCache for Redis
7. Configure DocumentDB for Kafka (or use MSK)

### Using EKS

1. Create EKS cluster
2. Configure kubectl
3. Deploy using Kubernetes manifests
4. Use RDS, ElastiCache, MSK

## CI/CD Pipeline (GitHub Actions)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Build backend services
      run: |
        cd backend
        mvn clean package -DskipTests
    
    - name: Build frontend
      run: |
        cd frontend
        npm ci
        npm run build
    
    - name: Push to registry
      run: |
        # Push Docker images
        docker push leetcode/api-gateway:latest
    
    - name: Deploy to Kubernetes
      run: |
        kubectl apply -f k8s-config/
        kubectl rollout status deployment/api-gateway -n leetcode
```

## Monitoring

### Prometheus Metrics

```yaml
# Prometheus configuration
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'leetcode'
    kubernetes_sd_configs:
      - role: pod
        namespaces:
          names:
            - leetcode
```

### Logging (ELK Stack)

```bash
# Deploy Elasticsearch, Logstash, Kibana
kubectl apply -f k8s-config/elk-stack.yaml
```

### Alerting

Set up alerts for:
- High error rates
- Service down
- High latency
- Database connection issues
- Kafka lag

## Backup & Recovery

### PostgreSQL Backup

```bash
# Manual backup
docker exec leetcode-postgres pg_dump \
  -U leetcode \
  -d leetcode_db > backup.sql

# Automated daily backup
# Add to crontab:
0 2 * * * docker exec leetcode-postgres \
  pg_dump -U leetcode -d leetcode_db > /backups/db-$(date +\%Y\%m\%d).sql
```

### Restore from Backup

```bash
docker exec -i leetcode-postgres psql \
  -U leetcode \
  -d leetcode_db < backup.sql
```

## Performance Optimization

### Database
- Enable query logging
- Create appropriate indexes
- Use connection pooling
- Regular VACUUM/ANALYZE

### API Gateway
- Enable compression
- Use HTTP/2
- Cache responses
- Rate limiting

### Application
- Implement circuit breakers
- Connection pooling
- Async processing
- Request timeouts

## Security

1. Use HTTPS/TLS
2. Enable CORS properly
3. Use strong JWT secrets
4. Implement rate limiting
5. Regular security audits
6. Update dependencies
7. Use secrets management (Vault, AWS Secrets Manager)

## Rollback

### Kubernetes Rollback

```bash
# View rollout history
kubectl rollout history deployment/api-gateway -n leetcode

# Rollback to previous version
kubectl rollout undo deployment/api-gateway -n leetcode

# Rollback to specific revision
kubectl rollout undo deployment/api-gateway \
  --to-revision=2 -n leetcode
```

