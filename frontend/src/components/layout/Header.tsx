import React, { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { NAV_LINKS, SITE_CONFIG } from "@/config/constants";
import {
  Building2,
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
      if (window.scrollY > 20) {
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
          ? "bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-xl py-3"
          : "bg-gradient-to-b from-slate-950/80 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform duration-300">
              <Building2 className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl font-extrabold tracking-tight text-white group-hover:text-amber-400 transition-colors">
                  AI Construction
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded uppercase tracking-wider">
                  Advisor
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium tracking-wide">
                Tư vấn Xây dựng Thông minh
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 bg-slate-900/60 p-1.5 rounded-full border border-slate-800/80 backdrop-blur-sm">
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
                className="px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/80 rounded-full transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href={`tel:${SITE_CONFIG.contactPhone}`}
              className="flex items-center space-x-2 text-xs font-semibold text-slate-300 hover:text-amber-400 px-3 py-2 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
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
              className="relative inline-flex items-center justify-center px-4 py-2 text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 bg-[length:200%_auto] rounded-full shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1.5 fill-slate-950" />
              <span>Bắt đầu tư vấn AI</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={() => {
                if (onStartSurvey) {
                  onStartSurvey();
                } else {
                  const el = document.getElementById("survey-wizard");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="sm:hidden px-3 py-1.5 text-xs font-bold text-slate-950 bg-amber-500 rounded-lg flex items-center"
            >
              <Sparkles className="w-3 h-3 mr-1" />
              AI
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900/95 backdrop-blur-xl border-b border-slate-800 px-4 pt-3 pb-6 animate-in slide-in-from-top duration-300">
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
                className="flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-200 hover:bg-slate-800/80 hover:text-amber-400 transition-colors"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </a>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-800 flex flex-col space-y-3">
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
              className="w-full py-3 px-4 text-center text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 rounded-xl shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4 fill-slate-950" />
              <span>Bắt đầu khảo sát AI ngay</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
