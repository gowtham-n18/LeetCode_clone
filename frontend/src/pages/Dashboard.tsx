const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Welcome to LeetCode Clone</h1>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <div className="text-4xl mb-4">📝</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Problems</h2>
            <p className="text-gray-600 mb-4">Solve hundreds of coding problems</p>
            <a href="/problems" className="text-indigo-600 hover:underline font-medium">
              Browse Problems →
            </a>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <div className="text-4xl mb-4">🏆</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Contests</h2>
            <p className="text-gray-600 mb-4">Participate in live coding contests</p>
            <a href="/contests" className="text-indigo-600 hover:underline font-medium">
              View Contests →
            </a>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <div className="text-4xl mb-4">📊</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Leaderboard</h2>
            <p className="text-gray-600 mb-4">Check your ranking and progress</p>
            <a href="/leaderboard" className="text-indigo-600 hover:underline font-medium">
              View Scores →
            </a>
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg p-8">
          <h3 className="text-2xl font-bold mb-4">Get Started</h3>
          <p className="mb-4">
            Learn data structures and algorithms by solving real interview problems. Track your progress and compete with others on our platform.
          </p>
          <a href="/problems" className="bg-white text-indigo-600 px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition inline-block">
            Start Coding
          </a>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
