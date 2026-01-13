# 🚀 Fullstack Auth System Implementation Plan

## 📊 Current Project Status

### ✅ Already Completed

- **Next.js 16** with App Router configured
- **Prisma** with PostgreSQL (Supabase) connected
- **Next-Auth v4** basic setup with OAuth providers
- **Database Schema**: User, Account, Session, VerificationToken tables
- **Basic Middleware** for route protection
- **Basic Login Page** with social login buttons

### ⚠️ Needs Implementation

- Upgrade to **Next-Auth v5** (Auth.js)
- **Credentials Provider** for Email/Password login
- **User Registration** system
- **Security enhancements** (Rate Limiting, Zod validation, Audit logs)
- **OAuth credentials** configuration

---

## 🏗️ System Architecture

```mermaid
graph TB
    subgraph "Frontend Layer"
        A[Login Page] --> B[Register Page]
        A --> C[Protected Pages]
        B --> D[Auth Forms]
    end

    subgraph "API Layer"
        D --> E[Server Actions]
        E --> F[Next-Auth v5]
        F --> G[OAuth Providers]
        F --> H[Credentials Provider]
    end

    subgraph "Security Layer"
        E --> I[Zod Validation]
        E --> J[Rate Limiting]
        F --> K[Session Management]
    end

    subgraph "Data Layer"
        H --> L[Prisma ORM]
        G --> L
        K --> L
        L --> M[(Supabase PostgreSQL)]
        L --> N[Audit Logs]
    end

    style A fill:#e1f5ff
    style F fill:#ffe1e1
    style M fill:#e1ffe1
```

---

## 📋 Detailed Implementation Plan

### Phase 2: Authentication Core (Next-Auth v5 Upgrade)

#### 2.1 Upgrade Next-Auth to v5

```bash
npm install next-auth@beta @auth/prisma-adapter
npm uninstall next-auth
```

**Key Changes from v4 to v5:**

- New `auth.ts` configuration file instead of `[...nextauth]/route.ts`
- Updated provider syntax
- New session callback structure

#### 2.2 Create New Auth Configuration

**File:** `auth.ts` (project root)

```typescript
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Facebook from "next-auth/providers/facebook";
import Line from "next-auth/providers/line";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    Facebook({
      clientId: process.env.FACEBOOK_CLIENT_ID,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
    }),
    Line({
      clientId: process.env.LINE_CLIENT_ID,
      clientSecret: process.env.LINE_CLIENT_SECRET,
    }),
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({ email: z.string().email(), password: z.string().min(6) })
          .safeParse(credentials);

        if (!parsedCredentials.success) return null;

        const { email, password } = parsedCredentials.data;
        const user = await prisma.user.findUnique({ where: { email } });

        if (!user) return null;

        const passwordsMatch = await bcrypt.compare(password, user.password);
        if (!passwordsMatch) return null;

        return user;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.level = user.level;
        token.exp = user.exp;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.level = token.level as number;
        session.user.exp = token.exp as number;
      }
      return session;
    },
  },
});
```

#### 2.3 Update API Route Handler

**File:** `app/api/auth/[...nextauth]/route.ts`

```typescript
export { handlers as GET, handlers as POST } from "@/auth";
```

#### 2.4 Add Password Field to User Model

**File:** `prisma/schema.prisma`

```prisma
model User {
  id        String   @id @default(cuid())
  email     String?  @unique
  name      String?
  avatar    String?
  password  String?  // Add this field
  createdAt DateTime @default(now())
  level     Int      @default(1)
  exp       Int      @default(0)
  planetId  String?

  accounts  Account[]
  sessions  Session[]
  auditLogs AuditLog[]
}
```

---

### Phase 3: Backend Logic & Server Actions

#### 3.1 Install Dependencies

```bash
npm install bcryptjs zod
npm install -D @types/bcryptjs
```

#### 3.2 Create Registration Server Action

**File:** `app/actions/auth.ts`

```typescript
"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";

const registerSchema = z
  .object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export async function register(formData: FormData) {
  const validatedFields = registerSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!validatedFields.success) {
    return { error: "Invalid fields" };
  }

  const { email, password } = validatedFields.data;

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    return { error: "Email already exists" };
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      level: 1,
      exp: 0,
    },
  });

  return { success: "Account created successfully" };
}
```

#### 3.3 Create Login Server Action

**File:** `app/actions/auth.ts` (add to existing)

```typescript
import { signIn } from "@/auth";

export async function login(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  try {
    await signIn("credentials", { email, password, redirectTo: "/" });
  } catch (error) {
    return { error: "Invalid credentials" };
  }
}
```

---

### Phase 4: Frontend & UI Development

#### 4.1 Create Register Page

**File:** `app/register/page.tsx`

