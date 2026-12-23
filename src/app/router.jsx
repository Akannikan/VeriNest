import { createBrowserRouter } from "react-router-dom";
import { App } from "./App.jsx";
import { PublicLayout } from "../layouts/PublicLayout";
import { AdminLayout } from "../layouts/AdminLayout";
import { RoutePlaceholder } from "../components/RoutePlaceholder";
import { NotFound } from "../components/NotFound";
import { AdminNotFound } from "../components/AdminNotFound";
import { HomePage } from "../pages/public/HomePage";
import { SearchPage } from "../pages/public/SearchPage";
import { PropertyDetailsPage } from "../pages/public/PropertyDetailsPage";
import { PropertySubmissionPage } from "../pages/public/PropertySubmissionPage";
import { AdminManagementProvider } from "../context/AdminManagementContext";
import { AdminDashboardPage } from "../pages/admin/AdminDashboardPage";
import { AdminReviewQueuePage } from "../pages/admin/AdminReviewQueuePage";
import { AdminPropertiesPage } from "../pages/admin/AdminPropertiesPage";
import { AdminPropertyDetailsPage } from "../pages/admin/AdminPropertyDetailsPage";
import { AdminPropertyReviewPage } from "../pages/admin/AdminPropertyReviewPage";
import { AdminVerificationQueuePage } from "../pages/admin/AdminVerificationQueuePage";
import { AdminVerificationDetailPage } from "../pages/admin/AdminVerificationDetailPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AdminManagementProvider>
        <App />
      </AdminManagementProvider>
    ),
    children: [
      {
        element: <PublicLayout />,
        children: [
          {
            index: true,
            element: <HomePage />,
          },
          {
            path: "properties",
            element: <SearchPage />,
          },
          {
            path: "properties/:listingId",
            element: <PropertyDetailsPage />,
          },
          {
            path: "submit-property",
            element: <PropertySubmissionPage />,
          },
          {
            path: "*",
            element: <NotFound />,
          },
        ],
      },
      {
        path: "admin",
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <AdminDashboardPage />,
          },
          {
            path: "reviews",
            element: <AdminReviewQueuePage />,
          },
          {
            path: "properties",
            element: <AdminPropertiesPage />,
          },
          {
            path: "properties/:listingId",
            element: <AdminPropertyDetailsPage />,
          },
          {
            path: "reviews/:listingId",
            element: <AdminPropertyReviewPage />,
          },
          {
            path: "verification",
            element: <AdminVerificationQueuePage />,
          },
          {
            path: "verification/:listingId",
            element: <AdminVerificationDetailPage />,
          },
          {
            path: "*",
            element: <AdminNotFound />,
          },
        ],
      },
    ],
  },
]);
