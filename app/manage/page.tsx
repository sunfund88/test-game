import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { Role } from "@prisma/client"
import { EditUserButton } from "./EditUserButton"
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

export default async function ManagePage() {
    const session = await auth()

    if (!session?.user) {
        redirect("/login")
    }

    // Only allow ADMIN and MODERATOR roles
    if (session.user.role !== Role.ADMIN && session.user.role !== Role.MODERATOR) {
        redirect("/")
    }

    // Fetch all users for management
    const users = await prisma.user.findMany({
        select: {
            id: true,
            email: true,
            name: true,
            image: true,
            role: true,
            isActive: true,
            memTier: true,
            memExpire: true,
            createdAt: true,
        },
        orderBy: {
            createdAt: "desc",
        },
    })

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <a
                    href="/settings"
                    className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
                >
                    Back to Settings
                </a>
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                        User Management
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Manage users, roles, and permissions
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-4 sm:p-6 border border-gray-200 dark:border-slate-700">
                        <div className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white">{users.length}</div>
                        <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Total Users</div>
                    </div>
                    <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-4 sm:p-6 border border-gray-200 dark:border-slate-700">
                        <div className="text-2xl sm:text-3xl font-bold text-green-600 dark:text-green-400">
                            {users.filter(u => u.isActive).length}
                        </div>
                        <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Active Users</div>
                    </div>
                    <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-4 sm:p-6 border border-gray-200 dark:border-slate-700">
                        <div className="text-2xl sm:text-3xl font-bold text-purple-600 dark:text-purple-400">
                            {users.filter(u => u.role === Role.ADMIN).length}
                        </div>
                        <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Admins</div>
                    </div>
                    <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-4 sm:p-6 border border-gray-200 dark:border-slate-700">
                        <div className="text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400">
                            {users.filter(u => u.role === Role.MODERATOR).length}
                        </div>
                        <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Moderators</div>
                    </div>
                </div>

                {/* Users Table */}
                <div className="bg-white dark:bg-slate-800 shadow rounded-lg overflow-hidden border border-gray-200 dark:border-slate-700">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
                            <thead className="bg-gray-50 dark:bg-slate-700">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        User
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        Role
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        Membership
                                    </th>
                                    <th className="hidden sm:table-cell px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        Joined
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-slate-800 divide-y divide-gray-200 dark:divide-slate-700">
                                {users.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-slate-700 transition">
                                        <td className="px-4 py-3">
                                            <div className="flex items-center">
                                                <div className="shrink-0 h-10 w-10">
                                                    <Image
                                                        src={user.image || "/default-avatar.svg"}
                                                        alt="Profile"
                                                        width={40}
                                                        height={40}
                                                        className="h-10 w-10 rounded-full object-cover"
                                                        {...(isCrossOriginImage(user.image) && {
                                                            crossOrigin: "anonymous",
                                                        })}
                                                        unoptimized={!user.image}
                                                    />
                                                </div>
                                                <div className="ml-3 min-w-0">
                                                    <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                                        {user.name || "No Name"}
                                                    </div>
                                                    <div className="text-sm text-gray-500 dark:text-gray-400 truncate">
                                                        {user.email || "No Email"}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.role === Role.ADMIN
                                                ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                                                : user.role === Role.MODERATOR
                                                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                                                    : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                                                }`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.isActive
                                                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                                : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                                }`}>
                                                {user.isActive ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="text-sm text-gray-900 dark:text-white">
                                                {user.memTier}
                                            </div>
                                            {user.memExpire && (
                                                <div className="text-xs text-gray-500 dark:text-gray-400">
                                                    Exp: {new Date(user.memExpire).toLocaleDateString()}
                                                </div>
                                            )}
                                        </td>
                                        <td className="hidden sm:table-cell px-4 py-3 text-sm text-gray-500 dark:text-gray-400">
                                            {new Date(user.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-4 py-3 text-sm">
                                            <EditUserButton
                                                user={user}
                                                currentUserId={session.user.id}
                                                currentUserRole={session.user.role}
                                            />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    )
}
