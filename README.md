# VeriNest frontend

The VeriNest frontend is a React application for the Ilorin residential rental
platform. This repository currently contains the application scaffold only;
MVP screens and product interactions have not been implemented.

The supplied PRD and design references are kept at the project root and in the
`verinest/` directory. They have not been moved or modified.

## Phase 3 design system

The VeriNest design system is defined in `src/styles/index.css` and
`src/components/ui/`.

- `Button` provides primary, secondary, accent, danger, and ghost actions.
- `Input` provides labelled text fields with hints and accessible errors.
- `Select` provides consistent native dropdowns with a branded disclosure icon.
- `Textarea` provides labelled multi-line fields for descriptions and notes.
- `Badge` communicates publication, agent-review, verification, and alert states.
- `Card` provides the elevated white content surface used for listings and panels.
- `Container` constrains desktop layouts and maintains responsive page gutters.
- `SectionHeading` creates consistent mobile and desktop section titles.
- `Brand` preserves the logo mark and VeriNest wordmark treatment.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Setup

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Set `VITE_API_BASE_URL` in `.env` when an API base URL has been agreed with the
backend developer. It is intentionally blank in the example because no backend
endpoint is assumed to exist.

## Available scripts

- `npm run dev` — start the Vite development server
- `npm run build` — create a production build in `dist/`
- `npm run preview` — serve the production build locally

## Project layout

```text
src/
  app/          Application shell and route configuration
  assets/       Frontend-owned assets
  components/   Reusable UI components
  constants/    Shared constants
  hooks/        Reusable React hooks
  pages/
    public/     Public property discovery screens
    submission/ Property submission and confirmation flows
    admin/      Administrator review screens
  services/
    api/        HTTP client, independent of UI components
  styles/       Global styles and Tailwind entry point
  utils/        Shared non-UI helpers
```

The service layer uses the native Fetch API. UI components should call
domain-specific service functions rather than make HTTP requests directly.
`apiFetch` is the low-level client; no endpoint paths or backend behavior are
assumed yet.

## Admin security and correction requests

Frontend route protection is only a usability measure. The backend must
authenticate administrators and authorize every protected admin API operation;
frontend checks are not a security boundary.

Correction requests should capture administrator feedback and rely on the
backend to deliver that feedback through an agreed submitter contact channel.
This does not require an agent self-service dashboard.

## Product constraints

- Ilorin, Kwara State only.
- Publication, agent identity review, and physical inspection statuses are
  independent and must not imply one another.
- Unknown rental charges should be represented as not provided, not zero.
- Demonstration properties must be clearly identified and must not be presented
  as real verified listings.
