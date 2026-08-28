import React from "react";
import { Link } from "@tanstack/react-router";
import {
  FileSpreadsheet,
  Building2,
  Layers,
  Calculator,
  Compass,
  ArrowRight,
} from "lucide-react";

export const WorkflowSection: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Khảo sát nhu cầu & khu đất",
      desc: "Nhập thông tin diện tích đất, vị trí, số tầng mong muốn, số phòng và khoảng ngân sách đầu tư.",
      icon: FileSpreadsheet,
      badge: "Đầu vào",
      href: "/khao-sat",
    },
    {
      number: "02",
      title: "Gợi ý mẫu nhà",
      desc: "Gợi ý mẫu nhà phù hợp với khu đất và tính mật độ xây dựng theo quy định.",
      icon: Building2,
      badge: "Mẫu nhà",
      href: "/mau-nha",
    },
    {
      number: "03",
      title: "Tính khối lượng vật tư",
      desc: "Bóc tách khối lượng xi măng, thép, cát, gạch tuynel, sơn hoàn thiện theo diện tích sàn xây dựng.",
      icon: Layers,
      badge: "Giá vật tư",
      href: "/vat-tu",
    },
    {
      number: "04",
      title: "Cập nhật giá & dự toán chi phí",
      desc: "Truy vấn bảng đơn giá niêm yết vật tư & nhân công thực tế để xuất bảng dự toán chi phí chi tiết.",
      icon: Calculator,
      badge: "Dự toán",
      href: "/du-toan",
    },
    {
      number: "05",
      title: "Phong thủy & kế hoạch thi công",
      desc: "Phân tích Cung Mệnh Bát Trạch gia chủ, xác định hướng tốt và lập tiến độ thi công 5 giai đoạn.",
      icon: Compass,
      badge: "Tiến độ",
      href: "/phong-thuy",
    },
  ];

  return (
    <section className="py-16 bg-slate-50 text-slate-900 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
            <Building2 className="w-3.5 h-3.5" />
            <span>Quy Trình Xây Nhà Thông Minh</span>
          </div>

          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Quy trình 5 bước tư vấn & chuẩn bị xây nhà
          </h2>

          <p className="text-sm text-slate-600">
            Trình tự chuyển đổi từ ý tưởng khảo sát ban đầu đến hồ sơ đề xuất và kế hoạch thi công hoàn chỉnh.
          </p>
        </div>

        {/* Timeline Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <Link
                key={step.number}
                to={step.href}
                className="bg-white border border-slate-200 hover:border-blue-400 rounded-2xl p-5 flex flex-col justify-between group transition-all duration-200 shadow-xs hover:shadow-md"
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-black text-blue-600 group-hover:scale-105 transition-transform">
                      {step.number}
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200 rounded">
                      {step.badge}
                    </span>
                  </div>

                  {/* Icon Circle */}
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 mb-1.5 leading-snug group-hover:text-blue-600 transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-xs text-slate-500 leading-relaxed mb-4">
                    {step.desc}
                  </p>
                </div>

                <div className="flex items-center text-xs font-bold text-blue-600 group-hover:translate-x-1 transition-transform">
                  <span>Khám phá ngay</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
