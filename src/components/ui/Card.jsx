export function Card({ as: Component = "article", className = "", children, interactive = false, ...props }) {
  return (
    <Component
      className={`rounded-[var(--radius-lg)] border border-slate-100 bg-white shadow-[var(--shadow-card)] ${
        interactive ? "transition-transform duration-200 hover:-translate-y-0.5" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
