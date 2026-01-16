# คู่มือการใช้งานเป็น GitHub Template Repository

## ภาพรวม (Overview)

**Next.js Template Repository** เป็น **Next.js Web App Starter Template** ที่มาพร้อมระบบ Authentication และ User Management ครบวงจร สามารถใช้เป็น Template สำหรับพัฒนา Web Application อื่นๆ ได้

---

## 🎯 สิ่งที่ Template นี้มีให้ (Features Included)

### Authentication System

- ✅ NextAuth v5 (Auth.js)
- ✅ Social Login: Google, Facebook, Line
- ✅ Email/Password Login (Credentials Provider)
- ✅ Session Management (JWT Strategy)
- ✅ Email Verification Support

### User Management

- ✅ User Roles: ADMIN, MODERATOR, USER
- ✅ User Status: Active/Inactive
- ✅ Membership Tiers: FREE, BASIC, PREMIUM, VIP
- ✅ User Management Dashboard (Admin Panel)
- ✅ Edit User Profile (Name, Role, Status, Membership)

### Database & ORM

- ✅ Prisma ORM with PostgreSQL
- ✅ Database Migrations
- ✅ Audit Logs for Security

### Security Features

- ✅ Rate Limiting
- ✅ Security Headers (CSP, HSTS, X-Frame-Options)
- ✅ Password Hashing (bcrypt)
- ✅ Input Validation (Zod)
- ✅ Protected Routes

### UI/UX

- ✅ Tailwind CSS v4
- ✅ Dark/Light Theme Toggle
- ✅ Responsive Design
- ✅ TypeScript Support

---

## 📋 ขั้นตอนการใช้งาน Template (How to Use)

### 1. ตั้งค่าเป็น GitHub Template Repository

#### วิธีที่ 1: ผ่าน GitHub UI

1. ไปที่ Repository บน GitHub
2. คลิกที่ **Settings**
3. เลื่อนลงไปที่ส่วน **"Template repository"**
4. ติ๊ก **"Template repository"**
5. คลิก **Save changes**

#### วิธีที่ 2: ผ่าน GitHub CLI

```bash
gh repo edit --template=true
```

### 2. สร้างโปรเจคใหม่จาก Template

#### วิธีที่ 1: ผ่าน GitHub UI

1. ไปที่ Repository Template
2. คลิกปุ่ม **"Use this template"**
3. เลือก **"Create a new repository"**
4. ตั้งชื่อ Repository ใหม่
5. คลิก **"Create repository"**

#### วิธีที่ 2: ผ่าน GitHub CLI

```bash
gh repo create my-new-project --template your-username/nextjs-template-repository
```

### 3. ตั้งค่า Environment Variables

สร้างไฟล์ `.env.local` ในโปรเจคใหม่:

```env
# Database
DATABASE_URL="postgresql://user:password@host:5432/dbname?schema=public"

# NextAuth Secret
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# OAuth Providers
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

FACEBOOK_CLIENT_ID="your-facebook-client-id"
FACEBOOK_CLIENT_SECRET="your-facebook-client-secret"

LINE_CLIENT_ID="your-line-client-id"
LINE_CLIENT_SECRET="your-line-client-secret"
```

### 4. ติดตั้ง Dependencies

```bash
npm install
# หรือ
yarn install
# หรือ
pnpm install
```

### 5. ตั้งค่า Database

```bash
# Generate Prisma Client
npx prisma generate

# Run Migrations
npx prisma migrate dev

# หรือถ้าต้องการรีเซ็ต Database
npx prisma migrate reset
```

### 6. เริ่ม Development Server

```bash
npm run dev
```

เปิดเบราว์เซอร์ที่ `http://localhost:3000`

---

## 🔄 การปรับแต่ง Template สำหรับโปรเจคใหม่

### 1. เปลี่ยนชื่อโปรเจค

แก้ไข `package.json`:

