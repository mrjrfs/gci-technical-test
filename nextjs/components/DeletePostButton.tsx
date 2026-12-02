"use client";

import { useRef, useState, useTransition } from "react";
import { deletePostAction } from "@/app/actions/posts";

interface DeletePostButtonProps {
  postId: number;
  postTitle: string;
}

export function DeletePostButton({ postId, postTitle }: DeletePostButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function openModal() {
    setError(null);
    dialogRef.current?.showModal();
  }

  function closeModal() {
    if (!isPending) {
      dialogRef.current?.close();
    }
  }

  function handleConfirm() {
    setError(null);
    startTransition(async () => {
      const result = await deletePostAction(postId);
      if (result?.error) {
        setError(result.error);
      }
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="btn btn-error btn-outline btn-sm"
      >
        Delete
      </button>

      <dialog ref={dialogRef} className="modal">
        <div className="modal-box">
          <h3 className="text-lg font-bold">Delete Post</h3>
          <p className="py-4 text-sm text-base-content/80">
            Are you sure you want to delete{" "}
            <span className="font-semibold">&ldquo;{postTitle}&rdquo;</span>?
            This action cannot be undone.
          </p>

          {error && (
            <div role="alert" className="alert alert-error text-sm mb-4">
              <span>{error}</span>
            </div>
          )}

          <div className="modal-action">
            <button
              type="button"
              onClick={closeModal}
              disabled={isPending}
              className="btn btn-ghost"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={isPending}
              className="btn btn-error"
            >
              {isPending ? "Deleting..." : "Confirm Delete"}
            </button>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button type="submit" disabled={isPending}>
            close
          </button>
        </form>
      </dialog>
    </>
  );
}
