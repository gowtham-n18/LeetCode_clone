import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5174;

app.use(cors());
app.use(express.json());

// Mock data
const mockProblems = [
  {
    id: 1,
    title: 'Two Sum',
    difficulty: 'EASY',
    acceptanceRate: 47.3,
    tags: ['Array', 'Hash Table'],
    description: 'Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target.'
  },
  {
    id: 2,
    title: 'Add Two Numbers',
    difficulty: 'MEDIUM',
    acceptanceRate: 33.7,
    tags: ['Linked List', 'Math'],
    description: 'You are given two non-empty linked lists representing two non-negative integers.'
  },
  {
    id: 3,
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'MEDIUM',
    acceptanceRate: 33.8,
    tags: ['Hash Table', 'String', 'Sliding Window'],
    description: 'Given a string s, find the length of the longest substring without repeating characters.'
  }
];

// Auth endpoints
app.post('/api/auth/register', (req, res) => {
  const { email, username, password, fullName } = req.body;
  res.json({
    token: 'mock-jwt-token-' + Date.now(),
    refreshToken: 'mock-refresh-token-' + Date.now(),
    user: {
      id: Math.random() * 1000,
      email,
      username,
      fullName,
      rating: 0
    }
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  res.json({
    token: 'mock-jwt-token-' + Date.now(),
    refreshToken: 'mock-refresh-token-' + Date.now(),
    user: {
      id: 1,
      email,
      username: 'testuser',
      fullName: 'Test User',
      rating: 1500
    }
  });
});

app.get('/api/auth/me', (req, res) => {
  res.json({
    id: 1,
    email: 'test@example.com',
    username: 'testuser',
    fullName: 'Test User',
    rating: 1500
  });
});

app.post('/api/auth/logout', (req, res) => {
  res.json({ success: true });
});

// Problem endpoints
app.get('/api/problems', (req, res) => {
  res.json({
    content: mockProblems,
    totalElements: mockProblems.length,
    totalPages: 1
  });
});

app.get('/api/problems/:id', (req, res) => {
  const problem = mockProblems.find(p => p.id === parseInt(req.params.id));
  if (problem) {
    res.json(problem);
  } else {
    res.status(404).json({ error: 'Problem not found' });
  }
});

app.get('/api/problems/:id/test-cases', (req, res) => {
  res.json([
    {
      id: 1,
      problemId: parseInt(req.params.id),
      input: '[2,7,11,15]\n9',
      expectedOutput: '[0,1]',
      isHidden: false
    },
    {
      id: 2,
      problemId: parseInt(req.params.id),
      input: '[3,2,4]\n6',
      expectedOutput: '[1,2]',
      isHidden: false
    }
  ]);
});

// Submission endpoints
app.post('/api/submissions', (req, res) => {
  res.json({
    id: Math.random() * 10000,
    problemId: req.body.problemId,
    status: 'ACCEPTED',
    runtimeMs: 15,
    memoryMb: 42,
    submittedAt: new Date().toISOString()
  });
});

app.get('/api/submissions/:id', (req, res) => {
  res.json({
    id: req.params.id,
    problemId: 1,
    status: 'ACCEPTED',
    runtimeMs: 12,
    memoryMb: 39,
    submittedAt: new Date().toISOString()
  });
});

app.get('/api/user/submissions', (req, res) => {
  res.json({
    content: [
      { id: 1, problemId: 1, status: 'ACCEPTED', submittedAt: new Date().toISOString() },
      { id: 2, problemId: 2, status: 'WRONG_ANSWER', submittedAt: new Date().toISOString() }
    ],
    totalElements: 2,
    totalPages: 1
  });
});

// Contest endpoints
app.get('/api/contests', (req, res) => {
  res.json([
    {
      id: 1,
      title: 'Weekly Contest 1',
      startTime: new Date(Date.now() + 86400000).toISOString(),
      endTime: new Date(Date.now() + 90000000).toISOString(),
      totalProblems: 4,
      participants: 2450
    }
  ]);
});

app.post('/api/contests/:id/register', (req, res) => {
  res.json({ success: true, message: 'Registered successfully' });
});

app.get('/api/contests/:id/standings', (req, res) => {
  res.json([
    { rank: 1, user: 'alice', score: 250, submissionTime: 45 },
    { rank: 2, user: 'bob', score: 200, submissionTime: 67 }
  ]);
});

app.listen(PORT, () => {
  console.log(`Mock API server running at http://localhost:${PORT}`);
  console.log(`Configuration:`);
  console.log(`  - Frontend will connect to: http://localhost:8080/api`);
  console.log(`  - This mock server: http://localhost:${PORT}`);
});
