export function AdminMetricCard({ label, value, description, icon: Icon }) {
  return (
    <article className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-5 shadow-card">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-slate-600">{label}</p>
          <p className="mt-2 text-3xl font-black text-brand-purple-950">{value}</p>
        </div>
        {Icon && (
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-brand-purple-100 text-brand-purple-900">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
        )}
      </div>
      {description && (
        <p className="mt-3 text-xs leading-5 text-slate-500">{description}</p>
      )}
    </article>
  );
}
