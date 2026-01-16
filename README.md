# Next.js Template Repository - Web App Starter Template

[![Next.js](https://img.shields.io/badge/Next.js-16.1.1-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38bdf8?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-7.2.0-2d3748?style=flat-square&logo=prisma)](https://www.prisma.io/)
[![NextAuth](https://img.shields.io/badge/NextAuth-5.0.0-1a1a1a?style=flat-square&logo=nextauth)](https://authjs.dev/)

> 🚀 **Production-ready Next.js starter template with authentication, user management, and modern UI components.**

---

## ✨ Features

### 🔐 Authentication System

- **NextAuth v5** (Auth.js) with multiple providers
- Social Login: Google, Facebook, LINE
- Email/Password Login (Credentials Provider)
- JWT Session Management
- Email Verification Support

### 👥 User Management

- Role-based Access Control: ADMIN, MODERATOR, USER
- User Status Management: Active/Inactive
- Membership Tiers: FREE, BASIC, PREMIUM, VIP
- Admin Dashboard for User Management
- Profile Editing

### 🗄️ Database & ORM

- **Prisma ORM** with PostgreSQL
- Database Migrations
- Audit Logs for Security

### 🔒 Security Features

- Rate Limiting
- Security Headers (CSP, HSTS, X-Frame-Options)
- Password Hashing (bcrypt)
- Input Validation (Zod)
- Protected Routes

### 🎨 UI/UX

- **Tailwind CSS v4**
- Dark/Light Theme Toggle
- Responsive Design
- TypeScript Support

---

## 🚀 Quick Start

### Use as GitHub Template

1. **Click "Use this template"** on this repository
2. **Create a new repository** with your desired name
3. **Clone** your new repository:
   ```bash
   git clone https://github.com/your-username/your-new-project.git
   cd your-new-project
   ```

### Local Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Set up environment variables:**

   ```bash
   cp .env.example .env.local
   ```

   Then edit `.env.local` and fill in your credentials.

3. **Set up the database:**

   ```bash
   npx prisma generate
   npx prisma migrate dev
   ```

4. **Run the development server:**

   ```bash
   npm run dev
   ```

5. **Open** [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📖 Documentation

For detailed instructions on using this template, see:

- 📚 [TEMPLATE_GUIDE.md](TEMPLATE_GUIDE.md) - Complete guide for using this as a template repository
- 🔐 [Authentication Setup](TEMPLATE_GUIDE.md#oauth-providers)
- 🗄️ [Database Schema](prisma/schema.prisma)
- ⚙️ [Configuration Guide](TEMPLATE_GUIDE.md#การปรับแต่ง-template-สำหรับโปรเจคใหม่)

---

## 📁 Project Structure

```
nextjs-template-repository/
├── app/                      # Next.js App Router
│   ├── api/                  # API Routes
│   ├── actions/              # Server Actions
│   ├── auth/                 # Auth Pages
│   ├── login/                # Login Page
│   ├── register/             # Register Page
│   ├── manage/               # Admin Dashboard
│   ├── settings/             # User Settings
│   └── layout.tsx            # Root Layout
├── components/               # React Components
│   ├── Header.tsx            # Navigation Header
│   ├── ThemeToggle.tsx       # Dark/Light Mode
│   └── SessionProvider.tsx   # Auth Session Provider
├── lib/                      # Utility Libraries
│   ├── prisma.ts             # Prisma Client
│   ├── ratelimit.ts          # Rate Limiting
│   └── validations/          # Zod Schemas
├── prisma/                   # Prisma ORM
│   ├── schema.prisma         # Database Schema
│   └── migrations/           # Database Migrations
├── auth.ts                   # NextAuth Configuration
├── middleware.ts             # Next.js Middleware
└── types/                    # TypeScript Type Definitions
```

---

## 🛠️ Available Scripts

| Script                   | Description              |
| ------------------------ | ------------------------ |
| `npm run dev`            | Start development server |
| `npm run build`          | Build for production     |
| `npm start`              | Start production server  |
| `npm run lint`           | Run ESLint               |
| `npx prisma generate`    | Generate Prisma Client   |
| `npx prisma migrate dev` | Run database migrations  |
| `npx prisma studio`      | Open Prisma Studio       |

---

## 🔧 Environment Variables

Required environment variables (see `.env.example`):

```env
DATABASE_URL="postgresql://user:password@host:5432/dbname"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
FACEBOOK_CLIENT_ID="your-facebook-client-id"
FACEBOOK_CLIENT_SECRET="your-facebook-client-secret"
LINE_CLIENT_ID="your-line-client-id"
LINE_CLIENT_SECRET="your-line-client-secret"
```

---

## 🎯 Use Cases

This template is perfect for building:

- 🛒 **E-commerce Websites** - Add Product, Order, Cart models
- 📝 **Blog/CMS** - Add Post, Category, Comment models
- 💼 **SaaS Applications** - Add Subscription, Billing features
- 📊 **Dashboard Apps** - Extend with analytics and reporting
- 🎮 **Gaming Platforms** - Add game-specific features
- 📱 **Mobile Apps** - Use as backend with API routes

See [TEMPLATE_GUIDE.md](TEMPLATE_GUIDE.md#แนวทางการพัฒนา-web-app-จาก-template) for detailed examples.

---

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [NextAuth.js Documentation](https://authjs.dev/)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Authentication powered by [NextAuth.js](https://authjs.dev/)
- Database managed with [Prisma](https://www.prisma.io/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

---

**Made with ❤️ using Next.js, NextAuth, Prisma, and Tailwind CSS**
