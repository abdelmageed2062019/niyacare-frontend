# API Testing Guide - دليل اختبار API

## نظرة عامة

تم إعداد مجموعة اختبارات شاملة لـ API client باستخدام Vitest و axios-mock-adapter.

## الملفات المُنشأة

### 1. `vitest.config.js`

ملف إعدادات Vitest الذي يحدد:

- بيئة الاختبار (node)
- تفعيل المتغيرات العامة (globals)
- إعدادات الـ setup

### 2. `src/api/client.test.js`

ملف الاختبار الرئيسي الذي يختبر:

#### مجموعات الاختبارات:

1. **Request Interceptor** - اختبار معالج الطلبات
   - ✓ إضافة Authorization header عند وجود token
   - ✓ عدم إضافة header عند عدم وجود token

2. **API Methods** - اختبار الطرق الأساسية للـ API
   - ✓ GET requests
   - ✓ POST requests
   - ✓ PUT requests
   - ✓ DELETE requests

3. **Error Handling** - اختبار معالجة الأخطاء
   - ✓ معالجة 404 errors
   - ✓ معالجة 500 errors
   - ✓ معالجة network errors

4. **Base URL Configuration** - اختبار إعدادات الـ base URL
   - ✓ التحقق من إعدادات API الأساسية

## طريقة التشغيل

### تشغيل جميع الاختبارات

```bash
npm run test:run
```

### تشغيل الاختبارات في وضع المراقبة (watch mode)

```bash
npm run test
```

### فتح واجهة Vitest UI

```bash
npm run test:ui
```

## الأدوات المستخدمة

- **Vitest**: إطار عمل الاختبار
- **axios-mock-adapter**: مكتبة لـ mocking axios requests
- **vi (from vitest)**: للـ mocking والتحكم بـ test environment

## هيكل الاختبار

كل اختبار يتبع النمط التالي:

```javascript
describe("مجموعة الاختبارات", () => {
  beforeEach(() => {
    // الإعداد قبل كل اختبار
  });

  it("وصف الاختبار", async () => {
    // تنفيذ الاختبار
    expect(result).toBe(expectedValue);
  });

  afterEach(() => {
    // التنظيف بعد كل اختبار
  });
});
```

## localStorage Mock

تم إعداد mock لـ localStorage لأن بيئة الاختبار (Node.js) لا تحتوي على localStorage الفعلي:

```javascript
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};
global.localStorage = localStorageMock;
```

## نصائح للكتابة الاختبارات

### 1. استخدام Mock Adapter

```javascript
mock.onGet("/endpoint").reply(200, { data: "test" });
```

### 2. اختبار الأخطاء

```javascript
try {
  await api.get("/error-endpoint");
} catch (error) {
  expect(error.response.status).toBe(404);
}
```

### 3. التحقق من الـ Headers

```javascript
localStorageMock.getItem.mockReturnValue("token-123");
// عند استدعاء API، سيتم إضافة Authorization header تلقائياً
```

## مثال على إضافة اختبار جديد

```javascript
it("يجب التعامل مع بيانات فارغة", async () => {
  mock.onGet("/users").reply(200, []);

  const response = await api.get("/users");

  expect(response.data).toEqual([]);
  expect(Array.isArray(response.data)).toBe(true);
});
```

## النتائج الحالية

```
✓ API Client (10/10 tests passed)
  ✓ Request Interceptor (2/2)
  ✓ API Methods (4/4)
  ✓ Error Handling (3/3)
  ✓ Base URL Configuration (1/1)
```

## الخطوات التالية

### يمكنك إضافة:

1. اختبارات للـ error handling المتقدمة
2. اختبارات لـ timeout handling
3. اختبارات للـ interceptor logic
4. اختبارات للـ request transformation
5. اختبارات للـ response transformation

## استكشاف الأخطاء

### إذا فشل اختبار معين:

1. تحقق من رسالة الخطأ
2. تأكد من أن mock adapter مُعاد تعيينه بشكل صحيح
3. تحقق من قيم localStorage المتوقعة

### للحصول على معلومات مفصلة:

```bash
npm run test:ui  # سيفتح واجهة تفاعلية
```

---

**ملاحظة**: جميع الاختبارات مكتوبة بالعربية لسهولة الفهم والصيانة.
