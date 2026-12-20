const tones = {
  "agent-reviewed": "bg-brand-purple-100 text-brand-purple-900",
  "agent-not-reviewed": "bg-slate-100 text-slate-600",
  inspected: "bg-brand-teal-100 text-brand-teal-600",
  "not-inspected": "bg-slate-100 text-slate-600",
  pending: "bg-brand-gold-100 text-[#92610a]",
  rejected: "bg-brand-burgundy-100 text-brand-burgundy-700",
  unavailable: "bg-brand-burgundy-100 text-brand-burgundy-700",
  neutral: "bg-slate-100 text-slate-600",
};

export function Badge({ tone = "neutral", dot = false, className = "", children, ...props }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-1 text-xs font-bold ${tones[tone]} ${className}`}
      {...props}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />}
      {children}
    </span>
  );
}
