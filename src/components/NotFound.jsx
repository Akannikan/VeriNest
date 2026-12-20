import { Link } from "react-router-dom";
import { Button } from "./ui/Button";
import { Container } from "./ui/Container";

export function NotFound() {
  return (
    <main className="flex min-h-[calc(100vh-12rem)] items-center bg-neutral-50">
      <Container>
        <div className="mx-auto max-w-lg rounded-lg border border-slate-100 bg-white px-6 py-12 text-center shadow-card">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-purple-600">
            404
          </p>
          <h1 className="mt-2 text-2xl font-black text-brand-purple-900 sm:text-3xl">
            Page not found
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            The page you are looking for does not exist or may have been moved.
          </p>
          <Button as={Link} to="/" className="mt-6">
            Back to homepage
          </Button>
        </div>
      </Container>
    </main>
  );
}
