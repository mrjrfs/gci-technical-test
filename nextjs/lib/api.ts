import { getAuthToken } from "./auth";

function getApiBaseUrl(): string {
  const baseUrl = process.env.API_URL;
  if (!baseUrl) {
    throw new Error("API_URL environment variable is not configured.");
  }
  return baseUrl.replace(/\/+$/, "");
}

export interface ApiResponse<T> {
  ok: boolean;
  status: number;
  data: T;
}

/**
 * Server-side fetch wrapper for communicating with the Laravel REST API.
 */
export async function apiFetch<T>(
  path: string,
  options: {
    method?: string;
    body?: unknown;
    withAuth?: boolean;
  } = {}
): Promise<ApiResponse<T>> {
  const { method = "GET", body, withAuth = true } = options;

  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (withAuth) {
    const token = await getAuthToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });

  const contentType = response.headers.get("content-type") ?? "";
  const data = contentType.includes("application/json")
    ? ((await response.json()) as T)
    : ({ message: await response.text() } as T);

  return {
    ok: response.ok,
    status: response.status,
    data,
  };
}
