export function Card({ as: Component = "article", className = "", children, interactive = false, ...props }) {
  const { onClick, onKeyDown, role, tabIndex, ...restProps } = props;
  const isClickable = interactive && typeof onClick === "function";

  function handleKeyDown(event) {
    onKeyDown?.(event);
    if (event.defaultPrevented || !isClickable) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClick(event);
    }
  }

  return (
    <Component
      className={`rounded-[var(--radius-lg)] border border-slate-100 bg-white shadow-[var(--shadow-card)] ${
        isClickable ? "transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-purple-600/30" : ""
      } ${className}`}
      role={isClickable ? role || "button" : role}
      tabIndex={isClickable ? tabIndex ?? 0 : tabIndex}
      onClick={onClick}
      onKeyDown={isClickable ? handleKeyDown : onKeyDown}
      {...restProps}
    >
      {children}
    </Component>
  );
}
