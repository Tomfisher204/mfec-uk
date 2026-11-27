"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { CONTACT_ICONS, type ActionState, type ContactLink } from "@/lib/types";
import { ContactIcon, ICON_LABELS } from "@/components/ContactIcon";
import { FormMessage } from "@/components/admin/FormMessage";
import { SubmitButton } from "@/components/admin/SubmitButton";

type Props = {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  link?: ContactLink;
  children?: React.ReactNode; // e.g. delete button
};

function displayUrl(link?: ContactLink) {
  if (!link) return "";
  return link.url.replace(/^mailto:|^tel:/, "");
}

export function ContactLinkForm({ action, link, children }: Props) {
  const [state, formAction] = useActionState(action, undefined);
  const [icon, setIcon] = useState(link?.icon ?? "email");
  const formRef = useRef<HTMLFormElement>(null);

  // Clear the "add new" form after a successful add.
  useEffect(() => {
    if (!link && state?.success) {
      formRef.current?.reset();
      setIcon("email");
    }
  }, [state, link]);

  const placeholder = icon === "email" ? "hello@example.org" : icon === "phone" ? "+44 20 0000 0000" : "https://";

  return (
    <div className="space-y-3">
      <form ref={formRef} action={formAction} className="grid items-end gap-3 sm:grid-cols-[auto_1fr_1.4fr_5rem_auto]">
        <div>
          <label className="field-label" htmlFor={`icon-${link?.id ?? "new"}`}>Icon</label>
          <div className="flex items-center gap-2">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-coral/10 text-coral"><ContactIcon icon={icon} /></span>
            <select id={`icon-${link?.id ?? "new"}`} name="icon" value={icon} onChange={(e) => setIcon(e.target.value as typeof icon)} className="field-input">
              {CONTACT_ICONS.map((i) => <option key={i} value={i}>{ICON_LABELS[i]}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="field-label" htmlFor={`label-${link?.id ?? "new"}`}>Label</label>
          <input id={`label-${link?.id ?? "new"}`} name="label" required maxLength={80} defaultValue={link?.label} placeholder="e.g. Instagram" className="field-input" />
        </div>
        <div>
          <label className="field-label" htmlFor={`url-${link?.id ?? "new"}`}>{icon === "email" ? "Email address" : icon === "phone" ? "Phone number" : "Link"}</label>
          <input id={`url-${link?.id ?? "new"}`} name="url" required maxLength={500} defaultValue={displayUrl(link)} placeholder={placeholder} className="field-input" />
        </div>
        <div>
          <label className="field-label" htmlFor={`order-${link?.id ?? "new"}`}>Order</label>
          <input id={`order-${link?.id ?? "new"}`} name="sort_order" type="number" defaultValue={link?.sort_order ?? 0} className="field-input" />
        </div>
        <SubmitButton className="btn-primary">{link ? "Save" : "Add"}</SubmitButton>
      </form>
      <div className="flex items-start justify-between gap-3">
        <FormMessage state={state} />
        {children}
      </div>
    </div>
  );
}
