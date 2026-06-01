import apiClient from './api'
import { Problem, TestCase, Submission } from '../types'

export const problemService = {
  getAllProblems: async (page: number = 0, size: number = 20): Promise<any> => {
    const response = await apiClient.get('/problems', {
      params: { page, size },
    })
    return response.data
  },

  getProblem: async (id: number): Promise<Problem> => {
    const response = await apiClient.get(`/problems/${id}`)
    return response.data
  },

  getTestCases: async (problemId: number): Promise<TestCase[]> => {
    const response = await apiClient.get(`/problems/${problemId}/test-cases`)
    return response.data
  },
}

export const submissionService = {
  submit: async (problemId: number, language: string, code: string): Promise<Submission> => {
    const response = await apiClient.post('/submissions', {
      problemId,
      language,
      code,
    })
    return response.data
  },

  getSubmission: async (id: number): Promise<Submission> => {
    const response = await apiClient.get(`/submissions/${id}`)
    return response.data
  },

  getUserSubmissions: async (page: number = 0, size: number = 20): Promise<any> => {
    const response = await apiClient.get('/user/submissions', {
      params: { page, size },
    })
    return response.data
  },
}
