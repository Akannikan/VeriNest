import {
  Building2,
  Clock3,
  House,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  WalletCards,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PropertyCard } from "../../components/public/PropertyCard";
import { useAdminManagement } from "../../context/AdminManagementContext";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Container } from "../../components/ui/Container";
import { Input } from "../../components/ui/Input";
import { SectionHeading } from "../../components/ui/SectionHeading";

const quickFilters = [
  { label: "All areas", icon: MapPin, filter: "area" },
  { label: "For rent", icon: Building2, filter: "rent" },
  { label: "Budget", icon: WalletCards, filter: "budget" },
  { label: "Bedrooms", icon: House, filter: "bedrooms" },
];

export function HomePage() {
  const navigate = useNavigate();
  const { listings } = useAdminManagement();
  const [query, setQuery] = useState("");

  function handleSearch(event) {
    event.preventDefault();
    const search = query.trim();
    navigate(search ? `/properties?search=${encodeURIComponent(search)}` : "/properties");
  }

  function openFilter(filter) {
    navigate(`/properties?filter=${encodeURIComponent(filter)}`);
  }

  return (
    <main>
      <section className="border-b border-slate-100 bg-white">
        <Container className="py-8 sm:py-12">
          <div className="mx-auto max-w-3xl text-center">
            <Badge tone="pending" dot>
              Ilorin, Kwara State
            </Badge>
            <h1 className="mt-4 text-3xl font-black leading-tight text-brand-purple-950 sm:text-5xl">
              Find a verified home in Ilorin
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
              Explore rental properties with clear details, transparent charges, and honest verification status.
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="mx-auto mt-7 flex max-w-3xl flex-col gap-3 rounded-lg border border-slate-100 bg-white p-3 shadow-card sm:flex-row"
          >
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search area or property"
                placeholder="Search area, estate or property"
                className="w-full pl-11"
              />
            </div>
            <Button type="submit" size="md" className="w-full sm:w-auto">
              <Search className="h-4 w-4" aria-hidden="true" />
              Search
            </Button>
          </form>
          <p className="mx-auto mt-3 max-w-3xl text-center text-xs text-slate-500">
            Search and filter selections will be used in Browse Properties; results are not available yet.
          </p>
        </Container>
      </section>

      <section className="border-b border-slate-100 bg-neutral-50">
        <Container className="py-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {quickFilters.map(({ label, icon: Icon, filter }) => (
              <button
                key={label}
                type="button"
                onClick={() => openFilter(filter)}
                className="flex min-h-20 items-center gap-3 rounded-lg border border-slate-100 bg-white px-4 text-left shadow-card transition-colors hover:border-brand-purple-100 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-purple-600/30"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-brand-purple-100 text-brand-purple-900">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-bold text-slate-900">{label}</span>
                  <span className="mt-0.5 block text-xs text-slate-500">
                    {label === "All areas" ? "Browse Ilorin" : "View options"}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="py-10 sm:py-14">
          <SectionHeading
            eyebrow="Properties"
            title="Featured rental listings"
            description="A small preview of demonstration listings. Sample properties are not real verified listings."
            action={
              <Button
                variant="secondary"
                size="sm"
                onClick={() => navigate("/properties")}
              >
                Browse all
              </Button>
            }
          />

          <div className="hide-scrollbar grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {listings
              .filter((listing) => listing.publicationStatus === "Published")
              .map((listing) => (
                <PropertyCard key={listing.id} listing={listing} />
              ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-purple-950 text-white">
        <Container className="grid gap-8 py-10 md:grid-cols-[1fr_auto] md:items-center sm:py-12">
          <div>
            <Badge tone="agent-reviewed" dot>
              Trust-first rentals
            </Badge>
            <h2 className="mt-4 text-2xl font-black sm:text-3xl">
              Clear checks. Better decisions.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/70">
              Agent identity review and physical property inspection are independent checks.
              VeriNest shows each status clearly so you know exactly what has been verified.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-white/10 bg-white/5 p-4">
              <ShieldCheck className="h-5 w-5 text-brand-teal-500" aria-hidden="true" />
              <p className="mt-2 text-sm font-bold">Identity review</p>
              <p className="mt-1 text-xs text-white/60">Reviewed separately</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-4">
              <Clock3 className="h-5 w-5 text-brand-gold-500" aria-hidden="true" />
              <p className="mt-2 text-sm font-bold">Inspection</p>
              <p className="mt-1 text-xs text-white/60">Recorded honestly</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="py-10 text-center sm:py-14">
          <SlidersHorizontal className="mx-auto h-7 w-7 text-brand-purple-900" aria-hidden="true" />
          <h2 className="mt-3 text-2xl font-black text-brand-purple-950">
            Have a property to list?
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-500">
            Submit accurate property details and photos for administrator review.
          </p>
          <Button
            variant="primary"
            className="mt-5"
            onClick={() => navigate("/submit-property")}
          >
            Submit a property
          </Button>
        </Container>
      </section>
    </main>
  );
}
