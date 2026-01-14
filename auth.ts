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
    maxAge: 30 * 24 * 60 * 60, // 30 days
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
        console.log("=== CREDENTIALS AUTHORIZE START ===")
        console.log("Raw credentials:", credentials)
        
        const parsedCredentials = z
          .object({
            email: z.string().email("Invalid email address"),
            password: z.string().min(1, "Password is required"),
          })
          .safeParse(credentials)

        if (!parsedCredentials.success) {
          console.log("Validation failed:", parsedCredentials.error)
          return null
        }

        const { email, password } = parsedCredentials.data
        console.log("Parsed email:", email)
        console.log("Parsed password length:", password.length)

        const user = await prisma.user.findUnique({
          where: { email },
        })

        console.log("Found user:", user ? { id: user.id, email: user.email, hasPassword: !!user.password } : "Not found")

        if (!user || !user.password) {
          console.log("User not found or has no password")
          return null
        }

        console.log("Comparing passwords...")
        const passwordsMatch = await bcrypt.compare(password, user.password)
        console.log("Password match result:", passwordsMatch)
        
        if (!passwordsMatch) {
          console.log("Passwords do not match")
          return null
        }
        
        console.log("=== CREDENTIALS AUTHORIZE SUCCESS ===")

        // Return user with all required properties including image
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: (user as any).image || null,
          password: user.password,
          level: user.level,
          exp: user.exp,
          planetId: user.planetId,
          createdAt: user.createdAt,
          emailVerified: (user as any).emailVerified || null,
        }
      },
    }),
  ],
  callbacks: {
    async redirect({ url, baseUrl }) {
      console.log("=== REDIRECT CALLBACK ===")
      console.log("url:", url)
      console.log("baseUrl:", baseUrl)

      const urlObj = new URL(url, baseUrl);
      const error = urlObj.searchParams.get("error");

      // ถ้ามี error ใน URL ไม่ว่าจะมาจากไหน ให้บังคับไปที่ /auth/error พร้อม error นั้น
      if (error) {
        const errorUrl = `${baseUrl}/auth/error?error=${error}`;
        console.log("Error URL, returning:", errorUrl)
        return errorUrl;
      }

      // กรณีปกติ
      if (url.startsWith("/")) {
        console.log("Relative URL, returning:", `${baseUrl}${url}`)
        return `${baseUrl}${url}`;
      }
      if (urlObj.origin === baseUrl) {
        console.log("Same origin URL, returning:", url)
        return url;
      }
      console.log("Default redirect, returning:", `${baseUrl}`)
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
          console.log("Error: Account already linked to another user:", {
            provider: account.provider,
            providerAccountId: account.providerAccountId,
            existingUserId: existingAccount.userId,
            currentUserId: user.id,
          })
          return false
        }
      }
      return true
    },
    async jwt({ token, user, account, profile }) {
      // When user signs in (first time or returning), add user data to token
      if (user) {
        token.id = user.id
        // Handle new users from OAuth providers who might not have these fields yet
        token.level = (user as any).level ?? 1
        token.exp = (user as any).exp ?? 0
        token.planetId = (user as any).planetId ?? null
        // Store the image from OAuth provider
        token.picture = user.image || (profile as any)?.picture || (profile as any)?.image
      }
      
      // If user is signing in with OAuth and doesn't have game fields in DB yet,
      // fetch them from database to ensure we have the latest values
      if (account && token.id) {
        const dbUser = await prisma.user.findUnique({
          where: { id: token.id as string },
          select: { level: true, exp: true, planetId: true, image: true }
        })
        if (dbUser) {
          token.level = dbUser.level
          token.exp = dbUser.exp
          token.planetId = dbUser.planetId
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
        session.user.level = (token.level as number) ?? 1
        session.user.exp = (token.exp as number) ?? 0
        session.user.planetId = token.planetId as string | null
        // Set the user image from the token (OAuth image or DB image)
        session.user.image = (token.picture as string | undefined) || session.user.image
      }
      
      // Fetch latest user data from database to ensure we have the most up-to-date image
      if (token.id) {
        const dbUser = await prisma.user.findUnique({
          where: { id: token.id as string },
          select: { image: true }
        })
        if (dbUser && dbUser.image) {
          session.user.image = dbUser.image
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
      
      console.log("signIn event - Account image save:", {
        accountProvider: account?.provider,
        accountProviderAccountId: account?.providerAccountId,
        userImage: user.image,
        profilePicture: (profile as any)?.picture,
        profileImage: (profile as any)?.image,
        finalImageUrl: imageUrl,
      })
      
      if (account && imageUrl) {
        try {
          console.log("Updating account image:", {
            provider: account.provider,
            providerAccountId: account.providerAccountId,
            image: imageUrl,
          })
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
          console.log("Account image updated successfully")
        } catch (error) {
          console.error("Failed to update account image:", error)
        }
      }
    },
  },
})