```json
{
  "name": "your-new-project-name",
  "version": "1.0.0"
}
```

### 2. ปรับแต่ง Prisma Schema

แก้ไข `prisma/schema.prisma`:

- เพิ่ม/ลบ Model ตามความต้องการ
- ปรับแต่ง Enums (Role, MemTier)
- เพิ่ม Relationships ตามความต้องการ

ตัวอย่างการเพิ่ม Model ใหม่:

```prisma
model Product {
  id          String   @id @default(cuid())
  name        String
  description String?
  price       Decimal  @db.Decimal(10, 2)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  userId      String
  user        User     @relation(fields: [userId], references: [id])
}
```

### 3. ปรับแต่ง Authentication

#### เพิ่ม/ลบ OAuth Providers

แก้ไข `auth.ts`:

```typescript
// เพิ่ม Provider ใหม่
import GitHub from "next-auth/providers/github"

providers: [
  Google({...}),
  Facebook({...}),
  Line({...}),
  GitHub({  // เพิ่ม GitHub
    clientId: process.env.GITHUB_CLIENT_ID || "",
    clientSecret: process.env.GITHUB_CLIENT_SECRET || "",
  }),
]
```

#### ปรับแต่ง Session Strategy

```typescript
session: {
  strategy: "database", // เปลี่ยนจาก "jwt" เป็น "database"
  maxAge: 30 * 24 * 60 * 60, // 30 วัน
}
```

### 4. ปรับแต่ง UI Components

#### เปลี่ยน Theme Colors

แก้ไข `app/globals.css`:

```css
:root {
  --primary-color: your-color;
  --secondary-color: your-color;
}
```

#### ปรับแต่ง Header

แก้ไข `components/Header.tsx`:

- เปลี่ยน Logo
- เพิ่ม/ลบ Navigation Links
- ปรับแต่ง User Menu

### 5. ปรับแต่ง Security Headers

แก้ไข `next.config.ts`:

```typescript
async headers() {
  return [
    {
      source: "/:path*",
      headers: [
        {
          key: "Content-Security-Policy",
          value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; ...",
        },
      ],
    },
  ]
}
```

---

## 📁 โครงสร้างไฟล์สำคัญที่ควรรู้

```
nextjs-template-repository/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   ├── auth/                 # NextAuth API
│   │   └── accounts/             # Account Management API
│   ├── actions/                  # Server Actions
│   ├── auth/                     # Auth Pages
│   ├── login/                    # Login Page
│   ├── register/                 # Register Page
│   ├── manage/                   # Admin Dashboard
│   ├── settings/                 # User Settings
│   └── layout.tsx                # Root Layout
├── components/                   # React Components
│   ├── Header.tsx                # Navigation Header
│   ├── ThemeToggle.tsx           # Dark/Light Mode
│   └── SessionProvider.tsx       # Auth Session Provider
├── lib/                          # Utility Libraries
│   ├── prisma.ts                 # Prisma Client
│   ├── ratelimit.ts              # Rate Limiting
│   └── validations/              # Zod Schemas
├── prisma/                       # Prisma ORM
│   ├── schema.prisma             # Database Schema
│   └── migrations/               # Database Migrations
├── auth.ts                       # NextAuth Configuration
├── middleware.ts                 # Next.js Middleware
└── types/                        # TypeScript Type Definitions
```

---

## 🚀 แนวทางการพัฒนา Web App จาก Template

### สถานการณ์ที่ 1: E-commerce Website

1. **เพิ่ม Models:**

   - Product, Category, Order, OrderItem, Cart

2. **เพิ่ม Pages:**

   - `/products` - หน้ารายการสินค้า
   - `/products/[id]` - หน้ารายละเอียดสินค้า
   - `/cart` - หน้าตะกร้าสินค้า
   - `/checkout` - หน้าชำระเงิน

3. **เพิ่ม Features:**
   - Payment Gateway Integration
   - Shipping Management
   - Order Tracking

