import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white py-6 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-between gap-4 sm:flex-row">
        <Logo variant="full" asLink={true} />
        <p className="text-slate-500 text-xs font-medium">
          © {currentYear} Xây Nhà Thông Minh. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-xs text-slate-500">
          <Link to="/admin" className="hover:text-blue-600 font-semibold transition-colors">
            Cổng Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
