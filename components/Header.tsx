"use client"

import { usePathname } from "next/navigation"
import { useSession } from "next-auth/react"
import { ThemeToggle } from "@/components/ThemeToggle"
import { Role } from "@prisma/client"
import { memo, type ReactNode } from "react"

const HIDDEN_HEADER_PATHS = ["/login", "/register", "/auth/error"]

// Type-safe role badge configuration
interface RoleBadgeConfig {
    label: string
    lightBg: string
    lightText: string
    darkBg: string
    darkText: string
}

const ROLE_BADGE_CONFIG: Record<Role, RoleBadgeConfig> = {
    [Role.ADMIN]: {
        label: "Admin",
        lightBg: "bg-purple-100",
        lightText: "text-purple-800",
        darkBg: "dark:bg-purple-900",
        darkText: "dark:text-purple-200",
    },
    [Role.MODERATOR]: {
        label: "Moderator",
        lightBg: "bg-blue-100",
        lightText: "text-blue-800",
        darkBg: "dark:bg-blue-900",
        darkText: "dark:text-blue-200",
    },
    [Role.USER]: {
        label: "User",
        lightBg: "bg-gray-100",
        lightText: "text-gray-800",
        darkBg: "dark:bg-gray-700",
        darkText: "dark:text-gray-200",
    },
}

// Reusable RoleBadge component with memoization to prevent unnecessary re-renders
const RoleBadge = memo(({ role }: { role: Role }): ReactNode => {
    const config = ROLE_BADGE_CONFIG[role]

    return (
        <span
            className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${config.lightBg} ${config.lightText} ${config.darkBg} ${config.darkText}`}
        >
            {config.label}
        </span>
    )
})

export function Header() {
    const pathname = usePathname()
    const { data: session, status } = useSession()

    // Don't show header on login, register, and auth error pages
    if (HIDDEN_HEADER_PATHS.some(path => pathname.startsWith(path))) {
        return null
    }

    const isLoggedIn = status === "authenticated"

    return (
        <nav className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-sm border-b border-gray-200 dark:border-slate-700 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">New App</h1>
                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                        {isLoggedIn ? (
                            <>
                                <a
                                    href="/settings"
                                    className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition font-medium"
                                >
                                    {session.user?.name || session.user?.email}
                                </a>
                                {session.user?.role && <RoleBadge role={session.user.role} />}
                            </>
                        ) : (
                            <>
                                <a
                                    href="/login"
                                    className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition font-medium"
                                >
                                    Sign In
                                </a>
                                <a
                                    href="/register"
                                    className="bg-blue-600 dark:bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-400 transition font-semibold shadow-md hover:shadow-lg"
                                >
                                    Sign Up
                                </a>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    )
}
