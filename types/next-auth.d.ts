import NextAuth from "next-auth"
import { Role } from "@prisma/client"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      level: number
      exp: number
      planetId?: string | null
      name?: string | null
      email?: string | null
      image?: string | null
      role: Role
      isActive: boolean
    }
  }

  interface User {
    id: string
    email: string | null
    name: string | null
    image: string | null
    password?: string | null
    level: number
    exp: number
    planetId: string | null
    createdAt: Date
    emailVerified?: Date | null
    role: Role
    isActive: boolean
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string
    level: number
    exp: number
    planetId?: string | null
    picture?: string | null
    role: Role
    isActive: boolean
  }
}
