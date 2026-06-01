# Backend Development Guide

## Project Structure

Each microservice follows the same structure:

```
service-name/
├── src/
│   ├── main/
│   │   ├── java/com/leetcode/servicename/
│   │   │   ├── controller/     # REST Controllers
│   │   │   ├── service/        # Business Logic
│   │   │   ├── repository/     # Data Access Layer
│   │   │   ├── entity/         # JPA Entities
│   │   │   ├── dto/            # Data Transfer Objects
│   │   │   ├── config/         # Configuration Classes
│   │   │   └── serviceadapterMain.java  # Application Entry Point
│   │   └── resources/
│   │       └── application.yml # Configuration
│   └── test/
│       └── java/com/leetcode/servicename/
└── pom.xml
```

## Building Services

### Prerequisites
- Java 17+
- Maven 3.8+
- Docker (optional for containerization)

### Build Individual Service

```bash
# Build a specific service
cd backend/auth-service
mvn clean package

# Skip tests
mvn clean package -DskipTests

# Build with Docker
docker build -t leetcode/auth-service:latest -f ../Dockerfile --build-arg SERVICE_NAME=auth-service --build-arg JAR_FILE=target/auth-service-1.0.0.jar .
```

### Build All Services

```bash
# From backend directory
cd backend
mvn clean package -DskipTests

# Build all Docker images
for service in api-gateway auth-service problem-service submission-service contest-service; do
  cd $service
  docker build -t leetcode/$service:latest -f ../Dockerfile \
    --build-arg SERVICE_NAME=$service \
    --build-arg JAR_FILE=target/$service-1.0.0.jar .
  cd ..
done
```

## Key Classes to Implement

### 1. API Gateway
**File**: `backend/api-gateway/src/main/java/com/leetcode/gateway/ApiGatewayApplication.java`

```java
@SpringBootApplication
@EnableDiscoveryClient
public class ApiGatewayApplication {
    public static void main(String[] args) {
        SpringApplication.run(ApiGatewayApplication.class, args);
    }
}
```

### 2. Auth Service
**Key Components**:
- `User` entity with password hashing
- `AuthController` handling signup/login
- `JwtTokenProvider` for token generation
- `SecurityConfig` with Spring Security setup

### 3. Problem Service
**Key Components**:
- `Problem` entity with relationships
- `TestCase` entity
- `ProblemController` for CRUD operations
- `ProblemRepository` with custom queries
- Redis caching for frequently accessed problems

### 4. Submission Service
**Key Components**:
- `Submission` entity tracking status
- `DockerExecutor` for code execution
- `SubmissionProcessor` for async processing
- Kafka producer/consumer for submission events
- `LanguageRunner` factory for different languages

### 5. Contest Service
**Key Components**:
- `Contest` entity
- `ContestParticipant` entity
- `WebSocket` configuration for real-time updates
- Redis for leaderboard caching
- Kafka listener for submission events

## Configuration Files

### Environment Variables
Create `.env` or use system environment variables:

```env
# Database
SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/leetcode_db
SPRING_DATASOURCE_USERNAME=leetcode
SPRING_DATASOURCE_PASSWORD=leetcode123

# Redis
SPRING_REDIS_HOST=localhost
SPRING_REDIS_PORT=6379

# Kafka
SPRING_KAFKA_BOOTSTRAP_SERVERS=localhost:9092

# JWT
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRATION=3600000

# Docker
DOCKER_HOST=unix:///var/run/docker.sock
```

## Running Services Locally

### Start Dependencies
```bash
docker-compose up -d postgres redis kafka
```

### Run API Gateway First
```bash
cd backend/api-gateway
mvn clean spring-boot:run
```

### Run Other Services (in separate terminals)
```bash
# Auth Service
cd backend/auth-service
mvn clean spring-boot:run

# Problem Service
cd backend/problem-service
mvn clean spring-boot:run

# Submission Service
cd backend/submission-service
mvn clean spring-boot:run

# Contest Service
cd backend/contest-service
mvn clean spring-boot:run
```

## Testing

### Unit Tests
```bash
mvn test
```

### Integration Tests
```bash
mvn integration-test
```

### Full Test Suite
```bash
mvn verify
```

## Database Setup

1. Connect to PostgreSQL:
   ```bash
   psql -U leetcode -d leetcode_db -h localhost
   ```

2. Run initialization script:
   ```bash
   psql -U leetcode -d leetcode_db -h localhost -f ../../docs/database-init.sql
   ```

## Debugging

### Enable Debug Logging
Add to `application.yml`:
```yaml
logging:
  level:
    com.leetcode: DEBUG
    org.springframework: INFO
```

### Remote Debugging
Add JVM options:
```bash
mvn clean spring-boot:run -Dspring-boot.run.jvmArguments="-Xdebug -Xrunjdwp:transport=dt_socket,server=y,suspend=n,address=5005"
```

Then attach debugger to `localhost:5005`

## Common Issues

### PostgreSQL Connection Refused
- Check Docker container: `docker-compose ps`
- Verify credentials match in application.yml
- Check port mapping: `docker-compose logs postgres`

### Redis Connection Issues
- Verify Redis is running: `docker-compose ps redis`
- Check connection: `redis-cli ping` (should return PONG)

### Kafka Broker Not Available
- Start Kafka: `docker-compose up kafka`
- Check logs: `docker-compose logs kafka`

### Port Already in Use
- Change port in `application.yml`
- Or find process: `lsof -i :8080` and kill it

## Performance Optimization

### Database
- Add proper indexes (see database-init.sql)
- Use pagination for large queries
- Implement query caching with Redis

### Code Execution
- Use resource limits in Docker
- Implement timeouts (30 seconds default)
- Run submissions asynchronously with Kafka

### API Gateway
- Enable response compression
- Implement rate limiting
- Use HTTP/2

## Production Considerations

1. **Security**
   - Use strong JWT secret
   - Implement rate limiting
   - Enable CORS properly
   - Use HTTPS/TLS

2. **Scalability**
   - Horizontal scaling with Load Balancer
   - Database connection pooling
   - Redis cluster for caching
   - Multiple Kafka brokers

3. **Monitoring**
   - Enable Spring Actuator endpoints
   - Use ELK stack for logs
   - Monitor Docker resource usage
   - Set up Prometheus metrics

4. **Backup & Recovery**
   - Regular PostgreSQL backups
   - Redis AOF persistence
   - Kubernetes persistent volumes

