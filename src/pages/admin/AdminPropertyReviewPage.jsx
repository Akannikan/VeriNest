import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Building2,
  MapPin,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { AdminStatusBadge } from "../../components/admin/AdminStatusBadge";
import { Button } from "../../components/ui/Button";
import { useAdminManagement } from "../../context/AdminManagementContext";

function formatAmount(value) {
  if (value === undefined || value === null || value === "") return "Not provided";
  const numericValue = Number(String(value).replaceAll(",", ""));
  if (!Number.isFinite(numericValue)) return String(value);

  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(numericValue);
}

function getListingImages(listing) {
  const images = Array.isArray(listing.images)
    ? listing.images.filter((image) => typeof image === "string" && image.trim())
    : [];
  if (images.length > 0) return images;
  return typeof listing.image === "string" && listing.image.trim()
    ? [listing.image]
    : [];
}

function Detail({ label, value, icon: Icon }) {
  const isMissing = value === undefined || value === null || value === "";

  return (
    <div className="min-w-0 rounded-lg bg-neutral-50 p-3">
      <dt className="flex items-center gap-1 text-xs text-slate-500">
        {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
        {label}
      </dt>
      <dd className="mt-1 break-words font-bold text-slate-900">
        {isMissing ? "Not provided" : value}
      </dd>
    </div>
  );
}

function StatusDetail({ label, status }) {
  return (
    <div>
      <dt className="mb-1 text-xs text-slate-500">{label}</dt>
      <dd>{status ? <AdminStatusBadge status={status} /> : "Not provided"}</dd>
    </div>
  );
}

export function AdminPropertyReviewPage() {
  const { listingId } = useParams();
  const { listings, updateListing, addActivity } = useAdminManagement();
  const listing = listings.find((item) => item.id === listingId);
  const [rejectionReason, setRejectionReason] = useState("");
  const [correctionExplanation, setCorrectionExplanation] = useState("");
  const [decisionMessage, setDecisionMessage] = useState("");
  const [unavailableImages, setUnavailableImages] = useState({});

  useEffect(() => {
    setRejectionReason("");
    setCorrectionExplanation("");
    setDecisionMessage("");
    setUnavailableImages({});
  }, [listingId]);

  if (!listing) {
    return (
      <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white px-6 py-10 shadow-card">
        <Button
          as={Link}
          to="/admin/reviews"
          variant="ghost"
          size="sm"
          className="-ml-3"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to listing reviews
        </Button>
        <h1 className="mt-6 text-2xl font-black text-brand-purple-950">
          Property not found
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          No property record matches ID {listingId}.
        </p>
      </section>
    );
  }

  const images = getListingImages(listing);
  const price = listing.transactionType === "Sale"
    ? listing.salePrice ?? listing.price
    : listing.transactionType === "Rent"
      ? listing.rent
      : undefined;
  const priceLabel = listing.transactionType === "Sale"
    ? "Sale price"
    : listing.transactionType === "Rent"
      ? "Annual rent"
      : "Price";
  const features = Array.isArray(listing.features)
    ? listing.features.filter(Boolean).join(", ")
    : listing.features;
  const contact =
    listing.agentContact && typeof listing.agentContact === "object"
      ? listing.agentContact
      : {};
  const contactDetails = [
    { label: "Agent or owner", value: listing.agentName || contact.name },
    { label: "Phone", value: listing.phone || contact.phone },
    { label: "Email", value: listing.email || contact.email },
  ];

  function recordDecision(status, noteField, note, activityMessage) {
    updateListing(listing.id, {
      publicationStatus: status,
      ...(noteField ? { [noteField]: note } : {}),
    });
    addActivity({
      listingId: listing.id,
      title: listing.title,
      status,
      message: activityMessage,
      type: "status",
    });
    setDecisionMessage(`${listing.id} is now ${status}.`);
    setRejectionReason("");
    setCorrectionExplanation("");
  }

  function approveListing() {
    recordDecision(
      "Published",
      null,
      "",
      `${listing.id} was approved for publication.`,
    );
  }

  function rejectListing(event) {
    event.preventDefault();
    const reason = rejectionReason.trim();
    if (!reason) return;

    recordDecision(
      "Rejected",
      "rejectionReason",
      reason,
      `${listing.id} was rejected: ${reason}`,
    );
  }

  function returnListing(event) {
    event.preventDefault();
    const explanation = correctionExplanation.trim();
    if (!explanation) return;

    recordDecision(
      "Returned for Correction",
      "correctionExplanation",
      explanation,
      `${listing.id} was returned for correction: ${explanation}`,
    );
  }

  return (
    <div>
      <Button
        as={Link}
        to="/admin/reviews"
        variant="ghost"
        size="sm"
        className="mb-5 -ml-3"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to listing reviews
      </Button>

      <header className="mb-6">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
          {listing.id}
        </p>
        <h1 className="mt-1 text-2xl font-black text-brand-purple-950 sm:text-3xl">
          Review: {listing.title || "Not provided"}
        </h1>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-600">
          <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
          {listing.area || "Not provided"}
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.8fr)]">
        <div className="min-w-0 space-y-6">
          <section
            className="overflow-hidden rounded-[var(--radius-lg)] border border-slate-100 bg-white shadow-card"
            aria-label="Property images"
          >
            {images.length > 0 ? (
              <div className="grid gap-2 p-2 sm:grid-cols-2">
                {images.map((image, index) => (
                  <div
                    key={`${listing.id}-${image}-${index}`}
                    className="h-56 overflow-hidden rounded-lg bg-slate-100 sm:h-64"
                  >
                    {unavailableImages[index] ? (
                      <div className="grid h-full place-items-center px-4 text-center text-sm text-slate-500">
                        Property image unavailable
                      </div>
                    ) : (
                      <img
                        src={image}
                        alt={`${listing.title || "Property"} image ${index + 1}`}
                        className="h-full w-full object-cover"
                        onError={() =>
                          setUnavailableImages((current) => ({
                            ...current,
                            [index]: true,
                          }))
                        }
                      />
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid min-h-56 place-items-center bg-slate-50 text-sm text-slate-500">
                Not provided
              </div>
            )}
          </section>

          <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-5 shadow-card sm:p-6">
            <h2 className="text-xl font-black text-slate-950">Property information</h2>
            <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <Detail label="Title" value={listing.title} />
              <Detail label="Location" value={listing.area} icon={MapPin} />
              <Detail label="Property type" value={listing.propertyType} icon={Building2} />
              <Detail label="Bedrooms" value={listing.bedrooms} icon={BedDouble} />
              <Detail label="Bathrooms" value={listing.bathrooms} icon={Bath} />
              <Detail label="Listing type" value={listing.transactionType} />
              <Detail label={priceLabel} value={formatAmount(price)} />
              <div className="col-span-2 rounded-lg bg-neutral-50 p-3 sm:col-span-3">
                <dt className="text-xs text-slate-500">Features</dt>
                <dd className="mt-1 break-words font-bold text-slate-900">
                  {features || "Not provided"}
                </dd>
              </div>
            </dl>
            <div className="mt-5 border-t border-slate-100 pt-4">
              <h3 className="text-sm font-bold text-slate-800">Description</h3>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                {listing.description || "Not provided"}
              </p>
            </div>
          </section>

          <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-5 shadow-card sm:p-6">
            <h2 className="text-lg font-black text-slate-950">Agent contact information</h2>
            <dl className="mt-4 grid gap-3 sm:grid-cols-3">
              {contactDetails.map(({ label, value }) => (
                <Detail key={label} label={label} value={value} />
              ))}
            </dl>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-5 shadow-card">
            <h2 className="text-lg font-black text-slate-950">Current status</h2>
            <dl className="mt-4 space-y-4">
              <StatusDetail
                label="Publication status"
                status={listing.publicationStatus}
              />
              <StatusDetail
                label="Agent identity review status"
                status={listing.agentIdentityReviewStatus}
              />
              <StatusDetail
                label="Physical inspection status"
                status={listing.physicalInspectionStatus}
              />
            </dl>
            <p className="mt-4 text-xs leading-5 text-slate-500">
              Publication approval does not verify agent identity or confirm a physical inspection.
            </p>
            {listing.publicationStatus === "Published" && (
              <Button
                as={Link}
                to={`/properties/${listing.id}`}
                variant="ghost"
                className="mt-4 w-full"
              >
                View public listing
              </Button>
            )}
          </section>

          {(listing.rejectionReason || listing.correctionExplanation) && (
            <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-5 shadow-card">
              <h2 className="text-lg font-black text-slate-950">Review notes</h2>
              {listing.rejectionReason && (
                <div className="mt-3">
                  <h3 className="text-xs font-bold text-slate-600">Rejection reason</h3>
                  <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                    {listing.rejectionReason}
                  </p>
                </div>
              )}
              {listing.correctionExplanation && (
                <div className="mt-3">
                  <h3 className="text-xs font-bold text-slate-600">
                    Correction explanation
                  </h3>
                  <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                    {listing.correctionExplanation}
                  </p>
                </div>
              )}
            </section>
          )}

          <section className="space-y-4 rounded-[var(--radius-lg)] border border-slate-100 bg-white p-5 shadow-card">
            <h2 className="text-lg font-black text-slate-950">Review decision</h2>
            <Button type="button" className="w-full" onClick={approveListing}>
              Approve and publish
            </Button>

            <form onSubmit={rejectListing} className="space-y-2 border-t border-slate-100 pt-4">
              <label
                htmlFor="rejection-reason"
                className="block text-sm font-bold text-slate-800"
              >
                Rejection reason
              </label>
              <textarea
                id="rejection-reason"
                required
                rows={3}
                value={rejectionReason}
                onChange={(event) => setRejectionReason(event.target.value)}
                className="w-full rounded-[var(--radius-md)] border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-brand-purple-600 focus:ring-3 focus:ring-brand-purple-100"
                placeholder="Explain why this listing is rejected"
              />
              <Button
                type="submit"
                variant="danger"
                className="w-full"
                disabled={!rejectionReason.trim()}
              >
                Reject listing
              </Button>
            </form>

            <form onSubmit={returnListing} className="space-y-2 border-t border-slate-100 pt-4">
              <label
                htmlFor="correction-explanation"
                className="block text-sm font-bold text-slate-800"
              >
                Correction explanation
              </label>
              <textarea
                id="correction-explanation"
                required
                rows={3}
                value={correctionExplanation}
                onChange={(event) => setCorrectionExplanation(event.target.value)}
                className="w-full rounded-[var(--radius-md)] border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-brand-purple-600 focus:ring-3 focus:ring-brand-purple-100"
                placeholder="Describe the information that needs correction"
              />
              <Button
                type="submit"
                variant="secondary"
                className="w-full"
                disabled={!correctionExplanation.trim()}
              >
                Return for correction
              </Button>
            </form>
            {decisionMessage && (
              <p role="status" className="text-sm font-semibold text-brand-purple-800">
                {decisionMessage}
              </p>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
