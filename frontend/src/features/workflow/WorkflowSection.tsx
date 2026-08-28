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
      badge: "Dữ liệu đầu vào",
    },
    {
      number: "02",
      title: "AI phân tích & đề xuất mẫu nhà",
      desc: "Thuật toán khớp mẫu nhà 3D có kích thước chuẩn xấp xỉ khu đất, tính mật độ xây dựng tự động.",
      icon: Cpu,
      badge: "Matching Engine",
    },
    {
      number: "03",
      title: "Tính khối lượng vật tư",
      desc: "Bóc tách khối lượng xi măng, thép, cát, gạch tuynel, sơn hoàn thiện theo diện tích sàn xây dựng.",
      icon: Layers,
      badge: "Bóc tách tự động",
    },
    {
      number: "04",
      title: "Cập nhật giá & dự toán chi phí",
      desc: "Truy vấn bảng đơn giá niêm yết vật tư & nhân công thực tế để xuất bảng dự toán chi phí chi tiết.",
      icon: Calculator,
      badge: "Live Price Query",
    },
    {
      number: "05",
      title: "Phong thủy & kế hoạch thi công",
      desc: "Phân tích Cung Mệnh Bát Trạch gia chủ, xác định hướng tốt và lập tiến độ thi công 7 giai đoạn.",
      icon: Compass,
      badge: "Hoàn thiện hồ sơ",
    },
  ];

  return (
    <section id="workflow" className="py-24 bg-slate-900 text-white relative overflow-hidden border-t border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
            <Cpu className="w-3.5 h-3.5" />
            <span>Quy Trình Xây Nhà Thông Minh</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            AI xây ngôi nhà của bạn như thế nào?
          </h2>

          <p className="text-sm sm:text-base text-slate-400">
            5 bước tự động hóa chuyển đổi từ ý tưởng khảo sát ban đầu đến hồ sơ đề xuất thi công hoàn chỉnh.
          </p>
        </div>

        {/* Timeline Desktop Horizontal */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
          {/* Connector Line for Desktop */}
          <div className="hidden md:block absolute top-1/3 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-amber-500/80 via-amber-400 to-amber-500/80 z-0" />

          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative z-10 bg-slate-950/80 border border-slate-800/90 hover:border-amber-500/50 rounded-2xl p-5 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 shadow-xl"
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-amber-400 group-hover:scale-110 transition-transform">
                      {step.number}
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-slate-900 text-slate-400 border border-slate-800 rounded">
                      {step.badge}
                    </span>
                  </div>

                  {/* Icon Circle */}
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-4 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 leading-snug">
                    {step.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-900 flex items-center text-[11px] text-amber-400 font-semibold">
                  <span>Xem kết quả bước này</span>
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