```typescript
"use client";

import { register } from "@/app/actions/auth";
import { useFormState } from "react-dom";

export default function RegisterPage() {
  const [state, formAction] = useFormState(register, null);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center gap-4">
      <h1 className="text-2xl font-bold">Create Account</h1>

      <form action={formAction} className="flex flex-col gap-4 w-full max-w-md">
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full px-3 py-2 border rounded"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={8}
            className="w-full px-3 py-2 border rounded"
          />
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className="block text-sm font-medium mb-1"
          >
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            required
            className="w-full px-3 py-2 border rounded"
          />
        </div>

        {state?.error && <p className="text-red-500">{state.error}</p>}
        {state?.success && <p className="text-green-500">{state.success}</p>}

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Register
        </button>
      </form>
    </div>
  );
}
```

#### 4.2 Enhance Login Page

**File:** `app/login/page.tsx` (update)

```typescript
"use client";

import { login } from "@/app/actions/auth";
import { signIn } from "next-auth/react";
import { useFormState } from "react-dom";

export default function LoginPage() {
  const [state, formAction] = useFormState(login, null);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center gap-6 p-4">
      <h1 className="text-2xl font-bold">Welcome to Web Game</h1>

      {/* Email/Password Login */}
      <form action={formAction} className="flex flex-col gap-4 w-full max-w-md">
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full px-3 py-2 border rounded"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            className="w-full px-3 py-2 border rounded"
          />
        </div>

        {state?.error && <p className="text-red-500">{state.error}</p>}

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Login with Email
        </button>
      </form>

      {/* Divider */}
      <div className="flex items-center gap-4 w-full max-w-md">
        <div className="flex-1 h-px bg-gray-300"></div>
        <span className="text-gray-500">OR</span>
        <div className="flex-1 h-px bg-gray-300"></div>
      </div>

      {/* Social Login */}
      <div className="flex flex-col gap-3 w-full max-w-md">
        <button
          onClick={() => signIn("google")}
          className="flex items-center justify-center gap-2 px-4 py-2 border rounded hover:bg-gray-50"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Login with Google
        </button>

        <button
          onClick={() => signIn("facebook")}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-[#1877F2] text-white rounded hover:bg-[#166FE5]"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
          Login with Facebook
        </button>

        <button
          onClick={() => signIn("line")}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-[#06C755] text-white rounded hover:bg-[#05b04d]"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 4C6.5 4 2 7.58 2 12c0 2.89 1.87 5.41 4.72 6.81-.2.77-.74 2.77-.85 3.2-.13.5.19.49.4.36.17-.1 2.63-1.8 3.7-2.53.66.1 1.35.15 2.03.15 5.5 0 10-3.58 10-8s-4.5-8-10-8z" />
          </svg>
          Login with LINE
        </button>
      </div>

      <p className="text-sm">
        Don't have an account?{" "}
        <a href="/register" className="text-blue-500 hover:underline">
          Register
        </a>
      </p>
    </div>
  );
}
```

---

### Phase 5: Security Reinforcement

#### 5.1 Create AuditLog Table

**File:** `prisma/schema.prisma` (add model)

```prisma
model AuditLog {
  id        String   @id @default(cuid())
  userId    String
  action    String   // LOGIN, REGISTER, LOGOUT, FAILED_LOGIN
  ipAddress String?
  userAgent String?
  timestamp DateTime @default(now())

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@index([timestamp])
}
```

#### 5.2 Add Rate Limiting

**Option 1: Using Upstash (Recommended for production)**

```bash
npm install @upstash/ratelimit @upstash/redis
```

**File:** `lib/ratelimit.ts`

```typescript
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(5, "10 s"), // 5 requests per 10 seconds
  analytics: true,
});
```

**Option 2: Using in-memory rate limiting (for development)**

```bash
npm install @vercel/kv
```

**File:** `lib/ratelimit.ts` (in-memory version)

```typescript
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

export async function rateLimit(
  identifier: string,
  limit: number = 5,
  window: number = 10000
) {
  const now = Date.now();
  const record = rateLimitMap.get(identifier);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(identifier, { count: 1, resetTime: now + window });
    return { success: true };
  }

  if (record.count >= limit) {
    return { success: false, resetTime: record.resetTime };
  }

  record.count++;
  return { success: true };
}
```

#### 5.3 Add Zod Validation Schemas

**File:** `lib/validations/auth.ts`

```typescript
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z
  .object({
    email: z.string().email("Invalid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[^A-Za-z0-9]/,
        "Password must contain at least one special character"
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
```

#### 5.4 Configure Security Headers

**File:** `next.config.ts`

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://*.supabase.co https://accounts.google.com https://www.facebook.com https://access.line.me;",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
```

#### 5.5 Configure Secure Session Cookies

**File:** `auth.ts` (update session config)

```typescript
export const { handlers, signIn, signOut, auth } = NextAuth({
  // ... existing config
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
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
});
```

---

### Phase 6: Provider Integration (OAuth)

#### 6.1 Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - Development: `http://localhost:3000/api/auth/callback/google`
   - Production: `https://yourdomain.com/api/auth/callback/google`

#### 6.2 Facebook OAuth Setup

