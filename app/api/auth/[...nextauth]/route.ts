import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import FacebookProvider from "next-auth/providers/facebook";
import LineProvider from "next-auth/providers/line";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@/lib/prisma";

const handler = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    FacebookProvider({
      clientId: process.env.FACEBOOK_CLIENT_ID!,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET!,
    }),
    LineProvider({
      clientId: process.env.LINE_CLIENT_ID!,
      clientSecret: process.env.LINE_CLIENT_SECRET!,
    }),
  ],

  events: {
    async createUser({ user }) {
      // Logic สำหรับผู้ใช้ใหม่ (รันครั้งเดียว)
      await prisma.user.update({
        where: { id: user.id },
        data: {
          level: 1,
          exp: 0,
          // planetId: "earth", // future
        },
      });
    },
  },

  callbacks: {
    async session({ session, user }) {
      session.user.id = user.id;
      session.user.level = user.level;
      session.user.exp = user.exp;
      return session;
    },
  },
});

export { handler as GET, handler as POST };
