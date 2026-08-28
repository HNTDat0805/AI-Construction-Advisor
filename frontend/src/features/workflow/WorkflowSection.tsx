import React from "react";
import {
  FileSpreadsheet,
  Cpu,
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
    },
    {
      number: "02",
      title: "Gợi ý mẫu nhà",
      desc: "Gợi ý mẫu nhà phù hợp với khu đất và tính mật độ xây dựng theo quy định.",
      icon: Cpu,
      badge: "Gợi ý phù hợp",
    },
    {
      number: "03",
      title: "Tính khối lượng vật tư",
      desc: "Bóc tách khối lượng xi măng, thép, cát, gạch tuynel, sơn hoàn thiện theo diện tích sàn xây dựng.",
      icon: Layers,
      badge: "Tính toán vật tư",
    },
    {
      number: "04",
      title: "Cập nhật giá & dự toán chi phí",
      desc: "Truy vấn bảng đơn giá niêm yết vật tư & nhân công thực tế để xuất bảng dự toán chi phí chi tiết.",
      icon: Calculator,
      badge: "Dự toán m²",
    },
    {
      number: "05",
      title: "Phong thủy & kế hoạch thi công",
      desc: "Phân tích Cung Mệnh Bát Trạch gia chủ, xác định hướng tốt và lập tiến độ thi công 5 giai đoạn.",
      icon: Compass,
      badge: "Hoàn thiện hồ sơ",
    },
  ];

  return (
    <section id="workflow" className="py-20 bg-slate-50 text-slate-900 relative overflow-hidden border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
            <Cpu className="w-3.5 h-3.5" />
            <span>Quy Trình Xây Nhà Thông Minh</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Quy trình 5 bước tư vấn xây nhà
          </h2>

          <p className="text-sm sm:text-base text-slate-600">
            5 bước tự động hóa chuyển đổi từ ý tưởng khảo sát ban đầu đến hồ sơ đề xuất thi công hoàn chỉnh.
          </p>
        </div>

        {/* Timeline Desktop Horizontal */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-5 relative">
          {/* Connector Line for Desktop */}
          <div className="hidden md:block absolute top-1/3 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-blue-400 via-indigo-500 to-teal-400 z-0" />

          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative z-10 bg-white border border-slate-200/90 hover:border-blue-300 rounded-2xl p-5 flex flex-col justify-between group transition-all duration-200 hover:-translate-y-1 shadow-sm hover:shadow-md"
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-blue-600 group-hover:scale-105 transition-transform">
                      {step.number}
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200 rounded">
                      {step.badge}
                    </span>
                  </div>

                  {/* Icon Circle */}
                  <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">
                    {step.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center text-[11px] text-blue-600 font-semibold">
                  <span>Quy trình tự động</span>
                  <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
