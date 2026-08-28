import { useState, useEffect } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { NAV_LINKS, SITE_CONFIG } from "@/config/constants";
import { Logo } from "@/components/Common/Logo";
import { Menu, X, Phone } from "lucide-react";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-20 bg-white transition-all duration-200 flex items-center ${
        isScrolled
          ? "border-b border-slate-200/80 shadow-xs"
          : "border-b border-slate-200/50"
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left: Brand Logo */}
          <div className="flex items-center shrink-0">
            <Logo variant="full" />
          </div>

          {/* Center: Clean Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(link.href);
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-sm font-medium transition-colors py-1 relative ${
                    isActive
                      ? "text-blue-700 font-semibold border-b-2 border-blue-600"
                      : "text-slate-700 hover:text-blue-600"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right: Phone Hotline & Primary CTA */}
          <div className="hidden sm:flex items-center space-x-6">
            <a
              href={`tel:${SITE_CONFIG.contactPhone}`}
              className="flex items-center space-x-2 text-xs font-semibold text-slate-700 hover:text-blue-600 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>{SITE_CONFIG.contactPhone}</span>
            </a>

            <Link
              to="/khao-sat"
              className="inline-flex items-center justify-center px-4.5 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs transition-colors cursor-pointer"
            >
              <span>Bắt đầu khảo sát</span>
            </Link>
          </div>

          {/* Mobile hamburger toggle */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-hidden"
              aria-label="Menu điều hướng"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 right-0 bg-white border-b border-slate-200 shadow-lg p-5 space-y-4 animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="flex flex-col space-y-2">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? location.pathname === "/"
                    : location.pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3 py-2 text-sm rounded-md transition-colors ${
                      isActive
                        ? "text-blue-700 font-bold bg-blue-50"
                        : "text-slate-700 font-medium hover:bg-slate-50 hover:text-blue-600"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-col space-y-3">
              <a
                href={`tel:${SITE_CONFIG.contactPhone}`}
                className="flex items-center space-x-2 text-xs font-semibold text-slate-700 px-3 py-1"
              >
                <Phone className="w-4 h-4 text-blue-600" />
                <span>Hotline: {SITE_CONFIG.contactPhone}</span>
              </a>

              <Link
                to="/khao-sat"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs"
              >
                <span>Bắt đầu khảo sát</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
