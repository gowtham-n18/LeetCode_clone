## API Documentation

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "username": "username",
  "password": "password123",
  "fullName": "John Doe"
}

Response 201:
{
  "token": "eyJhbGc...",
  "refreshToken": "eyJhbGc...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "username": "username",
    "fullName": "John Doe",
    "rating": 0
  }
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response 200:
{
  "token": "eyJhbGc...",
  "refreshToken": "eyJhbGc...",
  "user": {...}
}
```

#### Get Current User
```
GET /api/auth/me
Authorization: Bearer <token>

Response 200:
{
  "id": 1,
  "email": "user@example.com",
  "username": "username",
  "rating": 150
}
```

### Problem Endpoints

#### Get All Problems
```
GET /api/problems?page=0&size=20
Authorization: Bearer <token>

Response 200:
{
  "content": [
    {
      "id": 1,
      "title": "Two Sum",
      "difficulty": "EASY",
      "acceptanceRate": 45.2,
      "tags": ["Array", "Hash Table"]
    }
  ],
  "totalElements": 150,
  "totalPages": 8
}
```

#### Get Problem Details
```
GET /api/problems/{id}
Authorization: Bearer <token>

Response 200:
{
  "id": 1,
  "title": "Two Sum",
  "description": "Given an array of integers nums and an integer target...",
  "difficulty": "EASY",
  "acceptanceRate": 45.2,
  "tags": ["Array", "Hash Table"]
}
```

#### Get Test Cases
```
GET /api/problems/{id}/test-cases
Authorization: Bearer <token>

Response 200:
[
  {
    "id": 1,
    "input": "[2,7,11,15]\n9",
    "expectedOutput": "[0,1]",
    "isHidden": false
  }
]
```

### Submission Endpoints

#### Submit Solution
```
POST /api/submissions
Authorization: Bearer <token>
Content-Type: application/json

{
  "problemId": 1,
  "language": "java",
  "code": "class Solution {...}"
}

Response 200:
{
  "id": 100,
  "problemId": 1,
  "status": "PENDING",
  "submittedAt": "2024-01-15T10:30:00Z"
}
```

#### Get Submission Status
```
GET /api/submissions/{id}
Authorization: Bearer <token>

Response 200:
{
  "id": 100,
  "problemId": 1,
  "status": "ACCEPTED",
  "runtimeMs": 2,
  "memoryMb": 35,
  "submittedAt": "2024-01-15T10:30:00Z"
}
```

#### Get User Submissions
```
GET /api/user/submissions?page=0&size=20
Authorization: Bearer <token>

Response 200:
{
  "content": [
    {
      "id": 100,
      "problemId": 1,
      "status": "ACCEPTED",
      "submittedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "totalElements": 15,
  "totalPages": 1
}
```

### Contest Endpoints

#### Get All Contests
```
GET /api/contests
Authorization: Bearer <token>

Response 200:
[
  {
    "id": 1,
    "title": "Weekly Contest 1",
    "startTime": "2024-01-20T14:00:00Z",
    "endTime": "2024-01-20T15:30:00Z",
    "totalProblems": 4,
    "participants": 250
  }
]
```

#### Get Contest Details
```
GET /api/contests/{id}
Authorization: Bearer <token>

Response 200:
{
  "id": 1,
  "title": "Weekly Contest 1",
  "description": "Competition with 4 problems...",
  "startTime": "2024-01-20T14:00:00Z",
  "endTime": "2024-01-20T15:30:00Z"
}
```

#### Register for Contest
```
POST /api/contests/{id}/register
Authorization: Bearer <token>

Response 200:
{
  "success": true,
  "message": "Registered successfully"
}
```

#### Get Contest Standings
```
GET /api/contests/{id}/standings
Authorization: Bearer <token>

Response 200:
[
  {
    "rank": 1,
    "user": "user1",
    "score": 250,
    "submissionTime": 45
  },
  {
    "rank": 2,
    "user": "user2",
    "score": 200,
    "submissionTime": 67
  }
]
```

### WebSocket Endpoints

#### Real-time Contest Updates
```
WebSocket: ws://localhost:8080/api/ws/contests/{id}

Message:
{
  "type": "STANDINGS_UPDATE",
  "data": {
    "standings": [...]
  }
}
```

## Response Status Codes

- `200 OK` - Successful request
- `201 Created` - Resource created
- `400 Bad Request` - Invalid input
- `401 Unauthorized` - Missing or invalid token
- `403 Forbidden` - Access denied
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

## Error Response Format

```json
{
  "error": "Invalid credentials",
  "message": "Email or password is incorrect",
  "timestamp": "2024-01-15T10:30:00Z",
  "status": 401
}
```

