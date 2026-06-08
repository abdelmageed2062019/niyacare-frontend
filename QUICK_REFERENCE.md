# 🚀 Quick Reference - مرجع سريع لأوامر الاختبار

## الأوامر الأساسية

```bash
# تشغيل جميع الاختبارات مرة واحدة
npm run test:run

# تشغيل الاختبارات في وضع المراقبة (يعيد التشغيل عند التعديل)
npm run test

# فتح واجهة Vitest UI التفاعلية
npm run test:ui
```

## أوامر متقدمة

```bash
# اختبار ملف معين فقط
npm run test:run src/api/client.test.js

# اختبارات بتقارير مفصلة
npm run test:run -- --reporter=verbose

# اختبارات مع coverage report
npm run test:run -- --coverage

# تشغيل اختبار واحد فقط حسب الاسم
npm run test:run -- --grep "Authorization header"

# إظهار وقت تنفيذ كل اختبار
npm run test:run -- --reporter=verbose --reporter=dot
```

## ملفات مهمة

| الملف                                     | الغرض                     |
| ----------------------------------------- | ------------------------- |
| `src/api/client.js`                       | ملف الـ API client الأصلي |
| `src/api/client.test.js`                  | الاختبارات الأساسية ✓     |
| `src/api/client.advanced.test.example.js` | أمثلة اختبارات متقدمة     |
| `vitest.config.js`                        | إعدادات Vitest            |
| `.env.test`                               | متغيرات بيئة الاختبار     |
| `API_TESTING.md`                          | دليل كامل                 |
| `TEST_SETUP_SUMMARY.md`                   | ملخص الإعداد              |

## أمثلة استخدام في الاختبارات

### Mock GET Request

```javascript
mock.onGet("/users").reply(200, { users: [] });
const response = await api.get("/users");
```

### Mock POST Request

```javascript
mock.onPost("/users").reply(201, { id: 1, name: "Ahmed" });
const response = await api.post("/users", { name: "Ahmed" });
```

### Mock Error

```javascript
mock.onGet("/error").reply(404, { message: "Not found" });
// سيرفع exception
```

### Set Token في localStorage Mock

```javascript
localStorageMock.getItem.mockReturnValue("token-123");
// سيتم إضافة Authorization header تلقائياً
```

## هيكل اختبار نموذجي

```javascript
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import MockAdapter from "axios-mock-adapter";
import api from "./client.js";

describe("اختبارات جديدة", () => {
  let mock;

  beforeEach(() => {
    mock = new MockAdapter(api);
  });

  afterEach(() => {
    mock.reset();
  });

  it("يجب أن يفعل شيء ما", async () => {
    // الإعداد
    mock.onGet("/endpoint").reply(200, { data: "test" });

    // التنفيذ
    const response = await api.get("/endpoint");

    // التحقق
    expect(response.data.data).toBe("test");
  });
});
```

## الحالات الشائعة

### اختبار Async Operations

```javascript
it("يجب أن ينتظر الاستجابة", async () => {
  mock.onGet("/data").reply(200, { result: true });
  const response = await api.get("/data");
  expect(response.data.result).toBe(true);
});
```

### اختبار Multiple Requests

```javascript
it("يجب أن يعالج عدة طلبات", async () => {
  mock.onGet("/users/1").reply(200, { id: 1 });
  mock.onGet("/users/2").reply(200, { id: 2 });

  const user1 = await api.get("/users/1");
  const user2 = await api.get("/users/2");

  expect(user1.data.id).toBe(1);
  expect(user2.data.id).toBe(2);
});
```

### اختبار Error Cases

```javascript
it("يجب أن يتعامل مع الأخطاء", async () => {
  mock.onGet("/error").reply(500, { message: "Error" });

  try {
    await api.get("/error");
  } catch (error) {
    expect(error.response.status).toBe(500);
  }
});
```

## Debugging Tips

### طباعة معلومات التصحيح

```javascript
it("اختبار مع debugging", async () => {
  console.log("قيمة token:", localStorageMock.getItem.mock.results);
  // أو
  console.log("آخر استدعاء:", localStorageMock.getItem.mock.lastCall);
});
```

### مشاهدة جميع الـ Calls

```javascript
it("التحقق من الاستدعاءات", async () => {
  // ... كود الاختبار ...

  console.log("عدد الاستدعاءات:", mock.history.get.length);
  console.log("آخر طلب:", mock.history.get[mock.history.get.length - 1]);
});
```

## المتطلبات

```json
{
  "devDependencies": {
    "vitest": "^4.1.8",
    "axios-mock-adapter": "^2.1.0",
    "@vitest/ui": "^4.1.8"
  }
}
```

## الحالة الحالية

✅ **10/10 اختبارات تمر بنجاح**

```
✓ API Client (10)
  ✓ Request Interceptor (2)
  ✓ API Methods (4)
  ✓ Error Handling (3)
  ✓ Base URL Configuration (1)
```

## الخطوات التالية

1. [ ] إضافة اختبارات لـ authentication endpoints
2. [ ] إضافة اختبارات لـ user endpoints
3. [ ] إضافة اختبارات لـ doctor endpoints
4. [ ] إضافة اختبارات لـ appointment endpoints
5. [ ] إضافة اختبارات للـ pagination
6. [ ] إضافة اختبارات للـ validation

---

**آخر تحديث**: 09-06-2026
**الحالة**: ✅ جاهز للإنتاج
