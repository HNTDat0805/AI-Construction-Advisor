import React, { useState } from "react";
import {
  Sparkles,
  ArrowRight,
  Play,
  CheckCircle2,
  Building2,
  Compass,
  Cpu,
  Zap,
} from "lucide-react";

interface HeroSectionProps {
  onStartSurvey: () => void;
  onExploreWorkflow: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartSurvey,
  onExploreWorkflow,
}) => {
  // Demo interactive calculator states on the visual card
  const [demoWidth, setDemoWidth] = useState<number>(6);
  const [demoLength, setDemoLength] = useState<number>(18);
  const [demoFloors, setDemoFloors] = useState<number>(2);

  const demoLandArea = demoWidth * demoLength;
  const demoConstArea = Math.round(demoLandArea * 0.8 * demoFloors);
  const demoMinCost = Math.round((demoConstArea * 6.2) / 100) / 10; // in tỷ VNĐ
  const demoMaxCost = Math.round((demoConstArea * 7.5) / 100) / 10;

  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 bg-gradient-to-b from-blue-50/70 via-white to-slate-50 text-slate-900 overflow-hidden">
      {/* Background Subtle Lighting Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-teal-400/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Pill Tag */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold shadow-xs">
              <Sparkles className="w-3.5 h-3.5 fill-blue-600 text-blue-600" />
              <span>Tư vấn và hỗ trợ xây nhà</span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
              Chuẩn bị phương án xây dựng từ{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-600">
                khu đất, nhu cầu
              </span>{" "}
              và{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600">
                ngân sách
              </span>{" "}
              của bạn
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl">
              <strong className="text-slate-900 font-semibold">Xây Nhà Thông Minh</strong> đồng hành cùng bạn phân tích đất, gợi ý kiến trúc 3D, bóc tách khối lượng vật tư và lập dự toán ngân sách chính xác chỉ trong vài phút.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <button
                onClick={onStartSurvey}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer group"
              >
                <Sparkles className="w-4 h-4 mr-2 fill-white/20" />
                <span>Bắt đầu khảo sát ngay</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreWorkflow}
                className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl shadow-xs transition-all duration-200 cursor-pointer"
              >
                <Play className="w-4 h-4 mr-2 text-blue-600 fill-blue-600/20" />
                <span>Xem quy trình 5 bước</span>
              </button>
            </div>

            {/* Key Value Badges */}
            <div className="pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-4 text-xs font-medium text-slate-600">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Tính khối lượng vật tư</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Đơn giá vật tư minh bạch</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Phong thủy Bát Trạch</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Simulator Card */}
          <div className="lg:col-span-5 relative">
            {/* Main Interactive Card */}
            <div className="relative rounded-3xl bg-white border border-slate-200/90 shadow-xl p-6 space-y-5 group hover:border-blue-300 transition-all duration-300">
              {/* Header inside card */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Thử nghiệm ước tính nhanh</h3>
                    <p className="text-[11px] text-slate-500">Thử nghiệm kết quả theo thông số đất</p>
                  </div>
                </div>

                <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold">
                  <Zap className="w-3 h-3 text-emerald-600 animate-pulse" />
                  <span>Sẵn sàng</span>
                </div>
              </div>

              {/* Interactive Inputs */}
              <div className="grid grid-cols-3 gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200/70">
                <div>
                  <label className="text-[11px] font-medium text-slate-600 block mb-1">Rộng (m)</label>
                  <input
                    type="number"
                    min={3}
                    max={20}
                    value={demoWidth}
                    onChange={(e) => setDemoWidth(Number(e.target.value) || 5)}
                    className="w-full bg-white border border-slate-300 rounded-lg px-2 py-1 text-xs font-bold text-blue-700 text-center focus:border-blue-500 outline-none shadow-xs"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-medium text-slate-600 block mb-1">Dài (m)</label>
                  <input
                    type="number"
                    min={5}
                    max={40}
                    value={demoLength}
                    onChange={(e) => setDemoLength(Number(e.target.value) || 15)}
                    className="w-full bg-white border border-slate-300 rounded-lg px-2 py-1 text-xs font-bold text-blue-700 text-center focus:border-blue-500 outline-none shadow-xs"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-medium text-slate-600 block mb-1">Số tầng</label>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={demoFloors}
                    onChange={(e) => setDemoFloors(Number(e.target.value) || 2)}
                    className="w-full bg-white border border-slate-300 rounded-lg px-2 py-1 text-xs font-bold text-blue-700 text-center focus:border-blue-500 outline-none shadow-xs"
                  />
                </div>
              </div>

              {/* Render Image Preview */}
              <div className="relative rounded-2xl overflow-hidden aspect-video border border-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
                  alt="House 3D Render Preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />

                {/* Overlaid Badges */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-md border border-slate-200 text-[11px] font-semibold text-slate-800 flex items-center space-x-1 shadow-xs">
                  <Building2 className="w-3 h-3 text-blue-600" />
                  <span>Nhà phố Hiện đại {demoFloors} tầng</span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                  <div className="text-white font-bold">
                    <span className="text-blue-300">{demoLandArea} m²</span> đất
                  </div>
                  <div className="text-emerald-300 font-bold bg-slate-900/80 px-2.5 py-1 rounded-lg border border-emerald-400/30 backdrop-blur-md">
                    Dự toán: {demoMinCost} – {demoMaxCost} tỷ VNĐ
                  </div>
                </div>
              </div>

              {/* Calculated Metrics Strip */}
              <div className="grid grid-cols-3 gap-2 text-center pt-1">
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/70">
                  <div className="text-[10px] text-slate-500 font-medium">Mật độ xây dựng</div>
                  <div className="text-xs font-bold text-slate-900 mt-0.5">80%</div>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/70">
                  <div className="text-[10px] text-slate-500 font-medium">Diện tích sàn</div>
                  <div className="text-xs font-bold text-blue-600 mt-0.5">{demoConstArea} m²</div>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/70">
                  <div className="text-[10px] text-slate-500 font-medium">Thời gian thi công</div>
                  <div className="text-xs font-bold text-emerald-600 mt-0.5">115 ngày</div>
                </div>
              </div>
            </div>

            {/* Floating Badge 1: AI Confidence Score */}
            <div className="absolute -top-4 -right-3 bg-white border border-blue-200 rounded-2xl p-3 shadow-lg flex items-center space-x-3">
              <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-xs border border-blue-100">
                96%
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">Độ Phù Hợp</div>
                <div className="text-[10px] text-slate-500">Khảo sát & Ngân sách</div>
              </div>
            </div>

            {/* Floating Badge 2: Feng Shui Quick Tag */}
            <div className="absolute -bottom-4 -left-3 bg-white border border-slate-200 rounded-2xl p-3 shadow-lg flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                <Compass className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">Phong thủy Bát Trạch</div>
                <div className="text-[10px] text-emerald-600 font-medium">Hướng Đông Nam: Sinh Khí</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
