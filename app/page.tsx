"use client"

import { ThemeToggle } from "@/components/ThemeToggle"

function HomeContent() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800">
      <nav className="bg-white dark:bg-slate-800 shadow-sm border-b border-gray-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <h1 className="text-xl font-bold text-gray-800 dark:text-white">Web Game</h1>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <a
                href="/login"
                className="text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white transition font-medium"
              >
                Sign In
              </a>
              <a
                href="/register"
                className="bg-blue-600 dark:bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-400 transition font-semibold shadow-md hover:shadow-lg"
              >
                Sign Up
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center py-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 dark:text-white mb-6 leading-tight">
            Welcome to Web Game
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Embark on an exciting adventure through the cosmos. Create your account,
            level up your character, and explore new planets!
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="/register"
              className="bg-blue-600 dark:bg-blue-500 text-white px-8 py-3 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-400 transition font-bold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Get Started
            </a>
            <a
              href="/login"
              className="bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 px-8 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-600 transition font-bold text-lg border-2 border-blue-600 dark:border-blue-400 shadow-md hover:shadow-lg"
            >
              Sign In
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-slate-700 hover:shadow-xl transition">
            <div className="text-5xl mb-4">🚀</div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Explore Planets</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Discover new worlds and unlock unique adventures on each planet you visit.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-slate-700 hover:shadow-xl transition">
            <div className="text-5xl mb-4">⚔️</div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Level Up</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Gain experience points through challenges and grow stronger with each level.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-slate-700 hover:shadow-xl transition">
            <div className="text-5xl mb-4">🏆</div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Compete</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Challenge other players and climb the leaderboards to prove your skills.
            </p>
          </div>
        </div>
      </main>

      <footer className="bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-600 dark:text-gray-400">
          <p>&copy; 2026 Web Game. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default function Home() {
  return <HomeContent />
}
