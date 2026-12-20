import { Check } from "lucide-react";

export function Brand({ compact = false, light = false, className = "" }) {
  return (
    <span
      role="img"
      aria-label="VeriNest - Verified Homes, Trusted Living"
      className={`inline-flex items-center gap-2 ${className}`}
    >
      <span
        className={`relative grid h-9 w-9 place-items-center rounded-[var(--radius-md)] ${light ? "bg-white/10" : "bg-brand-purple-900"}`}
        aria-hidden="true"
      >
        <span className="absolute h-5 w-5 rotate-45 rounded-sm border-[3px] border-brand-gold-500 border-t-transparent" />
        <Check className="relative h-5 w-5 -rotate-12 text-white" strokeWidth={3} />
      </span>
      {!compact && (
        <span className={`text-xl font-black tracking-tight ${light ? "text-white" : "text-brand-purple-900"}`}>
          Veri<span className="text-brand-gold-500">Nest</span>
        </span>
      )}
    </span>
  );
}
