# Setup Guide

## Complete Setup Instructions

### 1. Prerequisites

Install the following:
- Git
- Node.js 16+ and npm
- Java 17+
- Maven
- Docker and Docker Compose
- PostgreSQL client (optional, for direct DB access)

### 2. Clone Repository

```bash
git clone <repository-url>
cd leetcode-clone
```

### 3. Environment Variables

Create `.env` file in root directory:

```env
# Database
POSTGRES_USER=leetcode
POSTGRES_PASSWORD=leetcode123
POSTGRES_DB=leetcode_db

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRATION=3600000

# Frontend
VITE_API_URL=http://localhost:8080/api
```

Also create `frontend/.env`:

```env
VITE_API_URL=http://localhost:8080/api
VITE_WS_URL=ws://localhost:8080/ws
```

### 4. Start Infrastructure (Database, Redis, Kafka)

```bash
docker-compose up -d
```

Verify services are running:

```bash
docker-compose ps
```

Should show:
- postgres (running)
- redis (running)
- kafka (running)
- zookeeper (running)

### 5. Initialize Database

```bash
# Wait for PostgreSQL to be ready (about 10 seconds)
sleep 10

# Run initialization script
docker exec -i leetcode-postgres psql -U leetcode -d leetcode_db < docs/database-init.sql
```

### 6. Setup Backend

```bash
# Build all services
cd backend
mvn clean package -DskipTests

# Or build individual services
cd api-gateway && mvn clean spring-boot:run
```

In separate terminals:

```bash
# Terminal 2: Auth Service
cd backend/auth-service
mvn clean spring-boot:run

# Terminal 3: Problem Service
cd backend/problem-service
mvn clean spring-boot:run

# Terminal 4: Submission Service
cd backend/submission-service
mvn clean spring-boot:run

# Terminal 5: Contest Service
cd backend/contest-service
mvn clean spring-boot:run
```

### 7. Setup Frontend

```bash
# In another terminal
cd frontend
npm install
npm run dev
```

Frontend will be available at `http://localhost:5173`

### 8. Verify Setup

- Frontend: http://localhost:5173
- API Gateway: http://localhost:8080
- Auth Service: http://localhost:8081
- Problem Service: http://localhost:8082
- Submission Service: http://localhost:8083
- Contest Service: http://localhost:8084

Test API with curl:

```bash
# Get problems (after registering)
curl -H "Authorization: Bearer <token>" http://localhost:8080/api/problems
```

## Quick Start (Docker Compose - Future)

Once Dockerfiles are complete:

```bash
docker-compose -f docker-compose.yml -f docker-compose.services.yml up -d
```

## Troubleshooting

### Frontend can't connect to API
- Check API Gateway is running on port 8080
- Check CORS settings in `api-gateway/src/main/resources/application.yml`
- Check `VITE_API_URL` in `frontend/.env`

### Database connection errors
- Check PostgreSQL container: `docker-compose logs postgres`
- Verify credentials match in `backend/*/src/main/resources/application.yml`
- Check if database is initialized: `docker-compose exec postgres psql -U leetcode -d leetcode_db -c "\dt"`

### Build failures
- Clear Maven cache: `mvn clean`
- Check Java version: `java -version` (should be 17+)
- Check Node version: `node -v` (should be 16+)

### Port conflicts
- If 5173 (frontend) is taken: `npm run dev -- --port 3000`
- If 8080 (API) is taken, change in `backend/api-gateway/src/main/resources/application.yml`
- If 5432 (PostgreSQL) is taken: `docker-compose.yml` or use different port

## Stopping Services

```bash
# Stop frontend (Ctrl+C in terminal)

# Stop backend services (Ctrl+C in each terminal)

# Stop infrastructure
docker-compose down

# Remove volumes (careful - deletes data)
docker-compose down -v
```

## Next Steps

1. Add sample data to database
2. Test registration and login
3. Create/upload problems
4. Test code submissions
5. Deploy to cloud (AWS/Azure/GCP)

