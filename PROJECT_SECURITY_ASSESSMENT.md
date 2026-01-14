# Project Security Assessment (การประเมินความปลอดภัยโปรเจ็ค)

## โปรเจ็ค: dood-project

**วันที่ประเมิน:** 14 มกราคม 2026
**Framework:** Next.js 15 (App Router)
**Auth:** NextAuth.js v5
**Database:** PostgreSQL (Prisma ORM)

---

## ✅ Security Strengths (จุดแข็งด้านความปลอดภัย)

### 1. Password Management

- ✅ **Password Hashing**: ใช้ bcrypt ด้วย 12 rounds ([`app/actions/auth.ts:78`](app/actions/auth.ts:78))
- ✅ **Password Validation**: มีการ validate รหัสผ่านที่เข้มงวด ([`lib/validations/auth.ts:10-16`](lib/validations/auth.ts:10-16))
  - ขั้นต่ำ 8 ตัวอักษร
  - ตัวพิมพ์ใหญ่ (Uppercase)
  - ตัวพิมพ์เล็ก (Lowercase)
  - ตัวเลข (Numbers)
  - อักขระพิเศษ (Special characters)

### 2. Session Management

- ✅ **HTTP-only Cookies**: ตั้งค่า cookies เป็น httpOnly ([`auth.ts:26`](auth.ts:26))
- ✅ **SameSite Cookies**: ตั้งค่า SameSite เป็น "lax" ([`auth.ts:27`](auth.ts:27))
- ✅ **Secure Cookies**: ใช้ secure flag ใน production ([`auth.ts:29`](auth.ts:29))
- ✅ **JWT Strategy**: ใช้ JWT session strategy ([`auth.ts:15`](auth.ts:15))

### 3. Rate Limiting

- ✅ **Login Rate Limit**: จำกัด 5 ครั้งต่อ 10 วินาที ([`app/actions/auth.ts:117`](app/actions/auth.ts:117))
- ✅ **Register Rate Limit**: จำกัด 3 ครั้งต่อ 1 นาที ([`app/actions/auth.ts:60`](app/actions/auth.ts:60))
- ✅ **Cleanup Mechanism**: มีการลบ expired records ทุก 5 นาที ([`lib/ratelimit.ts:40-47`](lib/ratelimit.ts:40-47))

### 4. Input Validation

- ✅ **Zod Validation**: ใช้ Zod สำหรับ validate input ([`lib/validations/auth.ts`](lib/validations/auth.ts))
- ✅ **Username Validation**: 3-20 ตัวอักษร, อักษรภาษาอังกฤษ, ตัวเลข, และ underscore เท่านั้น ([`lib/validations/auth.ts:4-8`](lib/validations/auth.ts:4-8))
- ✅ **Email Validation**: ตรวจสอบ format ของ email ([`lib/validations/auth.ts:9`](lib/validations/auth.ts:9))

### 5. Security Headers

- ✅ **HSTS**: max-age 63072000, includeSubDomains, preload ([`next.config.ts:17-19`](next.config.ts:17-19))
- ✅ **X-Frame-Options**: SAMEORIGIN ([`next.config.ts:21-23`](next.config.ts:21-23))
- ✅ **X-Content-Type-Options**: nosniff ([`next.config.ts:25-27`](next.config.ts:25-27))
- ✅ **Referrer-Policy**: origin-when-cross-origin ([`next.config.ts:29-31`](next.config.ts:29-31))
- ✅ **Content Security Policy**: มีการตั้งค่า CSP ([`next.config.ts:33-35`](next.config.ts:33-35))

### 6. Audit Logging

- ✅ **Audit Log Model**: มี AuditLog model ใน Prisma schema ([`prisma/schema.prisma:71-83`](prisma/schema.prisma:71-83))
- ✅ **Login Logging**: บันทึก login ที่สำเร็จ ([`app/actions/auth.ts:148-151`](app/actions/auth.ts:148-151))
- ✅ **Failed Login Logging**: บันทึก login ที่ล้มเหลว ([`app/actions/auth.ts:138-141`](app/actions/auth.ts:138-141))
- ✅ **Register Logging**: บันทึกการลงทะเบียน ([`app/actions/auth.ts:93`](app/actions/auth.ts:93))
- ✅ **IP Address & User Agent**: บันทึก IP และ User-Agent ([`app/actions/auth.ts:29-30`](app/actions/auth.ts:29-30))

### 7. Route Protection

