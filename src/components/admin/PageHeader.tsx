import Link from "next/link";

export function PageHeader({ title, description, action, back }: { title: string; description?: string; action?: { href: string; label: string }; back?: { href: string; label: string } }) {
  return (
    <div className="mb-8">
      {back && <Link href={back.href} className="text-sm font-medium text-ink-soft hover:text-ink">← {back.label}</Link>}
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">{title}</h1>
          {description && <p className="mt-1.5 text-ink-soft">{description}</p>}
        </div>
        {action && <Link href={action.href} className="btn-primary">{action.label}</Link>}
      </div>
    </div>
  );
}
