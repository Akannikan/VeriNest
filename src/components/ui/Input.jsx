import { forwardRef, useId } from "react";

export const Input = forwardRef(function Input(
  { label, hint, error, className = "", id, required, ...props },
  ref,
) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const describedBy =
    [hint && `${inputId}-hint`, error && `${inputId}-error`]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={className}>
      {label && (
        <label htmlFor={inputId} className="mb-2 block text-sm font-bold text-slate-800">
          {label}
          {required && <span className="ml-1 text-brand-burgundy-500" aria-hidden="true">*</span>}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`h-12 w-full rounded-[var(--radius-md)] border bg-white px-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:ring-3 ${
          error
            ? "border-brand-burgundy-500 focus:border-brand-burgundy-500 focus:ring-brand-burgundy-100"
            : "border-slate-200 focus:border-brand-purple-600 focus:ring-brand-purple-100"
        }`}
        {...props}
      />
      {error ? (
        <p id={`${inputId}-error`} className="mt-1.5 text-xs font-medium text-brand-burgundy-700">{error}</p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="mt-1.5 text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
});
