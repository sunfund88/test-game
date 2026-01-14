"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"

export async function updateName(prevState: any, formData: FormData) {
  const name = formData.get("name") as string

  if (!name || name.trim().length === 0) {
    return { error: "Name is required" }
  }

  const session = await auth()

  if (!session?.user?.id) {
    return { error: "Unauthorized" }
  }

  try {
    await prisma.user.update({
      where: { id: session.user.id },
      data: { name: name.trim() },
    })

    // Revalidate settings page to clear cache
    revalidatePath("/settings")

    redirect("/settings")
  } catch (error) {
    console.error("Update name error:", error)
    return { error: "Failed to update name" }
  }
}
