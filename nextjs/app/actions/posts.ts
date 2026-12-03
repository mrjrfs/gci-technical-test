"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { clearAuthToken } from "@/lib/auth";
import type { ApiErrorPayload, FieldErrors, Post } from "@/lib/types";

export interface PostFormState {
  error?: string;
  errors?: FieldErrors;
  values?: {
    title?: string;
    content?: string;
  };
}

interface PostMutationResponse extends ApiErrorPayload {
  data?: Post;
}

export async function createPostAction(
  _prevState: PostFormState,
  formData: FormData
): Promise<PostFormState> {
  const title = String(formData.get("title") ?? "");
  const content = String(formData.get("content") ?? "");

  const res = await apiFetch<PostMutationResponse>("/posts", {
    method: "POST",
    body: { title, content },
  });

  if (res.status === 401) {
    await clearAuthToken();
    redirect("/login");
  }

  if (!res.ok || !res.data.data) {
    return {
      error: res.data.errors
        ? undefined
        : (res.data.message ?? "Gagal membuat post."),
      errors: res.data.errors,
      values: { title, content },
    };
  }

  revalidatePath("/");
  revalidatePath("/posts");
  redirect(`/posts/${res.data.data.id}`);
}

export async function updatePostAction(
  postId: number,
  _prevState: PostFormState,
  formData: FormData
): Promise<PostFormState> {
  const title = String(formData.get("title") ?? "");
  const content = String(formData.get("content") ?? "");

  const res = await apiFetch<PostMutationResponse>(`/posts/${postId}`, {
    method: "PUT",
    body: { title, content },
  });

  if (res.status === 401) {
    await clearAuthToken();
    redirect("/login");
  }

  if (!res.ok) {
    return {
      error: res.data.errors
        ? undefined
        : (res.data.message ?? "Gagal memperbarui post."),
      errors: res.data.errors,
      values: { title, content },
    };
  }

  revalidatePath("/");
  revalidatePath(`/read/${postId}`);
  revalidatePath("/posts");
  revalidatePath(`/posts/${postId}`);
  redirect(`/posts/${postId}`);
}

export async function deletePostAction(
  postId: number
): Promise<{ error?: string }> {
  const res = await apiFetch<ApiErrorPayload>(`/posts/${postId}`, {
    method: "DELETE",
  });

  if (res.status === 401) {
    await clearAuthToken();
    redirect("/login");
  }

  if (!res.ok) {
    return {
      error: res.data.message ?? "Gagal menghapus post.",
    };
  }

  revalidatePath("/");
  revalidatePath(`/read/${postId}`);
  revalidatePath("/posts");
  redirect("/posts");
}
