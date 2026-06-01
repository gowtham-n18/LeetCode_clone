export interface User {
  id: number
  email: string
  username: string
  fullName: string
  avatarUrl?: string
  rating: number
  createdAt: string
}

export interface Problem {
  id: number
  title: string
  description: string
  difficulty: 'EASY' | 'MEDIUM' | 'HARD'
  tags: string[]
  acceptanceRate: number
  createdAt: string
}

export interface Submission {
  id: number
  userId: number
  problemId: number
  language: string
  code: string
  status: 'PENDING' | 'ACCEPTED' | 'WRONG_ANSWER' | 'RUNTIME_ERROR' | 'TIME_LIMIT_EXCEEDED' | 'MEMORY_LIMIT_EXCEEDED'
  runtimeMs?: number
  memoryMb?: number
  submittedAt: string
}

export interface TestCase {
  id: number
  problemId: number
  input: string
  expectedOutput: string
  isHidden: boolean
}

export interface Contest {
  id: number
  title: string
  description: string
  startTime: string
  endTime: string
  totalProblems: number
  participants: number
  createdAt: string
}

export interface AuthResponse {
  token: string
  refreshToken: string
  user: User
}
