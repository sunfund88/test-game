// app\setting\page.tsx
import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { SocialConnectPanel } from "@/components/SocialConnectPanel"
import { ImageSelector } from "@/components/ImageSelector"
import { ErrorDisplay } from "@/components/ErrorDisplay"
import { ThemeToggle } from "@/components/ThemeToggle"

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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800">
            <nav className="bg-white dark:bg-slate-800 shadow-sm border-b border-gray-200 dark:border-slate-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <a
                            href="/"
                            className="text-xl font-bold text-gray-800 dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition"
                        >
                            New App
                        </a>
                        <div className="flex items-center gap-4">
                            <ThemeToggle />
                            <span className="text-gray-600 dark:text-gray-300">
                                {session.user.name || session.user.email}
                            </span>
                            <a
                                href="/"
                                className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
                            >
                                Back to Home
                            </a>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <ErrorDisplay />
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">User Settings</h1>

                {/* Profile Detail */}
                <div className="bg-white dark:bg-slate-800 shadow rounded-lg p-6 mb-6 border border-gray-200 dark:border-slate-700">
                    <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-white">
                        Profile Information
                    </h2>

                    <div className="flex items-center gap-6 mb-6">
                        <div className="relative group cursor-pointer">
                            <img
                                src={session.user.image || "/default-avatar.png"}
                                alt="Profile"
                                className="w-24 h-24 rounded-full border-4 border-gray-100 dark:border-slate-600 object-cover group-hover:border-blue-400 transition-colors"
                            />
                        </div>
                        <div>

                            <span className="font-mono text-sm text-gray-400 dark:text-white">ID:{session.user.id}</span>
                            <p className="text-2xl font-bold text-gray-800 dark:text-white">
                                {session.user.name || "No Name"}
                            </p>
                            <p className="text-gray-500 dark:text-gray-400">{session.user.email || "No Email"}</p>
                            <p className="font-mono text-sm text-gray-400 dark:text-white">Role:{session.user.role || "No Role"}</p>
                            
                        </div>
                    </div>

                    {/* Image Selection from Accounts */}
                    <ImageSelector
                        accountImages={accountImages}
                        currentImage={session.user.image}
                    />
                </div>

                {/* Social Link Panel */}
                <SocialConnectPanel linkedProviders={linkedProviders} />
            </main>
        </div>
    )
}
