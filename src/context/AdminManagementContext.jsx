import { createContext, useContext, useMemo, useState } from "react";
import { sampleListings } from "../constants/sampleListings";

const AdminManagementContext = createContext(null);

export function AdminManagementProvider({ children }) {
  const [listings, setListings] = useState(() =>
    sampleListings.map((listing) => ({ ...listing })),
  );
  const [activity, setActivity] = useState(() =>
    sampleListings
      .slice()
      .reverse()
      .map((listing) => ({
        id: `${listing.id}-initial`,
        listingId: listing.id,
        title: listing.title,
        status: listing.publicationStatus,
        message: `${listing.id} is ${listing.publicationStatus.toLowerCase()}.`,
        type: "status",
      })),
  );

  function addActivity(entry) {
    setActivity((current) => [
      {
        id: `${entry.listingId}-${Date.now()}`,
        ...entry,
      },
      ...current,
    ]);
  }

  function updateListing(listingId, updater) {
    setListings((current) =>
      current.map((listing) =>
        listing.id === listingId
          ? typeof updater === "function"
            ? updater({ ...listing })
            : { ...listing, ...updater }
          : listing,
      ),
    );
  }

  const value = useMemo(
    () => ({
      listings,
      activity,
      addActivity,
      updateListing,
    }),
    [listings, activity],
  );

  return (
    <AdminManagementContext.Provider value={value}>
      {children}
    </AdminManagementContext.Provider>
  );
}

export function useAdminManagement() {
  const context = useContext(AdminManagementContext);
  if (!context) {
    throw new Error(
      "useAdminManagement must be used within AdminManagementProvider.",
    );
  }
  return context;
}
