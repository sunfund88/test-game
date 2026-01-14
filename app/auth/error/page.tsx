"use client"

import { useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"

export default function AuthErrorPage() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const error = searchParams.get("error")

    useEffect(() => {
        // ดีดกลับไปหน้า settings ทันที
        router.replace(`/settings?error=${error || "OAuthSignin"}`)
    }, [error, router])

    return null
}
