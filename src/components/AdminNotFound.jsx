import { Link } from "react-router-dom";
import { Button } from "./ui/Button";
import { Container } from "./ui/Container";

export function AdminNotFound() {
  return (
    <main className="flex min-h-[calc(100vh-8rem)] items-center">
      <Container className="px-0">
        <div className="mx-auto max-w-lg rounded-lg border border-slate-100 bg-white px-6 py-12 text-center shadow-card">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-burgundy-700">
            404
          </p>
          <h1 className="mt-2 text-2xl font-black text-brand-purple-900 sm:text-3xl">
            Admin page not found
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            The requested admin page does not exist.
          </p>
          <Button as={Link} to="/admin" className="mt-6">
            Back to admin
          </Button>
        </div>
      </Container>
    </main>
  );
}
