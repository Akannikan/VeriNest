import { useEffect, useRef, useState } from "react";
import { ArrowLeft, CheckCircle2, ImagePlus, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Container } from "../../components/ui/Container";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { Textarea } from "../../components/ui/Textarea";

const initialForm = {
  title: "",
  propertyType: "",
  listingType: "Rent",
  description: "",
  area: "",
  address: "",
  bedrooms: "",
  bathrooms: "",
  toilets: "",
  features: "",
  rent: "",
  salePrice: "",
  agentName: "",
  phone: "",
  email: "",
  relationship: "",
};

const supportedPropertyTypes = [
  "Apartment",
  "Flat",
  "Duplex",
  "Self contain",
  "Detached house",
  "Other",
];

const supportedImageTypes = ["image/jpeg", "image/png", "image/webp"];
const maxImageSize = 5 * 1024 * 1024;

function validPositiveAmount(value) {
  const normalized = String(value).replaceAll(",", "").trim();
  if (normalized === "") return false;
  const amount = Number(normalized);
  return Number.isFinite(amount) && amount > 0;
}

function formatNaira(value) {
  const normalized = String(value).replaceAll(",", "").trim();
  if (!validPositiveAmount(normalized)) return "";
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(Number(normalized));
}

export function PropertySubmissionPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const submissionTimerRef = useRef(null);
  const imagesRef = useRef([]);
  const [form, setForm] = useState(initialForm);
  const [images, setImages] = useState([]);
  const [errors, setErrors] = useState({});
  const [imageError, setImageError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    imagesRef.current = images;
  }, [images]);

  useEffect(() => {
    return () => {
      if (submissionTimerRef.current) {
        window.clearTimeout(submissionTimerRef.current);
      }
      imagesRef.current.forEach((image) => URL.revokeObjectURL(image.previewUrl));
    };
  }, []);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function handleImages(event) {
    const selectedFiles = Array.from(event.target.files || []);
    if (selectedFiles.length === 0) return;

    const invalidFiles = selectedFiles.filter(
      (file) =>
        !supportedImageTypes.includes(file.type) || file.size > maxImageSize,
    );
    const acceptedFiles = selectedFiles.filter(
      (file) =>
        supportedImageTypes.includes(file.type) &&
        file.size <= maxImageSize,
    );

    if (invalidFiles.length > 0) {
      setImageError(
        "Choose JPG, PNG or WebP images no larger than 5 MB each.",
      );
    } else {
      setImageError("");
    }

    setImages((current) => {
      const existingSignatures = new Set(
        current.map(
          (image) =>
            `${image.file.name}-${image.file.size}-${image.file.lastModified}`,
        ),
      );
      const validFiles = selectedFiles.filter(
        (file) =>
          supportedImageTypes.includes(file.type) &&
          file.size <= maxImageSize &&
          !existingSignatures.has(`${file.name}-${file.size}-${file.lastModified}`),
      );
      validFiles.forEach((file) => {
        existingSignatures.add(`${file.name}-${file.size}-${file.lastModified}`);
      });

      return [
        ...current,
        ...validFiles.map((file) => ({
          id: `${file.name}-${file.size}-${file.lastModified}-${Date.now()}-${Math.random()}`,
          file,
          previewUrl: URL.createObjectURL(file),
        })),
      ];
    });

    if (acceptedFiles.length > 0 || images.length > 0) {
      setErrors((current) => {
        if (!current.images) return current;
        const next = { ...current };
        delete next.images;
        return next;
      });
    }
    event.target.value = "";
  }

  function removeImage(imageId) {
    setImages((current) => {
      const removed = current.find((image) => image.id === imageId);
      if (removed) URL.revokeObjectURL(removed.previewUrl);
      return current.filter((image) => image.id !== imageId);
    });
  }

  function validate() {
    const nextErrors = {};

    if (!form.title.trim()) nextErrors.title = "Enter a property title.";
    if (!form.propertyType) nextErrors.propertyType = "Select a property type.";
    if (!form.listingType) nextErrors.listingType = "Select Rent or Sale.";
    if (!form.description.trim()) {
      nextErrors.description = "Enter a property description.";
    }
    if (!form.area.trim()) nextErrors.area = "Enter the location or area.";
    if (form.address.trim().length > 0 && form.address.trim().length < 5) {
      nextErrors.address = "Enter a complete property address.";
    }
    if (!form.bedrooms) nextErrors.bedrooms = "Enter the number of bedrooms.";
    if (!form.bathrooms) nextErrors.bathrooms = "Enter the number of bathrooms.";

    const bedroomCount = Number(form.bedrooms);
    const bathroomCount = Number(form.bathrooms);
    const toiletCount = form.toilets === "" ? null : Number(form.toilets);
    if (
      !Number.isInteger(bedroomCount) ||
      bedroomCount < 0
    ) {
      nextErrors.bedrooms = "Bedrooms must be zero or a positive whole number.";
    }
    if (
      !Number.isInteger(bathroomCount) ||
      bathroomCount < 0
    ) {
      nextErrors.bathrooms = "Bathrooms must be zero or a positive whole number.";
    }
    if (
      toiletCount !== null &&
      (!Number.isInteger(toiletCount) || toiletCount < 0)
    ) {
      nextErrors.toilets = "Toilets must be zero or a positive whole number.";
    }

    if (
      form.listingType === "Rent" &&
      !validPositiveAmount(form.rent)
    ) {
      nextErrors.rent = "Enter a valid positive annual rent.";
    }
    if (
      form.listingType === "Sale" &&
      !validPositiveAmount(form.salePrice)
    ) {
      nextErrors.salePrice = "Enter a valid positive sale price.";
    }

    if (!form.agentName.trim()) {
      nextErrors.agentName = "Enter the agent or owner's full name.";
    }
    const phoneDigits = form.phone.replace(/\D/g, "");
    const allowedPhoneCharacters = /^[+\d\s().-]+$/;
    if (
      !allowedPhoneCharacters.test(form.phone.trim()) ||
      phoneDigits.length < 7 ||
      phoneDigits.length > 15
    ) {
      nextErrors.phone = "Enter a valid phone number.";
    }
    if (form.email.trim()) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(form.email.trim())) {
        nextErrors.email = "Enter a valid email address.";
      }
    }
    if (!form.relationship) {
      nextErrors.relationship = "Select whether you are the owner or agent.";
    }
    if (images.length === 0) {
      nextErrors.images = "Select at least one property image.";
    }

    return nextErrors;
  }

  function submitForm(event) {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      window.requestAnimationFrame(() => {
        document.querySelector('[aria-invalid="true"]')?.focus();
      });
      return;
    }

    setIsSubmitting(true);
    submissionTimerRef.current = window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 500);
  }

  if (submitted) {
    return (
      <main className="min-h-[calc(100vh-12rem)] bg-neutral-50">
        <Container className="py-10 sm:py-14">
          <div className="mx-auto max-w-2xl rounded-[var(--radius-lg)] border border-slate-100 bg-white px-6 py-12 text-center shadow-card sm:px-10">
            <CheckCircle2 className="mx-auto h-12 w-12 text-brand-teal-600" aria-hidden="true" />
            <Badge tone="pending" dot className="mt-5">
              Pending review
            </Badge>
            <h1 className="mt-4 text-2xl font-black text-brand-purple-950 sm:text-3xl">
              Demonstration submission received
            </h1>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-600">
              Your information passed client-side validation. It has not been
              permanently saved, published or sent to a server. Real submission
              requires backend and database integration.
            </p>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-500">
              This demonstration listing remains pending review and is not
              marked as published, agent identity reviewed or physically
              inspected.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Button as="button" variant="secondary" onClick={() => navigate(-1)}>
                Go back
              </Button>
              <Button as="button" onClick={() => {
                setSubmitted(false);
                setForm(initialForm);
                setErrors({});
                setImageError("");
                setImages((current) => {
                  current.forEach((image) => URL.revokeObjectURL(image.previewUrl));
                  return [];
                });
              }}>
                Submit another property
              </Button>
            </div>
          </div>
        </Container>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-12rem)] bg-neutral-50">
      <Container className="py-6 sm:py-8">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="-ml-3 mb-5"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Go back
        </Button>

        <div className="mb-6">
          <Badge tone="pending" dot>Demonstration submission</Badge>
          <h1 className="mt-3 text-2xl font-black text-brand-purple-950 sm:text-3xl">
            Submit a property
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Provide the property and contact details for a future review
            process. This form does not publish or permanently save listings.
          </p>
        </div>

        <form onSubmit={submitForm} noValidate>
          <div className="space-y-6">
            {Object.keys(errors).length > 0 && (
              <div
                role="alert"
                aria-live="polite"
                className="rounded-[var(--radius-md)] border border-brand-burgundy-100 bg-brand-burgundy-100 px-4 py-3 text-sm font-medium text-brand-burgundy-700"
              >
                Please correct the highlighted fields before submitting.
              </div>
            )}

            <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-4 shadow-card sm:p-6">
              <h2 className="text-lg font-black text-slate-950">1. Basic property information</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Input
                  label="Property title"
                  required
                  value={form.title}
                  error={errors.title}
                  onChange={(event) => updateField("title", event.target.value)}
                  placeholder="e.g. 3 Bedroom Apartment"
                  className="sm:col-span-2"
                />
                <Select
                  label="Property type"
                  required
                  value={form.propertyType}
                  error={errors.propertyType}
                  onChange={(event) => updateField("propertyType", event.target.value)}
                >
                  <option value="">Select property type</option>
                  {supportedPropertyTypes.map((propertyType) => (
                    <option key={propertyType} value={propertyType}>
                      {propertyType}
                    </option>
                  ))}
                </Select>
                <fieldset>
                  <legend className="mb-2 text-sm font-bold text-slate-800">
                    Listing type <span className="text-brand-burgundy-500" aria-hidden="true">*</span>
                  </legend>
                  <div className="flex gap-3">
                    {["Rent", "Sale"].map((listingType) => (
                      <label
                        key={listingType}
                        className={`flex h-12 flex-1 cursor-pointer items-center justify-center rounded-[var(--radius-md)] border text-sm font-bold ${
                          form.listingType === listingType
                            ? "border-brand-purple-600 bg-brand-purple-100 text-brand-purple-900"
                            : "border-slate-200 bg-white text-slate-700"
                        }`}
                      >
                        <input
                          type="radio"
                          name="listingType"
                          value={listingType}
                          checked={form.listingType === listingType}
                          onChange={(event) => {
                            updateField("listingType", event.target.value);
                            setErrors((current) => {
                              const next = { ...current };
                              delete next.rent;
                              delete next.salePrice;
                              return next;
                            });
                          }}
                          className="sr-only"
                        />
                        {listingType === "Rent" ? "For rent" : "For sale"}
                      </label>
                    ))}
                  </div>
                  {errors.listingType && (
                    <p className="mt-1.5 text-xs font-medium text-brand-burgundy-700">
                      {errors.listingType}
                    </p>
                  )}
                </fieldset>
                <Input
                  label="Location/area"
                  required
                  value={form.area}
                  error={errors.area}
                  onChange={(event) => updateField("area", event.target.value)}
                  placeholder="e.g. Tanke"
                />
                <Input
                  label="Full property address"
                  value={form.address}
                  error={errors.address}
                  onChange={(event) => updateField("address", event.target.value)}
                  placeholder="Street or estate address"
                />
                <Textarea
                  label="Property description"
                  required
                  value={form.description}
                  error={errors.description}
                  onChange={(event) => updateField("description", event.target.value)}
                  placeholder="Describe the property clearly"
                  className="sm:col-span-2"
                />
              </div>
            </section>

            <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-4 shadow-card sm:p-6">
              <h2 className="text-lg font-black text-slate-950">2. Property features</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <Input
                  label="Bedrooms"
                  required
                  type="number"
                  min="0"
                  step="1"
                  value={form.bedrooms}
                  error={errors.bedrooms}
                  onChange={(event) => updateField("bedrooms", event.target.value)}
                  placeholder="0"
                />
                <Input
                  label="Bathrooms"
                  required
                  type="number"
                  min="0"
                  step="1"
                  value={form.bathrooms}
                  error={errors.bathrooms}
                  onChange={(event) => updateField("bathrooms", event.target.value)}
                  placeholder="0"
                />
                <Input
                  label="Toilets"
                  type="number"
                  min="0"
                  step="1"
                  value={form.toilets}
                  error={errors.toilets}
                  onChange={(event) => updateField("toilets", event.target.value)}
                  placeholder="Optional"
                />
                <Textarea
                  label="Other relevant features"
                  value={form.features}
                  onChange={(event) => updateField("features", event.target.value)}
                  placeholder="e.g. parking, security, access road"
                  className="sm:col-span-3"
                />
              </div>
            </section>

            <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-4 shadow-card sm:p-6">
              <h2 className="text-lg font-black text-slate-950">3. Pricing</h2>
              <div className="mt-5 max-w-md">
                {form.listingType === "Rent" ? (
                  <Input
                    label="Annual rent amount (₦)"
                    required
                    type="number"
                    min="1"
                    step="1"
                    value={form.rent}
                    error={errors.rent}
                    hint={validPositiveAmount(form.rent) ? formatNaira(form.rent) : "Enter the annual rent in Nigerian naira."}
                    onChange={(event) => updateField("rent", event.target.value)}
                    placeholder="e.g. 650000"
                  />
                ) : (
                  <Input
                    label="Sale price (₦)"
                    required
                    type="number"
                    min="1"
                    step="1"
                    value={form.salePrice}
                    error={errors.salePrice}
                    hint={validPositiveAmount(form.salePrice) ? formatNaira(form.salePrice) : "Enter the sale price in Nigerian naira."}
                    onChange={(event) => updateField("salePrice", event.target.value)}
                    placeholder="e.g. 45000000"
                  />
                )}
              </div>
            </section>

            <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-4 shadow-card sm:p-6">
              <h2 className="text-lg font-black text-slate-950">4. Property images</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Select JPG, PNG or WebP images up to 5 MB each. Previews are
                temporary and are cleared when this page is refreshed or closed.
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                onChange={handleImages}
                hidden
                aria-describedby={errors.images || imageError ? "property-images-error" : undefined}
              />
              <Button
                type="button"
                variant="secondary"
                className="mt-4"
                onClick={() => fileInputRef.current?.click()}
                aria-invalid={Boolean(errors.images || imageError)}
              >
                <ImagePlus className="h-4 w-4" aria-hidden="true" />
                Select images
              </Button>
              {(errors.images || imageError) && (
                <p id="property-images-error" role="alert" className="mt-2 text-xs font-medium text-brand-burgundy-700">
                  {errors.images || imageError}
                </p>
              )}

              {images.length > 0 && (
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {images.map((image) => (
                    <div key={image.id} className="relative overflow-hidden rounded-[var(--radius-md)] border border-slate-100 bg-neutral-50">
                      <img
                        src={image.previewUrl}
                        alt={`Preview of ${image.file.name}`}
                        className="h-32 w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(image.id)}
                        className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white text-brand-burgundy-700 shadow-card focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-purple-600/30"
                        aria-label={`Remove ${image.file.name}`}
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="rounded-[var(--radius-lg)] border border-slate-100 bg-white p-4 shadow-card sm:p-6">
              <h2 className="text-lg font-black text-slate-950">5. Agent or owner information</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Input
                  label="Full name"
                  required
                  value={form.agentName}
                  error={errors.agentName}
                  onChange={(event) => updateField("agentName", event.target.value)}
                  placeholder="Agent or owner name"
                />
                <Input
                  label="Phone number"
                  required
                  type="tel"
                  value={form.phone}
                  error={errors.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  placeholder="e.g. 08012345678"
                />
                <Input
                  label="Email address"
                  type="email"
                  value={form.email}
                  error={errors.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="Optional"
                />
                <Select
                  label="Relationship to property"
                  required
                  value={form.relationship}
                  error={errors.relationship}
                  onChange={(event) => updateField("relationship", event.target.value)}
                >
                  <option value="">Select relationship</option>
                  <option value="Owner">Owner</option>
                  <option value="Agent">Agent</option>
                </Select>
              </div>
            </section>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
                Cancel
              </Button>
              <Button type="submit" size="md" loading={isSubmitting} disabled={isSubmitting}>
                Submit property for review
              </Button>
            </div>
          </div>
        </form>
      </Container>
    </main>
  );
}
