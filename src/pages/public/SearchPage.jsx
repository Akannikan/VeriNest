import {
  ArrowUpDown,
  MapPin,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PropertyCard } from "../../components/public/PropertyCard";
import { Button } from "../../components/ui/Button";
import { Container } from "../../components/ui/Container";
import { Input } from "../../components/ui/Input";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { Select } from "../../components/ui/Select";
import { useAdminManagement } from "../../context/AdminManagementContext";

const quickFilterMap = {
  rent: { transactionType: "Rent" },
  buy: { transactionType: "Sale" },
  apartment: { propertyType: "Apartment" },
  duplex: { propertyType: "Duplex" },
};

function getQuickFilterValues(params) {
  return quickFilterMap[params.get("filter")] || {};
}

function readDraftFilters(params, areas, propertyTypes) {
  const quickFilterValues = getQuickFilterValues(params);
  const area = params.get("area") || "";
  const bedrooms = params.get("bedrooms") || "";
  const propertyType = params.get("propertyType") || quickFilterValues.propertyType || "";
  const transactionType =
    params.get("transactionType") || quickFilterValues.transactionType || "";

  return {
    area: areas.includes(area) ? area : "",
    minRent: params.get("minRent") || "",
    maxRent: params.get("maxRent") || "",
    bedrooms: isSupportedBedroomFilter(bedrooms) ? bedrooms : "",
    propertyType: propertyTypes.includes(propertyType) ? propertyType : "",
    transactionType: ["", "Rent", "Sale"].includes(transactionType)
      ? transactionType
      : "",
  };
}

function rentAsNumber(rent) {
  return Number(rent.replaceAll(",", ""));
}

function readNumberParam(params, key) {
  const value = params.get(key);
  if (value === null || value === "") return null;

  const parsedValue = Number(value);
  return Number.isFinite(parsedValue) && parsedValue >= 0 ? parsedValue : null;
}

function readRentInput(value) {
  if (value.trim() === "") return null;
  const parsedValue = Number(value.trim());
  return Number.isFinite(parsedValue) && parsedValue >= 0 ? parsedValue : null;
}

function getUrlRentRangeError(params) {
  const minValue = params.get("minRent");
  const maxValue = params.get("maxRent");
  const hasMinRent = params.has("minRent") && minValue !== "";
  const hasMaxRent = params.has("maxRent") && maxValue !== "";
  const minRent = readNumberParam(params, "minRent");
  const maxRent = readNumberParam(params, "maxRent");

  if ((hasMinRent && minRent === null) || (hasMaxRent && maxRent === null)) {
    return "Enter zero or a positive amount for rent.";
  }
  if (minRent !== null && maxRent !== null && minRent > maxRent) {
    return "Minimum rent cannot be greater than maximum rent.";
  }
  return "";
}

