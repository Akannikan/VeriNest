import { Bell, Building2, Clock3, Heart, Home, Search, User, SlidersHorizontal, MapPin, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Brand } from "../../components/Brand";
import { PropertyCard } from "../../components/PropertyCard";
import { properties } from "../../constants/properties";

export function HomePage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  function runSearch(event) {
    event.preventDefault();
    navigate(`/search${query ? `?q=${encodeURIComponent(query)}` : ""}`);
  }

  return (
    <div className="min-h-screen bg-[#f8f9fc] pb-24 text-slate-800">
      <header className="bg-white px-5 pb-5 pt-6 shadow-[0_4px_24px_rgba(53,16,95,0.04)]">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-500">Good morning,</p>
              <h1 className="mt-0.5 text-xl font-black text-[#35105f]">Blessing <span aria-hidden="true">👋</span></h1>
              <p className="mt-1 text-xs text-slate-400">Find your perfect home in Ilorin</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="relative grid h-11 w-11 place-items-center rounded-full bg-[#f7f5fb] text-[#35105f]" aria-label="Notifications">
                <Bell className="h-5 w-5" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#ef4b62]" />
              </button>
              <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#f8c66b] to-[#b86f45] text-sm font-bold text-white">B</div>
            </div>
          </div>

          <form onSubmit={runSearch} className="mt-5 flex gap-2">
            <label className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-12 w-full rounded-xl border border-slate-100 bg-[#f7f8fb] pl-11 pr-4 text-sm outline-none placeholder:text-slate-400 focus:border-[#35105f]"
                placeholder="Search area, estate or property ID"
              />
            </label>
            <button type="button" onClick={() => navigate("/search")} className="grid h-12 w-12 place-items-center rounded-xl border border-slate-100 bg-[#f7f8fb] text-[#35105f]" aria-label="Open filters">
              <SlidersHorizontal className="h-5 w-5" />
            </button>
          </form>
        </div>
      </header>

      <main className="mx-auto max-w-6xl">
        <nav className="grid grid-cols-5 gap-2 px-5 py-5">
          {[
            [Building2, "State", "Ilorin"],
            [MapPin, "City", "Ilorin"],
            [Clock3, "Budget", "Any"],
            [BedIcon, "Bedrooms", "Any"],
            [Home, "Property", "Type"],
          ].map(([Icon, label, value]) => (
            <button key={label} onClick={() => navigate("/search")} className="flex min-w-0 flex-col items-center gap-1.5">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-[#35105f] shadow-[0_5px_20px_rgba(53,16,95,0.06)]">
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-bold text-slate-700">{label}</span>
              <span className="max-w-full truncate text-[9px] text-slate-400">{value}</span>
            </button>
          ))}
        </nav>

        <section className="px-5">
          <div className="mb-3 flex items-end justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900">Featured Properties</h2>
              <p className="mt-0.5 text-xs text-slate-400">Sample listings for preview</p>
            </div>
            <button onClick={() => navigate("/search")} className="text-xs font-bold text-[#35105f]">See all</button>
          </div>
          <div className="hide-scrollbar flex gap-4 overflow-x-auto pb-3">
            {properties.slice(0, 3).map((property) => <PropertyCard key={property.id} property={property} />)}
          </div>
        </section>

        <section className="mt-5 px-5">
          <div className="mb-3 flex items-end justify-between">
            <h2 className="text-lg font-black text-slate-900">Newly Verified</h2>
            <button onClick={() => navigate("/search")} className="text-xs font-bold text-[#35105f]">See all</button>
          </div>
          <div className="hide-scrollbar flex gap-4 overflow-x-auto pb-3">
            {[properties[3], properties[1], properties[0]].map((property) => <PropertyCard key={property.id} property={property} />)}
          </div>
        </section>
      </main>

      <BottomNav active="home" />
    </div>
  );
}

function BedIcon({ className }) {
  return <span className={`text-lg font-black ${className || ""}`}>3</span>;
}

function BottomNav({ active }) {
  const navigate = useNavigate();
  const items = [
    [Home, "Home", "/"],
    [Search, "Search", "/search"],
    [Heart, "Saved", "/search"],
    [MessageCircle, "Messages", "/search"],
    [User, "Profile", "/submit"],
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-100 bg-white px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2">
      <div className="mx-auto grid max-w-xl grid-cols-5">
        {items.map(([Icon, label, path]) => {
          const selected = active === label.toLowerCase();
          return (
            <button key={label} onClick={() => navigate(path)} className={`flex flex-col items-center gap-1 text-[10px] ${selected ? "font-bold text-[#35105f]" : "text-slate-400"}`}>
              <Icon className="h-5 w-5" fill={selected && label === "Home" ? "currentColor" : "none"} />
              {label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
