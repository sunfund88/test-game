import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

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
                    <form
                        action={async (formData: FormData) => {
                            "use server"
                            const name = formData.get("name") as string

                            if (!name || name.trim().length === 0) {
                                return { error: "Name is required" }
                            }

                            try {
                                await prisma.user.update({
                                    where: { id: session.user.id },
                                    data: { name: name.trim() },
                                })

                                // Revalidate settings page to clear cache
                                revalidatePath("/settings")

                                redirect("/settings")
                            } catch (error) {
                                console.error("Update name error:", error)
                                return { error: "Failed to update name" }
                            }
                        }}
                        className="space-y-6"
                    >
                        {({ error }) => (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                                {error}
                            </div>
                        )}

                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                Display Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                defaultValue={session.user.name || ""}
                                required
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-4 py-2"
                                placeholder="Enter your display name"
                            />
                        </div>

                        <div className="flex items-center gap-4">
                            <button
                                type="submit"
                                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
                            >
                                Save Changes
                            </button>
                            <a
                                href="/settings"
                                className="text-gray-600 hover:text-gray-800 font-medium py-2 px-4 rounded-md transition-colors"
                            >
                                Cancel
                            </a>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    )
}
