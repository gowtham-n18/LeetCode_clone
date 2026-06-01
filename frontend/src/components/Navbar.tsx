import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { authService } from '../services/auth'

const Navbar = () => {
  const { user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await authService.logout()
      localStorage.removeItem('token')
      localStorage.removeItem('refreshToken')
      navigate('/login')
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold hover:opacity-90">
          💻 LeetCode Clone
        </Link>

        <div className="flex items-center space-x-8">
          <Link to="/problems" className="hover:text-indigo-200 transition">
            Problems
          </Link>
          <Link to="/contests" className="hover:text-indigo-200 transition">
            Contests
          </Link>
          <Link to="/leaderboard" className="hover:text-indigo-200 transition">
            Leaderboard
          </Link>

          <div className="flex items-center space-x-4 border-l pl-8 border-indigo-400">
            <span className="text-sm">{user?.username}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
