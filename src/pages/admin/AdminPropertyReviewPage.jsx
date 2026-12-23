import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { useAdminManagement } from "../../context/AdminManagementContext";

export function AdminPropertyReviewPage() {
  const { listingId } = useParams();
  const { listings } = useAdminManagement();
  const listing = listings.find((item) => item.id === listingId);

  return (
    <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white px-6 py-10 shadow-card">
      <Button
        as={Link}
        to={listing ? `/admin/properties/${listing.id}` : "/admin/properties"}
        variant="ghost"
        size="sm"
        className="-ml-3"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {listing ? "Back to property details" : "Back to property management"}
      </Button>
      {listing ? (
        <>
          <p className="mt-6 text-xs font-bold uppercase tracking-wide text-slate-500">
            {listing.id}
          </p>
          <h1 className="mt-1 text-2xl font-black text-brand-purple-950">
            Review: {listing.title || "Not provided"}
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Property review actions will be available in Stage 3.
          </p>
        </>
      ) : (
        <>
          <h1 className="mt-6 text-2xl font-black text-brand-purple-950">
            Property not found
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            No property record matches ID {listingId}.
          </p>
        </>
      )}
    </section>
  );
}
