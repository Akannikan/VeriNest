import { forwardRef, useId } from "react";
import { ChevronDown } from "lucide-react";

export const Select = forwardRef(function Select(
  { label, hint, error, className = "", id, required, children, ...props },
  ref,
) {
  const generatedId = useId();
  const selectId = id || generatedId;
  const describedBy =
    [hint && `${selectId}-hint`, error && `${selectId}-error`]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={className}>
      {label && (
        <label htmlFor={selectId} className="mb-2 block text-sm font-bold text-slate-800">
          {label}
          {required && <span className="ml-1 text-brand-burgundy-500" aria-hidden="true">*</span>}
        </label>
      )}
      <div className="relative">
        <select
          ref={ref}
          id={selectId}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`h-12 w-full appearance-none rounded-[var(--radius-md)] border bg-white px-4 pr-10 text-sm text-slate-900 outline-none focus:ring-3 ${
            error
              ? "border-brand-burgundy-500 focus:border-brand-burgundy-500 focus:ring-brand-burgundy-100"
              : "border-slate-200 focus:border-brand-purple-600 focus:ring-brand-purple-100"
          }`}
          {...props}
        >
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
      </div>
      {error ? (
        <p id={`${selectId}-error`} className="mt-1.5 text-xs font-medium text-brand-burgundy-700">{error}</p>
      ) : hint ? (
        <p id={`${selectId}-hint`} className="mt-1.5 text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
});
