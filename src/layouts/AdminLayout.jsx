import {
  ClipboardCheck,
  LayoutDashboard,
  Menu,
  ShieldCheck,
  Building2,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { Brand } from "../components/Brand";
import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 1023px)").matches
      : false,
  );
  const triggerRef = useRef(null);
  const sidebarRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1023px)");

    function handleViewportChange(event) {
      setIsMobile(event.matches);
      if (!event.matches) {
        setSidebarOpen(false);
        triggerRef.current?.blur();
      }
    }

    handleViewportChange(mediaQuery);
    mediaQuery.addEventListener("change", handleViewportChange);
    return () => mediaQuery.removeEventListener("change", handleViewportChange);
  }, []);

  const closeSidebar = useCallback((restoreFocus = true) => {
    setSidebarOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => {
        if (!window.matchMedia("(max-width: 1023px)").matches) return;

        const trigger = triggerRef.current;
        if (
          trigger &&
          !trigger.disabled &&
          trigger.getAttribute("aria-hidden") !== "true" &&
          trigger.getClientRects().length > 0
        ) {
          trigger.focus();
        }
      });
    }
  }, []);

  useEffect(() => {
    if (!isMobile || !sidebarOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closeSidebar();
        return;
      }

      if (event.key !== "Tab" || !sidebarRef.current) return;

      const focusableElements = Array.from(
        sidebarRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => !element.hasAttribute("hidden"));

      if (focusableElements.length === 0) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!sidebarRef.current.contains(document.activeElement)) {
        event.preventDefault();
        firstElement.focus();
      } else if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    window.requestAnimationFrame(() => closeButtonRef.current?.focus());
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeSidebar, isMobile, sidebarOpen]);

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white lg:hidden">
        <Container className="flex h-16 items-center justify-between">
          <Brand compact />
          <Button
            ref={triggerRef}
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
        ref={sidebarRef}
        role={isMobile && sidebarOpen ? "dialog" : undefined}
        aria-modal={isMobile && sidebarOpen ? "true" : undefined}
        aria-label="Admin navigation"
        aria-hidden={isMobile && !sidebarOpen ? "true" : undefined}
        inert={isMobile && !sidebarOpen ? true : undefined}
        className={`${sidebarOpen ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 left-0 z-50 w-72 bg-brand-purple-950 px-5 py-6 transition-transform duration-200 lg:translate-x-0`}
      >
        <div className="flex items-center justify-between">
          <Brand light />
          <Button
            ref={closeButtonRef}
            variant="ghost"
            size="sm"
            className="px-2 text-white hover:bg-white/10 lg:hidden"
            aria-label="Close admin navigation"
            onClick={() => closeSidebar()}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>

        <nav id="admin-mobile-navigation" className="mt-8 space-y-2">
          <NavLink
            to="/admin"
            end
            onClick={() => {
              if (isMobile) closeSidebar();
            }}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-4 py-3 text-sm font-bold focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/30 ${
                isActive ? "bg-brand-purple-700 text-white" : "text-white/75 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            <LayoutDashboard className="h-5 w-5" />
            Dashboard
          </NavLink>
          <NavLink
            to="/admin/properties"
            onClick={() => {
              if (isMobile) closeSidebar();
            }}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-4 py-3 text-sm font-bold focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/30 ${
                isActive ? "bg-brand-purple-700 text-white" : "text-white/75 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            <Building2 className="h-5 w-5" />
            Properties
          </NavLink>
          <NavLink
            to="/admin/reviews"
            onClick={() => {
              if (isMobile) closeSidebar();
            }}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-4 py-3 text-sm font-bold focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/30 ${
                isActive ? "bg-brand-purple-700 text-white" : "text-white/75 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            <ClipboardCheck className="h-5 w-5" />
            Listing Reviews
          </NavLink>
          <NavLink
            to="/admin/verification"
            onClick={() => {
              if (isMobile) closeSidebar();
            }}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-4 py-3 text-sm font-bold focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/30 ${
                isActive ? "bg-brand-purple-700 text-white" : "text-white/75 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            <ShieldCheck className="h-5 w-5" />
            Verification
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
          onClick={() => closeSidebar()}
        />
      )}

      <main className="lg:pl-72">
        <Container className="py-6 sm:py-8">
          <div className="mb-6 rounded-[var(--radius-md)] border border-brand-gold-100 bg-brand-gold-100 px-4 py-3 text-sm leading-6 text-[#92610a]">
            Demonstration mode – administrative changes are temporary and will not be saved permanently.
          </div>
          <Outlet />
        </Container>
      </main>
    </div>
  );
}
