"use client"

import { register } from "@/app/actions/auth"
import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import Link from "next/link"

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
        <div className="min-h-screen flex flex-col justify-center items-center gap-6 p-4 bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="w-full max-w-md bg-white rounded-lg shadow-xl p-8">
                <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">Create Account</h1>
                <p className="text-center text-gray-600 mb-6">Create an account to get started</p>

                <form action={formAction} className="flex flex-col gap-4">
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                            Username
                        </label>
                        <input
                            id="username"
                            name="username"
                            type="text"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition font-semibold text-gray-700"
                            placeholder="yourusername"
                        />
                        {state?.errors?.username && (
                            <p className="text-red-500 text-sm mt-1">{state.errors.username[0]}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                            Email Address
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition font-semibold text-gray-700"
                            placeholder="you@example.com"
                        />
                        {state?.errors?.email && (
                            <p className="text-red-500 text-sm mt-1">{state.errors.email[0]}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            minLength={8}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition font-semibold text-gray-700"
                            placeholder="••••••••"
                        />
                        {state?.errors?.password && (
                            <p className="text-red-500 text-sm mt-1">{state.errors.password[0]}</p>
                        )}
                        <p className="text-xs text-gray-500 mt-1">
                            Must be at least 8 characters with uppercase, lowercase, number, and special character
                        </p>
                    </div>

                    <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                            Confirm Password
                        </label>
                        <input
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition font-semibold text-gray-700"
                            placeholder="••••••••"
                        />
                        {state?.errors?.confirmPassword && (
                            <p className="text-red-500 text-sm mt-1">{state.errors.confirmPassword[0]}</p>
                        )}
                    </div>

                    {state?.error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                            {state.error}
                        </div>
                    )}

                    {state?.success && (
                        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                            {state.success}
                        </div>
                    )}

                    <SubmitButton />
                </form>

                <div className="mt-6 text-center text-sm text-gray-600">
                    Already have an account?{" "}
                    <Link href="/login" className="text-blue-600 hover:underline font-medium" suppressHydrationWarning>
                        Sign in
                    </Link>
                </div>
            </div>
        </div>
    )
}
