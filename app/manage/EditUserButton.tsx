"use client"

import React from "react"
import { Role } from "@prisma/client"
import { EditUserModal } from "./EditUserModal"

interface EditUserButtonProps {
    user: {
        id: string
        name: string | null
        email: string | null
        role: Role
        isActive: boolean
        memTier: any
        memExpire: Date | null
        createdAt: Date
    }
    currentUserId: string
    currentUserRole: Role
}

export function EditUserButton({ user, currentUserId, currentUserRole }: EditUserButtonProps) {
    const [isOpen, setIsOpen] = React.useState(false)

    // MODERATOR cannot edit ADMIN or other MODERATOR
    // Users cannot edit their own account (except ADMIN)
    const canEdit = !(currentUserRole === Role.MODERATOR && (user.role === Role.ADMIN || user.role === Role.MODERATOR)) && (user.id !== currentUserId || currentUserRole === Role.ADMIN)

    const handleUpdate = async (userId: string, formData: FormData) => {
        const { updateUser } = await import("../actions/manage")
        return await updateUser(null, formData)
    }

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                disabled={!canEdit}
                className={`px-3 py-1.5 text-sm font-medium rounded-lg transition ${canEdit
                    ? "text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30"
                    : "text-gray-400 dark:text-gray-600 cursor-not-allowed opacity-50"
                    }`}
            >
                Edit
            </button>
            {isOpen && (
                <EditUserModal
                    user={user}
                    currentUserId={currentUserId}
                    currentUserRole={currentUserRole}
                    onClose={() => setIsOpen(false)}
                    onUpdate={handleUpdate}
                />
            )}
        </>
    )
}
