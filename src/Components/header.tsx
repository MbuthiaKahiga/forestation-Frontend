import React from "react";
import { NAV_LINKS } from "../Data/data";

type NavLink = string;

// Convert nav text -> section ID ("How It Works" → "how-it-works")
const linkToId = (link: NavLink): string =>
  link.toLowerCase().replace(/\s+/g, "-");

const Header: React.FC = () => {
  const handleNavClick = (target: string): void => {
    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
        {/* Logo / Brand */}
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 text-lg font-semibold">
            FW
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">ForestWatch</p>
            <p className="text-[11px] text-slate-500">GEE-powered forest monitoring</p>
          </div>
        </div>

        {/* Navigation */}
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
      </div>
    </header>
  );
};

export default Header;
