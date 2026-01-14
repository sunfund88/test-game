//app\login\page.tsx
"use client"

import { login } from "@/app/actions/auth"
import { useActionState, useState } from "react"
import { useFormStatus } from "react-dom"
import { signIn } from "next-auth/react"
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
      {pending ? "Signing in..." : "Sign in with Email"}
    </button>
  )
}

export default function LoginPage() {
  const [state, formAction] = useActionState(login, null)
  const [socialPending, setSocialPending] = useState<string | null>(null)

  const handleSocialSignIn = async (provider: string) => {
    setSocialPending(provider)
    try {
      await signIn(provider, { callbackUrl: "/main" })
    } catch (error) {
      setSocialPending(null)
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center gap-6 p-4 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800">
      <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-lg shadow-xl p-8">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Welcome</h1>
          <ThemeToggle />
        </div>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-6">Sign in to access your account</p>

        {/* Email/Password Login */}
        <form action={formAction} className="flex flex-col gap-4">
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
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition font-semibold text-gray-700 dark:text-gray-200 dark:bg-slate-700"
              placeholder="•••••••"
            />
            {state?.errors?.password && (
              <p className="text-red-500 text-sm mt-1">{state.errors.password[0]}</p>
            )}
          </div>

          {state?.error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg">
              {state.error}
            </div>
          )}

          <SubmitButton />
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-gray-300 dark:bg-slate-600"></div>
          <span className="text-gray-500 dark:text-gray-400 text-sm">OR</span>
          <div className="flex-1 h-px bg-gray-300 dark:bg-slate-600"></div>
        </div>

        {/* Social Login */}
        <div className="flex flex-col gap-3">
          <button
            onClick={() => handleSocialSignIn("google")}
            type="button"
            disabled={socialPending !== null}
            className="flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition text-gray-700 dark:text-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {socialPending === "google" ? (
              <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
            )}
            {socialPending === "google" ? "Signing in..." : "Sign in with Google"}
          </button>

          <button
            onClick={() => handleSocialSignIn("facebook")}
            type="button"
            disabled={socialPending !== null}
            className="flex items-center justify-center gap-3 px-4 py-3 bg-[#1877F2] text-white rounded-lg hover:bg-[#166FE5] transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {socialPending === "facebook" ? (
              <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            )}
            {socialPending === "facebook" ? "Signing in..." : "Sign in with Facebook"}
          </button>

          <button
            onClick={() => handleSocialSignIn("line")}
            type="button"
            disabled={socialPending !== null}
            className="flex items-center justify-center gap-3 px-4 py-3 bg-[#06C755] text-white rounded-lg hover:bg-[#05b04d] transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {socialPending === "line" ? (
              <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 4C6.5 4 2 7.58 2 12c0 2.89 1.87 5.41 4.72 6.81-.2.77-.74 2.77-.85 3.2-.13.5.19.49.4.36.17-.1 2.63-1.8 3.7-2.53.66.1 1.35.15 2.03.15 5.5 0 10-3.58 10-8s-4.5-8-10-8z" />
              </svg>
            )}
            {socialPending === "line" ? "Signing in..." : "Sign in with LINE"}
          </button>
        </div>

        <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
          Don't have an account?{" "}
          <Link href="/register" className="text-blue-600 dark:text-blue-400 hover:underline font-medium" suppressHydrationWarning>
            Create account
          </Link>
        </div>
      </div>
    </div>
  )
}
