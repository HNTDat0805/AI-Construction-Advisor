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
    <div className={`flex items-center space-x-3 group ${className}`}>
      <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-xs group-hover:bg-blue-700 transition-colors shrink-0">
        <Building2 className="w-5 h-5 stroke-[2.2]" />
      </div>
      {variant !== "icon" && (
        <div className="flex flex-col">
          <span className="text-lg font-bold tracking-tight text-slate-900 leading-tight group-hover:text-blue-600 transition-colors">
            Xây Nhà
          </span>
          <span className="text-[11px] text-slate-500 font-medium leading-tight">
            Tư vấn xây dựng uy tín
          </span>
        </div>
      )}
    </div>
  );

  if (!asLink) {
    return content;
  }

  return <Link to="/" className="inline-flex focus:outline-hidden">{content}</Link>;
}
