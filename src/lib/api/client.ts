import type {
  CourseEnrollment,
  CourseEnrollmentPayload,
  Customer,
  CustomerPayload,
  CustomerSyncStatus,
  Integration,
  IntegrationLog,
  PlatformCourse,
} from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";

export function getApiBaseUrl() {
  return API_URL;
}

export function getErrorMessage(error: unknown) {
  if (error instanceof ApiError) return `${error.message} (${error.path})`;
  if (error instanceof Error) return error.message;
  return "Unknown error";
}

type RequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
};

export class ApiError extends Error {
  status: number;
  path: string;

  constructor(message: string, status: number, path: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.path = path;
  }
}

function normalizeList<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === "object") {
    const record = payload as Record<string, unknown>;
    if (Array.isArray(record.data)) return record.data as T[];
    if (Array.isArray(record.items)) return record.items as T[];
    if (Array.isArray(record.results)) return record.results as T[];
  }
  return [];
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    const fallback = `Request failed with status ${response.status}`;
    let message = fallback;
    try {
      const errorBody = (await response.json()) as { message?: string };
      message = errorBody.message ?? fallback;
    } catch {
      message = fallback;
    }
    throw new ApiError(message, response.status, path);
  }

  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export const api = {
  async listCustomers() {
    return normalizeList<Customer>(await request<unknown>("/customers"));
  },
  async listIdentities() {
    return normalizeList<Customer>(await request<unknown>("/identities"));
  },
  async getCustomer(id: string) {
    return request<Customer>(`/customers/${id}`);
  },
  async createCustomer(payload: CustomerPayload) {
    return request<Customer>("/customers", { method: "POST", body: payload });
  },
  async updateCustomer(id: string, payload: CustomerPayload) {
    return request<Customer>(`/customers/${id}`, { method: "PATCH", body: payload });
  },
  async deleteCustomer(id: string) {
    return request<void>(`/customers/${id}`, { method: "DELETE" });
  },
  async listIntegrations() {
    return normalizeList<Integration>(await request<unknown>("/integrations"));
  },
  async listPlatforms() {
    return normalizeList<Integration>(await request<unknown>("/platforms"));
  },
  async listIntegrationLogs() {
    return normalizeList<IntegrationLog>(await request<unknown>("/integration-logs"));
  },
  async listPlatformCourses(platformId?: string) {
    const query = platformId ? `?platformId=${encodeURIComponent(platformId)}` : "";
    return normalizeList<PlatformCourse>(await request<unknown>(`/platform-courses${query}`));
  },
  async syncPlatformCourses(platformId: string) {
    return request<PlatformCourse[]>(`/platform-courses/platforms/${platformId}/sync`, { method: "POST" });
  },
  async listCourseEnrollments(identityId?: string) {
    const query = identityId ? `?identityId=${encodeURIComponent(identityId)}` : "";
    return normalizeList<CourseEnrollment>(await request<unknown>(`/course-enrollments${query}`));
  },
  async createCourseEnrollment(payload: CourseEnrollmentPayload) {
    return request<CourseEnrollment>("/course-enrollments", { method: "POST", body: payload });
  },
  async syncCourseEnrollment(enrollmentId: string) {
    return request<CourseEnrollment>(`/sync/enrollments/${enrollmentId}`, { method: "POST" });
  },
  async reprocessCourseEnrollment(enrollmentId: string) {
    return request<CourseEnrollment>(`/sync/enrollments/${enrollmentId}/reprocess`, { method: "POST" });
  },
  async listSyncStatuses(customerId: string) {
    return normalizeList<CustomerSyncStatus>(await request<unknown>(`/sync/customers/${customerId}/status`));
  },
  async listAllSyncStatuses(customers?: Customer[]) {
    const customerList = customers ?? (await this.listCustomers());
    const statuses = await Promise.allSettled(customerList.map((customer) => this.listSyncStatuses(customer.id)));
    return statuses.flatMap((result) => (result.status === "fulfilled" ? result.value : []));
  },
  async syncCustomer(customerId: string) {
    return request<void>(`/sync/customers/${customerId}`, { method: "POST" });
  },
  async syncCustomerIntegration(customerId: string, integrationId: string) {
    return request<void>(`/sync/customers/${customerId}/integrations/${integrationId}`, {
      method: "POST",
    });
  },
  async reprocessSyncStatus(statusId: string) {
    return request<void>(`/sync/${statusId}/reprocess`, { method: "POST" });
  },
};
