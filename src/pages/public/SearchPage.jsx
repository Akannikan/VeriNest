import { ArrowLeft, MapPin, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { PropertyCard } from "../../components/PropertyCard";
import { properties } from "../../constants/properties";

export function SearchPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [showFilters, setShowFilters] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const results = useMemo(() => properties.filter((property) => {
    const matchesQuery = `${property.title} ${property.area} ${property.city}`.toLowerCase().includes(query.toLowerCase());
    const matchesVerification = !verifiedOnly || property.publicationStatus === "Published";
    return matchesQuery && matchesVerification;
  }), [query, verifiedOnly]);

  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      <header className="sticky top-0 z-30 bg-white px-4 pb-3 pt-5">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="grid h-10 w-10 place-items-center rounded-full text-[#35105f]" aria-label="Go back">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <label className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} className="h-12 w-full rounded-xl border border-slate-100 bg-[#f7f8fb] pl-11 pr-4 text-sm outline-none" placeholder="Area, estate or property ID" />
            </label>
            <button onClick={() => setShowFilters(true)} className="grid h-12 w-12 place-items-center rounded-xl border border-slate-100 text-[#35105f]" aria-label="Filters">
              <SlidersHorizontal className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-lg font-black text-slate-900">{results.length} properties found</p>
            <p className="text-xs text-slate-400">Ilorin, Kwara State</p>
          </div>
          <button className="text-xs font-bold text-[#35105f]">Recommended</button>
        </div>

        {results.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((property) => <PropertyCard key={property.id} property={property} />)}
          </div>
        ) : (
          <div className="rounded-2xl bg-white p-10 text-center">
            <MapPin className="mx-auto h-8 w-8 text-slate-300" />
            <h2 className="mt-3 font-bold text-slate-800">No properties found</h2>
            <p className="mt-1 text-sm text-slate-500">Try a different area or remove filters.</p>
          </div>
        )}
      </main>

      {showFilters && (
        <div className="fixed inset-0 z-50 flex items-end bg-slate-950/30 sm:items-center sm:justify-center">
          <section className="w-full rounded-t-3xl bg-white p-5 sm:max-w-md sm:rounded-3xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-[#35105f]">Filters</h2>
              <button onClick={() => setShowFilters(false)} className="h-9 w-9 rounded-full bg-slate-100">X</button>
            </div>
            <label className="mt-6 flex items-center justify-between rounded-xl border border-slate-100 p-4 text-sm font-bold">
              Verified listings only
              <input type="checkbox" checked={verifiedOnly} onChange={(event) => setVerifiedOnly(event.target.checked)} className="h-5 w-5 accent-[#35105f]" />
            </label>
            <button onClick={() => setShowFilters(false)} className="mt-5 h-12 w-full rounded-xl bg-[#35105f] font-bold text-white">Show {results.length} results</button>
          </section>
        </div>
      )}
    </div>
  );
}
