"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { ActionState, Person } from "@/lib/types";
import { TextArea, TextField } from "@/components/admin/Field";
import { ImageField } from "@/components/admin/ImageField";
import { FormMessage } from "@/components/admin/FormMessage";
import { SubmitButton } from "@/components/admin/SubmitButton";

type Props = {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  person?: Person;
  imageUrl?: string | null;
};

export function PersonForm({ action, person, imageUrl = null }: Props) {
  const [state, formAction] = useActionState(action, undefined);
  return (
    <form action={formAction} className="space-y-5">
      <ImageField currentUrl={imageUrl} label="Profile photo" round />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Name" name="name" required maxLength={100} defaultValue={person?.name} />
        <TextField label="Role" name="role" maxLength={100} defaultValue={person?.role} placeholder="e.g. Programme Lead" />
      </div>
      <TextField label="Email" name="email" type="email" maxLength={254} defaultValue={person?.email} hint="Optional. Shown publicly on the website." />
      <TextArea label="Short description" name="bio" rows={3} maxLength={800} defaultValue={person?.bio} hint="Up to 800 characters." />
      <TextField label="Display order" name="sort_order" type="number" defaultValue={person?.sort_order ?? 0} hint="Lower numbers appear first." />
      <FormMessage state={state} />
      <div className="flex gap-3">
        <SubmitButton>{person ? "Save changes" : "Add person"}</SubmitButton>
        <Link href="/admin/people" className="btn-secondary">Cancel</Link>
      </div>
    </form>
  );
}
