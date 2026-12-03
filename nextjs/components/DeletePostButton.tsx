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
        className="btn btn-ghost text-error min-h-11"
      >
        Hapus
      </button>

      <dialog ref={dialogRef} className="modal">
        <div className="modal-box bg-base-100 border border-base-300 shadow-sm p-6">
          <h3 className="font-display font-semibold text-lg">Hapus Post</h3>
          <p className="py-4 text-base text-base-content/80">
            Apakah Anda yakin ingin menghapus{" "}
            <span className="font-semibold">&ldquo;{postTitle}&rdquo;</span>?
            Tindakan ini tidak dapat dibatalkan.
          </p>

          {error && (
            <div role="alert" className="alert alert-error text-sm mb-4">
              <span>{error}</span>
            </div>
          )}

          <div className="modal-action flex-col-reverse sm:flex-row gap-2">
            <button
              type="button"
              onClick={closeModal}
              disabled={isPending}
              className="btn btn-ghost min-h-11 w-full sm:w-auto"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={isPending}
              className="btn btn-error min-h-11 w-full sm:w-auto"
            >
              {isPending ? "Menghapus..." : "Hapus"}
            </button>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button type="submit" disabled={isPending}>
            tutup
          </button>
        </form>
      </dialog>
    </>
  );
}
