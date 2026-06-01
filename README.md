# LeetCode Clone - Full Stack Coding Interview Platform

> A production-ready, scalable coding interview preparation platform built with modern technologies

## 🎯 Project Vision

Create a competitive coding platform that enables users to solve problems, participate in contests, and track their progress - similar to LeetCode, HackerRank, and CodeChef.

**Demo Purpose**: Ideal for demonstrating full-stack development skills to employers and interviewers

## ✨ Key Features

### User Features
- 🔐 Secure authentication (JWT + OAuth)
- 💻 Online code editor with syntax highlighting
- ▶️ Run and submit solutions
- 🎯 Multiple difficulty levels
- 🏆 Leaderboards and ratings
- 🏁 Live contests with real-time updates
- 💬 Discussion forum
- 📊 Progress tracking

### Technical Features
- 🐳 Secure Docker-based code execution
- ⚡ Real-time updates via WebSockets
- 📜 Support for multiple languages (Java, Python, C++, JavaScript)
- 🔒 Sandboxed execution environment
- 🚀 Microservices architecture
- 💾 Redis caching for performance
- 📨 Kafka event streaming
- 🎛️ API Gateway pattern

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React + TypeScript)             │
│                    - Monaco Editor                           │
│                    - Real-time Updates                       │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP/WebSocket
┌─────────────────────────▼────────────────────────────────────┐
│                   API Gateway (Spring)                       │
│            Routes to microservices, JWT validation           │
└────────────────────────┬────────────────────────────────────┘
                         │
     ┌───────────────────┼───────────────────┬─────────────┐
     │                   │                   │             │
┌────▼─────────┐ ┌────────▼──────┐ ┌──────────▼──┐ ┌─────▼──────┐
│   Auth Svc   │ │ Problem Svc   │ │ Submission  │ │ Contest    │
│              │ │               │ │   Service   │ │ Service    │
└──────────────┘ └───────────────┘ └─────────────┘ └────────────┘
                         │
          ┌──────────────┼──────────────┐
          │              │              │
      ┌───▼──┐      ┌────▼─────┐  ┌────▼─────┐
      │  DB  │      │  Redis   │  │  Kafka   │
      │(PG)  │      │(Cache)   │  │ (Queue)  │
      └──────┘      └──────────┘  └──────────┘
          │
      ┌───▼──────────────────────────┐
      │  Docker Execution Workers    │
      │  (Safe Code Sandbox)         │
      └──────────────────────────────┘
```

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Editor**: Monaco Editor (VS Code)
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit / Zustand
- **HTTP Client**: Axios
- **Real-time**: Socket.io / WebSocket

### Backend
- **Language**: Java 17+
- **Framework**: Spring Boot 3
- **Security**: Spring Security + JWT
- **Microservices**: Spring Cloud
- **Data Access**: Spring Data JPA + Hibernate
- **API**: REST + OpenAPI/Swagger
- **Messaging**: Kafka
- **Caching**: Redis

### Database & Storage
- **Primary**: PostgreSQL 15
- **Cache**: Redis 7
- **Message Queue**: Kafka 7.4
- **File Storage**: Local/S3 (optional)

### DevOps & Infrastructure
- **Containerization**: Docker
- **Container Orchestration**: Kubernetes
- **CI/CD**: GitHub Actions
- **Cloud**: AWS/Azure/GCP

## 📁 Project Structure

```
leetcode-clone/
├── frontend/                      # React application
│   ├── src/
│   │   ├── components/           # Reusable React components
│   │   ├── pages/                # Page components
│   │   ├── services/             # API calls
│   │   ├── hooks/                # Custom React hooks
│   │   ├── store/                # Redux/state management
│   │   ├── types/                # TypeScript types
│   │   ├── utils/                # Utilities
│   │   └── App.tsx
│   ├── public/                   # Static assets
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── tailwind.config.js
│
├── backend/                       # Spring Boot services
│   ├── api-gateway/              # API Gateway
│   │   ├── src/main/java/com/leetcode/gateway/
│   │   ├── src/main/resources/
│   │   └── pom.xml
│   │
│   ├── auth-service/             # Authentication
│   │   ├── src/main/java/com/leetcode/auth/
│   │   ├── src/main/resources/
│   │   └── pom.xml
│   │
│   ├── problem-service/          # Problem Management
│   │   ├── src/main/java/com/leetcode/problem/
│   │   ├── src/main/resources/
│   │   └── pom.xml
│   │
│   ├── submission-service/       # Code Execution
│   │   ├── src/main/java/com/leetcode/submission/
│   │   ├── src/main/resources/
│   │   └── pom.xml
│   │
│   ├── contest-service/          # Contests
│   │   ├── src/main/java/com/leetcode/contest/
│   │   ├── src/main/resources/
│   │   └── pom.xml
│   │
│   └── pom.xml                   # Parent Maven config
│
├── docker-workers/               # Code execution containers
│   ├── Dockerfile
│   ├── runner.py
│   └── scripts/
│
├── k8s-config/                   # Kubernetes manifests
│   ├── postgres-deployment.yaml
│   ├── redis-deployment.yaml
│   ├── kafka-deployment.yaml
│   ├── api-gateway-deployment.yaml
│   ├── services-deployment.yaml
│   └── ingress.yaml
│
├── docs/                         # Documentation
│   ├── SETUP.md
│   ├── API.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   └── DEPLOYMENT.md
│
├── docker-compose.yml            # Local development stack
├── package.json                  # Root npm config
├── .gitignore
├── .env.example
└── README.md                     # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn
- Java 17+ and Maven
- Docker and Docker Compose
- Git

