import React from "react";
import { Link } from "@tanstack/react-router";
import { SITE_CONFIG, NAV_LINKS } from "@/config/constants";
import {
  Building2,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Cpu,
  Sparkles,
} from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-12 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-amber-500/20">
                <Building2 className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <span className="text-xl font-extrabold text-white tracking-tight">
                  AI Construction Advisor
                </span>
                <p className="text-xs text-amber-400 font-medium">
                  Nền tảng Xây dựng Thông minh
                </p>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Ứng dụng trí tuệ nhân tạo (AI) giúp chủ nhà phân tích khu đất, đề xuất mẫu nhà tối ưu, tính toán chi tiết khối lượng vật tư và ước tính ngân sách thi công chuẩn xác.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Zero-Hardcode Business Engine</span>
              </div>
              <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-amber-400">
                <Cpu className="w-4 h-4" />
                <span>Bát Trạch Feng Shui AI</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4 border-l-2 border-amber-500 pl-2">
              Chức năng AI
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#survey-wizard" className="hover:text-amber-400 transition-colors flex items-center">
                  <span>Khảo sát nhu cầu đất</span>
                </a>
              </li>
              <li>
                <a href="#house-models" className="hover:text-amber-400 transition-colors">
                  Đề xuất mẫu nhà 3D
                </a>
              </li>
              <li>
                <a href="#cost-estimator" className="hover:text-amber-400 transition-colors">
                  Dự toán chi phí tự động
                </a>
              </li>
              <li>
                <a href="#materials" className="hover:text-amber-400 transition-colors">
                  Tính khối lượng vật tư
                </a>
              </li>
              <li>
                <a href="#feng-shui" className="hover:text-amber-400 transition-colors">
                  Tư vấn phong thủy Bát Trạch
                </a>
              </li>
              <li>
                <a href="#timeline" className="hover:text-amber-400 transition-colors">
                  Lập tiến độ thi công 7 pha
                </a>
              </li>
            </ul>
          </div>

          {/* Resources & Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4 border-l-2 border-amber-500 pl-2">
              Khám phá & Bản đồ
            </h4>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.slice(0, 6).map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4 border-l-2 border-amber-500 pl-2">
              Liên hệ tư vấn
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                <span className="text-xs text-slate-400">{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <a href={`tel:${SITE_CONFIG.contactPhone}`} className="text-xs text-slate-200 hover:text-amber-400 font-medium">
                  {SITE_CONFIG.contactPhone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-xs text-slate-200 hover:text-amber-400 font-medium">
                  {SITE_CONFIG.contactEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer Notice */}
        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 mb-8 text-xs text-slate-400 leading-relaxed">
          <p className="font-semibold text-slate-300 mb-1 flex items-center space-x-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Miễn trừ trách nhiệm thông tin phong thủy & dự toán:</span>
          </p>
          Các kết quả phân tích phong thủy Bát Trạch và ước tính ngân sách thi công mang tính chất tư vấn sơ bộ dựa trên quy chuẩn kỹ thuật và dữ liệu thị trường niêm yết. Quý khách hàng nên làm việc trực tiếp với KTS và Kỹ sư công trình để chốt phương án thi công chi tiết.
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} AI Construction Advisor. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Bảo mật thông tin</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Điều khoản dịch vụ</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Quy chuẩn kỹ thuật</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
