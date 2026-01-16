# คู่มือการ Deploy (Deployment Guide)

คู่มือนี้อธิบายวิธีการ Deploy Next.js Template Repository ไปยังแพลตฟอร์มต่างๆ

---

## 📋 ก่อนเริ่ม Deploy

### 1. ตรวจสอบ Environment Variables

ตรวจสอบว่ามี Environment Variables ทั้งหมดที่จำเป็น:

```env
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="..."
NEXTAUTH_URL="https://yourdomain.com"
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."
FACEBOOK_CLIENT_ID="..."
FACEBOOK_CLIENT_SECRET="..."
LINE_CLIENT_ID="..."
LINE_CLIENT_SECRET="..."
```

### 2. ตั้งค่า OAuth Callback URLs

อัปเดต Callback URLs ในแต่ละ OAuth Provider:

| Provider | Callback URL Format                                 |
| -------- | --------------------------------------------------- |
| Google   | `https://yourdomain.com/api/auth/callback/google`   |
| Facebook | `https://yourdomain.com/api/auth/callback/facebook` |
| LINE     | `https://yourdomain.com/api/auth/callback/line`     |

### 3. Build โปรเจค

```bash
npm run build
```

---

## 🚀 Deploy ไปยัง Vercel (แนะนำ)

Vercel เป็นแพลตฟอร์มที่สร้างโดยทีม Next.js ทำให้เหมาะสมที่สุดสำหรับ Next.js Projects

### วิธีที่ 1: ผ่าน Vercel Dashboard

