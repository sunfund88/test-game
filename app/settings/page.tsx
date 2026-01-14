import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { SocialConnectPanel } from "@/components/SocialConnectPanel"
import { ImageSelector } from "@/components/ImageSelector"

export default async function SettingsPage() {
    const session = await auth()

    if (!session?.user) {
        redirect("/login")
    }

    // Fetch linked accounts for the current user with images
    const accounts = await prisma.account.findMany({
        where: {
            userId: session.user.id,
        },
        select: {
            id: true,
            provider: true,
            image: true,
        },
    })

    const linkedProviders = accounts.map((account) => account.provider)

    // Get all unique images from accounts
    const accountImages = accounts
        .filter((account) => (account as any).image)
        .map((account) => ({
            id: account.id,
            provider: account.provider,
            image: (account as any).image!,
        }))

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <a
                            href="/"
                            className="text-xl font-bold text-gray-800 hover:text-gray-600 transition"
                        >
                            Web Game
                        </a>
                        <div className="flex items-center gap-4">
                            <span className="text-gray-600">
                                {session.user.name || session.user.email}
                            </span>
                            <a
                                href="/"
                                className="text-blue-600 hover:text-blue-700 font-medium"
                            >
                                Back to Home
                            </a>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">User Settings</h1>

                {/* Profile Detail */}
                <div className="bg-white shadow rounded-lg p-6 mb-6">
                    <h2 className="text-xl font-semibold mb-6 text-gray-800">
                        Profile Information
                    </h2>

                    <div className="flex items-center gap-6 mb-6">
                        <div className="relative group cursor-pointer">
                            <img
                                src={session.user.image || "/default-avatar.png"}
                                alt="Profile"
                                className="w-24 h-24 rounded-full border-4 border-gray-100 object-cover group-hover:border-blue-400 transition-colors"
                            />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-full bg-black/30">
                                <span className="text-white text-sm font-medium">Click to change</span>
                            </div>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-gray-800">
                                {session.user.name || "No Name"}
                            </p>
                            <a
                                href="/settings/edit-name"
                                className="text-blue-600 hover:text-blue-700 text-sm"
                            >
                                Edit
                            </a>
                            <p className="text-gray-500">{session.user.email || "No Email"}</p>
                        </div>
                    </div>

                    {/* Image Selection from Accounts */}
                    <ImageSelector
                        accountImages={accountImages}
                        currentImage={session.user.image}
                    />
                    <div className="border-t pt-6 mt-6">
                        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                            Account Details
                        </h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between py-2 border-b border-gray-100">
                                <span className="text-gray-500">User ID</span>
                                <span className="font-mono text-gray-800">{session.user.id}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-gray-100">
                                <span className="text-gray-500">Email</span>
                                <span className="text-gray-800">
                                    {session.user.email || "N/A"}
                                </span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-gray-100">
                                <span className="text-gray-500">Name</span>
                                <span className="text-gray-800">
                                    {session.user.name || "N/A"}
                                </span>
                            </div>
                            <div className="flex justify-between py-2">
                                <span className="text-gray-500">Account Created</span>
                                <span className="text-gray-800">
                                    {new Date().toLocaleDateString("th-TH", {
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Social Link Panel */}
                <SocialConnectPanel linkedProviders={linkedProviders} />
            </main>
        </div>
    )
}
