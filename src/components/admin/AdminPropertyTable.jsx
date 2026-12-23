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

function PropertyActions({ listing }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        as={Link}
        to={`/admin/properties/${listing.id}`}
        variant="secondary"
        size="sm"
      >
        View details
      </Button>
      <Button
        as={Link}
        to={`/admin/reviews/${listing.id}`}
        variant="ghost"
        size="sm"
      >
        Review listing
      </Button>
    </div>
  );
}

function PropertyStatus({ status }) {
  return status ? <AdminStatusBadge status={status} /> : "Not provided";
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
    <>
      <div className="space-y-3 lg:hidden">
        {listings.map((listing) => (
          <article
            key={listing.id}
            className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-4 shadow-card"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-500">{listing.id}</p>
                <h2 className="mt-1 break-words font-black text-slate-950">
                  {listing.title || "Not provided"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {listing.area || "Not provided"}
                </p>
              </div>
              <PropertyStatus status={listing.publicationStatus} />
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-xs text-slate-500">Property type</dt>
                <dd className="mt-1 font-semibold text-slate-800">
                  {listing.propertyType || "Not provided"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Listing type</dt>
                <dd className="mt-1 font-semibold text-slate-800">
                  {listing.transactionType || "Not provided"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Price</dt>
                <dd className="mt-1 font-semibold text-slate-800">
                  {formatAmount(listing)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Identity review</dt>
                <dd className="mt-1">
                  <PropertyStatus status={listing.agentIdentityReviewStatus} />
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs text-slate-500">Physical inspection</dt>
                <dd className="mt-1">
                  <PropertyStatus status={listing.physicalInspectionStatus} />
                </dd>
              </div>
            </dl>
            <div className="mt-4">
              <PropertyActions listing={listing} />
            </div>
          </article>
        ))}
      </div>

      <div className="hidden overflow-x-auto rounded-[var(--radius-lg)] border border-slate-100 bg-white shadow-card lg:block">
        <table className="w-full min-w-[1020px] border-collapse text-left text-sm">
          <thead className="bg-neutral-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th scope="col" className="px-4 py-3">Property ID</th>
              <th scope="col" className="px-4 py-3">Title</th>
              <th scope="col" className="px-4 py-3">Location</th>
              <th scope="col" className="px-4 py-3">Property type</th>
              <th scope="col" className="px-4 py-3">Listing type</th>
              <th scope="col" className="px-4 py-3">Price</th>
              <th scope="col" className="px-4 py-3">Publication</th>
              <th scope="col" className="px-4 py-3">Identity review</th>
              <th scope="col" className="px-4 py-3">Inspection</th>
              <th scope="col" className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {listings.map((listing) => (
              <tr key={listing.id} className="align-top">
                <td className="whitespace-nowrap px-4 py-4 font-bold text-slate-700">
                  {listing.id}
                </td>
                <td className="max-w-48 px-4 py-4 font-semibold text-slate-950">
                  {listing.title || "Not provided"}
                </td>
                <td className="px-4 py-4 text-slate-600">{listing.area || "Not provided"}</td>
                <td className="px-4 py-4 text-slate-600">{listing.propertyType || "Not provided"}</td>
                <td className="px-4 py-4 text-slate-600">{listing.transactionType || "Not provided"}</td>
                <td className="whitespace-nowrap px-4 py-4 text-slate-700">{formatAmount(listing)}</td>
                <td className="px-4 py-4"><PropertyStatus status={listing.publicationStatus} /></td>
                <td className="px-4 py-4"><PropertyStatus status={listing.agentIdentityReviewStatus} /></td>
                <td className="px-4 py-4"><PropertyStatus status={listing.physicalInspectionStatus} /></td>
                <td className="px-4 py-4">
                  <div className="flex min-w-32 flex-col items-start gap-1">
                    <Link
                      to={`/admin/properties/${listing.id}`}
                      className="font-bold text-brand-purple-800 hover:underline"
                    >
                      View details
                    </Link>
                    <Link
                      to={`/admin/reviews/${listing.id}`}
                      className="font-bold text-slate-600 hover:underline"
                    >
                      Review listing
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
