import { auth } from "@/auth"
import { logout } from "@/app/actions/auth"

export default async function MainPage() {
    const session = await auth()

    if (!session?.user) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">Access Denied</h1>
                    <p className="text-gray-600 mb-6">Please sign in to continue</p>
                    <a
                        href="/login"
                        className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
                    >
                        Sign In
                    </a>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <h1 className="text-xl font-bold text-gray-800">Web Game</h1>
                        <div className="flex items-center gap-4">
                            <a
                                href="/settings"
                                className="text-gray-600 hover:text-gray-800 transition"
                            >
                                {session.user.name || session.user.email}
                            </a>
                            <form action={logout}>
                                <button
                                    type="submit"
                                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                                >
                                    Sign Out
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="bg-white rounded-lg shadow-xl p-8">
                    <h2 className="text-3xl font-bold text-gray-800 mb-6">
                        Welcome, {session.user.name || session.user.email}!
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-blue-50 rounded-lg p-6 text-center">
                            <div className="text-4xl font-bold text-blue-600 mb-2">
                                {session.user.level}
                            </div>
                            <div className="text-gray-600">Level</div>
                        </div>

                        <div className="bg-green-50 rounded-lg p-6 text-center">
                            <div className="text-4xl font-bold text-green-600 mb-2">
                                {session.user.exp}
                            </div>
                            <div className="text-gray-600">Experience Points</div>
                        </div>

                        <div className="bg-purple-50 rounded-lg p-6 text-center">
                            <div className="text-4xl font-bold text-purple-600 mb-2">
                                {session.user.planetId || "None"}
                            </div>
                            <div className="text-gray-600">Current Planet</div>
                        </div>
                    </div>

                    <div className="border-t pt-6">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">Account Details</h3>
                        <div className="space-y-2 text-gray-600">
                            <p><strong>User ID:</strong> {session.user.id}</p>
                            <p><strong>Email:</strong> {session.user.email || "N/A"}</p>
                            <p><strong>Name:</strong> {session.user.name || "N/A"}</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
