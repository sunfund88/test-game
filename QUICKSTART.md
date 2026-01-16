# Quick Start Guide

🚀 เริ่มต้นใช้งาน Next.js Template Repository ใน 5 นาที

---

## 1. สร้างโปรเจคใหม่จาก Template

### ผ่าน GitHub UI

1. ไปที่ https://github.com/your-username/nextjs-template-repository
2. คลิก **"Use this template"** → **"Create a new repository"**
3. ตั้งชื่อ Repository ใหม่
4. คลิก **"Create repository"**

### ผ่าน GitHub CLI

```bash
gh repo create my-new-project --template your-username/nextjs-template-repository
```

---

## 2. Clone และติดตั้ง

```bash
# Clone โปรเจค
git clone https://github.com/your-username/my-new-project.git
cd my-new-project

# ติดตั้ง dependencies
npm install
```

---

## 3. ตั้งค่า Environment Variables

```bash
# คัดลอกไฟล์ตัวอย่าง
cp .env.example .env.local
```

แก้ไข `.env.local` และกรอกค่าต่อไปนี้:

```env
# Database (จำเป็น)
DATABASE_URL="postgresql://user:password@localhost:5432/mydb"

# NextAuth (จำเป็น)
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
NEXTAUTH_URL="http://localhost:3000"

# OAuth (จำเป็น)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
FACEBOOK_CLIENT_ID="your-facebook-client-id"
FACEBOOK_CLIENT_SECRET="your-facebook-client-secret"
LINE_CLIENT_ID="your-line-client-id"
LINE_CLIENT_SECRET="your-line-client-secret"
```

### วิธีสร้าง NEXTAUTH_SECRET

```bash
openssl rand -base64 32
```

### วิธีรับ OAuth Credentials

| Provider | Link                              |
| -------- | --------------------------------- |
| Google   | https://console.cloud.google.com/ |
| Facebook | https://developers.facebook.com/  |
| LINE     | https://developers.line.biz/      |

---

## 4. ตั้งค่า Database

```bash
# Generate Prisma Client
npx prisma generate

# Run Migrations
npx prisma migrate dev
```

---

## 5. เริ่ม Development Server

```bash
npm run dev
```

เปิดเบราว์เซอร์ที่: **http://localhost:3000**

---

## 6. ทดสอบระบบ

### สร้าง Admin User แรก

```bash
# เปิด Prisma Studio
npx prisma studio
```

แล้วแก้ไข User แรกให้มี `role: ADMIN`

### ทดสอบ Login

1. ไปที่ `http://localhost:3000/login`
2. ลอง Login ด้วย Social Login หรือ Email/Password
3. ตรวจสอบ Dashboard ที่ `http://localhost:3000/manage`

---

## 📁 โครงสร้างไฟล์สำคัญ

```
├── auth.ts                 # ตั้งค่า NextAuth
├── middleware.ts           # Middleware สำหรับ Protected Routes
├── prisma/schema.prisma    # Database Schema
├── app/
│   ├── api/               # API Routes
│   ├── actions/           # Server Actions
│   ├── login/             # Login Page
│   ├── register/          # Register Page
│   ├── manage/            # Admin Dashboard
│   └── settings/          # User Settings
└── components/            # React Components
```

---

## 🔧 คำสั่งที่ใช้บ่อย

| คำสั่ง                   | คำอธิบาย                   |
| ------------------------ | -------------------------- |
| `npm run dev`            | เริ่ม Development Server   |
| `npm run build`          | Build สำหรับ Production    |
| `npm start`              | เริ่ม Production Server    |
| `npx prisma generate`    | Generate Prisma Client     |
| `npx prisma migrate dev` | Run Database Migrations    |
| `npx prisma studio`      | เปิด Prisma Studio GUI     |
| `npx prisma db push`     | Push Schema ไปยัง Database |

---

## 🎨 ปรับแต่ง UI

### เปลี่ยน Theme Colors

แก้ไข `app/globals.css`:

```css
:root {
  --primary-color: #your-color;
}
```

### เปลี่ยน Logo

แก้ไข `components/Header.tsx`

### เพิ่ม Page ใหม่

สร้างไฟล์ใน `app/your-page/page.tsx`

---

## 📚 เอกสารเพิ่มเติม

- 📖 [TEMPLATE_GUIDE.md](TEMPLATE_GUIDE.md) - คู่มือฉบับสมบูรณ์
- 🔐 [Authentication Setup](TEMPLATE_GUIDE.md#oauth-providers)
- 🗄️ [Database Schema](prisma/schema.prisma)
- 🤝 [Contributing](CONTRIBUTING.md)

---

## ❓ ปัญหาที่พบบ่อย

### Database Connection Error

ตรวจสอบ `DATABASE_URL` ใน `.env.local`

### OAuth Login ไม่ทำงาน

ตรวจสอบ OAuth Credentials และ Callback URLs

### Build Error

ลบ `.next` folder แล้ว build ใหม่:

```bash
rm -rf .next
npm run build
```

---

## 🆘 ขอความช่วยเหลือ

- สร้าง Issue บน GitHub
- อ่าน [Next.js Documentation](https://nextjs.org/docs)
- อ่าน [NextAuth Documentation](https://authjs.dev/)

---

**ขอให้สนุกกับการพัฒนา! 🎉**
