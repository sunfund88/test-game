"use client"

import { useState, useEffect } from "react"
import { signIn } from "next-auth/react"
import { useSearchParams } from "next/navigation"

interface SocialConnectPanelProps {
  linkedProviders?: string[]
}

export function SocialConnectPanel({ linkedProviders: initialLinkedProviders = [] }: SocialConnectPanelProps) {
  const [linkedProviders, setLinkedProviders] = useState<string[]>(initialLinkedProviders)
  const [loading, setLoading] = useState<string | null>(null)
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
        default:
          setError("Error connecting account. Please try again.")
      }
    }
  }, [searchParams])

  const socialProviders = [
    {
      id: "google", name: "Google Account",
      icon: <svg className="w-5 h-5" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
      </svg>
    },
    {
      id: "facebook", name: "Facebook Account",
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    },
    {
      id: "line", name: "LINE Account", icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 4C6.5 4 2 7.58 2 12c0 2.89 1.87 5.41 4.72 6.81-.2.77-.74 2.77-.85 3.2-.13.5.19.49.4.36.17-.1 2.63-1.8 3.7-2.53.66.1 1.35.15 2.03.15 5.5 0 10-3.58 10-8s-4.5-8-10-8z" />
      </svg>
    },
  ]

  const handleLink = async (provider: string) => {
    setLoading(provider)
    try {
      // Sign in with the provider while maintaining the current session
      await signIn(provider, { callbackUrl: "/settings" })
    } catch (error) {
      console.error("Failed to link account:", error)
    } finally {
      setLoading(null)
    }
  }

  const isLinked = (provider: string) => {
    return linkedProviders.includes(provider)
  }

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Linked Accounts</h2>
      <p className="text-sm text-gray-500 mb-6">
        เชื่อมต่อโซเชียลเพื่อให้คุณสามารถเข้าสู่ระบบได้หลายช่องทาง
      </p>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
          <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="flex-1">
            <p className="text-sm text-red-800">{error}</p>
          </div>
          <button
            onClick={() => setError(null)}
            className="text-red-600 hover:text-red-700 flex-shrink-0"
            aria-label="Close error"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      <div className="space-y-3">
        {socialProviders.map((provider) => {
          const linked = isLinked(provider.id)
          const isLoading = loading === provider.id

          return (
            <div
              key={provider.id}
              className={`w-full flex justify-between items-center p-4 border rounded-lg transition ${linked ? "bg-green-50 border-green-200" : "hover:bg-gray-50"
                }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{provider.icon}</span>
                <span className="font-medium">{provider.name}</span>
              </div>
              {linked ? (
                <span className="text-green-600 font-medium flex items-center gap-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Linked
                </span>
              ) : (
                <button
                  onClick={() => handleLink(provider.id)}
                  disabled={isLoading}
                  className="text-blue-600 font-medium hover:text-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Connecting...
                    </>
                  ) : (
                    "Connect"
                  )}
                </button>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
        <h3 className="text-sm font-semibold text-blue-800 mb-2">💡 Tips</h3>
        <p className="text-xs text-blue-700">
          หากต้องการเชื่อมต่อบัญชีโซเชียลเพิ่มเติม ให้ล็อกอินด้วยบัญชีหลักของคุณก่อน
          จากนั้นกดปุ่ม Connect บัญชีรองที่ต้องการเชื่อมต่อ
        </p>
      </div>
    </div>
  )
}
