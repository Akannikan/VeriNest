import { useEffect, useState } from "react";
import { ArrowLeft, Bath, BedDouble, Building2, MapPin } from "lucide-react";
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
  return (
    <div className="min-w-0 rounded-lg bg-neutral-50 p-3">
      <dt className="flex items-center gap-1 text-xs text-slate-500">
        {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
        {label}
      </dt>
      <dd className="mt-1 break-words font-bold text-slate-900">
        {value === undefined || value === null || value === ""
          ? "Not provided"
          : value}
      </dd>
    </div>
  );
}

export function AdminPropertyDetailsPage() {
  const { listingId } = useParams();
  const { listings } = useAdminManagement();
  const listing = listings.find((item) => item.id === listingId);
  const [unavailableImages, setUnavailableImages] = useState({});

  useEffect(() => {
    setUnavailableImages({});
  }, [listingId]);

  if (!listing) {
    return (
      <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white px-6 py-12 text-center shadow-card">
        <h1 className="text-2xl font-black text-brand-purple-950">Property not found</h1>
        <p className="mt-2 text-sm text-slate-600">
          No property record matches ID {listingId}.
        </p>
        <Button as={Link} to="/admin/properties" variant="secondary" className="mt-6">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to property management
        </Button>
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

  return (
    <div>
      <Button
        as={Link}
        to="/admin/properties"
        variant="ghost"
        size="sm"
        className="mb-5 -ml-3"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to property management
      </Button>

      <header className="mb-6">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
          {listing.id}
        </p>
        <h1 className="mt-1 text-2xl font-black text-brand-purple-950 sm:text-3xl">
          {listing.title || "Not provided"}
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
              <Detail label="Location" value={listing.area} icon={MapPin} />
              <Detail label="Property type" value={listing.propertyType} icon={Building2} />
              <Detail label="Bedrooms" value={listing.bedrooms} icon={BedDouble} />
              <Detail label="Bathrooms" value={listing.bathrooms} icon={Bath} />
              <Detail label="Listing type" value={listing.transactionType} />
              <Detail
                label={priceLabel}
                value={formatAmount(price)}
              />
              <div className="col-span-2 rounded-lg bg-neutral-50 p-3 sm:col-span-3">
                <dt className="text-xs text-slate-500">Available features</dt>
                <dd className="mt-1 break-words font-bold text-slate-900">
                  {features || "Not provided"}
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-5 shadow-card sm:p-6">
            <h2 className="text-xl font-black text-slate-950">Description</h2>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">
              {listing.description || "Not provided"}
            </p>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-5 shadow-card">
            <h2 className="text-lg font-black text-slate-950">Review status</h2>
            <dl className="mt-4 space-y-4">
              <div>
                <dt className="mb-1 text-xs text-slate-500">Publication status</dt>
                <dd>
                  {listing.publicationStatus ? (
                    <AdminStatusBadge status={listing.publicationStatus} />
                  ) : "Not provided"}
                </dd>
              </div>
              <div>
                <dt className="mb-1 text-xs text-slate-500">Agent identity review</dt>
                <dd>
                  {listing.agentIdentityReviewStatus ? (
                    <AdminStatusBadge status={listing.agentIdentityReviewStatus} />
                  ) : "Not provided"}
                </dd>
              </div>
              <div>
                <dt className="mb-1 text-xs text-slate-500">Physical inspection</dt>
                <dd>
                  {listing.physicalInspectionStatus ? (
                    <AdminStatusBadge status={listing.physicalInspectionStatus} />
                  ) : "Not provided"}
                </dd>
              </div>
            </dl>
            <Button
              as={Link}
              to={`/admin/reviews/${listing.id}`}
              variant="secondary"
              className="mt-6 w-full"
            >
              Go to property review
            </Button>
          </section>
        </aside>
      </div>
    </div>
  );
}
