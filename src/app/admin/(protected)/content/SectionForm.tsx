"use client";

import { startTransition, useActionState } from "react";
import type { ActionState } from "@/lib/types";
import { TextArea, TextField } from "@/components/admin/Field";
import { ImageField } from "@/components/admin/ImageField";
import { FormMessage } from "@/components/admin/FormMessage";

type Props = {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  heading: string;
  body: string;
  imageUrl: string | null;
  showImage: boolean;
  bodyHint: string;
  button?: { label: string; url: string };
};

export function SectionForm({ action, heading, body, imageUrl, showImage, bodyHint, button }: Props) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form
      // Submitting manually stops React from clearing the form after saving,
      // so the fields keep showing what was just saved.
      onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        startTransition(() => formAction(formData));
      }}
      className="space-y-5"
    >
      <TextField label="Heading" name="heading" defaultValue={heading} maxLength={120} />
      <TextArea label="Text" name="body" defaultValue={body} rows={6} maxLength={4000} hint={bodyHint} />
      {button && (
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField label="Main button text" name="button_label" maxLength={40} defaultValue={button.label} placeholder="e.g. Volunteer with us" />
          <TextField label="Main button link" name="button_url" type="url" maxLength={500} defaultValue={button.url} placeholder="https://forms.gle/..." hint="e.g. your Google Form. Leave blank to link to the About section." />
        </div>
      )}
      {showImage && <ImageField currentUrl={imageUrl} />}
      <FormMessage state={state} />
      <button type="submit" disabled={pending} className="btn-primary">
        {pending ? "Saving…" : "Save changes"}
      </button>
    </form>
  );
}