import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import MockAdapter from "axios-mock-adapter";
import api from "./client.js";

/**
 * مثال على اختبارات API متقدمة
 * يمكنك استخدام هذا الملف كقالب لإنشاء اختبارات جديدة
 */

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};
globalThis.localStorage = localStorageMock;

describe("API Advanced Tests - اختبارات متقدمة", () => {
  let mock;

  beforeEach(() => {
    mock = new MockAdapter(api);
    localStorageMock.clear();
    localStorageMock.getItem.mockReturnValue(null);
  });

  afterEach(() => {
    mock.reset();
    vi.clearAllMocks();
  });

  describe("Authentication Endpoints - نقاط نهاية المصادقة", () => {
    it("يجب تسجيل الدخول بنجاح", async () => {
      const loginData = { email: "user@example.com", password: "password123" };
      const mockResponse = {
        token: "jwt-token",
        user: { id: 1, email: "user@example.com" },
      };

      mock.onPost("/auth/login").reply(200, mockResponse);

      const response = await api.post("/auth/login", loginData);

      expect(response.data.token).toBeDefined();
      expect(response.data.user.email).toBe("user@example.com");
    });

    it("يجب رفع تسجيل دخول خاطئ", async () => {
      const loginData = { email: "user@example.com", password: "wrong" };

      mock.onPost("/auth/login").reply(401, { message: "Invalid credentials" });

      try {
        await api.post("/auth/login", loginData);
      } catch (error) {
        expect(error.response.status).toBe(401);
        expect(error.response.data.message).toBe("Invalid credentials");
      }
    });

    it("يجب تسجيل حساب جديد بنجاح", async () => {
      const signupData = {
        email: "newuser@example.com",
        password: "password123",
        name: "New User",
      };
      const mockResponse = { id: 1, ...signupData };

      mock.onPost("/auth/signup").reply(201, mockResponse);

      const response = await api.post("/auth/signup", signupData);

      expect(response.status).toBe(201);
      expect(response.data.email).toBe(signupData.email);
    });
  });

  describe("User Endpoints - نقاط نهاية المستخدم", () => {
    it("يجب الحصول على ملف المستخدم الشخصي", async () => {
      localStorageMock.getItem.mockReturnValue("valid-token");

      const mockUser = { id: 1, name: "Ahmed", email: "ahmed@example.com" };
      mock.onGet("/user/profile").reply(200, mockUser);

      const response = await api.get("/user/profile");

      expect(response.data.name).toBe("Ahmed");
      expect(response.data.email).toBe("ahmed@example.com");
    });

    it("يجب تحديث بيانات المستخدم", async () => {
      localStorageMock.getItem.mockReturnValue("valid-token");

      const updateData = { name: "Ahmed Updated", phone: "1234567890" };
      const mockResponse = { id: 1, ...updateData, email: "ahmed@example.com" };

      mock.onPut("/user/profile").reply(200, mockResponse);

      const response = await api.put("/user/profile", updateData);

      expect(response.data.name).toBe("Ahmed Updated");
      expect(response.data.phone).toBe("1234567890");
    });

    it("يجب حذف حساب المستخدم", async () => {
      localStorageMock.getItem.mockReturnValue("valid-token");

      mock.onDelete("/user/profile").reply(200, { message: "Account deleted" });

      const response = await api.delete("/user/profile");

      expect(response.data.message).toBe("Account deleted");
    });
  });

  describe("Doctor Endpoints - نقاط نهاية الأطباء", () => {
    it("يجب الحصول على قائمة الأطباء", async () => {
      const mockDoctors = [
        { id: 1, name: "Dr. Ahmed", specialty: "Cardiology" },
        { id: 2, name: "Dr. Fatima", specialty: "Dermatology" },
      ];

      mock.onGet("/doctors").reply(200, mockDoctors);

      const response = await api.get("/doctors");

      expect(Array.isArray(response.data)).toBe(true);
      expect(response.data.length).toBe(2);
      expect(response.data[0].specialty).toBe("Cardiology");
    });

    it("يجب الحصول على تفاصيل طبيب معين", async () => {
      const mockDoctor = {
        id: 1,
        name: "Dr. Ahmed",
        specialty: "Cardiology",
        rating: 4.8,
        experience: 10,
      };

      mock.onGet("/doctors/1").reply(200, mockDoctor);

      const response = await api.get("/doctors/1");

      expect(response.data.name).toBe("Dr. Ahmed");
      expect(response.data.rating).toBe(4.8);
    });

    it("يجب البحث عن أطباء حسب التخصص", async () => {
      const mockDoctors = [
        { id: 1, name: "Dr. Ahmed", specialty: "Cardiology" },
      ];

      mock.onGet("/doctors?specialty=Cardiology").reply(200, mockDoctors);

      const response = await api.get("/doctors?specialty=Cardiology");

      expect(response.data.length).toBe(1);
      expect(response.data[0].specialty).toBe("Cardiology");
    });
  });

  describe("Appointment Endpoints - نقاط نهاية المواعيد", () => {
    it("يجب حجز موعد جديد", async () => {
      localStorageMock.getItem.mockReturnValue("valid-token");

      const appointmentData = {
        doctorId: 1,
        date: "2024-06-20",
        time: "10:00",
        reason: "Check-up",
      };
      const mockResponse = { id: 1, ...appointmentData, status: "confirmed" };

      mock.onPost("/appointments").reply(201, mockResponse);

      const response = await api.post("/appointments", appointmentData);

      expect(response.status).toBe(201);
      expect(response.data.status).toBe("confirmed");
    });

    it("يجب الحصول على قائمة مواعيدي", async () => {
      localStorageMock.getItem.mockReturnValue("valid-token");

      const mockAppointments = [
        {
          id: 1,
          doctorName: "Dr. Ahmed",
          date: "2024-06-20",
          status: "confirmed",
        },
      ];

      mock.onGet("/appointments").reply(200, mockAppointments);

      const response = await api.get("/appointments");

      expect(Array.isArray(response.data)).toBe(true);
      expect(response.data[0].status).toBe("confirmed");
    });

    it("يجب إلغاء موعد", async () => {
      localStorageMock.getItem.mockReturnValue("valid-token");

      mock
        .onDelete("/appointments/1")
        .reply(200, { message: "Appointment cancelled" });

      const response = await api.delete("/appointments/1");

      expect(response.data.message).toBe("Appointment cancelled");
    });
  });

  describe("Pagination Tests - اختبارات الترقيم", () => {
    it("يجب التعامل مع البيانات المرقمة بشكل صحيح", async () => {
      const mockResponse = {
        data: [{ id: 1 }, { id: 2 }],
        pagination: { page: 1, limit: 10, total: 100 },
      };

      mock.onGet("/doctors?page=1&limit=10").reply(200, mockResponse);

      const response = await api.get("/doctors?page=1&limit=10");

      expect(response.data.pagination.page).toBe(1);
      expect(response.data.pagination.total).toBe(100);
    });
  });

  describe("Rate Limiting Tests - اختبارات تحديد المعدل", () => {
    it("يجب التعامل مع 429 Too Many Requests", async () => {
      mock.onGet("/doctors").reply(429, { message: "Rate limit exceeded" });

      try {
        await api.get("/doctors");
      } catch (error) {
        expect(error.response.status).toBe(429);
      }
    });
  });

  describe("Validation Tests - اختبارات التحقق", () => {
    it("يجب رفع طلب ببيانات غير صحيحة", async () => {
      const invalidData = { email: "invalid-email" };

      mock.onPost("/auth/login").reply(400, {
        message: "Validation failed",
        errors: { email: "Invalid email format" },
      });

      try {
        await api.post("/auth/login", invalidData);
      } catch (error) {
        expect(error.response.status).toBe(400);
        expect(error.response.data.errors).toBeDefined();
      }
    });
  });
});
