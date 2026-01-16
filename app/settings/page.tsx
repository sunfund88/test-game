// app\setting\page.tsx
import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { SocialConnectPanel } from "@/components/SocialConnectPanel"
import { ImageSelector } from "@/components/ImageSelector"
import { ErrorDisplay } from "@/components/ErrorDisplay"
import { Role } from "@prisma/client"
import { logout } from "@/app/actions/auth"
import Image from 'next/image'

/**
 * Helper function to determine if an image URL is cross-origin
 * Returns true if the image is hosted on a different domain or uses an external service
 */
function isCrossOriginImage(imageUrl: string | null | undefined): boolean {
    if (!imageUrl) {
        return false
    }

    // Check for common external OAuth provider image patterns
    const externalPatterns = [
        /https?:\/\/(www\.)?(google|facebook|github|twitter|x\.com|linkedin|discord)\.com/i,
        /https?:\/\/lh3\.googleusercontent\.com/i,
        /https?:\/\/graph\.facebook\.com/i,
        /https?:\/\/avatars\.githubusercontent\.com/i,
        /https?:\/\/pbs\.twimg\.com/i,
    ]

    return externalPatterns.some((pattern) => pattern.test(imageUrl))
}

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
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <a
                    href="/"
                    className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
                >
                    Back to Home
                </a>
                <ErrorDisplay />
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">User Settings</h1>

                {/* Profile Detail */}
                <div className="bg-white dark:bg-slate-800 shadow rounded-lg p-6 mb-6 border border-gray-200 dark:border-slate-700">
                    <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-white">
                        Profile Information
                    </h2>

                    <div className="flex items-center gap-6 mb-6">
                        <div className="relative group cursor-pointer">
                            <Image
                                src={session.user.image || "/default-avatar.svg"}
                                alt="Profile"
                                width={96}
                                height={96}
                                className="w-24 h-24 rounded-full border-4 border-gray-100 dark:border-slate-600 object-cover group-hover:border-blue-400 transition-colors"
                                // Only add crossorigin for external/cross-origin images
                                {...(isCrossOriginImage(session.user.image) && {
                                    crossOrigin: "anonymous",
                                })}
                                priority
                                unoptimized={!session.user.image}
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
                        {/* Manage Button - Only visible to ADMIN and MODERATOR */}
                        {(session.user.role === Role.ADMIN || session.user.role === Role.MODERATOR) && (
                            <a
                                href="/manage"
                                className="inline-flex items-center px-4 py-2 mt-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors shadow-md hover:shadow-lg"
                            >
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                Manage
                            </a>
                        )}

                        <form action={logout}>
                            <button
                                type="submit"
                                className="bg-red-500 dark:bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-600 dark:hover:bg-red-700 transition"
                            >
                                Sign Out
                            </button>
                        </form>
                        <div>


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