1. ไปที่ [vercel.com](https://vercel.com)
2. คลิก **"Add New..."** → **"Project"**
3. Import Repository ของคุณจาก GitHub
4. Vercel จะตรวจจับ Next.js โปรเจคอัตโนมัติ
5. ตั้งค่า Environment Variables:
   - คลิก **"Environment Variables"**
   - เพิ่ม Environment Variables ทั้งหมด
   - คลิก **"Save"**
6. คลิก **"Deploy"**

### วิธีที่ 2: ผ่าน Vercel CLI

```bash
# ติดตั้ง Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy ไป Production
vercel --prod
```

### ตั้งค่า Database บน Vercel

#### ตัวเลือกที่ 1: Vercel Postgres

1. ไปที่ [vercel.com/storage](https://vercel.com/storage)
2. สร้าง Postgres Database ใหม่
3. คัดลอก `POSTGRES_URL` และใช้เป็น `DATABASE_URL`

#### ตัวเลือกที่ 2: Supabase

1. สร้าง Project ที่ [supabase.com](https://supabase.com)
2. ไปที่ Settings → Database
3. คัดลอก Connection String และใช้เป็น `DATABASE_URL`

### Run Migrations บน Vercel

```bash
# เชื่อมต่อกับ Vercel Project
vercel link

# Run migrations
vercel env pull .env.local
npx prisma migrate deploy
```

---

## 🐳 Deploy ไปยัง Docker

### สร้าง Dockerfile

สร้างไฟล์ `Dockerfile`:

```dockerfile
FROM node:20-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Build Next.js
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### สร้าง docker-compose.yml

สร้างไฟล์ `docker-compose.yml`:

```yaml
version: "3.8"

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://postgres:password@db:5432/mydb
      - NEXTAUTH_SECRET=your-secret
      - NEXTAUTH_URL=http://localhost:3000
    depends_on:
      - db

  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=mydb
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

### Build และ Run

```bash
# Build
docker-compose build

# Run
docker-compose up -d

# Run migrations
docker-compose exec app npx prisma migrate deploy
```

---

## ☁️ Deploy ไปยัง AWS

### ตัวเลือกที่ 1: AWS Amplify

1. ไปที่ [console.aws.amazon.com/amplify](https://console.aws.amazon.com/amplify)
2. คลิก **"New app"** → **"Host web app"**
3. เลือก GitHub และ connect repository
4. Amplify จะตรวจจับ Next.js โปรเจค
5. ตั้งค่า Environment Variables
6. คลิก **"Save and deploy"**

### ตัวเลือกที่ 2: AWS EC2

```bash
# Connect to EC2
ssh -i your-key.pem ec2-user@your-ec2-ip

# Install Node.js
curl -fsSL https://rpm.nodesource.com/setup_20.x | sudo bash -
sudo yum install -y nodejs

# Install PM2
sudo npm install -g pm2

# Clone repository
git clone https://github.com/your-username/your-project.git
cd your-project

# Install dependencies
npm install

# Setup environment
nano .env.local
# Add your environment variables

# Run migrations
npx prisma migrate deploy

# Start with PM2
pm2 start npm --name "app" -- start
pm2 save
pm2 startup
```

### Database บน AWS

ใช้ **Amazon RDS** สำหรับ PostgreSQL:

1. ไปที่ [console.aws.amazon.com/rds](https://console.aws.amazon.com/rds)
2. สร้าง PostgreSQL Database ใหม่
3. คัดลอก Connection String และใช้เป็น `DATABASE_URL`

---

## 🔵 Deploy ไปยัง Railway

1. ไปที่ [railway.app](https://railway.app)
2. คลิก **"New Project"** → **"Deploy from GitHub repo"**
3. เลือก Repository ของคุณ
4. Railway จะตรวจจับ Next.js โปรเจค
5. เพิ่ม PostgreSQL Database:
   - คลิก **"New Service"** → **"Database"** → **"Add PostgreSQL"**
6. ตั้งค่า Environment Variables
7. คลิก **"Deploy"**

---

## 🟢 Deploy ไปยัง Render

1. ไปที่ [render.com](https://render.com)
2. คลิก **"New +"** → **"Web Service"**
3. Connect GitHub Repository
4. ตั้งค่า:
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start`
5. เพิ่ม PostgreSQL Database:
   - คลิก **"New +"** → **"PostgreSQL"**
6. ตั้งค่า Environment Variables
7. คลิก **"Create Web Service"**

---

## 🔧 Deploy ไปยัง Netlify

### ตั้งค่า netlify.toml

สร้างไฟล์ `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"

[build.environment]
  NEXT_TELEMETRY_DISABLED = "1"
```

### Deploy ผ่าน Netlify Dashboard

1. ไปที่ [netlify.com](https://netlify.com)
2. คลิก **"Add new site"** → **"Import an existing project"**
3. Connect GitHub Repository
4. ตั้งค่า Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
5. ตั้งค่า Environment Variables
6. คลิก **"Deploy site"**

---

## 📊 Monitoring & Logging

### Vercel Analytics

เปิดใช้งานอัตโนมัติเมื่อ Deploy บน Vercel

### Sentry

```bash
npm install @sentry/nextjs
npx @sentry/wizard -i nextjs
```

### LogRocket

```bash
npm install logrocket
```

---

## 🔒 Security Best Practices

### 1. Environment Variables

- อย่า commit `.env.local` ไฟล์
- ใช้ `.env.example` สำหรับ Template
- ตั้งค่า Environment Variables บน Production

### 2. Database

- ใช้ SSL connection
- ตั้งค่า Firewall
- Backup ประจำ

### 3. API Keys

- หมุน API Keys ประจำ
- ใช้ Environment Variables สำหรับ Secrets
- ตรวจสอบ Permissions

### 4. HTTPS

- บังคับใช้ HTTPS
- ตั้งค่า HSTS headers
- ใช้ SSL certificate ที่ถูกต้อง

---

## 🧪 Pre-deployment Checklist

- [ ] Build สำเร็จ: `npm run build`
- [ ] Tests ผ่าน: `npm test`
- [ ] Environment Variables ครบถ้วน
- [ ] OAuth Callback URLs ตั้งค่าแล้ว
- [ ] Database migrations รันแล้ว
- [ ] CORS settings ถูกต้อง
- [ ] Rate limiting ตั้งค่าแล้ว
- [ ] Error handling พร้อม
- [ ] Monitoring ตั้งค่าแล้ว
- [ ] Backup strategy วางแผนแล้ว

---

## 📚 แหล่งข้อมูลเพิ่มเติม

- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Vercel Deployment Guide](https://vercel.com/docs)
- [Docker Deployment](https://docs.docker.com/)
- [AWS Deployment](https://aws.amazon.com/getting-started/)

---

**ขอให้ Deploy สำเร็จ! 🚀**
