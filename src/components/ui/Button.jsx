import { forwardRef } from "react";

const variants = {
  primary:
    "bg-brand-purple-900 text-white hover:bg-brand-purple-800 active:bg-brand-purple-950 shadow-[var(--shadow-button)]",
  secondary:
    "border border-brand-purple-900 bg-white text-brand-purple-900 hover:bg-brand-purple-100 active:bg-brand-purple-100",
  accent:
    "bg-brand-gold-500 text-brand-purple-950 hover:bg-[#e6a638] active:bg-[#d99a2f]",
  danger:
    "border border-brand-burgundy-500 bg-white text-brand-burgundy-700 hover:bg-brand-burgundy-100",
  ghost:
    "bg-transparent text-brand-purple-900 hover:bg-brand-purple-100",
};

const sizes = {
  sm: "h-9 px-3 text-sm",
  md: "h-12 px-5 text-sm",
  lg: "h-14 px-6 text-base",
};

export const Button = forwardRef(function Button(
  {
    as: Component = "button",
    className = "",
    variant = "primary",
    size = "md",
    type = "button",
    loading = false,
    disabled = false,
    children,
    ...props
  },
  ref,
) {
  return (
    <Component
      ref={ref}
      type={Component === "button" ? type : undefined}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] font-bold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-purple-600/30 disabled:pointer-events-none disabled:opacity-50 ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent"
        />
      )}
      <span>{loading ? "Loading..." : children}</span>
    </Component>
  );
});