### Local Development Setup

1. **Clone and Navigate**
   ```bash
   git clone <repository>
   cd leetcode-clone
   ```

2. **Start Infrastructure** (Database, Redis, Kafka)
   ```bash
   docker-compose up -d
   ```

3. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Access at `http://localhost:5173`

4. **Setup Backend** (API Gateway first, then services)
   ```bash
   cd backend/api-gateway
   mvn clean spring-boot:run
   ```
   In separate terminals:
   ```bash
   cd backend/auth-service && mvn clean spring-boot:run
   cd backend/problem-service && mvn clean spring-boot:run
   cd backend/submission-service && mvn clean spring-boot:run
   cd backend/contest-service && mvn clean spring-boot:run
   ```

5. **Verify Setup**
   - Frontend: `http://localhost:5173`
   - Backend: `http://localhost:8080/api/problems`
   - Swagger UI: `http://localhost:8080/swagger-ui.html`

### Environment Configuration

Create `.env` file in root:
```env
# Database
POSTGRES_USER=leetcode
POSTGRES_PASSWORD=leetcode123
POSTGRES_DB=leetcode_db
POSTGRES_URL=jdbc:postgresql://localhost:5432/leetcode_db

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# Kafka
KAFKA_BROKERS=localhost:9092

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRATION=3600000

# Docker Execution
DOCKER_HOST=unix:///var/run/docker.sock
DOCKER_TIMEOUT=30s
```

## 📚 Core Module Specifications

### 1. Authentication Service
**Responsibilities**:
- User registration and login
- JWT token generation and validation
- OAuth integration (Google, GitHub)
- Password reset and email verification
- Role-based access control

**Key Endpoints**:
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/refresh-token
POST   /api/auth/logout
GET    /api/auth/me
POST   /api/auth/oauth/google
```

### 2. Problem Service
**Responsibilities**:
- CRUD operations for problems
- Problem difficulty and tags
- Test case management
- Problem search and filtering

**Key Endpoints**:
```
GET    /api/problems
GET    /api/problems/{id}
POST   /api/problems (admin)
PUT    /api/problems/{id} (admin)
DELETE /api/problems/{id} (admin)
GET    /api/problems/{id}/test-cases
```

### 3. Submission Service
**Responsibilities**:
- Code compilation and execution
- Test case evaluation
- Verdict generation
- Submission history

**Key Endpoints**:
```
POST   /api/submissions
GET    /api/submissions/{id}
GET    /api/user/{userId}/submissions
GET    /api/submissions/{id}/output
```

### 4. Contest Service
**Responsibilities**:
- Contest creation and management
- Participant registration
- Real-time rankings
- WebSocket updates

**Key Endpoints**:
```
GET    /api/contests
GET    /api/contests/{id}
POST   /api/contests/{id}/register
GET    /api/contests/{id}/standings
WebSocket /api/ws/contests/{id}/updates
```

### 5. API Gateway
**Responsibilities**:
- Request routing
- JWT validation
- Rate limiting
- Request logging

## 🗄️ Database Schema

### Key Tables

#### users
```sql
CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  full_name VARCHAR(255),
  avatar_url VARCHAR(500),
  rating INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### problems
