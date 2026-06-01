# LeetCode Clone - Development Guide

## Project Overview
A full-stack coding interview preparation platform with Spring Boot backend, React frontend, Docker execution sandboxes, and microservices architecture.

## Architecture

### Frontend
- React 18 + TypeScript
- Vite for fast development
- Monaco Editor for code editing
- Tailwind CSS for styling

### Backend (Microservices)
- **API Gateway**: Routes requests to services
- **Auth Service**: JWT authentication, user management
- **Problem Service**: Problem CRUD, test cases
- **Submission Service**: Code submission processing
- **Contest Service**: Live contests, real-time updates

### Infrastructure
- PostgreSQL: Primary database
- Redis: Caching and sessions
- Kafka: Async message processing
- Docker: Code execution sandboxes
- Kubernetes: Production orchestration

## Development Setup

### Prerequisites
- Node.js 16+
- Java 17+
- Docker & Docker Compose
- Git

### Quick Start

1. **Start Infrastructure**
   ```bash
   docker-compose up -d
   ```

2. **Frontend Development**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Access at `http://localhost:5173`

3. **Backend Development**
   - Each service uses Spring Boot
   - Configure `application.yml` for database/cache connections
   - Run services individually or use Docker

## Project Structure

```
├── frontend/              # React + TypeScript UI
├── backend/
│   ├── auth-service/     # Authentication & authorization
│   ├── problem-service/  # Problem management
│   ├── submission-service/ # Code execution & judging
│   ├── contest-service/  # Contest management
│   └── api-gateway/      # API Gateway (Spring Cloud Gateway)
├── docker-workers/       # Execution worker containers
├── k8s-config/          # Kubernetes manifests
├── docs/                # Documentation
├── docker-compose.yml   # Local development stack
└── package.json         # Root npm workspace config
```

## Key Features to Implement

### Phase 1 (MVP)
- [ ] User authentication (signup/login)
- [ ] Problem listing and detail pages
- [ ] Code editor with syntax highlighting
- [ ] Run code against sample test cases
- [ ] Basic submission tracking

### Phase 2 (Core)
- [ ] Hidden test cases
- [ ] Docker-based code execution
- [ ] Multiple language support (Java, Python, C++, JavaScript)
- [ ] Leaderboards with Redis caching
- [ ] JWT secure API authentication

### Phase 3 (Advanced)
- [ ] Kafka-based async submission processing
- [ ] WebSocket real-time contest updates
- [ ] Kafka event streaming for contests
- [ ] Discussion forum
- [ ] Rate limiting

### Phase 4 (Expert)
- [ ] Kubernetes deployment
- [ ] Multi-region support
- [ ] AI code review integration
- [ ] Recommendation engine
- [ ] Plagiarism detection

## Database Schema

### Core Tables
- **users**: User accounts, ratings
- **problems**: Coding problems, constraints
- **submissions**: User code submissions, verdicts
- **test_cases**: Problem test cases (hidden/visible)
- **contests**: Contest metadata
- **contest_participants**: Contest enrollment

## API Endpoints (High Level)

### Auth
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/refresh-token`

### Problems
- `GET /api/problems` (with pagination, filters)
- `GET /api/problems/{id}`
- `GET /api/problems/{id}/test-cases`

### Submissions
- `POST /api/submissions`
- `GET /api/submissions/{id}`
- `GET /api/user/submissions`

### Contests
- `GET /api/contests`
- `POST /api/contests/{id}/register`
- `WebSocket /ws/contests/{id}/live`

## Important Considerations

### Security
- Validate all user inputs
- Use JWT with proper expiration
- Implement rate limiting (Redis)
- Sandbox code execution with Docker
- Never expose sensitive credentials

### Performance
- Cache frequently accessed problems (Redis)
- Use pagination for large datasets
- Implement request timeouts
- Use connection pooling for databases

### Scalability
- Async submission processing (Kafka)
- Microservices allow independent scaling
- Docker containers for execution workers
- Kubernetes for orchestration

## Technology Decisions

| Component | Technology | Reason |
|-----------|-----------|--------|
| Backend Framework | Spring Boot | Enterprise-grade, secure |
| Frontend | React + TypeScript | Type-safe, component-based |
| Database | PostgreSQL | ACID compliant, JSON support |
| Caching | Redis | Fast, perfect for leaderboards |
| Messaging | Kafka | Scalable event streaming |
| Execution | Docker | Secure isolation |
| Editor | Monaco | Same as VS Code |

## Testing Strategy

- **Unit Tests**: JUnit 5 for backend, Jest for frontend
- **Integration Tests**: Testcontainers for DB/Docker integration
- **E2E Tests**: Playwright or Cypress
- **Load Tests**: JMeter for backend endpoints

## Deployment

### Local Development
```bash
docker-compose up -d
# Services available at localhost
```

### Production (Kubernetes)
```bash
kubectl apply -f k8s-config/
```

### Environment Variables
Create `.env` file:
```
POSTGRES_URL=jdbc:postgresql://postgres:5432/leetcode_db
REDIS_URL=redis://redis:6379
KAFKA_BROKERS=kafka:29092
JWT_SECRET=your-secret-key
```

## Common Commands

### Frontend
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run lint     # Run ESLint
```

### Backend (Each Service)
```bash
mvn spring-boot:run           # Run locally
mvn clean package             # Build JAR
docker build -t service-name . # Build Docker image
```

### Docker
```bash
docker-compose up -d          # Start all services
docker-compose logs -f        # Watch logs
docker-compose down           # Shutdown
```

## Resume Impact

This project demonstrates:
- ✅ Full-stack web development
- ✅ Microservices architecture
- ✅ Real-time systems (WebSockets)
- ✅ Security (JWT, sandboxing)
- ✅ Distributed systems (Kafka, microservices)
- ✅ Database optimization
- ✅ DevOps (Docker, Kubernetes)
- ✅ System design concepts

## Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [React Documentation](https://react.dev)
- [Docker Documentation](https://docs.docker.com)
- [Kafka Documentation](https://kafka.apache.org/documentation)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)

## Contributing

1. Create feature branches
2. Create services following the existing pattern
3. Write tests for new features
4. Submit PRs with description

## Support

For issues or questions, check existing documentation or create an issue with reproduction steps.
