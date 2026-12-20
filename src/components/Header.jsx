import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { Brand } from "./Brand";
import { Button } from "./ui/Button";
import { Container } from "./ui/Container";

const publicLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/properties", label: "Browse Properties" },
  { to: "/submit-property", label: "Submit a Property" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between sm:h-20">
        <NavLink to="/" className="rounded-md focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-purple-600/30" aria-label="VeriNest home">
          <Brand />
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Public navigation">
          {publicLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `rounded-md px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-purple-600/30 ${
                  isActive
                    ? "bg-brand-purple-100 text-brand-purple-900"
                    : "text-slate-600 hover:bg-neutral-50 hover:text-brand-purple-900"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Button
          ref={menuButtonRef}
          variant="ghost"
          size="sm"
          className="px-2 md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-public-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </Container>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white md:hidden">
          <nav id="mobile-public-navigation" className="mx-auto flex max-w-[var(--container-7xl)] flex-col px-4 py-3" aria-label="Mobile public navigation">
            {publicLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `rounded-md px-4 py-3 text-sm font-bold focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-purple-600/30 ${
                    isActive
                      ? "bg-brand-purple-100 text-brand-purple-900"
                      : "text-slate-700 hover:bg-neutral-50"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
