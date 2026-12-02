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
    <div className="mx-auto max-w-md">
      <div className="card bg-base-100 shadow-sm">
        <div className="card-body gap-4">
          <h1 className="card-title text-2xl">
            {isRegister ? "Sign Up" : "Sign In"}
          </h1>

          {registered && !state.error && (
            <div role="alert" className="alert alert-success text-sm">
              <span>Account created successfully. Please sign in.</span>
            </div>
          )}

          {state.error && (
            <div role="alert" className="alert alert-error text-sm">
              <span>{state.error}</span>
            </div>
          )}

          <form action={formAction} className="flex flex-col gap-3">
            {isRegister && (
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Name</legend>
                <input
                  type="text"
                  name="name"
                  defaultValue={state.values?.name ?? ""}
                  placeholder="Your name"
                  className={`input w-full ${
                    state.errors?.name ? "input-error" : ""
                  }`}
                  required
                />
                {state.errors?.name && (
                  <p className="text-error text-xs mt-1">
                    {state.errors.name[0]}
                  </p>
                )}
              </fieldset>
            )}

            <fieldset className="fieldset">
              <legend className="fieldset-legend">Email</legend>
              <input
                type="email"
                name="email"
                defaultValue={state.values?.email ?? ""}
                placeholder="you@example.com"
                className={`input w-full ${
                  state.errors?.email ? "input-error" : ""
                }`}
                required
              />
              {state.errors?.email && (
                <p className="text-error text-xs mt-1">
                  {state.errors.email[0]}
                </p>
              )}
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">Password</legend>
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                className={`input w-full ${
                  state.errors?.password ? "input-error" : ""
                }`}
                required
              />
              {state.errors?.password && (
                <p className="text-error text-xs mt-1">
                  {state.errors.password[0]}
                </p>
              )}
            </fieldset>

            {isRegister && (
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Confirm Password</legend>
                <input
                  type="password"
                  name="password_confirmation"
                  placeholder="••••••••"
                  className={`input w-full ${
                    state.errors?.password_confirmation ? "input-error" : ""
                  }`}
                  required
                />
                {state.errors?.password_confirmation && (
                  <p className="text-error text-xs mt-1">
                    {state.errors.password_confirmation[0]}
                  </p>
                )}
              </fieldset>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="btn btn-primary mt-2 w-full"
            >
              {isPending
                ? isRegister
                  ? "Creating account..."
                  : "Signing in..."
                : isRegister
                  ? "Sign Up"
                  : "Sign In"}
            </button>
          </form>

          <div className="text-center text-sm text-base-content/70">
            {isRegister ? (
              <>
                Already have an account?{" "}
                <Link href="/login" className="link link-primary">
                  Sign In
                </Link>
              </>
            ) : (
              <>
                Don&apos;t have an account?{" "}
                <Link href="/register" className="link link-primary">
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
