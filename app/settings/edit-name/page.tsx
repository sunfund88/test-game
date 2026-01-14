import { auth } from "@/auth"
import { redirect } from "next/navigation"

export default async function EditNamePage() {
    const session = await auth()

    if (!session?.user) {
        redirect("/login")
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <a
                            href="/settings"
                            className="text-xl font-bold text-gray-800 hover:text-gray-600 transition"
                        >
                            ← Back to Settings
                        </a>
                        <a
                            href="/"
                            className="text-xl font-bold text-gray-800 hover:text-gray-600 transition"
                        >
                            Web Game
                        </a>
                    </div>
                </div>
            </nav>

            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Edit Name</h1>

                <div className="bg-white shadow rounded-lg p-6">
                    <p className="text-gray-600 mb-4">
                        This feature is coming soon. Please check back later.
                    </p>
                    <a
                        href="/settings"
                        className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
                    >
                        Back to Settings
                    </a>
                </div>
            </main>
        </div>
    )
}
