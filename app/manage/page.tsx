import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { Role } from "@prisma/client"
import { UsersTable } from "./UsersTable"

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
                <UsersTable
                    users={users}
                    totalUsers={users.length}
                    currentUserId={session.user.id}
                    currentUserRole={session.user.role}
                />
            </main>
        </div>
    )
}
