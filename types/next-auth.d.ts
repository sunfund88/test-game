import NextAuth from "next-auth"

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
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string
    level: number
    exp: number
    planetId?: string | null
    picture?: string | null
  }
}
