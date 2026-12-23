import { Bath, BedDouble, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";

function formatListingAmount(value) {
  if (value === undefined || value === null || value === "") return "";
  const numericValue = Number(String(value).replaceAll(",", ""));
  if (!Number.isFinite(numericValue)) return String(value);

  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(numericValue);
}

export function PropertyCard({
  listing,
  to,
  showVerificationStatuses = false,
}) {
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
  const identityVerified = identityStatus === "Verified";
  const inspectionVerified = inspectionStatus === "Verified";
  const destination = to === undefined ? `/properties/${listing.id}` : to;
  const image = Array.isArray(listing.images)
    ? listing.images.find(
        (item) => typeof item === "string" && item.trim() !== "",
      )
    : typeof listing.image === "string" && listing.image.trim() !== ""
      ? listing.image
      : "";
  const amount =
    listing.transactionType === "Sale"
      ? listing.salePrice ?? listing.price
      : listing.rent;
  const amountLabel =
    listing.transactionType === "Sale" ? "Sale price" : "Annual rent";

  return (
    <Card
      as={destination ? Link : "article"}
      {...(destination ? { to: destination } : {})}
      className={`block min-w-[17rem] overflow-hidden sm:min-w-0 ${
        destination
          ? "transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-purple-600/30"
          : ""
      }`}
    >
      <div className="relative h-44 overflow-hidden sm:h-48">
        {image ? (
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="grid h-full place-items-center bg-slate-100 text-sm font-semibold text-slate-500">
            Image unavailable
          </div>
        )}
        <Badge tone="neutral" className="absolute left-3 top-3 bg-white shadow-card">
          Sample listing
        </Badge>
      </div>

      <div className="p-4">
        {amount !== undefined && amount !== null && amount !== "" ? (
          <p
            className="text-lg font-black text-brand-purple-900"
            aria-label={`${amountLabel}: ${formatListingAmount(amount)}`}
          >
            {formatListingAmount(amount)}
            {listing.transactionType !== "Sale" && (
              <span className="ml-1 text-xs font-medium text-slate-500">/year</span>
            )}
          </p>
        ) : null}
        <h3 className="mt-1 font-bold text-slate-900">{listing.title}</h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {listing.area}, Ilorin
        </p>
        <div className="mt-3 flex gap-4 text-xs font-medium text-slate-600">
          <span className="flex items-center gap-1">
            <BedDouble className="h-4 w-4" aria-hidden="true" />
            {listing.bedrooms} beds
          </span>
          <span className="flex items-center gap-1">
            <Bath className="h-4 w-4" aria-hidden="true" />
            {listing.bathrooms} baths
          </span>
        </div>
        {showVerificationStatuses && (
          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
            <Badge tone={identityVerified ? "agent-reviewed" : "agent-not-reviewed"}>
              Agent identity: {identityLabel}
            </Badge>
            <Badge tone={inspectionVerified ? "inspected" : "not-inspected"}>
              Physical inspection: {inspectionLabel}
            </Badge>
          </div>
        )}
      </div>
    </Card>
  );
}
