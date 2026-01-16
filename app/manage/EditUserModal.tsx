"use client"

import { useState } from "react"
import { Role, MemTier } from "@prisma/client"

interface EditUserModalProps {
    user: {
        id: string
        name: string | null
        email: string | null
        role: Role
        isActive: boolean
        memTier: MemTier
        memExpire: Date | null
        createdAt: Date
    }
    currentUserId: string
    currentUserRole: Role
    onClose: () => void
    onUpdate: (userId: string, formData: FormData) => Promise<{ success?: string; error?: string }>
}

export function EditUserModal({ user, currentUserId, currentUserRole, onClose, onUpdate }: EditUserModalProps) {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

    const canEditRole = currentUserRole === Role.ADMIN
    const isCurrentUser = user.id === currentUserId
    const isModeratorEditingAdmin = currentUserRole === Role.MODERATOR && user.role === Role.ADMIN
    const isModeratorEditingModerator = currentUserRole === Role.MODERATOR && user.role === Role.MODERATOR
    const isAdmin = currentUserRole === Role.ADMIN
    const shouldDisableForCurrentUser = isCurrentUser && !isAdmin
    const isAdminEditingSelf = isAdmin && isCurrentUser

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsSubmitting(true)
        setMessage(null)

        const formData = new FormData(e.currentTarget)
        const result = await onUpdate(user.id, formData)

        setIsSubmitting(false)

        if (result.success) {
            setMessage({ type: "success", text: result.success })
            setTimeout(() => onClose(), 1000)
        } else {
            setMessage({ type: "error", text: result.error || "Failed to update user" })
        }
    }

    const formatDateForInput = (date: Date | null) => {
        if (!date) return ""
        return new Date(date).toISOString().split('T')[0]
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                            Edit User
                        </h2>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <div className="mb-4 p-3 bg-gray-50 dark:bg-slate-700 rounded-lg">
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            {user.name || "No Name"}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                            {user.email || "No Email"}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                            Joined: {new Date(user.createdAt).toLocaleDateString()}
                        </p>
                    </div>

                    {isModeratorEditingAdmin && (
                        <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
                            <p className="text-sm text-red-800 dark:text-red-200">
                                MODERATOR cannot edit ADMIN users.
                            </p>
                        </div>
                    )}

                    {isModeratorEditingModerator && (
                        <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
                            <p className="text-sm text-red-800 dark:text-red-200">
                                MODERATOR cannot edit other MODERATOR users.
                            </p>
                        </div>
                    )}

                    {shouldDisableForCurrentUser && (
                        <div className="mb-4 p-3 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                            <p className="text-sm text-yellow-800 dark:text-yellow-200">
                                You cannot modify your own account.
                            </p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Hidden userId field */}
                        <input type="hidden" name="userId" value={user.id} />

                        {/* Role - Only ADMIN can edit, but not when editing themselves */}
                        {canEditRole && (
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Role
                                </label>
                                <select
                                    name="role"
                                    defaultValue={user.role}
                                    disabled={shouldDisableForCurrentUser || isAdminEditingSelf}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <option value={Role.ADMIN}>ADMIN</option>
                                    <option value={Role.MODERATOR}>MODERATOR</option>
                                    <option value={Role.USER}>USER</option>
                                </select>
                                {isAdminEditingSelf && (
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                        You cannot change your own role.
                                    </p>
                                )}
                            </div>
                        )}

                        {/* isActive */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Status
                            </label>
                            <select
                                name="isActive"
                                defaultValue={user.isActive.toString()}
                                disabled={shouldDisableForCurrentUser}
                                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <option value="true">Active</option>
                                <option value="false">Inactive</option>
                            </select>
                        </div>

                        {/* memTier */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Membership Tier
                            </label>
                            <select
                                name="memTier"
                                defaultValue={user.memTier}
                                disabled={shouldDisableForCurrentUser}
                                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <option value={MemTier.FREE}>FREE</option>
                                <option value={MemTier.BASIC}>BASIC</option>
                                <option value={MemTier.PREMIUM}>PREMIUM</option>
                                <option value={MemTier.VIP}>VIP</option>
                            </select>
                        </div>

                        {/* memExpire */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Membership Expiry Date
                            </label>
                            <input
                                type="date"
                                name="memExpire"
                                defaultValue={formatDateForInput(user.memExpire)}
                                disabled={shouldDisableForCurrentUser}
                                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                            />
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                Leave empty for no expiry
                            </p>
                        </div>

                        {/* Message */}
                        {message && (
                            <div className={`p-3 rounded-lg ${message.type === "success"
                                ? "bg-green-50 text-green-800 dark:bg-green-900/30 dark:text-green-200"
                                : "bg-red-50 text-red-800 dark:bg-red-900/30 dark:text-red-200"
                                }`}>
                                {message.text}
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex gap-3 pt-4">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 px-4 py-2 border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting || shouldDisableForCurrentUser || isModeratorEditingAdmin || isModeratorEditingModerator}
                                className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? "Saving..." : "Save Changes"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