### สถานการณ์ที่ 2: Blog/CMS Website

1. **เพิ่ม Models:**

   - Post, Category, Tag, Comment

2. **เพิ่ม Pages:**

   - `/blog` - หน้ารายการบทความ
   - `/blog/[slug]` - หน้าอ่านบทความ
   - `/admin/posts` - หน้าจัดการบทความ

3. **เพิ่ม Features:**
   - Rich Text Editor
   - Image Upload
   - SEO Optimization

### สถานการณ์ที่ 3: SaaS Application

1. **เพิ่ม Models:**

   - Subscription, Plan, Invoice, Usage

2. **เพิ่ม Features:**
   - Subscription Management
   - Billing Integration (Stripe)
   - Usage Tracking
   - API Keys Management

---

## ⚠️ สิ่งที่ต้องระวังและตรวจสอบ

### 1. Security Considerations

- ✅ เปลี่ยน `NEXTAUTH_SECRET` เป็นค่าที่ปลอดภัย
- ✅ ตั้งค่า `DATABASE_URL` ให้ถูกต้อง
- ✅ ตรวจสอบ CORS settings ถ้ามี API ภายนอก
- ✅ ตรวจสอบ Rate Limiting สำหรับ Production

### 2. Production Deployment

- ✅ ตั้งค่า `NEXTAUTH_URL` เป็น Production Domain
- ✅ ตั้งค่า Environment Variables บน Hosting Platform
- ✅ Run Database Migrations บน Production Database
- ✅ ตั้งค่า SSL Certificate

### 3. Database Migrations

```bash
# Development
npx prisma migrate dev

# Production
npx prisma migrate deploy
```

### 4. การจัดการ Environment Variables

- อย่า commit `.env.local` ไฟล์
- ใช้ `.env.example` เพื่อบอก Environment Variables ที่ต้องการ
- ตั้งค่า Environment Variables บน Hosting Platform

---

## 📚 แหล่งข้อมูลเพิ่มเติม

- [Next.js Documentation](https://nextjs.org/docs)
- [NextAuth.js Documentation](https://authjs.dev/)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [GitHub Templates Documentation](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository)

---

## 🎓 Best Practices

### 1. Version Control

- ใช้ Semantic Versioning (1.0.0, 1.1.0, 2.0.0)
- ใช้ Git Tags สำหรับ Releases
- เขียน Commit Messages ที่ชัดเจน

### 2. Code Organization

- แยก Business Logic ออกจาก UI Components
- ใช้ Server Actions สำหรับ Form Submissions
- จัดระเบียบ Imports ตามกลุ่ม

### 3. Testing

- เขียน Unit Tests สำหรับ Utility Functions
- เขียน Integration Tests สำหรับ API Routes
- ใช้ E2E Tests สำหรับ Critical Flows

### 4. Documentation

- เขียน README.md สำหรับแต่ละโปรเจค
- Document API Endpoints
- เขียน Comments สำหรับ Code ที่ซับซ้อน

---

## 💡 Tips เพิ่มเติม

1. **Custom Hooks:** สร้าง Custom Hooks สำหรับ Logic ที่ใช้ซ้ำ
2. **Component Library:** พิจารณาใช้ Component Library เช่น shadcn/ui
3. **State Management:** พิจารณาใช้ Zustand หรือ Jotai ถ้าจำเป็น
4. **API Client:** ใช้ TanStack Query สำหรับ API Calls
5. **Error Handling:** ใช้ Error Boundaries สำหรับ React Errors
6. **Performance:** ใช้ React.memo, useMemo, useCallback อย่างเหมาะสม

---

## 📝 License

Template นี้สามารถใช้งานได้ฟรี สำหรับโปรเจคส่วนตัวและเชิงพาณิชย์

---

**สร้างด้วย ❤️ โดยใช้ Next.js, NextAuth, Prisma และ Tailwind CSS**
