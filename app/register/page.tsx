"use client"

import { register } from "@/app/actions/auth"
import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import Link from "next/link"
import { ThemeToggle } from "@/components/ThemeToggle"

function SubmitButton() {
    const { pending } = useFormStatus()

    return (
        <button
            type="submit"
            disabled={pending}
            className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {pending ? "Creating Account..." : "Create Account"}
        </button>
    )
}

export default function RegisterPage() {
    const [state, formAction] = useActionState(register, null)

    return (
        <div className="min-h-screen flex flex-col justify-center items-center gap-6 p-4 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800">
            <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-lg shadow-xl p-8">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Create Account</h1>
                    <ThemeToggle />
                </div>
                <p className="text-center text-gray-600 dark:text-gray-300 mb-6">Create an account to get started</p>

                <form action={formAction} className="flex flex-col gap-4">
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Username
                        </label>
                        <input
                            id="username"
                            name="username"
                            type="text"
                            required
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition font-semibold text-gray-700 dark:text-gray-200 dark:bg-slate-700"
                            placeholder="yourusername"
                        />
                        {state?.errors?.username && (
                            <p className="text-red-500 text-sm mt-1">{state.errors.username[0]}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Email Address
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition font-semibold text-gray-700 dark:text-gray-200 dark:bg-slate-700"
                            placeholder="you@example.com"
                        />
                        {state?.errors?.email && (
                            <p className="text-red-500 text-sm mt-1">{state.errors.email[0]}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Password
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            minLength={8}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition font-semibold text-gray-700 dark:text-gray-200 dark:bg-slate-700"
                            placeholder="••••••••"
                        />
                        {state?.errors?.password && (
                            <p className="text-red-500 text-sm mt-1">{state.errors.password[0]}</p>
                        )}
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            Must be at least 8 characters with uppercase, lowercase, number, and special character
                        </p>
                    </div>

                    <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Confirm Password
                        </label>
                        <input
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                            required
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition font-semibold text-gray-700 dark:text-gray-200 dark:bg-slate-700"
                            placeholder="••••••••"
                        />
                        {state?.errors?.confirmPassword && (
                            <p className="text-red-500 text-sm mt-1">{state.errors.confirmPassword[0]}</p>
                        )}
                    </div>

                    {state?.error && (
                        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg">
                            {state.error}
                        </div>
                    )}

                    {state?.success && (
                        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 px-4 py-3 rounded-lg">
                            {state.success}
                        </div>
                    )}

                    <SubmitButton />
                </form>

                <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
                    Already have an account?{" "}
                    <Link href="/login" className="text-blue-600 dark:text-blue-400 hover:underline font-medium" suppressHydrationWarning>
                        Sign in
                    </Link>
                </div>
            </div>
        </div>
    )
}
