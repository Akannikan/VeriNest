import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Bath,
  BedDouble,
  Building2,
  MapPin,
  ShieldCheck,
  ArrowLeft,
  MessageCircle,
} from "lucide-react";
import { PropertyCard } from "../../components/public/PropertyCard";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Container } from "../../components/ui/Container";
import { NotFound } from "../../components/NotFound";
import { useAdminManagement } from "../../context/AdminManagementContext";

function formatAmount(value) {
  if (value === undefined || value === null || value === "") return "";
  const numericValue = Number(String(value).replaceAll(",", ""));
  if (!Number.isFinite(numericValue)) return String(value);

  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(numericValue);
}

function getListingImages(listing) {
  if (Array.isArray(listing.images)) {
    const galleryImages = listing.images.filter(
      (image) => typeof image === "string" && image.trim() !== "",
    );
    if (galleryImages.length > 0) return galleryImages;
  }
  return typeof listing.image === "string" && listing.image.trim() !== ""
    ? [listing.image]
    : [];
}

export function PropertyDetailsPage() {
  const { listingId } = useParams();
  const { listings } = useAdminManagement();
  const listing = listings.find(
    (item) =>
      item.id === listingId && item.publicationStatus === "Published",
  );
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [failedImages, setFailedImages] = useState({});

  useEffect(() => {
    setSelectedImageIndex(0);
    setFailedImages({});
  }, [listingId]);

  if (!listing) {
    return <NotFound />;
  }

  const images = getListingImages(listing);
  const safeSelectedImageIndex =
    images.length > 0
      ? Math.min(selectedImageIndex, images.length - 1)
      : 0;
  const selectedImage = images[safeSelectedImageIndex];
  const identityStatus = listing.agentIdentityReviewStatus || "Not reviewed";
  const inspectionStatus = listing.physicalInspectionStatus || "Not inspected";
  const identityLabel =
    identityStatus === "Verified"
      ? "Identity verified"
      : identityStatus === "Pending review"
        ? "Identity review pending"
        : identityStatus === "Rejected"
          ? "Identity review rejected"
          : identityStatus === "Details reviewed"
            ? "Details reviewed — outcome not confirmed"
            : "Identity not reviewed";
  const inspectionLabel =
    inspectionStatus === "Verified"
      ? "Inspection verified"
      : inspectionStatus === "Failed"
        ? "Inspection failed"
        : inspectionStatus === "Inspection scheduled"
          ? "Inspection scheduled"
          : inspectionStatus === "Inspection in progress"
            ? "Inspection in progress"
            : inspectionStatus === "Inspected"
              ? "Inspected — outcome not confirmed"
              : "Not inspected";
  const amount =
    listing.transactionType === "Sale"
      ? listing.salePrice ?? listing.price
      : listing.rent;
  const relatedListings = listings.filter(
    (item) =>
      item.publicationStatus === "Published" && item.id !== listing.id,
  );

  return (
    <main className="min-h-[calc(100vh-12rem)] bg-neutral-50">
      <Container className="py-6 sm:py-8">
        <Button
          as={Link}
          to="/properties"
          variant="ghost"
          size="sm"
          className="mb-5 -ml-3"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Browse Properties
        </Button>

        <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-4 shadow-card sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="neutral">Sample listing</Badge>
                <Badge tone="pending">{listing.transactionType}</Badge>
              </div>
              <h1 className="mt-3 text-2xl font-black text-brand-purple-950 sm:text-3xl">
                {listing.title}
              </h1>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-600">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {listing.area}, Ilorin
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500">
                Listing ID: {listing.id}
              </p>
            </div>
            {amount && (
              <div className="lg:text-right">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  {listing.transactionType === "Sale"
                    ? "Sale price"
                    : "Annual rent"}
                </p>
                <p className="mt-1 text-2xl font-black text-brand-purple-900">
                  {formatAmount(amount)}
                </p>
              </div>
            )}
          </div>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(18rem,0.75fr)]">
          <div className="min-w-0 space-y-6">
            <section
              className="overflow-hidden rounded-[var(--radius-lg)] border border-slate-100 bg-white shadow-card"
              aria-label="Property image gallery"
            >
              <div className="h-64 bg-slate-100 sm:h-[28rem]">
                {selectedImage && !failedImages[safeSelectedImageIndex] ? (
                  <img
                    src={selectedImage}
                    alt={`${listing.title} in ${listing.area}`}
                    className="h-full w-full object-cover"
                    onError={() =>
                      setFailedImages((current) => ({
                        ...current,
                        [safeSelectedImageIndex]: true,
                      }))
                    }
                  />
                ) : (
                  <div className="grid h-full place-items-center px-6 text-center">
                    <div>
                      <Building2
                        className="mx-auto h-10 w-10 text-slate-300"
                        aria-hidden="true"
                      />
                      <p className="mt-3 text-sm font-bold text-slate-600">
                        Property image unavailable
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        This sample listing has no available image.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {images.length > 1 && (
                <div
                  className="hide-scrollbar flex gap-2 overflow-x-auto p-3"
                  role="group"
                  aria-label="Choose a property image"
                >
                  {images.map((image, index) => (
                    <button
                      key={`${listing.id}-${image}-${index}`}
                      type="button"
                      aria-label={`View image ${index + 1}`}
                      aria-current={safeSelectedImageIndex === index ? "true" : undefined}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`h-16 w-20 shrink-0 overflow-hidden rounded-[var(--radius-sm)] border-2 bg-slate-100 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-purple-600/30 ${
                        safeSelectedImageIndex === index
                          ? "border-brand-purple-600"
                          : "border-transparent"
                      }`}
                    >
                      {failedImages[index] ? (
                        <span className="grid h-full place-items-center text-[10px] text-slate-500">
                          Unavailable
                        </span>
                      ) : (
                        <img
                          src={image}
                          alt=""
                          className="h-full w-full object-cover"
                          onError={() =>
                            setFailedImages((current) => ({
                              ...current,
                              [index]: true,
                            }))
                          }
                        />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </section>

            <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-5 shadow-card sm:p-6">
              <h2 className="text-xl font-black text-slate-950">Property overview</h2>
              <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {typeof listing.bedrooms === "number" && (
                  <div className="rounded-lg bg-neutral-50 p-3">
                    <dt className="flex items-center gap-1 text-xs text-slate-500">
                      <BedDouble className="h-4 w-4" aria-hidden="true" />
                      Bedrooms
                    </dt>
                    <dd className="mt-1 font-bold text-slate-900">
                      {listing.bedrooms}
                    </dd>
                  </div>
                )}
                {typeof listing.bathrooms === "number" && (
                  <div className="rounded-lg bg-neutral-50 p-3">
                    <dt className="flex items-center gap-1 text-xs text-slate-500">
                      <Bath className="h-4 w-4" aria-hidden="true" />
                      Bathrooms
                    </dt>
                    <dd className="mt-1 font-bold text-slate-900">
                      {listing.bathrooms}
                    </dd>
                  </div>
                )}
                {listing.propertyType && (
                  <div className="rounded-lg bg-neutral-50 p-3">
                    <dt className="text-xs text-slate-500">Property type</dt>
                    <dd className="mt-1 font-bold text-slate-900">
                      {listing.propertyType}
                    </dd>
                  </div>
                )}
                {listing.area && (
                  <div className="rounded-lg bg-neutral-50 p-3">
                    <dt className="text-xs text-slate-500">Location</dt>
                    <dd className="mt-1 font-bold text-slate-900">
                      {listing.area}, Ilorin
                    </dd>
                  </div>
                )}
                {listing.transactionType && (
                  <div className="rounded-lg bg-neutral-50 p-3">
                    <dt className="text-xs text-slate-500">Listing type</dt>
                    <dd className="mt-1 font-bold text-slate-900">
                      {listing.transactionType === "Rent"
                        ? "For rent"
                        : "For sale"}
                    </dd>
                  </div>
                )}
              </dl>
            </section>

            <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-5 shadow-card sm:p-6">
              <h2 className="text-xl font-black text-slate-950">Description</h2>
              {listing.description ? (
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {listing.description}
                </p>
              ) : (
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  This is a demonstration listing. No property description has
                  been provided.
                </p>
              )}
            </section>
          </div>

          <aside className="space-y-6">
            <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-5 shadow-card">
              <h2 className="flex items-center gap-2 text-lg font-black text-slate-950">
                <ShieldCheck className="h-5 w-5 text-brand-purple-700" aria-hidden="true" />
                Verification
              </h2>
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between gap-3 rounded-lg bg-neutral-50 p-3">
                  <span className="text-sm text-slate-600">Agent identity</span>
                  <Badge tone={identityStatus === "Verified" ? "agent-reviewed" : "agent-not-reviewed"}>
                    {identityLabel}
                  </Badge>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-lg bg-neutral-50 p-3">
                  <span className="text-sm text-slate-600">Physical inspection</span>
                  <Badge tone={inspectionStatus === "Verified" ? "inspected" : "not-inspected"}>
                    {inspectionLabel}
                  </Badge>
                </div>
              </div>
            </section>

            <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-5 shadow-card">
              <h2 className="flex items-center gap-2 text-lg font-black text-slate-950">
                <MessageCircle className="h-5 w-5 text-brand-purple-700" aria-hidden="true" />
                Contact agent
              </h2>
              {listing.agentContact ? (
                <p className="mt-3 text-sm text-slate-600">
                  Agent contact information is not currently displayed.
                </p>
              ) : (
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Contact details are unavailable for this demonstration listing.
                  No agent phone number or working contact link has been provided.
                </p>
              )}
            </section>
          </aside>
        </div>

        {relatedListings.length > 0 && (
          <section className="mt-10" aria-labelledby="related-properties-heading">
            <h2
              id="related-properties-heading"
              className="text-xl font-black text-slate-950"
            >
              Related properties
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedListings.map((relatedListing) => (
                <PropertyCard
                  key={relatedListing.id}
                  listing={relatedListing}
                  showVerificationStatuses
                />
              ))}
            </div>
          </section>
        )}
      </Container>
    </main>
  );
}
