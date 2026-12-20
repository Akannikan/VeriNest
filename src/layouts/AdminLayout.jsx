import { LayoutDashboard, Menu, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { Brand } from "../components/Brand";
import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!sidebarOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setSidebarOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [sidebarOpen]);

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white lg:hidden">
        <Container className="flex h-16 items-center justify-between">
          <Brand compact />
          <Button
            variant="ghost"
            size="sm"
            className="px-2"
            aria-expanded={sidebarOpen}
            aria-controls="admin-mobile-navigation"
            aria-label={sidebarOpen ? "Close admin navigation" : "Open admin navigation"}
            onClick={() => setSidebarOpen((open) => !open)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </Container>
      </header>

      <aside
        className={`${sidebarOpen ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 left-0 z-50 w-72 bg-brand-purple-950 px-5 py-6 transition-transform duration-200 lg:translate-x-0`}
        aria-label="Admin navigation"
      >
        <div className="flex items-center justify-between">
          <Brand light />
          <Button
            variant="ghost"
            size="sm"
            className="px-2 text-white hover:bg-white/10 lg:hidden"
            aria-label="Close admin navigation"
            onClick={() => setSidebarOpen(false)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>

        <nav id="admin-mobile-navigation" className="mt-8 space-y-2">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-4 py-3 text-sm font-bold focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/30 ${
                isActive ? "bg-brand-purple-700 text-white" : "text-white/75 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            <LayoutDashboard className="h-5 w-5" />
            Dashboard
          </NavLink>
        </nav>

        <div className="absolute bottom-6 left-5 right-5 rounded-lg border border-white/10 bg-white/5 p-4 text-white">
          <ShieldCheck className="h-5 w-5 text-brand-gold-500" />
          <p className="mt-2 text-xs leading-5 text-white/70">
            Admin area. Backend authorization is required for protected operations.
          </p>
        </div>
      </aside>

      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-slate-950/30 lg:hidden"
          aria-label="Close admin navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main className="lg:pl-72">
        <Container className="py-6 sm:py-8">
          <Outlet />
        </Container>
      </main>
    </div>
  );
}