- ✅ **Middleware**: มี middleware สำหรับปกป้อง routes ([`middleware.ts`](middleware.ts))
- ✅ **Auth Check**: ตรวจสอบ session token ก่อนเข้าถึง routes ที่ต้องการ auth ([`middleware.ts:7-8`](middleware.ts:7-8))
- ✅ **Redirect Logic**: มีการ redirect ที่เหมาะสมสำหรับ authenticated/unauthenticated users ([`middleware.ts:24-34`](middleware.ts:24-34))

### 8. Database Security

- ✅ **Prisma ORM**: ใช้ Prisma ORM ที่มี built-in SQL injection protection
- ✅ **Cascade Delete**: ใช้ Cascade delete สำหรับ cleanup ([`prisma/schema.prisma:26`](prisma/schema.prisma:26))

### 9. OAuth Security

- ✅ **Account Linking Check**: ตรวจสอบว่า OAuth account ถูก linked ไปยัง user อื่นหรือไม่ ([`auth.ts:137-161`](auth.ts:137-161))
- ✅ **Multiple Providers**: รองรับ Google, Facebook, Line ([`auth.ts:34-45`](auth.ts:34-45))

---

## ⚠️ Security Issues & Recommendations (ปัญหาความปลอดภัยและข้อเสนอแนะ)

### 🔴 Critical Issues (ปัญหารุนแรง)

#### 1. Session Timeout (Updated)

**Issue:** Session timeout ตั้งไว้ 15 วัน ([`auth.ts:16`](auth.ts:16)) - ยังค่อนข้างยาว

**Risk:** ถ้า session ถูกขโมย ผู้โจมตีจะมี access นาน

**Recommendation:**

```typescript
// auth.ts
session: {
  strategy: "jwt",
  maxAge: 30 * 60, // 30 minutes (แทนที่ 15 days)
}
```

**Status:** ✅ อัปเดตเป็น 15 วันแล้ว (แนะนำให้ลดเหลือ 30 นาที)

---

#### 2. Console Logs Exposing Sensitive Data (Fixed)

**Issue:** มี console.log ที่แสดงข้อมูลที่อาจ sensitive

**Risk:** ใน production environment logs อาจถูกเข้าถึงได้

**Recommendation:**

```typescript
// ลบหรือปิด console.log ที่แสดง sensitive data
// ใช้ logging library ที่ปลอดภัยแทน (เช่น pino, winston)
```

**Status:** ✅ ลบ console.log ที่แสดง sensitive data ออกแล้ว (auth.ts, app/actions/auth.ts)

---

#### 3. In-Memory Rate Limiting Not Production-Ready

**Issue:** Rate limiting ใช้ in-memory Map ([`lib/ratelimit.ts:9`](lib/ratelimit.ts:9)) - ไม่เหมาะกับ production

**Risk:** ใน environment ที่มีหลาย server instances หรือ serverless, rate limiting จะไม่ทำงานอย่างถูกต้อง

**Recommendation:**

```typescript
// ใช้ Upstash Redis หรือ Redis สำหรับ production rate limiting
// ตามที่ระบุไว้ใน comment: https://upstash.com/docs/ratelimit/quickstart/nextjs
```

---

### 🟡 High Priority Issues (ปัญหาควรแก้ไขเร็วๆ นี้)

#### 4. No CAPTCHA for Failed Login Attempts

**Issue:** ไม่มี CAPTCHA หลังจากพยายาม login ล้มเหลวหลายครั้ง

**Risk:** สามารถถูก brute force attack ได้

**Recommendation:**

```typescript
// เพิ่ม reCAPTCHA หรือ hCaptcha หลังจากพยายาม login ล้มเหลว 3 ครั้ง
// ใช้ libraries เช่น next-recaptcha-v3
```

---

#### 5. No Account Lockout Mechanism

**Issue:** ไม่มี mechanism สำหรับ lock account หลังจากพยายาม login ล้มเหลวหลายครั้ง

**Risk:** สามารถ brute force password ได้ต่อเนื่อง

**Recommendation:**

```typescript
// เพิ่ม field ใน User model:
model User {
  // ... existing fields
  failedLoginAttempts Int @default(0)
  lockedUntil DateTime?
}

// ใน login logic:
if (user.failedLoginAttempts >= 5) {
  // Lock account for 15 minutes
}
```

---

#### 6. No Email Verification

**Issue:** ไม่มี flow สำหรับ verify email address

**Risk:** สามารถลงทะเบียนด้วย email ปลอมได้

**Recommendation:**

