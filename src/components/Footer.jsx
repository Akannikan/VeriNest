import { Brand } from "./Brand";
import { Container } from "./ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <Brand />
        <p className="text-sm text-slate-500">
          Verified homes. Trusted living. Ilorin, Kwara State.
        </p>
      </Container>
    </footer>
  );
}