function isSupportedBedroomFilter(value) {
  return ["", "1", "2", "3", "4+"].includes(value);
}

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { listings } = useAdminManagement();
  const publishedListings = useMemo(
    () => listings.filter((listing) => listing.publicationStatus === "Published"),
    [listings],
  );
  const areas = useMemo(
    () => [...new Set(publishedListings.map((listing) => listing.area).filter(Boolean))].sort(),
    [publishedListings],
  );
  const propertyTypes = useMemo(
    () => [...new Set(publishedListings.map((listing) => listing.propertyType).filter(Boolean))].sort(),
    [publishedListings],
  );
  const [searchInput, setSearchInput] = useState(searchParams.get("search") || "");
  const [draftFilters, setDraftFilters] = useState(() =>
    readDraftFilters(searchParams, areas, propertyTypes),
  );
  const [filtersOpen, setFiltersOpen] = useState(
    Boolean(searchParams.get("filter")),
  );
  const [rentRangeError, setRentRangeError] = useState("");

  useEffect(() => {
    setSearchInput(searchParams.get("search") || "");
    setDraftFilters(readDraftFilters(searchParams, areas, propertyTypes));
    setFiltersOpen(Boolean(searchParams.get("filter")));
    setRentRangeError("");
  }, [searchParams, areas, propertyTypes]);

  const results = useMemo(() => {
    const search = (searchParams.get("search") || "").trim().toLowerCase();
    const requestedArea = searchParams.get("area") || "";
    const area = areas.includes(requestedArea) ? requestedArea : "";
    const hasMinRentParam = searchParams.has("minRent") && searchParams.get("minRent") !== "";
    const hasMaxRentParam = searchParams.has("maxRent") && searchParams.get("maxRent") !== "";
    const minRent = readNumberParam(searchParams, "minRent");
    const maxRent = readNumberParam(searchParams, "maxRent");
    const bedrooms = searchParams.get("bedrooms") || "";
    const quickFilterValues = getQuickFilterValues(searchParams);
    const transactionType =
      searchParams.get("transactionType") || quickFilterValues.transactionType || "";
    const resolvedPropertyType =
      searchParams.get("propertyType") || quickFilterValues.propertyType || "";
    const supportedTransactionType =
      ["Rent", "Sale"].includes(transactionType) ? transactionType : "";
    const supportedPropertyType = resolvedPropertyType
      ? (propertyTypes.includes(resolvedPropertyType) ? resolvedPropertyType : "")
      : "";
    const invalidRentRange =
      (hasMinRentParam && minRent === null) ||
      (hasMaxRentParam && maxRent === null) ||
      (minRent !== null && maxRent !== null && minRent > maxRent);

    const filtered = publishedListings.filter((listing) => {
      const matchesSearch =
        !search ||
        `${listing.id} ${listing.title} ${listing.area} ${listing.propertyType}`
          .toLowerCase()
          .includes(search);
      const matchesArea = !area || listing.area === area;
      const listingRent = rentAsNumber(listing.rent);
      const matchesBudget =
        !invalidRentRange &&
        (minRent === null || listingRent >= minRent) &&
        (maxRent === null || listingRent <= maxRent);
      const matchesBedrooms =
        !bedrooms ||
        (isSupportedBedroomFilter(bedrooms) &&
          (bedrooms === "4+" ? listing.bedrooms >= 4 : listing.bedrooms === Number(bedrooms)));
      const matchesType =
        !resolvedPropertyType || listing.propertyType === supportedPropertyType;
      const matchesTransaction =
        !transactionType ||
        listing.transactionType === supportedTransactionType;

      return (
        matchesSearch &&
        matchesArea &&
        matchesBudget &&
        matchesBedrooms &&
        matchesType &&
        matchesTransaction
      );
    });

    const requestedSort = searchParams.get("sort");
    const sort = ["rent-low", "rent-high"].includes(requestedSort)
      ? requestedSort
      : "recommended";
    const sorted = [...filtered];
    if (sort === "rent-low") {
      sorted.sort((a, b) => rentAsNumber(a.rent) - rentAsNumber(b.rent));
    } else if (sort === "rent-high") {
      sorted.sort((a, b) => rentAsNumber(b.rent) - rentAsNumber(a.rent));
    }

    return sorted;
  }, [searchParams, publishedListings, areas, propertyTypes]);

  function submitSearch(event) {
    event.preventDefault();
    const nextParams = new URLSearchParams(searchParams);
    const search = searchInput.trim();
    if (search) {
      nextParams.set("search", search);
    } else {
      nextParams.delete("search");
    }

    const quickFilterValues = getQuickFilterValues(nextParams);
    for (const [key, value] of Object.entries(quickFilterValues)) {
      nextParams.set(key, value);
    }
    nextParams.delete("filter");
    setSearchParams(nextParams);
  }

  function applyFilters(event) {
    event.preventDefault();
    const minRent = readRentInput(draftFilters.minRent);
    const maxRent = readRentInput(draftFilters.maxRent);

    if (
      (draftFilters.minRent !== "" && minRent === null) ||
      (draftFilters.maxRent !== "" && maxRent === null)
    ) {
      setRentRangeError("Enter zero or a positive amount for rent.");
      return;
    }

    if (minRent !== null && maxRent !== null && minRent > maxRent) {
      setRentRangeError("Minimum rent cannot be greater than maximum rent.");
      return;
    }

    setRentRangeError("");
    const nextParams = new URLSearchParams(searchParams);

    for (const [key, value] of Object.entries(draftFilters)) {
      if (value) {
        nextParams.set(key, value);
      } else {
        nextParams.delete(key);
      }
    }

    nextParams.delete("filter");
    setSearchParams(nextParams);
    setFiltersOpen(false);
  }

  function updateSort(sort) {
    const nextParams = new URLSearchParams(searchParams);
    if (sort === "recommended") {
      nextParams.delete("sort");
    } else {
      nextParams.set("sort", sort);
    }
    setSearchParams(nextParams);
  }

  function clearSearchAndFilters() {
    const nextParams = new URLSearchParams(searchParams);
    [
      "search",
      "area",
      "minRent",
      "maxRent",
      "bedrooms",
      "propertyType",
      "transactionType",
      "filter",
      "sort",
    ].forEach((key) => nextParams.delete(key));

    setSearchInput("");
    setDraftFilters(readDraftFilters(new URLSearchParams(), areas, propertyTypes));
    setRentRangeError("");
    setSearchParams(nextParams);
    setFiltersOpen(false);
  }

  const explicitFilterKeys = [
    "area",
    "minRent",
    "maxRent",
    "bedrooms",
    "propertyType",
    "transactionType",
  ].filter((key) => searchParams.has(key) && searchParams.get(key) !== "");
  const quickFilterKeys = Object.keys(getQuickFilterValues(searchParams)).filter(
    (key) => !searchParams.has(key),
  );
  const activeFilterCount =
    new Set([...explicitFilterKeys, ...quickFilterKeys]).size;
  const urlRentRangeError = getUrlRentRangeError(searchParams);

  return (
    <main className="min-h-[calc(100vh-12rem)] bg-neutral-50">
      <Container className="py-6 sm:py-8">
        <SectionHeading
          eyebrow="Ilorin, Kwara State"
          title="Browse Properties"
          titleAs="h1"
          description="Search published rental listings across Ilorin."
        />

        <form
          onSubmit={submitSearch}
          className="flex flex-col gap-3 rounded-lg border border-slate-100 bg-white p-3 shadow-card sm:flex-row"
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <Input
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              aria-label="Search area, property or listing ID"
              placeholder="Search area, property or listing ID"
              className="w-full pl-11"
            />
          </div>
          <Button type="submit" className="w-full sm:w-auto">
            <Search className="h-4 w-4" aria-hidden="true" />
            Search
          </Button>
          <Button
            type="button"
            variant="secondary"
            aria-expanded={filtersOpen}
            aria-controls="property-filters"
            onClick={() => setFiltersOpen((open) => !open)}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Filters
            {activeFilterCount > 0 && (
              <span className="ml-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-purple-100 px-1 text-xs">
                {activeFilterCount}
              </span>
            )}
          </Button>
        </form>

        {urlRentRangeError && (
          <p role="alert" className="mt-3 text-sm font-medium text-brand-burgundy-700">
            {urlRentRangeError}
          </p>
        )}

        {filtersOpen && (
          <form
            id="property-filters"
            onSubmit={applyFilters}
            noValidate
            className="mt-4 rounded-lg border border-slate-100 bg-white p-4 shadow-card sm:p-5"
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Select
                label="Area"
                value={draftFilters.area}
                onChange={(event) =>
                  setDraftFilters((filters) => ({
                    ...filters,
                    area: event.target.value,
                  }))
                }
              >
                <option value="">All areas</option>
                {areas.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </Select>

              <Input
                label="Minimum annual rent (₦)"
                type="number"
                min="0"
                value={draftFilters.minRent}
                aria-invalid={Boolean(rentRangeError)}
                onChange={(event) => {
                  setRentRangeError("");
                  setDraftFilters((filters) => ({
                    ...filters,
                    minRent: event.target.value,
                  }));
                }}
                placeholder="No minimum"
              />

              <Input
                label="Maximum annual rent (₦)"
                type="number"
                min="0"
                value={draftFilters.maxRent}
                aria-invalid={Boolean(rentRangeError)}
                onChange={(event) => {
                  setRentRangeError("");
                  setDraftFilters((filters) => ({
                    ...filters,
                    maxRent: event.target.value,
                  }));
                }}
                placeholder="No maximum"
              />

              <Select
                label="Bedrooms"
                value={draftFilters.bedrooms}
                onChange={(event) =>
                  setDraftFilters((filters) => ({
                    ...filters,
                    bedrooms: event.target.value,
                  }))
                }
              >
                <option value="">Any number</option>
                <option value="1">1 bedroom</option>
                <option value="2">2 bedrooms</option>
                <option value="3">3 bedrooms</option>
                <option value="4+">4+ bedrooms</option>
              </Select>

              <Select
                label="Property type"
                value={draftFilters.propertyType}
                onChange={(event) =>
                  setDraftFilters((filters) => ({
                    ...filters,
                    propertyType: event.target.value,
                  }))
                }
              >
                <option value="">All types</option>
                {propertyTypes.map((propertyType) => (
                  <option key={propertyType} value={propertyType}>
                    {propertyType}
                  </option>
                ))}
              </Select>

              <Select
                label="Listing type"
                value={draftFilters.transactionType}
                onChange={(event) =>
                  setDraftFilters((filters) => ({
                    ...filters,
                    transactionType: event.target.value,
                  }))
                }
              >
                <option value="">All listing types</option>
                <option value="Rent">For rent</option>
                <option value="Sale">For sale</option>
              </Select>
            </div>
            {rentRangeError && (
              <p
                role="alert"
                className="mt-3 text-sm font-medium text-brand-burgundy-700"
              >
                {rentRangeError}
              </p>
            )}
            <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="ghost"
                onClick={clearSearchAndFilters}
              >
                Reset filters
              </Button>
              <Button type="submit">Apply filters</Button>
            </div>
          </form>
        )}

        <section className="mt-7" aria-labelledby="results-heading">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="results-heading"
                className="text-xl font-black text-slate-950"
              >
                {results.length} {results.length === 1 ? "property" : "properties"} found
              </h2>
              <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Ilorin, Kwara State
              </p>
            </div>
            <label className="flex items-center gap-2 text-sm text-slate-600">
              <ArrowUpDown className="h-4 w-4" aria-hidden="true" />
              <span className="font-semibold">Sort by</span>
              <Select
                aria-label="Sort properties"
                value={
                  ["rent-low", "rent-high"].includes(searchParams.get("sort"))
                    ? searchParams.get("sort")
                    : "recommended"
                }
                onChange={(event) => updateSort(event.target.value)}
                className="min-w-40"
              >
                <option value="recommended">Recommended</option>
                <option value="rent-low">Rent: low to high</option>
                <option value="rent-high">Rent: high to low</option>
              </Select>
            </label>
          </div>

          {results.length > 0 ? (
            <>
              <p className="mb-3 text-xs text-slate-500">
                Demonstration properties are samples, not real verified listings.
              </p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((listing) => (
                  <PropertyCard
                    key={listing.id}
                    listing={listing}
                    showVerificationStatuses
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="rounded-lg border border-slate-100 bg-white px-6 py-12 text-center shadow-card">
              <MapPin className="mx-auto h-8 w-8 text-slate-300" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-bold text-slate-900">
                No properties found
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Try another search or clear some filters.
              </p>
              <Button
                type="button"
                variant="secondary"
                className="mt-5"
                onClick={clearSearchAndFilters}
              >
                Clear search and filters
              </Button>
            </div>
          )}
        </section>
      </Container>
    </main>
  );
}
