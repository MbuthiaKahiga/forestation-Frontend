import React, { useEffect, useState } from "react";
import { NAV_LINKS } from "../Data/data";

type NavLink = string;

const linkToId = (link: NavLink): string =>
  link.toLowerCase().replace(/\s+/g, "-");

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (target: string): void => {
    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsMenuOpen(false);
  };

  
  const headerClasses = `
    fixed top-0 inset-x-0 z-50
    transition-colors duration-300
    ${
      isMenuOpen
        ? "bg-white border-b border-slate-200 shadow-sm"
        : isScrolled
        ? "bg-transparent border-b border-slate-200 shadow"
        : "bg-white border-b border-slate-200 shadow-sm"
    }
  `;

  return (
    <header className={headerClasses}>
      <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 text-lg font-semibold">
            FW
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">ForestWatch</p>
            <p className="text-[11px] text-slate-500">
              GEE-powered forest monitoring
            </p>
          </div>
        </div>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700">
          {NAV_LINKS.map((link: NavLink) => (
            <button
              key={link}
              type="button"
              onClick={() => handleNavClick(linkToId(link))}
              className="hover:text-emerald-600 transition-colors"
            >
              {link}
            </button>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-lg border border-slate-200 px-2.5 py-1.5 text-slate-700"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
        >
          <div className="space-y-1 hover:bg-emerald-200">
            <span className="block h-0.5 w-4 rounded bg-slate-700" />
            <span className="block h-0.5 w-4 rounded bg-slate-700" />
            <span className="block h-0.5 w-4 rounded bg-slate-700" />
          </div>
        </button>
      </div>

      {/* Mobile nav */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white/95 backdrop-blur">
          <nav className="mx-auto max-w-7xl px-4 py-3 flex flex-col gap-2 text-sm font-medium text-slate-700">
            {NAV_LINKS.map((link: NavLink) => (
              <button
                key={link}
                type="button"
                onClick={() => handleNavClick(linkToId(link))}
                className="text-left py-1 hover:underline hover:text-emerald-600 transition-colors"
              >
                {link}
              </button>
            ))}
          </nav>
        </div>
      )}

    </header>
  );
};

export default Header;
