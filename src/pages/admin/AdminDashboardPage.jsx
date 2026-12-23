import {
  Clock3,
  FileCheck2,
  Layers3,
  RotateCcw,
  ShieldAlert,
  XCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { AdminMetricCard } from "../../components/admin/AdminMetricCard";
import { AdminStatusBadge } from "../../components/admin/AdminStatusBadge";
import { useAdminManagement } from "../../context/AdminManagementContext";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";

export function AdminDashboardPage() {
  const { listings, activity } = useAdminManagement();
  const total = listings.length;
  const published = listings.filter(
    (listing) => listing.publicationStatus === "Published",
  ).length;
  const pending = listings.filter(
    (listing) => listing.publicationStatus === "Pending review",
  ).length;
  const rejected = listings.filter(
    (listing) => listing.publicationStatus === "Rejected",
  ).length;
  const returnedForCorrection = listings.filter(
    (listing) => listing.publicationStatus === "Returned for Correction",
  ).length;
  const identityReviews = listings.filter(
    (listing) =>
      listing.agentIdentityReviewStatus !== "Verified",
  ).length;
  const physicalInspections = listings.filter(
    (listing) =>
      listing.physicalInspectionStatus !== "Verified",
  ).length;

  return (
    <div>
      <div className="mb-6">
        <Badge tone="pending" dot>
          Demonstration mode
        </Badge>
        <h1 className="mt-3 text-2xl font-black text-brand-purple-950 sm:text-3xl">
          Admin dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Overview of the existing demonstration listing records.
        </p>
      </div>

      <section
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
        aria-label="Listing metrics"
      >
        <AdminMetricCard
          label="Total properties"
          value={total}
          description="Existing demonstration records"
          icon={Layers3}
        />
        <AdminMetricCard
          label="Published properties"
          value={published}
          description="Visible through public property routes"
          icon={FileCheck2}
        />
        <AdminMetricCard
          label="Pending properties"
          value={pending}
          description="Awaiting listing review"
          icon={Clock3}
        />
        <AdminMetricCard
          label="Rejected properties"
          value={rejected}
          description="Listings declined during review"
          icon={XCircle}
        />
        <AdminMetricCard
          label="Returned for correction"
          value={returnedForCorrection}
          description="Listings awaiting updated information"
          icon={RotateCcw}
        />
        <AdminMetricCard
          label="Agent identity reviews"
          value={identityReviews}
          description="Records awaiting identity confirmation"
          icon={ShieldAlert}
        />
        <AdminMetricCard
          label="Physical inspections"
          value={physicalInspections}
          description="Records awaiting inspection confirmation"
          icon={ShieldAlert}
        />
      </section>

      <section className="mt-6 rounded-[var(--radius-lg)] border border-slate-100 bg-white p-5 shadow-card">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-black text-slate-950">
              Recent listing activity
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Grounded in the current sample records
            </p>
          </div>
          <Button as={Link} to="/admin/properties" variant="secondary" size="sm">
            Manage properties
          </Button>
        </div>

        {activity.length > 0 ? (
          <ul className="mt-5 divide-y divide-slate-100">
            {activity.slice(0, 5).map((entry) => (
              <li
                key={entry.id}
                className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-slate-900">
                    {entry.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {entry.message}
                  </p>
                </div>
                <AdminStatusBadge status={entry.status} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-5 text-sm text-slate-500">
            No listing activity is available.
          </p>
        )}
      </section>
    </div>
  );
}
