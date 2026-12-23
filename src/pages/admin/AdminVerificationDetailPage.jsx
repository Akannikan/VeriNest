import { useEffect, useState } from "react";
import { ArrowLeft, Bath, BedDouble, Building2, MapPin } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { AdminStatusBadge } from "../../components/admin/AdminStatusBadge";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Textarea } from "../../components/ui/Textarea";
import { useAdminManagement } from "../../context/AdminManagementContext";

function Detail({ label, value }) {
  return (
    <div className="rounded-lg bg-neutral-50 p-3">
      <dt className="text-xs text-slate-500">{label}</dt>
      <dd className="mt-1 break-words font-bold text-slate-900">
        {value === undefined || value === null || value === "" ? "Not provided" : value}
      </dd>
    </div>
  );
}

function getListingImages(listing) {
  if (Array.isArray(listing.images)) {
    const images = listing.images.filter((image) => typeof image === "string" && image.trim());
    if (images.length > 0) return images;
  }
  return typeof listing.image === "string" && listing.image.trim() ? [listing.image] : [];
}

function formatAppointment(value) {
  if (!value) return "Not provided";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function AdminVerificationDetailPage() {
  const { listingId } = useParams();
  const {
    listings,
    updateAgentIdentityReview,
    updatePhysicalInspection,
    addActivity,
  } = useAdminManagement();
  const listing = listings.find((item) => item.id === listingId);
  const [identityNotes, setIdentityNotes] = useState("");
  const [rejectionExplanation, setRejectionExplanation] = useState("");
  const [inspectionNotes, setInspectionNotes] = useState("");
  const [appointmentDateTime, setAppointmentDateTime] = useState("");
  const [failureExplanation, setFailureExplanation] = useState("");
  const [identityMessage, setIdentityMessage] = useState("");
  const [inspectionMessage, setInspectionMessage] = useState("");
  const [identityError, setIdentityError] = useState("");
  const [inspectionError, setInspectionError] = useState("");

  useEffect(() => {
    if (!listing) return;
    setIdentityNotes(listing.agentIdentityReviewNotes || "");
    setRejectionExplanation(listing.agentIdentityRejectionExplanation || "");
    setInspectionNotes(listing.inspectionNotes || "");
    setAppointmentDateTime(listing.inspectionAppointmentDateTime || "");
    setFailureExplanation(listing.inspectionFailureExplanation || "");
  }, [listingId, listing]);

  if (!listing) {
    return (
      <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white px-6 py-12 text-center shadow-card">
        <h1 className="text-2xl font-black text-brand-purple-950">Property not found</h1>
        <p className="mt-2 text-sm text-slate-600">
          No property record matches ID {listingId}.
        </p>
        <Button as={Link} to="/admin/verification" variant="secondary" className="mt-6">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to verification
        </Button>
      </section>
    );
  }

  const images = getListingImages(listing);
  const contact = listing.agentContact && typeof listing.agentContact === "object"
    ? listing.agentContact
    : {};
  const identityDocuments = Array.isArray(listing.identityDocuments)
    ? listing.identityDocuments.filter((item) => item)
    : [];

  function recordIdentity(status, options = {}) {
    updateAgentIdentityReview(listing.id, {
      status,
      reviewNotes: options.reviewNotes ?? identityNotes,
      rejectionExplanation: options.rejectionExplanation,
    });
    const message = status
      ? `${listing.id} agent identity is now ${status}.`
      : `${listing.id} agent identity notes updated.`;
    setIdentityMessage(message);
    addActivity({
      listingId: listing.id,
      title: listing.title,
      status: status || listing.agentIdentityReviewStatus,
      message,
      type: "verification",
    });
  }

  function moveIdentityToPending() {
    setIdentityError("");
    recordIdentity("Pending review");
  }

  function verifyIdentity() {
    setIdentityError("");
    recordIdentity("Verified", { rejectionExplanation: "" });
  }

  function rejectIdentity(event) {
    event.preventDefault();
    const explanation = rejectionExplanation.trim();
    if (!explanation) {
      setIdentityError("An explanation is required when rejecting an identity.");
      return;
    }
    setIdentityError("");
    recordIdentity("Rejected", { rejectionExplanation: explanation });
  }

  function saveIdentityNotes(event) {
    event.preventDefault();
    setIdentityError("");
    recordIdentity(undefined);
  }

  function recordInspection(status, options = {}) {
    updatePhysicalInspection(listing.id, {
      status,
      appointmentDateTime: options.appointmentDateTime ?? appointmentDateTime,
      inspectionNotes: options.inspectionNotes ?? inspectionNotes,
      failureExplanation: options.failureExplanation,
    });
    const message = status
      ? `${listing.id} physical inspection is now ${status}.`
      : `${listing.id} inspection schedule or notes updated.`;
    setInspectionMessage(message);
    addActivity({
      listingId: listing.id,
      title: listing.title,
      status: status || listing.physicalInspectionStatus,
      message,
      type: "verification",
    });
  }

  function scheduleInspection(event) {
    event.preventDefault();
    if (!appointmentDateTime) {
      setInspectionError("A date and time are required to schedule an inspection.");
      return;
    }
    setInspectionError("");
    recordInspection("Inspection scheduled");
  }

  function updateAppointment(event) {
    event.preventDefault();
    if (!appointmentDateTime) {
      setInspectionError("A date and time are required for the appointment.");
      return;
    }
    setInspectionError("");
    recordInspection(undefined);
  }

  function markInProgress() {
    setInspectionError("");
    recordInspection("Inspection in progress");
  }

  function verifyInspection() {
    setInspectionError("");
    recordInspection("Verified", { failureExplanation: "" });
  }

  function failInspection(event) {
    event.preventDefault();
    const explanation = failureExplanation.trim();
    if (!explanation) {
      setInspectionError("An explanation is required when marking an inspection as failed.");
      return;
    }
    setInspectionError("");
    recordInspection("Failed", { failureExplanation: explanation });
  }

  function saveInspectionNotes(event) {
    event.preventDefault();
    setInspectionError("");
    recordInspection(undefined);
  }

  return (
    <div>
      <Button
        as={Link}
        to="/admin/verification"
        variant="ghost"
        size="sm"
        className="mb-5 -ml-3"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to verification
      </Button>

      <header className="mb-6">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{listing.id}</p>
        <h1 className="mt-1 text-2xl font-black text-brand-purple-950 sm:text-3xl">
          Verification: {listing.title || "Not provided"}
        </h1>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-600">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          {listing.area || "Not provided"}
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="min-w-0 rounded-[var(--radius-lg)] border border-slate-100 bg-white p-5 shadow-card sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h2 className="text-xl font-black text-slate-950">Agent Identity Review</h2>
            <AdminStatusBadge status={listing.agentIdentityReviewStatus} />
          </div>

          <dl className="mt-5 grid gap-3 sm:grid-cols-2">
            <Detail label="Agent or owner" value={listing.agentName || contact.name} />
            <Detail label="Phone" value={listing.phone || contact.phone} />
            <Detail label="Email" value={listing.email || contact.email} />
            <Detail label="Authority" value={listing.agentAuthority || contact.authority} />
          </dl>

          <div className="mt-5 border-t border-slate-100 pt-5">
            <h3 className="text-sm font-black text-slate-900">Available identity or authority documents</h3>
            {identityDocuments.length > 0 ? (
              <ul className="mt-3 list-inside list-disc text-sm text-slate-700">
                {identityDocuments.map((document, index) => (
                  <li key={`${document}-${index}`}>{document}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-slate-500">Not provided</p>
            )}
          </div>

          <form className="mt-5 border-t border-slate-100 pt-5" onSubmit={saveIdentityNotes}>
            <Textarea
              label="Review notes"
              value={identityNotes}
              onChange={(event) => setIdentityNotes(event.target.value)}
              placeholder="Administrative notes visible only in the admin area"
            />
            {listing.agentIdentityRejectionExplanation && (
              <div className="mt-4 rounded-lg bg-brand-burgundy-100 p-3">
                <p className="text-xs font-bold text-brand-burgundy-700">Current rejection explanation</p>
                <p className="mt-1 whitespace-pre-wrap text-sm text-brand-burgundy-700">
                  {listing.agentIdentityRejectionExplanation}
                </p>
              </div>
            )}
            <Button type="submit" variant="secondary" size="sm" className="mt-3">
              Save review notes
            </Button>
          </form>

          <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
            <Button type="button" variant="secondary" size="sm" onClick={moveIdentityToPending}>
              Move to Pending review
            </Button>
            <Button type="button" variant="primary" size="sm" onClick={verifyIdentity}>
              Mark Verified
            </Button>
          </div>

          <form className="mt-4" onSubmit={rejectIdentity}>
            <Textarea
              label="Rejection explanation"
              required
              value={rejectionExplanation}
              error={identityError}
              onChange={(event) => setRejectionExplanation(event.target.value)}
              placeholder="Required when rejecting the identity"
            />
            <Button type="submit" variant="danger" size="sm" className="mt-3">
              Reject identity
            </Button>
          </form>
          {identityMessage && (
            <p className="mt-4 text-sm font-bold text-brand-teal-600" role="status">
              {identityMessage}
            </p>
          )}
        </section>

        <section className="min-w-0 rounded-[var(--radius-lg)] border border-slate-100 bg-white p-5 shadow-card sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h2 className="text-xl font-black text-slate-950">Physical Property Inspection</h2>
            <AdminStatusBadge status={listing.physicalInspectionStatus} />
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Detail label="Location" value={listing.area} />
            <Detail label="Property type" value={listing.propertyType} />
            <Detail label="Bedrooms" value={listing.bedrooms} />
            <Detail label="Bathrooms" value={listing.bathrooms} />
            <Detail label="Listing type" value={listing.transactionType} />
            <Detail label="Appointment" value={formatAppointment(listing.inspectionAppointmentDateTime)} />
          </dl>

          <div className="mt-5 border-t border-slate-100 pt-5">
            <h3 className="text-sm font-black text-slate-900">Available property images</h3>
            {images.length > 0 ? (
              <div className="mt-3 grid grid-cols-2 gap-2">
                {images.map((image, index) => (
                  <img
                    key={`${image}-${index}`}
                    src={image}
                    alt={`Property image ${index + 1}; not an inspection report`}
                    className="h-32 w-full rounded-lg object-cover"
                  />
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm text-slate-500">Not provided</p>
            )}
            <p className="mt-2 text-xs text-slate-500">
              Ordinary property photographs are not identity documents or inspection reports.
            </p>
          </div>

          <form className="mt-5 border-t border-slate-100 pt-5" onSubmit={scheduleInspection}>
            <Input
              label="Inspection date and time"
              type="datetime-local"
              required
              value={appointmentDateTime}
              onChange={(event) => setAppointmentDateTime(event.target.value)}
            />
            <div className="mt-3 flex flex-wrap gap-2">
              <Button type="submit" variant="primary" size="sm">
                Schedule inspection
              </Button>
              <Button type="button" variant="secondary" size="sm" onClick={updateAppointment}>
                Reschedule appointment
              </Button>
            </div>
          </form>

          <form className="mt-5" onSubmit={saveInspectionNotes}>
            <Textarea
              label="Inspection notes"
              value={inspectionNotes}
              onChange={(event) => setInspectionNotes(event.target.value)}
              placeholder="Administrative inspection notes"
            />
            {listing.inspectionFailureExplanation && (
              <div className="mt-4 rounded-lg bg-brand-burgundy-100 p-3">
                <p className="text-xs font-bold text-brand-burgundy-700">Current failure explanation</p>
                <p className="mt-1 whitespace-pre-wrap text-sm text-brand-burgundy-700">
                  {listing.inspectionFailureExplanation}
                </p>
              </div>
            )}
            <Button type="submit" variant="secondary" size="sm" className="mt-3">
              Save inspection notes
            </Button>
          </form>

          {inspectionError && (
            <p className="mt-3 text-sm font-medium text-brand-burgundy-700" role="alert">
              {inspectionError}
            </p>
          )}
          <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
            <Button type="button" variant="secondary" size="sm" onClick={markInProgress}>
              Mark In progress
            </Button>
            <Button type="button" variant="primary" size="sm" onClick={verifyInspection}>
              Mark Verified
            </Button>
          </div>

          <form className="mt-4" onSubmit={failInspection}>
            <Textarea
              label="Failure explanation"
              required
              value={failureExplanation}
              error={inspectionError.startsWith("An explanation") ? inspectionError : ""}
              onChange={(event) => setFailureExplanation(event.target.value)}
              placeholder="Required when marking the inspection as failed"
            />
            <Button type="submit" variant="danger" size="sm" className="mt-3">
              Mark Failed
            </Button>
          </form>
          {inspectionMessage && (
            <p className="mt-4 text-sm font-bold text-brand-teal-600" role="status">
              {inspectionMessage}
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
