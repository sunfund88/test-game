import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import Facebook from "next-auth/providers/facebook"
import Line from "next-auth/providers/line"
import Credentials from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { z } from "zod"
import type { Adapter } from "next-auth/adapters"

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma) as Adapter,
  session: {
    strategy: "jwt",
    maxAge: 15 * 24 * 60 * 60, // 15 days
  },
  pages: {
    signIn: "/login",
    error: "/auth/error",
  },
  cookies: {
    sessionToken: {
      name: `next-auth.session-token`,
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: process.env.NODE_ENV === "production",
      },
    },
  },
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
    Facebook({
      clientId: process.env.FACEBOOK_CLIENT_ID || "",
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET || "",
    }),
    Line({
      clientId: process.env.LINE_CLIENT_ID || "",
      clientSecret: process.env.LINE_CLIENT_SECRET || "",
    }),
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsedCredentials = z
          .object({
            email: z.string().email("Invalid email address"),
            password: z.string().min(1, "Password is required"),
          })
          .safeParse(credentials)

        if (!parsedCredentials.success) {
          return null
        }

        const { email, password } = parsedCredentials.data

        const user = await prisma.user.findUnique({
          where: { email },
        })

        if (!user || !user.password) {
          return null
        }

        const passwordsMatch = await bcrypt.compare(password, user.password)
        
        if (!passwordsMatch) {
          return null
        }

        // Return user with all required properties including image and membership
        // Use default values for new fields in case they're NULL for existing users
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: (user as any).image || null,
          password: user.password,
          createdAt: user.createdAt,
          emailVerified: (user as any).emailVerified || null,
          role: user.role,
          isActive: user.isActive,
          memTier: (user as any).memTier ?? "FREE",
          memExpire: (user as any).memExpire ?? null,
        }
      },
    }),
  ],
  callbacks: {
    async redirect({ url, baseUrl }) {
      const urlObj = new URL(url, baseUrl);
      const error = urlObj.searchParams.get("error");

      // ถ้ามี error ใน URL ไม่ว่าจะมาจากไหน ให้บังคับไปที่ /auth/error พร้อม error นั้น
      if (error) {
        const errorUrl = `${baseUrl}/auth/error?error=${error}`;
        return errorUrl;
      }

      // กรณีปกติ
      if (url.startsWith("/")) {
        return `${baseUrl}${url}`;
      }
      if (urlObj.origin === baseUrl) {
        return url;
      }
      return `${baseUrl}`;
    },
    async signIn({ user, account, profile }) {
      // Check if this social account is already linked to another user
      if (account) {
        const existingAccount = await prisma.account.findUnique({
          where: {
            provider_providerAccountId: {
              provider: account.provider,
              providerAccountId: account.providerAccountId,
            },
          },
        })

        // If account exists and belongs to a different user, return false to trigger error page
        if (existingAccount && existingAccount.userId !== user.id) {
          return false
        }
      }
      return true
    },
    async jwt({ token, user, account, profile }) {
      // When user signs in (first time or returning), add user data to token
      if (user) {
        token.id = user.id
        token.role = (user as any).role ?? "USER"
        token.isActive = (user as any).isActive ?? true
        token.memTier = (user as any).memTier ?? "FREE"
        token.memExpire = (user as any).memExpire ?? null
        // Store the image from OAuth provider
        token.picture = user.image || (profile as any)?.picture || (profile as any)?.image
      }

      // If user is signing in with OAuth, fetch latest data from database
      if (account && token.id) {
        const dbUser = await prisma.user.findUnique({
          where: { id: token.id as string },
          select: { image: true, role: true, isActive: true, memTier: true, memExpire: true }
        })
        if (dbUser) {
          token.role = dbUser.role
          token.isActive = dbUser.isActive
          token.memTier = dbUser.memTier
          token.memExpire = dbUser.memExpire
          // Use DB image if exists, otherwise use the OAuth image
          if (dbUser.image) {
            token.picture = dbUser.image
          }
        }
      }

      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as any
        session.user.isActive = token.isActive as boolean
        session.user.memTier = token.memTier as any
        session.user.memExpire = token.memExpire as Date | null
        // Set the user image from the token (OAuth image or DB image)
        session.user.image = (token.picture as string | undefined) || session.user.image
      }
      
      // Fetch latest user data from database to ensure we have the most up-to-date image
      if (token.id) {
        const dbUser = await prisma.user.findUnique({
          where: { id: token.id as string },
          select: { image: true, role: true, isActive: true, memTier: true, memExpire: true }
        })
        if (dbUser) {
          if (dbUser.image) {
            session.user.image = dbUser.image
          }
          session.user.role = dbUser.role
          session.user.isActive = dbUser.isActive
          session.user.memTier = dbUser.memTier
          session.user.memExpire = dbUser.memExpire
        }
      }
      
      return session
    },
  },
  events: {
    async signIn({ user, account, profile }) {
      // Log successful login
      if (account) {
        await prisma.auditLog.create({
          data: {
            userId: user.id,
            action: "LOGIN",
            ipAddress: "", // Will be populated by server action
            userAgent: "", // Will be populated by server action
          },
        })
      }
      
      // Save the image from OAuth provider to the Account model
      // Try to get image from user object first, then from profile object
      const imageUrl = (profile as any)?.picture || (profile as any)?.image || user.image
      
      if (account && imageUrl) {
        try {
          // Use upsert to handle case where Account might not exist yet
          await prisma.account.upsert({
            where: {
              provider_providerAccountId: {
                provider: account.provider,
                providerAccountId: account.providerAccountId,
              },
            },
            create: {
              userId: user.id,
              type: account.type,
              provider: account.provider,
              providerAccountId: account.providerAccountId,
              refresh_token: account.refresh_token,
              access_token: account.access_token,
              expires_at: account.expires_at,
              token_type: account.token_type,
              scope: account.scope,
              id_token: account.id_token,
              session_state: account.session_state as string | null,
              image: imageUrl,
            },
            update: {
              image: imageUrl,
            },
          })
        } catch (error) {
          console.error("Failed to update account image:", error)
        }
      }
    },
  },
})