```typescript
// ใช้ NextAuth Email provider หรือสร้าง custom verification flow
// ส่ง email verification link หลังจากลงทะเบียน
```

---

#### 7. No Password Reset Flow

**Issue:** ไม่มี mechanism สำหรับ reset password

**Risk:** User ไม่สามารถกู้คืนบัญชีได้ถ้าลืมรหัสผ่าน

**Recommendation:**

```typescript
// สร้าง password reset flow
// ส่ง reset token ผ่าน email
// Token ควรมี expiration (เช่น 1 ชั่วโมง)
```

---

#### 8. No Password History

**Issue:** ไม่มีการตรวจสอบว่า user ใช้รหัสผ่านเดิมซ้ำหรือไม่

**Risk:** User อาจใช้รหัสผ่านเดิมซ้ำๆ

**Recommendation:**

```typescript
// เพิ่ม PasswordHistory model:
model PasswordHistory {
  id String @id @default(cuid())
  userId String
  hashedPassword String
  createdAt DateTime @default(now())
  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
}

// ตรวจสอบว่า password ไม่ซ้ำกับ 5 รหัสผ่านล่าสุด
```

---

#### 9. No Multi-Factor Authentication (MFA)

**Issue:** ไม่รองรับ 2FA/MFA

**Risk:** ถ้ารหัสผ่านถูกขโมย ผู้โจมตีจะสามารถ login ได้

**Recommendation:**

```typescript
// ใช้ libraries เช่น:
// - @simplewebauthn/browser (WebAuthn)
// - next-otp (TOTP)
// - หรือสร้าง custom 2FA flow
```

---

#### 10. No Session IP/User-Agent Validation

**Issue:** ไม่มีการตรวจสอบ IP address หรือ User-Agent ของ session

**Risk:** ถ้า session ถูกขโมย ไม่มี mechanism สำหรับตรวจสอบความผิดปกติ

**Recommendation:**

```typescript
// เก็บ IP และ User-Agent ใน JWT token
// ตรวจสอบใน middleware หรือ callback
```

---

### 🟢 Medium Priority Issues (ปัญหาควรวางแผนแก้ไข)

#### 11. Generic Error Messages Could Be More Specific

**Issue:** Error messages เป็น generic เกินไป ([`app/actions/auth.ts:142`](app/actions/auth.ts:142), [`app/actions/auth.ts:160`](app/actions/auth.ts:160))

**Risk:** User อาจไม่รู้ว่าปัญหาคืออะไร

**Recommendation:**

```typescript
// ให้ข้อมูลเพิ่มเติมแต่ไม่เปิดเผย sensitive data
// เช่น: "Invalid email or password" แทนที่จะเป็น generic error
```

---

#### 12. No CSRF Protection Explicitly Configured

**Issue:** ไม่มีการตั้งค่า CSRF protection อย่างชัดเจน

**Note:** NextAuth มี built-in CSRF protection แต่ควรตรวจสอบและทดสอบ

**Recommendation:**

```typescript
// ตรวจสอบว่า CSRF tokens ทำงานอย่างถูกต้อง
// ทดสอบด้วย tools เช่น OWASP ZAP
```

---

#### 13. CSP Allows 'unsafe-inline' and 'unsafe-eval'

**Issue:** CSP อนุญาต 'unsafe-inline' และ 'unsafe-eval' ([`next.config.ts:34`](next.config.ts:34))

**Risk:** ลดความปลอดภัยของ XSS protection

**Recommendation:**

```typescript
// พยายามลดการใช้ 'unsafe-inline' และ 'unsafe-eval'
// ใช้ nonce หรือ hash สำหรับ inline scripts
```

---

#### 14. No API Rate Limiting for Non-Auth Endpoints

**Issue:** มี rate limiting เฉพาะ login/register แต่ไม่มีสำหรับ API endpoints อื่นๆ

**Risk:** API endpoints อื่นๆ อาจถูก abuse

**Recommendation:**

```typescript
// เพิ่ม rate limiting สำหรับทุก API endpoint
// ใช้ middleware สำหรับ apply rate limiting แบบ global
```

---

#### 15. OAuth Tokens Stored in Database

**Issue:** OAuth tokens เก็บใน database ([`prisma/schema.prisma:17-22`](prisma/schema.prisma:17-22))

**Risk:** ถ้า database ถูก compromise, tokens จะถูกเปิดเผย

**Recommendation:**

```typescript
// เข้ารหัส tokens ก่อนเก็บใน database
// หรือเก็บเฉพาะ refresh tokens และ refresh access tokens ตามต้องการ
```

