"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { ActionState, EventItem } from "@/lib/types";
import { TextArea, TextField } from "@/components/admin/Field";
import { ImageField } from "@/components/admin/ImageField";
import { FormMessage } from "@/components/admin/FormMessage";
import { SubmitButton } from "@/components/admin/SubmitButton";

type Props = {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  event?: EventItem;
  startsLocal?: string;
  endsLocal?: string;
  imageUrl?: string | null;
};

export function EventForm({ action, event, startsLocal = "", endsLocal = "", imageUrl = null }: Props) {
  const [state, formAction] = useActionState(action, undefined);
  return (
    <form action={formAction} className="space-y-5">
      <TextField label="Title" name="title" required maxLength={150} defaultValue={event?.title} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Starts" name="starts_at" type="datetime-local" required defaultValue={startsLocal} hint="UK time." />
        <TextField label="Ends" name="ends_at" type="datetime-local" defaultValue={endsLocal} hint="Optional." />
      </div>
      <TextField label="Location" name="location" maxLength={200} defaultValue={event?.location} placeholder="Venue, town" />
      <TextArea label="Description" name="description" rows={5} maxLength={2000} defaultValue={event?.description} />
      <TextField label="Link for more info / tickets" name="link_url" type="url" maxLength={500} defaultValue={event?.link_url} placeholder="https://" hint="Optional. Must start with https://" />
      <ImageField currentUrl={imageUrl} label="Event photo" />
      <label className="flex items-start gap-3 rounded-xl bg-sand/60 p-4">
        <input type="checkbox" name="published" defaultChecked={event?.published ?? false} className="mt-1" />
        <span>
          <span className="block font-medium">Show on website</span>
          <span className="block text-sm text-ink-soft">Leave unticked to save as a draft. Past events are hidden automatically.</span>
        </span>
      </label>
      <FormMessage state={state} />
      <div className="flex gap-3">
        <SubmitButton>{event ? "Save changes" : "Add event"}</SubmitButton>
        <Link href="/admin/events" className="btn-secondary">Cancel</Link>
      </div>
    </form>
  );
}
