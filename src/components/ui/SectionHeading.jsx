export function SectionHeading({ eyebrow, title, description, action, align = "left", className = "", titleAs: Title = "h2" }) {
  return (
    <div className={`mb-5 flex flex-col gap-3 ${align === "center" ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between"} ${className}`}>
      <div>
        {eyebrow && <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-purple-600">{eyebrow}</p>}
        <Title className="text-xl font-black leading-[var(--leading-tight)] text-slate-950 sm:text-2xl">{title}</Title>
        {description && <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
