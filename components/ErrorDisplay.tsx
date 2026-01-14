"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"

export function ErrorDisplay() {
    const [error, setError] = useState<string | null>(null)
    const searchParams = useSearchParams()

    useEffect(() => {
        const errorParam = searchParams.get("error")
        if (errorParam) {
            switch (errorParam) {
                case "OAuthAccountNotLinked":
                    setError("This social account is already linked to another user. Please use a different account.")
                    break
                case "OAuthCreateAccount":
                    setError("Unable to create account from social provider. Please try again.")
                    break
                case "OAuthCallback":
                    setError("Error connecting social account. Please try again.")
                    break
                case "OAuthSignin":
                    setError("Error signing in with social account. Please try again.")
                    break
                case "Configuration":
                    setError("Server configuration error. Please contact support.")
                    break
                case "AccessDenied":
                    setError("Access denied. Please check your permissions.")
                    break
                default:
                    setError("Error connecting account. Please try again.")
            }
        }
    }, [searchParams])

    if (!error) {
        return null
    }

    return (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
            <svg className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="flex-1">
                <p className="text-sm text-red-800 dark:text-red-400">{error}</p>
            </div>
            <button
                onClick={() => setError(null)}
                className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 flex-shrink-0"
                aria-label="Close error"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
    )
}
