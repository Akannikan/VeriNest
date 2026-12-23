import { useMemo, useState } from "react";
import { AdminPropertyTable } from "../../components/admin/AdminPropertyTable";
import { useAdminManagement } from "../../context/AdminManagementContext";
import { Select } from "../../components/ui/Select";

const reviewStatuses = [
  "Pending review",
  "Published",
  "Rejected",
  "Returned for Correction",
];

export function AdminReviewQueuePage() {
  const { listings } = useAdminManagement();
  const [status, setStatus] = useState("");

  const filteredListings = useMemo(
    () =>
      listings.filter(
        (listing) => !status || listing.publicationStatus === status,
      ),
    [listings, status],
  );

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-black text-brand-purple-950 sm:text-3xl">
          Listing reviews
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Review demonstration listings and record a temporary publication decision.
        </p>
      </header>

      <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-4 shadow-card sm:p-5">
        <div className="max-w-sm">
          <Select
            label="Publication status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="">All statuses</option>
            {reviewStatuses.map((reviewStatus) => (
              <option key={reviewStatus} value={reviewStatus}>
                {reviewStatus}
              </option>
            ))}
          </Select>
        </div>
        <p className="mt-4 text-sm text-slate-500" aria-live="polite">
          {filteredListings.length}{" "}
          {filteredListings.length === 1 ? "listing" : "listings"}
        </p>
      </section>

      <section className="mt-6">
        <AdminPropertyTable listings={filteredListings} />
      </section>
    </div>
  );
}
