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
    <div className="card bg-base-100 shadow-sm">
      <div className="card-body gap-4">
        <h1 className="card-title text-2xl">{heading}</h1>

        {state.error && (
          <div role="alert" className="alert alert-error text-sm">
            <span>{state.error}</span>
          </div>
        )}

        <form action={formAction} className="flex flex-col gap-4">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Title</legend>
            <input
              type="text"
              name="title"
              defaultValue={titleValue}
              maxLength={255}
              placeholder="Enter post title"
              className={`input w-full ${
                state.errors?.title ? "input-error" : ""
              }`}
              required
            />
            {state.errors?.title && (
              <p className="text-error text-xs mt-1">{state.errors.title[0]}</p>
            )}
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Content</legend>
            <textarea
              name="content"
              defaultValue={contentValue}
              rows={8}
              placeholder="Write your post content..."
              className={`textarea w-full ${
                state.errors?.content ? "textarea-error" : ""
              }`}
              required
            />
            {state.errors?.content && (
              <p className="text-error text-xs mt-1">
                {state.errors.content[0]}
              </p>
            )}
          </fieldset>

          <div className="card-actions justify-end gap-2">
            <Link href={cancelHref} className="btn btn-ghost">
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isPending}
              className="btn btn-primary"
            >
              {isPending ? pendingLabel : submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
