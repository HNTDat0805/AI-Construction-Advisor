import { useState, useEffect } from "react";
import { NAV_LINKS, SITE_CONFIG } from "@/config/constants";
import { Logo } from "@/components/Common/Logo";
import {
  Menu,
  X,
  Sparkles,
  Phone,
  ChevronRight,
} from "lucide-react";

interface HeaderProps {
  onStartSurvey?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onStartSurvey }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    if (href.startsWith("/#")) {
      const id = href.replace("/#", "");
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm py-3"
          : "bg-white/80 backdrop-blur-sm border-b border-slate-100 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Logo variant="full" />

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-100/80 p-1.5 rounded-full border border-slate-200/80">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  if (link.href.startsWith("/#")) {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }
                }}
                className="px-4 py-1.5 text-xs font-semibold text-slate-700 hover:text-blue-600 hover:bg-white rounded-full transition-all duration-200 shadow-none hover:shadow-xs"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center space-x-4">
            <a
              href={`tel:${SITE_CONFIG.contactPhone}`}
              className="flex items-center space-x-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-blue-600" />
              <span>{SITE_CONFIG.contactPhone}</span>
            </a>

            <button
              onClick={() => {
                if (onStartSurvey) {
                  onStartSurvey();
                } else {
                  const el = document.getElementById("survey-wizard");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="inline-flex items-center justify-center px-4.5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-full shadow-md shadow-blue-500/20 hover:shadow-blue-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1.5 text-blue-200 fill-blue-200/20" />
              <span>Tư vấn ngay</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center space-x-2 md:hidden">
            <button
              onClick={() => {
                if (onStartSurvey) {
                  onStartSurvey();
                } else {
                  const el = document.getElementById("survey-wizard");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="sm:hidden px-3 py-1.5 text-xs font-bold text-white bg-blue-600 rounded-lg flex items-center shadow-xs"
            >
              <Sparkles className="w-3 h-3 mr-1" />
              Tư vấn ngay
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  if (link.href.startsWith("/#")) {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }
                }}
                className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onStartSurvey) {
                  onStartSurvey();
                } else {
                  const el = document.getElementById("survey-wizard");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="w-full py-3 px-4 text-center text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-500/20 flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Bắt đầu khảo sát ngay</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
