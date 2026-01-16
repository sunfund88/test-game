# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Added

- Template repository documentation
- Environment variables template (.env.example)
- Contributing guidelines
- MIT License
- Project renamed to "nextjs-template-repository"

---

## [0.1.0] - 2025-01-16

### Added

- Next.js 16.1.1 with App Router
- NextAuth v5 (Auth.js) authentication system
- Social Login providers: Google, Facebook, LINE
- Email/Password authentication with bcrypt
- Prisma ORM with PostgreSQL
- Database schema with User, Account, and AuditLog models
- Role-based access control (ADMIN, MODERATOR, USER)
- Membership tiers (FREE, BASIC, PREMIUM, VIP)
- User management dashboard (Admin Panel)
- User profile editing
- Dark/Light theme toggle
- Tailwind CSS v4 styling
- Rate limiting middleware
- Security headers (CSP, HSTS, X-Frame-Options)
- Input validation with Zod
- TypeScript support
- Responsive design
- Audit logging for security

### Security

- Password hashing with bcrypt
- JWT session management
- Rate limiting for API routes
- Content Security Policy headers
- Strict Transport Security
- X-Frame-Options protection
- X-Content-Type-Options protection
