"use client";

import { SubmitButton } from "@/components/admin/SubmitButton";

/** Small form that asks for confirmation before calling a delete server action. */
export function DeleteButton({ action, id, what }: { action: (formData: FormData) => Promise<void>; id: string; what: string }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(`Delete ${what}? This can't be undone.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <SubmitButton className="btn-danger px-3.5 py-1.5" pendingText="Deleting…">Delete</SubmitButton>
    </form>
  );
}
