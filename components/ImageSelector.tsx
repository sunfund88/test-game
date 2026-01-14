"use client"

import { useActionState, useEffect } from "react"
import { updateUserImage } from "@/app/actions/auth"

interface AccountImage {
    id: string
    provider: string
    image: string
}

interface ImageSelectorProps {
    accountImages: AccountImage[]
    currentImage: string | null | undefined
}

export function ImageSelector({ accountImages, currentImage }: ImageSelectorProps) {
    const [state, formAction, isPending] = useActionState(updateUserImage, null)

    useEffect(() => {
        if (state?.success) {
            // Force a full page refresh to update session
            window.location.reload()
        }
    }, [state])

    if (accountImages.length === 0) {
        return null
    }

    return (
        <div className="border-t border-gray-200 dark:border-slate-700 pt-6 mt-6">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
                Select Profile Image from Linked Accounts
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {accountImages.map((accountImage) => (
                    <form key={accountImage.id} action={formAction}>
                        <input type="hidden" name="image" value={accountImage.image} />
                        <button
                            type="submit"
                            disabled={isPending}
                            className="relative group cursor-pointer focus:outline-none disabled:opacity-50"
                        >
                            <img
                                src={accountImage.image}
                                alt={`${accountImage.provider} profile`}
                                className={`w-16 h-16 rounded-full object-cover border-2 transition-all ${currentImage === accountImage.image
                                    ? "border-blue-500 ring-2 ring-blue-300 dark:ring-blue-600"
                                    : "border-gray-200 dark:border-slate-600 group-hover:border-blue-300 dark:group-hover:border-blue-500"
                                    }`}
                            />
                            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 bg-gray-800 dark:bg-slate-700 text-white text-xs px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                {accountImage.provider}
                            </div>
                            {currentImage === accountImage.image && (
                                <div className="absolute top-0 right-0 bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                                    ✓
                                </div>
                            )}
                        </button>
                    </form>
                ))}
            </div>
            {state?.error && (
                <p className="text-red-500 dark:text-red-400 text-sm mt-2">{state.error}</p>
            )}
            {state?.success && (
                <p className="text-green-500 dark:text-green-400 text-sm mt-2">{state.success}</p>
            )}
        </div>
    )
}
