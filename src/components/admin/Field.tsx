type Base = { label: string; name: string; hint?: string; required?: boolean };

export function TextField({ label, name, hint, required, defaultValue, type = "text", maxLength, placeholder }: Base & { defaultValue?: string | number | null; type?: string; maxLength?: number; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className="field-label">{label}{required && <span className="text-coral"> *</span>}</label>
      <input id={name} name={name} type={type} required={required} maxLength={maxLength} placeholder={placeholder} defaultValue={defaultValue ?? ""} className="field-input" />
      {hint && <p className="field-hint">{hint}</p>}
    </div>
  );
}

export function TextArea({ label, name, hint, required, defaultValue, rows = 5, maxLength }: Base & { defaultValue?: string | null; rows?: number; maxLength?: number }) {
  return (
    <div>
      <label htmlFor={name} className="field-label">{label}{required && <span className="text-coral"> *</span>}</label>
      <textarea id={name} name={name} rows={rows} required={required} maxLength={maxLength} defaultValue={defaultValue ?? ""} className="field-input resize-y" />
      {hint && <p className="field-hint">{hint}</p>}
    </div>
  );
}
