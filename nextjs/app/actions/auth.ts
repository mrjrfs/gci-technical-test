"use server";

import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { clearAuthToken, setAuthToken } from "@/lib/auth";
import type { ApiErrorPayload, FieldErrors, User } from "@/lib/types";

export interface AuthFormState {
  error?: string;
  errors?: FieldErrors;
  values?: {
    name?: string;
    email?: string;
  };
}

interface LoginResponse extends ApiErrorPayload {
  message?: string;
  user?: User;
  token?: string;
}

interface RegisterResponse extends ApiErrorPayload {
  message?: string;
  user?: User;
}

export async function registerAction(
  _prevState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const name = String(formData.get("name") ?? "");
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const password_confirmation = String(
    formData.get("password_confirmation") ?? ""
  );

  const res = await apiFetch<RegisterResponse>("/register", {
    method: "POST",
    body: { name, email, password, password_confirmation },
    withAuth: false,
  });

  if (!res.ok) {
    return {
      error: res.data.errors
        ? undefined
        : (res.data.message ?? "Registration failed."),
      errors: res.data.errors,
      values: { name, email },
    };
  }

  redirect("/login?registered=1");
}

export async function loginAction(
  _prevState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const res = await apiFetch<LoginResponse>("/login", {
    method: "POST",
    body: { email, password },
    withAuth: false,
  });

  if (!res.ok || !res.data.token) {
    return {
      error: res.data.errors
        ? undefined
        : (res.data.message ?? "Invalid email or password."),
      errors: res.data.errors,
      values: { email },
    };
  }

  await setAuthToken(res.data.token);
  redirect("/posts");
}

export async function logoutAction(): Promise<void> {
  try {
    await apiFetch("/logout", {
      method: "POST",
      withAuth: true,
    });
  } finally {
    await clearAuthToken();
  }

  redirect("/login");
}