---

#### 16. No Image Upload Validation

**Issue:** Image upload ไม่มีการ validate file types, sizes หรือ content

**Risk:** อาจถูก upload malicious files

**Recommendation:**

```typescript
// Validate file types (เช่น: image/jpeg, image/png)
// Validate file sizes (เช่น: max 5MB)
// Scan images สำหรับ malware
// ใช้ libraries เช่น sharp สำหรับ image processing
```

---

### 🔵 Low Priority Issues (ปัญหาที่ควรพิจารณา)

#### 17. No Session Fixation Protection Explicitly Configured

**Note:** NextAuth มี built-in session fixation protection แต่ควรตรวจสอบ

**Recommendation:**

```typescript
// ทดสอบ session fixation attack
// ตรวจสอบว่า session ID ถูก regenerate หลังจาก login
```

---

#### 18. No Password Expiration

**Issue:** ไม่มีการบังคับให้เปลี่ยนรหัสผ่านเป็นระยะ

**Recommendation:**

```typescript
// เพิ่ม password expiration (เช่น: 90 วัน)
// แจ้ง user ก่อน password จะหมดอายุ
```

---

#### 19. No Security Monitoring/Alerting

**Issue:** มี audit logs แต่ไม่มี monitoring หรือ alerting

**Recommendation:**

```typescript
// ใช้ monitoring services (เช่น: Sentry, Datadog)
// ตั้งค่า alerts สำหรับ suspicious activities
```

---

#### 20. No Dependency Scanning in CI/CD

**Issue:** ไม่มี automated dependency scanning

**Recommendation:**

```typescript
// เพิ่ม npm audit หรือ Snyk ใน CI/CD pipeline
// ใช้ Dependabot สำหรับ automated dependency updates
```

---

## 📋 Action Plan (แผนปฏิบัติการ)

### Phase 1: Critical Fixes (ทำทันที)

1. ✅ ลด session timeout จาก 30 วันเป็น 15 วัน (แนะนำให้ลดเหลือ 30 นาที)
2. ✅ ลบ/ปิด console.log ที่แสดง sensitive data
3. ⏳ ย้าย rate limiting ไปใช้ Redis/Upstash

### Phase 2: High Priority (ทำภายใน 1-2 สัปดาห์)

1. เพิ่ม CAPTCHA สำหรับ failed login attempts
2. เพิ่ม account lockout mechanism
3. สร้าง email verification flow
4. สร้าง password reset flow
5. เพิ่ม password history checking
6. วางแผนและ implement MFA
7. เพิ่ม session IP/User-Agent validation

### Phase 3: Medium Priority (ทำภายใน 1 เดือน)

1. ปรับปรุง error messages
2. ตรวจสอบและทดสอบ CSRF protection
3. ปรับปรุง CSP (ลด 'unsafe-inline', 'unsafe-eval')
4. เพิ่ม API rate limiting สำหรับ endpoints อื่นๆ
5. เข้ารหัส OAuth tokens
6. เพิ่ม image upload validation

### Phase 4: Low Priority (ทำภายใน 2-3 เดือน)

1. ทดสอบ session fixation protection
2. เพิ่ม password expiration
3. ตั้งค่า security monitoring/alerting
4. เพิ่ม dependency scanning ใน CI/CD

---

## 📊 Security Score (คะแนนความปลอดภัย)

| Category            | Score     | Max    |
| ------------------- | --------- | ------ |
| Password Management | 8/10      | 10     |
| Session Management  | 6/10      | 10     |
| Rate Limiting       | 5/10      | 10     |
| Input Validation    | 9/10      | 10     |
| Security Headers    | 8/10      | 10     |
| Audit Logging       | 7/10      | 10     |
| Route Protection    | 8/10      | 10     |
| Database Security   | 7/10      | 10     |
| OAuth Security      | 7/10      | 10     |
| **Overall**         | **65/90** | **90** |

**Overall Security Rating:** ⭐⭐⭐ (3/5) - **Good but needs improvements**

---

## 🔗 Additional Resources (แหล่งข้อมูลเพิ่มเติม)

- [NextAuth.js Security Best Practices](https://next-auth.js.org/v3/getting-started/security)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Next.js Security](https://nextjs.org/docs/app/building-your-application/configuring/security)
- [Upstash Rate Limiting](https://upstash.com/docs/ratelimit/quickstart/nextjs)

---

_อัปเดตล่าสุด: 14 มกราคม 2026_
_เวอร์ชัน: 1.0_
