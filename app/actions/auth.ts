"use server"

import { prisma } from "@/lib/prisma"
import { signIn, signOut } from "@/auth"
import bcrypt from "bcryptjs"
import { registerSchema, loginSchema } from "@/lib/validations/auth"
import { rateLimit } from "@/lib/ratelimit"
import { headers } from "next/headers"
import { revalidatePath } from "next/cache"

// Helper function to get client IP
async function getClientIP() {
  const headersList = await headers()
  return headersList.get("x-forwarded-for") || headersList.get("x-real-ip") || "unknown"
}

// Helper function to get user agent
async function getUserAgent() {
  const headersList = await headers()
  return headersList.get("user-agent") || "unknown"
}

// Helper function to create audit log
async function createAuditLog(
  userId: string,
  action: "LOGIN" | "REGISTER" | "LOGOUT" | "FAILED_LOGIN"
) {
  const ipAddress = await getClientIP()
  const userAgent = await getUserAgent()

  await prisma.auditLog.create({
    data: {
      userId,
      action,
      ipAddress,
      userAgent,
    },
  })
}

// Register action
export async function register(prevState: any, formData: FormData) {
  const email = formData.get("email") as string
  const validatedFields = registerSchema.safeParse({
    email,
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  })

  if (!validatedFields.success) {
    return { error: "Invalid fields", errors: validatedFields.error.flatten().fieldErrors }
  }

  const { password } = validatedFields.data

  // Rate limiting
  const rateLimitResult = await rateLimit(`register:${email}`, 3, 60000) // 3 attempts per minute
  if (!rateLimitResult.success) {
    return { error: "Too many registration attempts. Please try again later." }
  }

  // Check if user already exists
  const existingUser = await prisma.user.findUnique({ where: { email } })
  if (existingUser) {
    return { error: "Email already exists" }
  }

  // Hash password with bcrypt (12 rounds)
  const hashedPassword = await bcrypt.hash(password, 12)

  // Create user
  try {
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        level: 1,
        exp: 0,
      },
    })

    // Create audit log
    await createAuditLog(user.id, "REGISTER")

    return { success: "Account created successfully" }
  } catch (error) {
    console.error("Registration error:", error)
    return { error: "Failed to create account" }
  }
}

// Login action
export async function login(prevState: any, formData: FormData) {
  const email = formData.get("email") as string
  const validatedFields = loginSchema.safeParse({
    email,
    password: formData.get("password"),
  })

  if (!validatedFields.success) {
    return { error: "Invalid fields", errors: validatedFields.error.flatten().fieldErrors }
  }

  const { password } = validatedFields.data

  // Rate limiting
  const rateLimitResult = await rateLimit(`login:${email}`, 5, 10000) // 5 attempts per 10 seconds
  if (!rateLimitResult.success) {
    return { error: "Too many login attempts. Please try again later." }
  }

  try {
    const result = await signIn("credentials", {
      email,
      password,
      redirectTo: "/",
      redirect: false,
    })

    if (result?.error) {
      // Log failed login attempt
      const user = await prisma.user.findUnique({ where: { email } })
      if (user) {
        await createAuditLog(user.id, "FAILED_LOGIN")
      }
      return { error: "Invalid credentials" }
    }

    // Log successful login
    const user = await prisma.user.findUnique({ where: { email } })
    if (user) {
      await createAuditLog(user.id, "LOGIN")
    }

    return { success: "Login successful" }
  } catch (error) {
    console.error("Login error:", error)
    return { error: "Invalid credentials" }
  }
}

// Logout action
export async function logout() {
  await signOut({ redirectTo: "/login" })
}

// Update user image action
export async function updateUserImage(
  prevState: { error?: string; success?: string } | null,
  formData: FormData
) {
  const image = formData.get("image") as string

  console.log("updateUserImage called with image:", image)

  if (!image) {
    return { error: "Image is required" }
  }

  // Get the current user ID from session
  const { auth } = await import("@/auth")
  const currentSession = await auth()

  if (!currentSession?.user?.id) {
    return { error: "Unauthorized" }
  }

  try {
    console.log("Updating user image:", {
      userId: currentSession.user.id,
      image: image,
    })
    await prisma.user.update({
      where: { id: currentSession.user.id },
      data: { image } as any,
    })
    
    // Revalidate the settings page to clear cache
    revalidatePath("/settings")
    
    console.log("User image updated successfully")
    return { success: "Profile image updated successfully" }
  } catch (error) {
    console.error("Update image error:", error)
    return { error: "Failed to update profile image" }
  }
}
