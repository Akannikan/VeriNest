import { Link } from "react-router-dom";
import { AdminStatusBadge } from "./AdminStatusBadge";
import { Button } from "../ui/Button";

function formatAmount(listing) {
  const value =
    listing.transactionType === "Sale"
      ? listing.salePrice ?? listing.price
      : listing.rent;
  if (value === undefined || value === null || value === "") return "Not provided";

  const numericValue = Number(String(value).replaceAll(",", ""));
  if (!Number.isFinite(numericValue)) return String(value);

  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(numericValue);
}

export function AdminPropertyTable({ listings }) {
  if (listings.length === 0) {
    return (
      <div className="rounded-[var(--radius-lg)] border border-slate-100 bg-white px-6 py-12 text-center">
        <h2 className="text-lg font-black text-slate-950">No properties found</h2>
        <p className="mt-2 text-sm text-slate-500">
          Try changing the search or filters.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3 lg:hidden">
      {listings.map((listing) => (
        <article
          key={listing.id}
          className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-4 shadow-card"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-500">{listing.id}</p>
              <h2 className="mt-1 font-black text-slate-950">{listing.title}</h2>
              <p className="mt-1 text-sm text-slate-500">{listing.area || "Not provided"}</p>
            </div>
            <AdminStatusBadge status={listing.publicationStatus} />
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="text-xs text-slate-500">Property type</dt>
              <dd className="mt-1 font-semibold text-slate-800">{listing.propertyType || "Not provided"}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Listing type</dt>
              <dd className="mt-1 font-semibold text-slate-800">{listing.transactionType || "Not provided"}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Price</dt>
              <dd className="mt-1 font-semibold text-slate-800">{formatAmount(listing)}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Identity review</dt>
              <dd className="mt-1"><AdminStatusBadge status={listing.agentIdentityReviewStatus} /></dd>
            </div>
            <div className="col-span-2">
              <dt className="text-xs text-slate-500">Physical inspection</dt>
              <dd className="mt-1"><AdminStatusBadge status={listing.physicalInspectionStatus} /></dd>
            </div>
          </dl>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button as={Link} to={`/admin/properties/${listing.id}`} variant="secondary" size="sm">
              View details
            </Button>
            <Button as={Link} to={`/admin/reviews/${listing.id}`} variant="ghost" size="sm">
              Review listing
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}
