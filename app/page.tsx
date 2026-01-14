export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <h1 className="text-xl font-bold text-gray-800">Web Game</h1>
            <div className="flex items-center gap-4">
              <a
                href="/login"
                className="text-gray-600 hover:text-gray-800 transition"
              >
                Sign In
              </a>
              <a
                href="/register"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Sign Up
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center py-16">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Welcome to Web Game
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Embark on an exciting adventure through the cosmos. Create your account,
            level up your character, and explore new planets!
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="/register"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-medium text-lg"
            >
              Get Started
            </a>
            <a
              href="/login"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-50 transition font-medium text-lg border border-blue-600"
            >
              Sign In
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Explore Planets</h3>
            <p className="text-gray-600">
              Discover new worlds and unlock unique adventures on each planet you visit.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="text-4xl mb-4">⚔️</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Level Up</h3>
            <p className="text-gray-600">
              Gain experience points through challenges and grow stronger with each level.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="text-4xl mb-4">🏆</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Compete</h3>
            <p className="text-gray-600">
              Challenge other players and climb the leaderboards to prove your skills.
            </p>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-600">
          <p>&copy; 2026 Web Game. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
