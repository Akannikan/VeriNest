import { Container } from "./ui/Container";

export function RoutePlaceholder({ title }) {
  return (
    <main className="flex min-h-[calc(100vh-12rem)] items-center bg-neutral-50">
      <Container>
        <div className="rounded-lg border border-slate-100 bg-white px-6 py-12 text-center shadow-card">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-purple-600">
            VeriNest
          </p>
          <h1 className="mt-2 text-2xl font-black text-brand-purple-900 sm:text-3xl">
            {title}
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            Layout placeholder
          </p>
        </div>
      </Container>
    </main>
  );
}
