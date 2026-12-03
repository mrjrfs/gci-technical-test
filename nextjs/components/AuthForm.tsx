"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { AuthFormState } from "@/app/actions/auth";

interface AuthFormProps {
  mode: "login" | "register";
  action: (prevState: AuthFormState, formData: FormData) => Promise<AuthFormState>;
  registered?: boolean;
}

const initialState: AuthFormState = {};

export function AuthForm({ mode, action, registered = false }: AuthFormProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);
  const isRegister = mode === "register";

  return (
    <div className="mx-auto max-w-md w-full">
      <div className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body p-6 gap-4">
          <h1 className="font-display font-semibold text-2xl">
            {isRegister ? "Sign Up" : "Sign In"}
          </h1>

          {registered && !state.error && (
            <div role="alert" className="alert alert-success text-sm">
              <span>Akun berhasil dibuat. Silakan Sign In.</span>
            </div>
          )}

          {state.error && (
            <div role="alert" className="alert alert-error text-sm">
              <span>{state.error}</span>
            </div>
          )}

          <form action={formAction} className="flex flex-col gap-4">
            {isRegister && (
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="auth-name"
                  className="text-sm font-medium text-base-content"
                >
                  Nama
                </label>
                <input
                  id="auth-name"
                  type="text"
                  name="name"
                  defaultValue={state.values?.name ?? ""}
                  placeholder="Nama lengkap"
                  className={`input w-full min-h-11 ${
                    state.errors?.name ? "input-error" : ""
                  }`}
                  required
                />
                {state.errors?.name && (
                  <p className="text-error text-sm">{state.errors.name[0]}</p>
                )}
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="auth-email"
                className="text-sm font-medium text-base-content"
              >
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                name="email"
                defaultValue={state.values?.email ?? ""}
                placeholder="nama@contoh.com"
                className={`input w-full min-h-11 ${
                  state.errors?.email ? "input-error" : ""
                }`}
                required
              />
              {state.errors?.email && (
                <p className="text-error text-sm">{state.errors.email[0]}</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="auth-password"
                className="text-sm font-medium text-base-content"
              >
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                name="password"
                placeholder="Masukkan password"
                className={`input w-full min-h-11 ${
                  state.errors?.password ? "input-error" : ""
                }`}
                required
              />
              {isRegister && !state.errors?.password && (
                <p className="text-sm text-base-content/70">
                  Minimal 8 karakter.
                </p>
              )}
              {state.errors?.password && (
                <p className="text-error text-sm">{state.errors.password[0]}</p>
              )}
            </div>

            {isRegister && (
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="auth-password-confirmation"
                  className="text-sm font-medium text-base-content"
                >
                  Konfirmasi Password
                </label>
                <input
                  id="auth-password-confirmation"
                  type="password"
                  name="password_confirmation"
                  placeholder="Ulangi password"
                  className={`input w-full min-h-11 ${
                    state.errors?.password_confirmation ? "input-error" : ""
                  }`}
                  required
                />
                {state.errors?.password_confirmation && (
                  <p className="text-error text-sm">
                    {state.errors.password_confirmation[0]}
                  </p>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="btn btn-primary w-full min-h-11 mt-1"
            >
              {isPending
                ? isRegister
                  ? "Membuat akun..."
                  : "Memproses..."
                : isRegister
                  ? "Sign Up"
                  : "Sign In"}
            </button>
          </form>

          <div className="text-center text-sm text-base-content/70">
            {isRegister ? (
              <>
                Sudah punya akun?{" "}
                <Link href="/login" className="link link-primary font-medium">
                  Sign In
                </Link>
              </>
            ) : (
              <>
                Belum punya akun?{" "}
                <Link href="/register" className="link link-primary font-medium">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
