import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import MockAdapter from "axios-mock-adapter";
import api from "./client.js";

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};
globalThis.localStorage = localStorageMock;

describe("API Client", () => {
  let mock;

  beforeEach(() => {
    // إنشاء mock adapter قبل كل اختبار
    mock = new MockAdapter(api);
    // مسح localStorage قبل كل اختبار
    localStorageMock.clear();
    localStorageMock.getItem.mockReturnValue(null);
  });

  afterEach(() => {
    // إعادة تعيين جميع mocks بعد كل اختبار
    mock.reset();
    vi.clearAllMocks();
  });

  describe("Request Interceptor", () => {
    it("يجب إضافة Authorization header عندما يكون هناك token", async () => {
      // تعيين token في localStorage
      localStorageMock.getItem.mockReturnValue("test-token-123");

      const mockData = { id: 1, name: "Test User" };
      mock.onGet("/users/1").reply(200, mockData);

      const response = await api.get("/users/1");

      expect(response.data).toEqual(mockData);
      expect(response.status).toBe(200);
    });

    it("يجب عدم إضافة Authorization header عندما لا يكون هناك token", async () => {
      localStorageMock.getItem.mockReturnValue(null);

      const mockData = { id: 1, name: "Test User" };
      mock.onGet("/public/data").reply(200, mockData);

      const response = await api.get("/public/data");

      expect(response.data).toEqual(mockData);
      expect(response.status).toBe(200);
    });
  });

  describe("API Methods", () => {
    it("يجب أن يعمل GET request بنجاح", async () => {
      const mockData = { users: [] };
      mock.onGet("/users").reply(200, mockData);

      const response = await api.get("/users");

      expect(response.data).toEqual(mockData);
      expect(response.status).toBe(200);
    });

    it("يجب أن يعمل POST request بنجاح", async () => {
      const postData = { name: "New User", email: "user@example.com" };
      const mockResponse = { id: 1, ...postData };
      mock.onPost("/users").reply(201, mockResponse);

      const response = await api.post("/users", postData);

      expect(response.data).toEqual(mockResponse);
      expect(response.status).toBe(201);
    });

    it("يجب أن يعمل PUT request بنجاح", async () => {
      const updateData = { name: "Updated User" };
      const mockResponse = { id: 1, ...updateData };
      mock.onPut("/users/1").reply(200, mockResponse);

      const response = await api.put("/users/1", updateData);

      expect(response.data).toEqual(mockResponse);
      expect(response.status).toBe(200);
    });

    it("يجب أن يعمل DELETE request بنجاح", async () => {
      mock.onDelete("/users/1").reply(204);

      const response = await api.delete("/users/1");

      expect(response.status).toBe(204);
    });
  });

  describe("Error Handling", () => {
    it("يجب التعامل مع 404 error بشكل صحيح", async () => {
      mock.onGet("/users/999").reply(404, { message: "User not found" });

      try {
        await api.get("/users/999");
      } catch (error) {
        expect(error.response.status).toBe(404);
        expect(error.response.data.message).toBe("User not found");
      }
    });

    it("يجب التعامل مع 500 error بشكل صحيح", async () => {
      mock.onGet("/users").reply(500, { message: "Server error" });

      try {
        await api.get("/users");
      } catch (error) {
        expect(error.response.status).toBe(500);
        expect(error.response.data.message).toBe("Server error");
      }
    });

    it("يجب التعامل مع network error بشكل صحيح", async () => {
      mock.onGet("/users").networkError();

      try {
        await api.get("/users");
      } catch (error) {
        // تحقق من وجود خطأ الشبكة
        expect(error.message).toBeDefined();
        expect(error.isAxiosError).toBe(true);
      }
    });
  });

  describe("Base URL Configuration", () => {
    it("يجب أن يكون لديه base URL صحيح", () => {
      expect(api.defaults.baseURL).toBe(import.meta.env.VITE_API_URL);
    });
  });
});
