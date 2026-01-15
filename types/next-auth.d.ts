import NextAuth from "next-auth"
import { Role, MemTier } from "@prisma/client"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      name?: string | null
      email?: string | null
      image?: string | null
      role: Role
      isActive: boolean
      memTier: MemTier
      memExpire?: Date | null
    }
  }

  interface User {
    id: string
    email: string | null
    name: string | null
    image: string | null
    password?: string | null
    createdAt: Date
    emailVerified?: Date | null
    role: Role
    isActive: boolean
    memTier: MemTier
    memExpire?: Date | null
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string
    picture?: string | null
    role: Role
    isActive: boolean
    memTier: MemTier
    memExpire?: Date | null
  }
}
