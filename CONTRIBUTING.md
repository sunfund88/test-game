# แนวทางการมีส่วนร่วม (Contributing Guidelines)

ขอบคุณที่สนใจมีส่วนร่วมในการพัฒนา Next.js Template Repository! เรายินดีต้อนรับการมีส่วนร่วมจากทุกคน

---

## 🤝 วิธีการมีส่วนร่วม

### 1. รายงานปัญหา (Report Issues)

หากคุณพบปัญหาหรือมีข้อเสนอแนะ โปรดสร้าง Issue ใน GitHub:

1. ค้นหา Issues ที่มีอยู่ก่อนเพื่อหาว่ามีปัญหาเดียวกันหรือไม่
2. หากไม่มี ให้สร้าง Issue ใหม่และระบุ:
   - **Title:** ชื่อปัญหาที่ชัดเจน
   - **Description:** รายละเอียดปัญหา
   - **Steps to Reproduce:** ขั้นตอนการทำซ้ำปัญหา
   - **Expected Behavior:** พฤติกรรมที่คาดหวัง
   - **Actual Behavior:** พฤติกรรมที่เกิดขึ้นจริง
   - **Screenshots:** ภาพประกอบ (ถ้าจำเป็น)
   - **Environment:** ระบบปฏิบัติการ, เวอร์ชัน Node.js, เวอร์ชัน Browser

### 2. ส่ง Pull Request (Submit PR)

#### ขั้นตอนการส่ง Pull Request

1. **Fork** Repository นี้
2. **Clone** Fork ของคุณ:

   ```bash
   git clone https://github.com/your-username/nextjs-template-repository.git
   cd nextjs-template-repository
   ```

3. **สร้าง Branch ใหม่:**

   ```bash
   git checkout -b feature/your-feature-name
   # หรือ
   git checkout -b fix/your-bug-fix
   ```

4. **ทำการเปลี่ยนแปลง:**

   - เขียน Code ตามแนวทางที่กำหนด
   - เขียน Tests (ถ้าจำเป็น)
   - อัปเดต Documentation

5. **Commit การเปลี่ยนแปลง:**

   ```bash
   git add .
   git commit -m "feat: add new feature"
   ```

6. **Push ไปยัง Fork:**

   ```bash
   git push origin feature/your-feature-name
   ```

7. **สร้าง Pull Request:**
   - ไปที่ GitHub Repository ของคุณ
   - คลิก "Pull Request"
   - ใส่ Title และ Description ที่ชัดเจน
   - อ้างอิงถึง Issue ที่เกี่ยวข้อง (ถ้ามี)

---

## 📝 แนวทางการเขียน Commit Messages

ใช้ [Conventional Commits](https://www.conventionalcommits.org/) format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types ที่ใช้:

- `feat`: เพิ่ม Feature ใหม่
- `fix`: แก้ Bug
- `docs`: แก้ไข Documentation
- `style`: แก้ไข Style (ไม่กระทบ Code logic)
- `refactor`: Refactor Code
- `perf`: ปรับปรุง Performance
- `test`: เพิ่ม/แก้ไข Tests
- `chore`: งานอื่นๆ (อัปเดต dependencies, config, ฯลฯ)

### ตัวอย่าง:

```
feat(auth): add GitHub OAuth provider

- Add GitHub provider to auth.ts
- Update .env.example with GitHub credentials
- Update README with GitHub setup instructions

Closes #123
```

---

## 💻 แนวทางการเขียน Code

### TypeScript

- ใช้ TypeScript สำหรับทุกไฟล์
- หลีกเลี่ยง `any` type
- ใช้ Interface หรือ Type สำหรับ Props และ State
- เขียน Type definitions ใน `types/` folder

### React Components

- ใช้ Functional Components
- ใช้ Hooks แทน Class Components
- แยก Components ขนาดเล็กเพื่อ Reusability
- ใช้ `React.memo`, `useMemo`, `useCallback` อย่างเหมาะสม

### Code Style

- ใช้ ESLint และ Prettier
- ตั้งชื่อตัวแปรและฟังก์ชันให้ชัดเจน
- ใช้ meaningful names
- เขียน Comments สำหรับ Code ที่ซับซ้อน

### File Organization

- จัดระเบียบ Imports ตามกลุ่ม:
  1. React imports
  2. Third-party imports
  3. Internal imports
  4. Type imports
- ใช้ absolute imports (`@/`) สำหรับ internal imports

---

## 🧪 Testing

หากเพิ่ม Feature ใหม่ ควรเขียน Tests:

```typescript
// Example test
describe("Auth Component", () => {
  it("should render login form", () => {
    render(<LoginForm />);
    expect(screen.getByText("Login")).toBeInTheDocument();
  });
});
```

---

## 📚 Documentation

เมื่อเพิ่ม Feature ใหม่ ควรอัปเดต:

- README.md
- TEMPLATE_GUIDE.md
- Comments ใน Code
- Type definitions

---

## ✅ ก่อนส่ง Pull Request

ตรวจสอบรายการต่อไปนี้ก่อนส่ง PR:

- [ ] Code ผ่าน ESLint: `npm run lint`
- [ ] Tests ผ่านทั้งหมด: `npm test`
- [ ] Build สำเร็จ: `npm run build`
- [ ] อัปเดต Documentation
- [ ] เขียน Commit messages ตามแนวทาง
- [ ] ทำ Code Review ของตัวเอง

---

## 🎯 ประเภทการมีส่วนร่วมที่ต้องการ

เรายินดีรับการมีส่วนร่วมในรูปแบบ:

- 🐛 **Bug Fixes** - แก้ปัญหาที่พบ
- ✨ **New Features** - เพิ่ม Features ใหม่
- 📝 **Documentation** - ปรับปรุง Documentation
- 🎨 **UI/UX** - ปรับปรุง UI/UX
- ⚡ **Performance** - ปรับปรุง Performance
- 🧪 **Tests** - เพิ่ม Tests
- 🌍 **Translations** - แปลภาษา
- 📦 **Dependencies** - อัปเดต Dependencies

---

## 📋 Code Review Process

1. เมื่อส่ง PR ทีมงานจะทำ Code Review
2. อาจมีคำถามหรือข้อเสนอแนะ
3. คุณสามารถแก้ไขและ push เพิ่มเติมได้
4. เมื่อผ่าน Review แล้ว PR จะถูก merge

---

## 🙏 ขอบคุณ

ขอบคุณที่มีส่วนร่วมในการพัฒนา Next.js Template Repository! ทุกการมีส่วนร่วมมีค่าอย่างมาก

---

## 📧 ติดต่อ

หากมีคำถามหรือต้องการสอบถามเพิ่มเติม:

- สร้าง Issue ใน GitHub
- หรือติดต่อผ่านช่องทางอื่นๆ ที่กำหนด