1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create a new app
3. Add Facebook Login product
4. Configure OAuth redirect URIs:
   - Development: `http://localhost:3000/api/auth/callback/facebook`
   - Production: `https://yourdomain.com/api/auth/callback/facebook`

#### 6.3 LINE OAuth Setup

1. Go to [LINE Developers Console](https://developers.line.biz/)
2. Create a new provider and channel
3. Configure callback URL:
   - Development: `http://localhost:3000/api/auth/callback/line`
   - Production: `https://yourdomain.com/api/auth/callback/line`

#### 6.4 Update Environment Variables

**File:** `.env`

```env
# OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

FACEBOOK_CLIENT_ID=your_facebook_client_id
FACEBOOK_CLIENT_SECRET=your_facebook_client_secret

LINE_CLIENT_ID=your_line_client_id
LINE_CLIENT_SECRET=your_line_client_secret

# Rate Limiting (Upstash)
UPSTASH_REDIS_REST_URL=your_upstash_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_token
```

---

### Phase 7: Deployment & Final Polish

#### 7.1 Vercel Deployment Checklist

- [ ] Push code to GitHub repository
- [ ] Connect repository to Vercel
- [ ] Configure environment variables in Vercel
- [ ] Set up custom domain (optional)
- [ ] Enable Vercel Analytics (optional)

#### 7.2 Production Environment Variables

```env
NODE_ENV=production
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=your_secure_secret_key

DATABASE_URL=postgresql://user:password@host:6543/dbname?pgbouncer=true
DATABASE_DIRECT_URL=postgresql://user:password@host:5432/dbname

# OAuth (Production)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
FACEBOOK_CLIENT_ID=your_facebook_client_id
FACEBOOK_CLIENT_SECRET=your_facebook_client_secret
LINE_CLIENT_ID=your_line_client_id
LINE_CLIENT_SECRET=your_line_client_secret
```

#### 7.3 Security Audit Checklist

- [ ] Test SQL injection on login forms
- [ ] Test XSS attacks on input fields
- [ ] Verify CSRF protection is working
- [ ] Check for information disclosure in error messages
- [ ] Verify session cookies have httpOnly, secure, sameSite flags
- [ ] Test rate limiting effectiveness
- [ ] Verify audit logs are recording correctly
- [ ] Check for sensitive data in browser console
- [ ] Verify OAuth redirect URIs are properly configured
- [ ] Test password reset flow (if implemented)

---

## 📁 File Structure Overview

```
f:/ReactProjects/dood-project/
├── app/
│   ├── actions/
│   │   └── auth.ts              # Server actions for login/register
│   ├── api/auth/
│   │   └── [...nextauth]/
│   │       └── route.ts         # Auth API route handler
│   ├── login/
│   │   └── page.tsx             # Login page with email/password + social
│   ├── register/
│   │   └── page.tsx             # Registration page
│   └── layout.tsx
├── lib/
│   ├── prisma.ts                # Prisma client
│   ├── ratelimit.ts             # Rate limiting utility
│   └── validations/
│       └── auth.ts              # Zod validation schemas
├── prisma/
│   ├── schema.prisma            # Database schema
│   └── migrations/
├── auth.ts                      # Next-Auth v5 configuration
├── middleware.ts                # Route protection
├── next.config.ts               # Next.js config with security headers
├── types/
│   └── next-auth.d.ts           # TypeScript types
└── .env                         # Environment variables
```

---

## 🔐 Security Best Practices Implemented

| Feature          | Implementation                            |
| ---------------- | ----------------------------------------- |
| Password Hashing | bcryptjs with 12 salt rounds              |
| Input Validation | Zod schemas for all inputs                |
| Rate Limiting    | Upstash Redis / In-memory fallback        |
| Session Security | httpOnly, secure, sameSite: "lax" cookies |
| CSRF Protection  | Built-in Next-Auth protection             |
| Security Headers | CSP, HSTS, X-Frame-Options, etc.          |
| Audit Logging    | Track login attempts, IP, user agent      |
| SQL Injection    | Prisma ORM with parameterized queries     |
| XSS Protection   | React's built-in escaping + CSP           |

---

## 📝 Notes

1. **Next-Auth v5 vs v4**: The upgrade to v5 (Auth.js) provides better TypeScript support, improved security, and a more modular architecture.

2. **Rate Limiting**: For production, use Upstash Redis. For development, the in-memory solution works fine.

3. **OAuth Credentials**: These need to be obtained from each provider's developer console.

4. **Database Migration**: After updating the schema, run:

   ```bash
   npx prisma migrate dev --name add_password_and_audit_log
   ```

5. **Testing**: Always test authentication flows in both development and production environments.

---

## 🎯 Success Criteria

- [ ] Users can register with email/password
- [ ] Users can login with email/password
- [ ] Users can login with Google, Facebook, LINE
- [ ] Passwords are properly hashed
- [ ] Input validation prevents invalid data
- [ ] Rate limiting prevents brute force attacks
- [ ] Audit logs track authentication events
- [ ] Session cookies are secure
- [ ] Protected routes require authentication
- [ ] Security headers are properly configured