```sql
CREATE TABLE problems (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  difficulty VARCHAR(20), -- EASY, MEDIUM, HARD
  acceptance_rate DECIMAL,
  tags VARCHAR[], -- Array of tags
  created_by BIGINT REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### submissions
```sql
CREATE TABLE submissions (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT REFERENCES users(id) NOT NULL,
  problem_id BIGINT REFERENCES problems(id) NOT NULL,
  language VARCHAR(50), -- java, python, cpp, javascript
  code TEXT NOT NULL,
  status VARCHAR(50), -- PENDING, ACCEPTED, WRONG_ANSWER, etc.
  runtime_ms INT,
  memory_mb INT,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### test_cases
```sql
CREATE TABLE test_cases (
  id BIGSERIAL PRIMARY KEY,
  problem_id BIGINT REFERENCES problems(id) NOT NULL,
  input TEXT NOT NULL,
  expected_output TEXT NOT NULL,
  is_hidden BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔐 Security Considerations

1. **Code Sandboxing**: All user code runs in isolated Docker containers
2. **JWT Authentication**: Secure token-based API access
3. **Input Validation**: Comprehensive validation on all inputs
4. **Rate Limiting**: Prevent API abuse
5. **CORS Configuration**: Restrict cross-origin requests
6. **Secrets Management**: Environment variables for sensitive data
7. **SQL Injection Prevention**: Parameterized queries with JPA/Hibernate

## 📈 Performance Optimization

1. **Caching Strategy**:
   - Problem cache in Redis (TTL: 1 hour)
   - Leaderboard cache (TTL: 5 minutes)
   - User session cache

2. **Database Optimization**:
   - Indexed frequently queried columns
   - Connection pooling
   - Query optimization

3. **Frontend Optimization**:
   - Code splitting
   - Lazy loading
   - Image optimization
   - CDN delivery (production)

## 📊 Supported Languages

- **Java**: Full support with JUnit, JDK
- **Python**: Full support with pytest
- **C++**: Full support with g++
- **JavaScript**: Full support with Node.js

Adding new languages:
1. Create Docker image with compiler/runtime
2. Update `DockerExecutor` class
3. Add language-specific runner script

## 🚢 Deployment

### Docker Compose (Development)
```bash
docker-compose up -d
docker-compose logs -f
docker-compose down
```

### Kubernetes (Production)
```bash
kubectl apply -f k8s-config/
kubectl get pods
kubectl logs -f pod-name
kubectl delete -f k8s-config/
```

### GitHub Actions CI/CD
- Automatic testing on push
- Docker image building
- Registry push
- Kubernetes deployment

## 🧪 Testing

### Backend
```bash
mvn test                    # Unit tests
mvn integration-test       # Integration tests
mvn verify                 # All tests + coverage
```

### Frontend
```bash
npm test                   # Jest tests
npm run test:e2e          # Playwright E2E tests
npm run test:coverage     # Coverage report
```

## 📊 Resume Value

This project demonstrates mastery of:

| Skill | Evidence |
|-------|----------|
| **Backend Development** | Microservices, Spring Boot, RESTful APIs |
| **Frontend Development** | React, TypeScript, responsive design |
| **System Design** | Microservices, caching, event-driven |
| **Security** | JWT, sandboxing, input validation |
| **DevOps** | Docker, Kubernetes, CI/CD |
| **Databases** | PostgreSQL, optimization, schema design |
| **Real-time Systems** | WebSockets, Kafka event streaming |
| **Scalability** | Horizontal scaling, caching, load balancing |

## 📚 Learning Resources

- [Spring Boot Guide](https://spring.io/projects/spring-boot)
- [React Docs](https://react.dev)
- [Docker Guide](https://docs.docker.com/)
- [Kubernetes Basics](https://kubernetes.io/docs/tutorials/kubernetes-basics/)
- [PostgreSQL Guide](https://www.postgresql.org/docs/)

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/amazing-feature`
2. Commit changes: `git commit -m 'Add amazing feature'`
3. Push to branch: `git push origin feature/amazing-feature`
4. Open a Pull Request

## 📝 License

MIT License - see LICENSE file for details

## 👨‍💻 Author

Built as a demonstration project for full-stack development skills

## 🆘 Support

For issues or questions:
1. Check the `/docs` folder for detailed documentation
2. Review existing GitHub issues
3. Create a new issue with reproduction steps

---

**Happy Coding!** 🚀

*This project combines industrystandard technologies and design patterns to create a real-world, production-ready system. Use it to showcase your skills to employers and interviewers.*
