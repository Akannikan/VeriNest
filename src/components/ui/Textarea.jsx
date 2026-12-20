import { forwardRef, useId } from "react";

export const Textarea = forwardRef(function Textarea(
  { label, hint, error, className = "", id, required, ...props },
  ref,
) {
  const generatedId = useId();
  const textareaId = id || generatedId;
  const describedBy =
    [hint && `${textareaId}-hint`, error && `${textareaId}-error`]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={className}>
      {label && (
        <label htmlFor={textareaId} className="mb-2 block text-sm font-bold text-slate-800">
          {label}
          {required && <span className="ml-1 text-brand-burgundy-500" aria-hidden="true">*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        id={textareaId}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`min-h-28 w-full resize-y rounded-[var(--radius-md)] border bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:ring-3 ${
          error
            ? "border-brand-burgundy-500 focus:border-brand-burgundy-500 focus:ring-brand-burgundy-100"
            : "border-slate-200 focus:border-brand-purple-600 focus:ring-brand-purple-100"
        }`}
        {...props}
      />
      {error ? (
        <p id={`${textareaId}-error`} className="mt-1.5 text-xs font-medium text-brand-burgundy-700">{error}</p>
      ) : hint ? (
        <p id={`${textareaId}-hint`} className="mt-1.5 text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
});
