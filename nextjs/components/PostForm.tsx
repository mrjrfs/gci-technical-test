"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { PostFormState } from "@/app/actions/posts";

interface PostFormProps {
  heading: string;
  submitLabel: string;
  pendingLabel: string;
  cancelHref: string;
  initialTitle?: string;
  initialContent?: string;
  action: (prevState: PostFormState, formData: FormData) => Promise<PostFormState>;
}

const initialState: PostFormState = {};

export function PostForm({
  heading,
  submitLabel,
  pendingLabel,
  cancelHref,
  initialTitle = "",
  initialContent = "",
  action,
}: PostFormProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);

  const titleValue = state.values?.title ?? initialTitle;
  const contentValue = state.values?.content ?? initialContent;

  return (
    <div className="card bg-base-100 border border-base-300 shadow-sm">
      <div className="card-body p-6 gap-4">
        <h1 className="font-display font-semibold text-2xl">{heading}</h1>

        {state.error && (
          <div role="alert" className="alert alert-error text-sm">
            <span>{state.error}</span>
          </div>
        )}

        <form action={formAction} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="post-title"
              className="text-sm font-medium text-base-content"
            >
              Judul
            </label>
            <input
              id="post-title"
              type="text"
              name="title"
              defaultValue={titleValue}
              maxLength={255}
              placeholder="Tulis judul post"
              className={`input w-full min-h-11 ${
                state.errors?.title ? "input-error" : ""
              }`}
              required
            />
            {state.errors?.title ? (
              <p className="text-error text-sm">{state.errors.title[0]}</p>
            ) : (
              <p className="text-sm text-base-content/70">
                Maksimal 255 karakter.
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="post-content"
              className="text-sm font-medium text-base-content"
            >
              Isi Post
            </label>
            <textarea
              id="post-content"
              name="content"
              defaultValue={contentValue}
              rows={8}
              placeholder="Tulis isi post Anda di sini..."
              className={`textarea w-full text-base ${
                state.errors?.content ? "textarea-error" : ""
              }`}
              required
            />
            {state.errors?.content && (
              <p className="text-error text-sm">{state.errors.content[0]}</p>
            )}
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
            <Link
              href={cancelHref}
              className="btn btn-ghost min-h-11 w-full sm:w-auto"
            >
              Batal
            </Link>
            <button
              type="submit"
              disabled={isPending}
              className="btn btn-primary min-h-11 w-full sm:w-auto"
            >
              {isPending ? pendingLabel : submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
