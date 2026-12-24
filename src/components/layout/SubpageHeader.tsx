import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Destinations", to: "/destinations" },
  { label: "Packages", to: "/packages" },
  { label: "Visa", to: "/#visa" },
  { label: "Gallery", to: "/#gallery" },
  { label: "Blog", to: "/#blog" },
  { label: "Contact", to: "/#contact" },
];

export function SubpageHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <header className="pointer-events-auto w-full max-w-7xl rounded-full border bg-white/90 backdrop-blur-lg shadow-lg border-white/20 py-2.5 px-6 transition-all duration-300">
        <nav className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img
              src="/logo.png"
              alt="LookMyHolidays"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </Link>

          <ul className="hidden lg:flex items-center gap-8 text-sm font-medium">
            {NAV_LINKS.map((item) => {
              const isHash = item.to.includes("#");
              const isActive = !isHash && pathname === item.to;
              if (isHash) {
                return (
                  <li key={item.label}>
                    <a
                      href={item.to}
                      className="hover:text-primary transition-colors text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                );
              }
              return (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className={`transition-colors ${
                      isActive ? "text-primary font-bold" : "text-foreground hover:text-primary"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="/#contact"
              className="hidden md:inline-flex items-center justify-center bg-primary hover:bg-[var(--primary-dark)] text-primary-foreground text-sm font-semibold px-5 py-2.5 rounded-full shadow-sm transition-colors"
            >
              Book Now
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 rounded-full hover:bg-muted transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="lg:hidden mt-3 pb-3 pt-2 border-t border-border/50 flex flex-col gap-2 text-sm font-medium">
            {NAV_LINKS.map((item) => {
              const isHash = item.to.includes("#");
              const isActive = !isHash && pathname === item.to;
              if (isHash) {
                return (
                  <a
                    key={item.label}
                    href={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="px-3 py-2 rounded-xl hover:bg-muted transition-colors"
                  >
                    {item.label}
                  </a>
                );
              }
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={`px-3 py-2 rounded-xl transition-colors ${
                    isActive ? "bg-primary/10 text-primary font-bold" : "hover:bg-muted"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </header>
    </div>
  );
}
