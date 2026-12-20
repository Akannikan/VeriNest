import { createBrowserRouter } from "react-router-dom";
import { App } from "./App.jsx";
import { HomePage } from "../pages/public/HomePage.jsx";
import { SearchPage } from "../pages/public/SearchPage.jsx";
import { PropertyPage } from "../pages/public/PropertyPage.jsx";
import { SubmissionPage } from "../pages/submission/SubmissionPage.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "search", element: <SearchPage /> },
      { path: "properties/:propertyId", element: <PropertyPage /> },
      { path: "submit", element: <SubmissionPage /> },
    ],
  },
]);
