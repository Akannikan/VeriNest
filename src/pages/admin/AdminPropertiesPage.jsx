import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";
import { AdminPropertyTable } from "../../components/admin/AdminPropertyTable";
import { AdminStatusBadge } from "../../components/admin/AdminStatusBadge";
import { useAdminManagement } from "../../context/AdminManagementContext";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";

export function AdminPropertiesPage() {
  const { listings } = useAdminManagement();
  const [search, setSearch] = useState("");
  const [publicationStatus, setPublicationStatus] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [listingType, setListingType] = useState("");

  const propertyTypes = useMemo(
    () =>
      [...new Set(listings.map((listing) => listing.propertyType).filter(Boolean))].sort(),
    [listings],
  );

  const filteredListings = useMemo(() => {
    const query = search.trim().toLowerCase();
    return listings.filter((listing) => {
      const matchesSearch =
        !query ||
        `${listing.id} ${listing.title} ${listing.area}`
          .toLowerCase()
          .includes(query);
      return (
        matchesSearch &&
        (!publicationStatus ||
          listing.publicationStatus === publicationStatus) &&
        (!propertyType || listing.propertyType === propertyType) &&
        (!listingType || listing.transactionType === listingType)
      );
    });
  }, [listings, search, publicationStatus, propertyType, listingType]);

  function resetFilters() {
    setSearch("");
    setPublicationStatus("");
    setPropertyType("");
    setListingType("");
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-black text-brand-purple-950 sm:text-3xl">
          Property management
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Search and review existing demonstration property records.
        </p>
      </div>

      <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-4 shadow-card sm:p-5">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(15rem,1fr)_repeat(3,minmax(10rem,0.45fr))]">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <Input
              label="Search properties"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="ID, title or location"
              className="pt-0 [&>input]:pl-10"
            />
          </div>
          <Select
            label="Publication status"
            value={publicationStatus}
            onChange={(event) => setPublicationStatus(event.target.value)}
          >
            <option value="">All statuses</option>
            <option value="Published">Published</option>
            <option value="Pending review">Pending review</option>
            <option value="Rejected">Rejected</option>
            <option value="Draft">Draft</option>
          </Select>
          <Select
            label="Property type"
            value={propertyType}
            onChange={(event) => setPropertyType(event.target.value)}
          >
            <option value="">All types</option>
            {propertyTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </Select>
          <Select
            label="Listing type"
            value={listingType}
            onChange={(event) => setListingType(event.target.value)}
          >
            <option value="">All listing types</option>
            <option value="Rent">Rent</option>
            <option value="Sale">Sale</option>
          </Select>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-sm text-slate-500" aria-live="polite">
            {filteredListings.length}{" "}
            {filteredListings.length === 1 ? "property" : "properties"}
          </p>
          <Button type="button" variant="ghost" size="sm" onClick={resetFilters}>
            Reset filters
          </Button>
        </div>
      </section>

      <section className="mt-6">
        <AdminPropertyTable listings={filteredListings} />
      </section>
    </div>
  );
}
