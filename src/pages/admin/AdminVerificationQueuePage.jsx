import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AdminStatusBadge } from "../../components/admin/AdminStatusBadge";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { useAdminManagement } from "../../context/AdminManagementContext";

const identityStatuses = [
  "Not reviewed",
  "Details reviewed",
  "Pending review",
  "Verified",
  "Rejected",
];

const inspectionStatuses = [
  "Not inspected",
  "Inspected",
  "Inspection scheduled",
  "Inspection in progress",
  "Verified",
  "Failed",
];

export function AdminVerificationQueuePage() {
  const { listings } = useAdminManagement();
  const [search, setSearch] = useState("");
  const [process, setProcess] = useState("");
  const [status, setStatus] = useState("");

  const filteredListings = useMemo(() => {
    const query = search.trim().toLowerCase();
    return listings.filter((listing) => {
      const matchesSearch =
        !query ||
        listing.id.toLowerCase().includes(query) ||
        (listing.title || "").toLowerCase().includes(query) ||
        (listing.area || "").toLowerCase().includes(query);
      const matchesProcess =
        !process ||
        process === "Agent identity" ||
        process === "Physical inspection";
      const matchesStatus =
        !status ||
        (process === "Agent identity"
          ? listing.agentIdentityReviewStatus === status
          : process === "Physical inspection"
            ? listing.physicalInspectionStatus === status
            : listing.agentIdentityReviewStatus === status ||
              listing.physicalInspectionStatus === status);
      return matchesSearch && matchesProcess && matchesStatus;
    });
  }, [listings, search, process, status]);

  function processNeedsAttention(listing) {
    const identityNeedsAttention =
      listing.agentIdentityReviewStatus !== "Verified";
    const inspectionNeedsAttention =
      listing.physicalInspectionStatus !== "Verified";
    return { identityNeedsAttention, inspectionNeedsAttention };
  }

  const statusOptions =
    process === "Agent identity"
      ? identityStatuses
      : process === "Physical inspection"
        ? inspectionStatuses
        : Array.from(new Set([...identityStatuses, ...inspectionStatuses]));

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-black text-brand-purple-950 sm:text-3xl">
          Verification management
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Manage agent identity review and physical property inspection independently.
        </p>
      </header>

      <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-4 shadow-card sm:p-5">
        <div className="grid gap-4 md:grid-cols-3">
          <Input
            label="Search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Property ID, title, or location"
          />
          <Select
            label="Verification process"
            value={process}
            onChange={(event) => {
              setProcess(event.target.value);
              setStatus("");
            }}
          >
            <option value="">All processes</option>
            <option value="Agent identity">Agent identity</option>
            <option value="Physical inspection">Physical inspection</option>
          </Select>
          <Select
            label="Verification status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="">All statuses</option>
            {statusOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </Select>
        </div>
        <p className="mt-4 text-sm text-slate-500" aria-live="polite">
          {filteredListings.length}{" "}
          {filteredListings.length === 1 ? "listing" : "listings"}
        </p>
      </section>

      <section className="mt-6 space-y-3">
        {filteredListings.length === 0 ? (
          <div className="rounded-[var(--radius-lg)] border border-slate-100 bg-white px-6 py-12 text-center">
            <h2 className="text-lg font-black text-slate-950">No verification records found</h2>
            <p className="mt-2 text-sm text-slate-500">
              Try a different search or clear the verification filters.
            </p>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="mt-5"
              onClick={() => {
                setSearch("");
                setProcess("");
                setStatus("");
              }}
            >
              Clear filters
            </Button>
          </div>
        ) : (
          filteredListings.map((listing) => {
            const { identityNeedsAttention, inspectionNeedsAttention } =
              processNeedsAttention(listing);
            return (
              <article
                key={listing.id}
                className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-4 shadow-card sm:p-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-500">{listing.id}</p>
                    <h2 className="mt-1 break-words text-lg font-black text-slate-950">
                      {listing.title || "Not provided"}
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      {listing.area || "Not provided"}
                    </p>
                  </div>
                  <Button
                    as={Link}
                    to={`/admin/verification/${listing.id}`}
                    variant="secondary"
                    size="sm"
                  >
                    Open verification
                  </Button>
                </div>
                <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg bg-neutral-50 p-3">
                    <dt className="text-xs text-slate-500">Agent identity</dt>
                    <dd className="mt-2 flex flex-wrap items-center gap-2">
                      <AdminStatusBadge status={listing.agentIdentityReviewStatus} />
                      {identityNeedsAttention && (
                        <span className="text-xs font-bold text-brand-burgundy-700">
                          Requires attention
                        </span>
                      )}
                    </dd>
                  </div>
                  <div className="rounded-lg bg-neutral-50 p-3">
                    <dt className="text-xs text-slate-500">Physical inspection</dt>
                    <dd className="mt-2 flex flex-wrap items-center gap-2">
                      <AdminStatusBadge status={listing.physicalInspectionStatus} />
                      {inspectionNeedsAttention && (
                        <span className="text-xs font-bold text-brand-burgundy-700">
                          Requires attention
                        </span>
                      )}
                    </dd>
                  </div>
                </dl>
              </article>
            );
          })
        )}
      </section>
    </div>
  );
}
