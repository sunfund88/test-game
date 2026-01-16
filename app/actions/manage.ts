"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"
import { Role, MemTier } from "@prisma/client"
import { revalidatePath } from "next/cache"
import { z } from "zod"

// Validation schema for user update
const updateUserSchema = z.object({
  userId: z.string(),
  role: z.enum(["ADMIN", "MODERATOR", "USER"]).optional().nullable(),
  isActive: z.boolean().optional(),
  memTier: z.enum(["FREE", "BASIC", "PREMIUM", "VIP"]).optional().nullable(),
  memExpire: z.string().nullable().optional(),
})

export async function updateUser(prevState: any, formData: FormData) {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  const currentUserRole = session.user.role

  // Only ADMIN and MODERATOR can access this
  if (currentUserRole !== Role.ADMIN && currentUserRole !== Role.MODERATOR) {
    return { error: "Forbidden" }
  }

  const rawData = {
    userId: formData.get("userId") as string,
    role: formData.get("role") as string | null,
    isActive: formData.get("isActive") === "true",
    memTier: formData.get("memTier") as string | null,
    memExpire: formData.get("memExpire") as string | null,
  }

  console.log("Raw form data:", rawData)

  const validationResult = updateUserSchema.safeParse(rawData)

  if (!validationResult.success) {
    console.error("Validation errors:", validationResult.error.flatten())
    return { error: "Invalid data", errors: validationResult.error.flatten() }
  }

  const { userId, role, isActive, memTier, memExpire } = validationResult.data

  // Get the target user to check their role
  const targetUser = await prisma.user.findUnique({
    where: { id: userId },
    select: { role: true }
  })

  if (!targetUser) {
    return { error: "User not found" }
  }

  // Prevent non-ADMIN users from modifying themselves
  if (userId === session.user.id && currentUserRole !== Role.ADMIN) {
    return { error: "Cannot modify your own account" }
  }

  // MODERATOR cannot edit ADMIN or other MODERATOR
  if (currentUserRole === Role.MODERATOR && (targetUser.role === Role.ADMIN || targetUser.role === Role.MODERATOR)) {
    return { error: "MODERATOR cannot edit ADMIN or other MODERATOR users" }
  }

  // Build update data object based on role permissions
  const updateData: any = {}

  if (isActive !== undefined) {
    updateData.isActive = isActive
  }

  if (memTier !== undefined) {
    updateData.memTier = memTier
  }

  if (memExpire !== undefined) {
    updateData.memExpire = memExpire ? new Date(memExpire) : null
  }

  // Only ADMIN can change role
  if (currentUserRole === Role.ADMIN && role !== undefined) {
    updateData.role = role
  }

  try {
    await prisma.user.update({
      where: { id: userId },
      data: updateData,
    })

    revalidatePath("/manage")

    return { success: "User updated successfully" }
  } catch (error) {
    console.error("Update user error:", error)
    return { error: "Failed to update user" }
  }
}
