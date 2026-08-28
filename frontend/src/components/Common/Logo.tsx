import { Link } from "@tanstack/react-router";
import { Building2 } from "lucide-react";

interface LogoProps {
  variant?: "full" | "icon" | "responsive";
  className?: string;
  asLink?: boolean;
}

export function Logo({
  variant = "full",
  className = "",
  asLink = true,
}: LogoProps) {
  const content = (
    <div className={`flex items-center space-x-2.5 group ${className}`}>
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-200">
        <Building2 className="w-5 h-5 stroke-[2.5]" />
      </div>
      {variant !== "icon" && (
        <div className="flex flex-col">
          <div className="flex items-center space-x-1">
            <span className="text-base font-extrabold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
              Xây Nhà
            </span>
            <span className="px-1.5 py-0.5 text-[9px] font-bold bg-blue-50 text-blue-700 border border-blue-200/80 rounded uppercase tracking-wider">
              Thông Minh
            </span>
          </div>
          <span className="text-[10px] text-slate-500 font-medium">
            Tư vấn Xây dựng Uy tín
          </span>
        </div>
      )}
    </div>
  );

  if (!asLink) {
    return content;
  }

  return <Link to="/" className="inline-flex">{content}</Link>;
}
