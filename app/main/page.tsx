import { auth } from "@/auth"
import { logout } from "@/app/actions/auth"
import { ThemeToggle } from "@/components/ThemeToggle"

export default async function MainPage() {
    const session = await auth()

    if (!session?.user) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">Access Denied</h1>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">Please sign in to continue</p>
                    <a
                        href="/login"
                        className="inline-block bg-blue-600 dark:bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-400 transition font-medium"
                    >
                        Sign In
                    </a>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800">
            <nav className="bg-white dark:bg-slate-800 shadow-sm border-b border-gray-200 dark:border-slate-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <h1 className="text-xl font-bold text-gray-800 dark:text-white">Web Game</h1>
                        <div className="flex items-center gap-4">
                            <ThemeToggle />
                            <a
                                href="/settings"
                                className="text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white transition"
                            >
                                {session.user.name || session.user.email}
                            </a>
                            <form action={logout}>
                                <button
                                    type="submit"
                                    className="bg-red-500 dark:bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-600 dark:hover:bg-red-700 transition"
                                >
                                    Sign Out
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl p-8">
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
                        Welcome, {session.user.name || session.user.email}!
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 text-center">
                            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                                {session.user.level}
                            </div>
                            <div className="text-gray-600 dark:text-gray-300">Level</div>
                        </div>

                        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6 text-center">
                            <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">
                                {session.user.exp}
                            </div>
                            <div className="text-gray-600 dark:text-gray-300">Experience Points</div>
                        </div>

                        <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-6 text-center">
                            <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                                {session.user.planetId || "None"}
                            </div>
                            <div className="text-gray-600 dark:text-gray-300">Current Planet</div>
                        </div>
                    </div>

                    <div className="border-t border-gray-200 dark:border-slate-700 pt-6">
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Account Details</h3>
                        <div className="space-y-2 text-gray-600 dark:text-gray-300">
                            <p><strong className="text-gray-800 dark:text-white">User ID:</strong> {session.user.id}</p>
                            <p><strong className="text-gray-800 dark:text-white">Email:</strong> {session.user.email || "N/A"}</p>
                            <p><strong className="text-gray-800 dark:text-white">Name:</strong> {session.user.name || "N/A"}</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
