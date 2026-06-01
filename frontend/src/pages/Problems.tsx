import { useState, useEffect } from 'react'
import { problemService } from '../services/problem'
import { Problem } from '../types'
import { getDifficultyColor } from '../utils/helpers'
import { Link } from 'react-router-dom'

const Problems = () => {
  const [problems, setProblems] = useState<Problem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const data = await problemService.getAllProblems()
        setProblems(Array.isArray(data) ? data : data.content || [])
      } catch (error) {
        console.error('Failed to fetch problems:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProblems()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto">
          <div className="text-center">Loading problems...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Problems</h1>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="text-left px-6 py-4 font-semibold text-gray-700">#</th>
                <th className="text-left px-6 py-4 font-semibold text-gray-700">Title</th>
                <th className="text-left px-6 py-4 font-semibold text-gray-700">Difficulty</th>
                <th className="text-left px-6 py-4 font-semibold text-gray-700">Acceptance</th>
                <th className="text-center px-6 py-4 font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {problems.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    No problems available
                  </td>
                </tr>
              ) : (
                problems.map((problem) => (
                  <tr key={problem.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-600">{problem.id}</td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-gray-800">{problem.title}</p>
                        <div className="flex gap-2 mt-2">
                          {problem.tags.map((tag) => (
                            <span key={tag} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(problem.difficulty)}`}>
                        {problem.difficulty}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{problem.acceptanceRate.toFixed(1)}%</td>
                    <td className="px-6 py-4 text-center">
                      <Link
                        to={`/problems/${problem.id}`}
                        className="text-indigo-600 hover:underline font-medium"
                      >
                        Solve
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Problems
