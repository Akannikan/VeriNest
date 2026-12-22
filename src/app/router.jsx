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

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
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
            element: <RoutePlaceholder title="Admin" />,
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
