import React from "react";
import { Link } from "@tanstack/react-router";
import { SITE_CONFIG } from "@/config/constants";
import {
  Building2,
  Phone,
  Mail,
  MapPin,
  Calculator,
  Compass,
  BookOpen,
} from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-12 pb-8 relative mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand Col */}
          <div className="lg:col-span-1 space-y-3">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-xs">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-extrabold text-white tracking-tight">
                  Xây Nhà Thông Minh
                </span>
                <p className="text-xs text-blue-400 font-medium">
                  Nền tảng tư vấn xây dựng
                </p>
              </div>
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed">
              Giải pháp tư vấn xây dựng nhà ở riêng lẻ, hỗ trợ khảo sát khu đất, gợi ý mẫu nhà, dự toán chi phí và lập kế hoạch thi công.
            </p>
          </div>

          {/* Direct Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3 border-l-2 border-blue-500 pl-2">
              Chức năng chính
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link to="/khao-sat" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Khảo sát nhu cầu xây nhà</span>
                </Link>
              </li>
              <li>
                <Link to="/mau-nha" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Danh sách mẫu nhà</span>
                </Link>
              </li>
              <li>
                <Link to="/du-toan" search={{ house_plan_id: undefined }} className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Lập dự toán chi phí</span>
                </Link>
              </li>
              <li>
                <Link to="/vat-tu" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Danh mục & Giá vật tư</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Extra Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3 border-l-2 border-blue-500 pl-2">
              Tiện ích mở rộng
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link to="/phong-thuy" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Tra cứu Phong thủy Bát Trạch</span>
                </Link>
              </li>
              <li>
                <Link to="/ke-hoach-thi-cong" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Kế hoạch tiến độ thi công</span>
                </Link>
              </li>
              <li>
                <Link to="/cam-nang" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Cẩm nang kinh nghiệm xây dựng</span>
                </Link>
              </li>
              <li>
                <Link to="/lien-he" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Liên hệ hỗ trợ tư vấn</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3 border-l-2 border-blue-500 pl-2">
              Liên hệ tư vấn
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <span>{SITE_CONFIG.address}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Hotline: {SITE_CONFIG.contactPhone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{SITE_CONFIG.contactEmail}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. Bản quyền thuộc về nền tảng tư vấn xây dựng.</p>
          <div className="flex space-x-4">
            <Link to="/lien-he" className="hover:text-slate-400">Điều khoản dịch vụ</Link>
            <Link to="/lien-he" className="hover:text-slate-400">Chính sách bảo mật</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
