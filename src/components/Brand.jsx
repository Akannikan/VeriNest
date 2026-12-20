import { Check } from "lucide-react";

export function Brand({ compact = false, light = false }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={`relative grid h-9 w-9 place-items-center rounded-xl ${
          light ? "bg-white/10" : "bg-[#35105f]"
        }`}
        aria-hidden="true"
      >
        <span className="absolute h-5 w-5 rotate-45 rounded-sm border-[3px] border-[#f7b84b] border-t-transparent" />
        <Check className="relative h-5 w-5 -rotate-12 text-white" strokeWidth={3} />
      </span>
      {!compact && (
        <span className={`text-xl font-black tracking-tight ${light ? "text-white" : "text-[#35105f]"}`}>
          Veri<span className="text-[#f5a623]">Nest</span>
        </span>
      )}
    </span>
  );
}
