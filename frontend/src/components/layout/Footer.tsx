import React from "react";
import { Link } from "@tanstack/react-router";
import { SITE_CONFIG, NAV_LINKS } from "@/config/constants";
import {
  Building2,
  Phone,
  Mail,
  MapPin,
  Calculator,
  Map,
  Info,
} from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-14 pb-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-xs">
                <Building2 className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <span className="text-xl font-extrabold text-white tracking-tight">
                  Xây Nhà Thông Minh
                </span>
                <p className="text-xs text-blue-400 font-medium">
                  Nền tảng tư vấn xây dựng
                </p>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Đồng hành cùng gia đình bạn từ khảo sát khu đất, lựa chọn mẫu nhà, tính toán vật tư đến dự toán chi phí và lập kế hoạch xây dựng.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/80 text-xs font-semibold text-emerald-400">
                <Calculator className="w-4 h-4" />
                <span>Tính khối lượng vật tư</span>
              </div>
              <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/80 text-xs font-semibold text-blue-400">
                <Map className="w-4 h-4" />
                <span>Đánh giá khu đất & nhu cầu</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4 border-l-2 border-blue-500 pl-2">
              Tính năng chính
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#survey-wizard" className="hover:text-blue-400 transition-colors">
                  Khảo sát khu đất
                </a>
              </li>
              <li>
                <a href="#house-models" className="hover:text-blue-400 transition-colors">
                  Gợi ý mẫu nhà
                </a>
              </li>
              <li>
                <a href="#cost-estimator" className="hover:text-blue-400 transition-colors">
                  Dự toán chi phí
                </a>
              </li>
              <li>
                <a href="#materials" className="hover:text-blue-400 transition-colors">
                  Tính khối lượng vật tư
                </a>
              </li>
              <li>
                <a href="#feng-shui" className="hover:text-blue-400 transition-colors">
                  Tư vấn phong thủy
                </a>
              </li>
            </ul>
          </div>

          {/* Resources & Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4 border-l-2 border-blue-500 pl-2">
              Điều hướng
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {NAV_LINKS.map((link) => (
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
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4 border-l-2 border-blue-500 pl-2">
              Liên hệ
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                <span className="text-xs text-slate-400">{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-blue-500 shrink-0" />
                <a href={`tel:${SITE_CONFIG.contactPhone}`} className="text-xs text-slate-200 hover:text-blue-400 font-medium">
                  {SITE_CONFIG.contactPhone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-xs text-slate-200 hover:text-blue-400 font-medium">
                  {SITE_CONFIG.contactEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer Notice */}
        <div className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-4 mb-8 text-xs text-slate-400 leading-relaxed">
          <p className="font-semibold text-slate-200 mb-1 flex items-center space-x-1.5">
            <Info className="w-4 h-4 text-blue-400 shrink-0" />
            <span>Lưu ý về phong thủy và dự toán</span>
          </p>
          Thông tin phong thủy và chi phí xây dựng trên website mang tính chất tham khảo ban đầu, dựa trên thông tin và định mức được cung cấp. Để có phương án chính xác và phù hợp với thực tế công trình, quý khách nên trao đổi trực tiếp với kiến trúc sư và kỹ sư xây dựng.
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} Xây Nhà Thông Minh. Bảo lưu mọi quyền.</p>
          <div className="flex space-x-6 text-slate-400">
            <span>Bảo mật thông tin</span>
            <span>Điều khoản dịch vụ</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
