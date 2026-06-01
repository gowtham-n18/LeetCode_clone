import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Editor from '@monaco-editor/react'
import { problemService, submissionService } from '../services/problem'
import { Problem, TestCase } from '../types'
import { getDifficultyColor } from '../utils/helpers'

const ProblemDetail = () => {
  const { id } = useParams()
  const [problem, setProblem] = useState<Problem | null>(null)
  const [testCases, setTestCases] = useState<TestCase[]>([])
  const [code, setCode] = useState('')
  const [language, setLanguage] = useState('java')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const fetchProblem = async () => {
      try {
        if (id) {
          const data = await problemService.getProblem(parseInt(id))
          setProblem(data)
          const cases = await problemService.getTestCases(parseInt(id))
          setTestCases(cases)
        }
      } catch (error) {
        console.error('Failed to fetch problem:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProblem()
  }, [id])

  const handleSubmit = async () => {
    if (!id || !code.trim()) return
    setSubmitting(true)
    try {
      await submissionService.submit(parseInt(id), language, code)
      alert('Submission successful!')
    } catch (error) {
      alert('Submission failed')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <div className="min-h-screen bg-gray-50 py-12"><div className="container">Loading...</div></div>
  if (!problem) return <div className="min-h-screen bg-gray-50 py-12"><div className="container">Problem not found</div></div>

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid grid-cols-2 gap-6 p-6">
        {/* Problem Description */}
        <div className="bg-white rounded-lg shadow-md p-6 overflow-y-auto">
          <div className="mb-4">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{problem.title}</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getDifficultyColor(problem.difficulty)}`}>
              {problem.difficulty}
            </span>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">Description</h2>
            <p className="text-gray-700 whitespace-pre-wrap">{problem.description}</p>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">Test Cases</h2>
            <div className="space-y-3">
              {testCases
                .filter((tc) => !tc.isHidden)
                .map((testCase) => (
                  <div key={testCase.id} className="bg-gray-100 p-4 rounded">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Input:</p>
                    <p className="font-mono text-sm text-gray-600 mb-3">{testCase.input}</p>
                    <p className="text-sm font-semibold text-gray-700 mb-2">Output:</p>
                    <p className="font-mono text-sm text-gray-600">{testCase.expectedOutput}</p>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Code Editor */}
        <div className="bg-white rounded-lg shadow-md p-6 flex flex-col">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-800">Solution</h2>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value="java">Java</option>
              <option value="python">Python</option>
              <option value="cpp">C++</option>
              <option value="javascript">JavaScript</option>
            </select>
          </div>

          <Editor
            height="400px"
            language={language === 'cpp' ? 'cpp' : language}
            value={code}
            onChange={(value) => setCode(value || '')}
            theme="light"
            options={{ fontSize: 12 }}
          />

          <div className="flex gap-4 mt-4">
            <button
              onClick={handleSubmit}
              disabled={submitting || !code.trim()}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2 rounded-lg transition disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : 'Submit'}
            </button>
            <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition">
              Run Code
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProblemDetail
