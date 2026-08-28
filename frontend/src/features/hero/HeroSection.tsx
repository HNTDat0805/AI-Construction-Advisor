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
    <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-32 bg-slate-950 text-white overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Pill Tag */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/30 text-amber-400 text-xs font-semibold shadow-inner">
              <Sparkles className="w-3.5 h-3.5 fill-amber-400" />
              <span>Nền Tảng AI Tư Vấn Xây Nhà Hàng Đầu 2026</span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Xây ngôi nhà phù hợp với{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">
                đất, nhu cầu
              </span>{" "}
              và{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                ngân sách
              </span>{" "}
              của bạn
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl">
              <strong className="text-white font-semibold">AI Construction Advisor</strong> giúp bạn phân tích khu đất, đề xuất mẫu nhà, tính khối lượng vật tư và ước tính chi phí xây dựng chính xác trong một quy trình duy nhất.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <button
                onClick={onStartSurvey}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 bg-[length:200%_auto] rounded-xl shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer group"
              >
                <Sparkles className="w-4 h-4 mr-2 fill-slate-950" />
                <span>Bắt đầu khảo sát ngay</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreWorkflow}
                className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl transition-all duration-200 cursor-pointer"
              >
                <Play className="w-4 h-4 mr-2 text-amber-400 fill-amber-400/20" />
                <span>Xem cách hoạt động (5 bước)</span>
              </button>
            </div>

            {/* Key Value Badges */}
            <div className="pt-6 border-t border-slate-900 grid grid-cols-3 gap-4 text-xs font-medium text-slate-400">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero-Hardcode Engine</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Giá vật tư chuẩn thị trường</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Phong thủy Bát Trạch chuẩn</span>
              </div>
            </div>
          </div>

          {/* Right Column: AI Visual Interactive Dashboard */}
          <div className="lg:col-span-5 relative">
            {/* Main Interactive Preview Card */}
            <div className="relative rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl p-6 backdrop-blur-xl space-y-5 group hover:border-amber-500/40 transition-all duration-500">
              {/* Header inside card */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Live AI Simulator</h3>
                    <p className="text-[11px] text-slate-400">Xem thử kết quả phân tích theo kích thước</p>
                  </div>
                </div>

                <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-semibold">
                  <Zap className="w-3 h-3 animate-bounce" />
                  <span>Ready</span>
                </div>
              </div>

              {/* Interactive Sliders */}
              <div className="grid grid-cols-3 gap-3 bg-slate-950/60 p-3 rounded-2xl border border-slate-800/80">
                <div>
                  <label className="text-[11px] font-medium text-slate-400 block mb-1">Chiều rộng</label>
                  <div className="flex items-center space-x-1">
                    <input
                      type="number"
                      min={3}
                      max={20}
                      value={demoWidth}
                      onChange={(e) => setDemoWidth(Number(e.target.value) || 5)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs font-bold text-amber-400 text-center focus:border-amber-500 outline-none"
                    />
                    <span className="text-[11px] text-slate-400">m</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-medium text-slate-400 block mb-1">Chiều dài</label>
                  <div className="flex items-center space-x-1">
                    <input
                      type="number"
                      min={5}
                      max={40}
                      value={demoLength}
                      onChange={(e) => setDemoLength(Number(e.target.value) || 15)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs font-bold text-amber-400 text-center focus:border-amber-500 outline-none"
                    />
                    <span className="text-[11px] text-slate-400">m</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-medium text-slate-400 block mb-1">Số tầng</label>
                  <div className="flex items-center space-x-1">
                    <input
                      type="number"
                      min={1}
                      max={5}
                      value={demoFloors}
                      onChange={(e) => setDemoFloors(Number(e.target.value) || 2)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs font-bold text-amber-400 text-center focus:border-amber-500 outline-none"
                    />
                    <span className="text-[11px] text-slate-400">tầng</span>
                  </div>
                </div>
              </div>

              {/* 3D Render Image Placeholder */}
              <div className="relative rounded-2xl overflow-hidden aspect-video border border-slate-800 group-hover:scale-[1.01] transition-transform duration-300">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
                  alt="House 3D Render Preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                {/* Overlaid Badges */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-900/80 backdrop-blur-md border border-slate-700/80 text-[11px] font-semibold text-white flex items-center space-x-1">
                  <Building2 className="w-3 h-3 text-amber-400" />
                  <span>Mẫu đề xuất: NP-HD-02T</span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                  <div className="text-white font-bold">
                    <span className="text-amber-400">{demoLandArea} m²</span> diện tích đất
                  </div>
                  <div className="text-emerald-400 font-bold bg-slate-900/80 px-2 py-0.5 rounded border border-emerald-500/30">
                    Est: {demoMinCost} – {demoMaxCost} tỷ VNĐ
                  </div>
                </div>
              </div>

              {/* Calculated Metrics Strip */}
              <div className="grid grid-cols-3 gap-2 text-center pt-1">
                <div className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
                  <div className="text-[10px] text-slate-400 font-medium">Mật độ xây dựng</div>
                  <div className="text-xs font-bold text-white mt-0.5">80%</div>
                </div>
                <div className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
                  <div className="text-[10px] text-slate-400 font-medium">Tổng sàn xây dựng</div>
                  <div className="text-xs font-bold text-amber-400 mt-0.5">{demoConstArea} m²</div>
                </div>
                <div className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
                  <div className="text-[10px] text-slate-400 font-medium">Thời gian thi công</div>
                  <div className="text-xs font-bold text-emerald-400 mt-0.5">115 ngày</div>
                </div>
              </div>
            </div>

            {/* Floating Card 1: AI Confidence Score */}
            <div className="absolute -top-5 -right-4 bg-slate-900/95 border border-amber-500/40 rounded-2xl p-3.5 shadow-2xl backdrop-blur-xl flex items-center space-x-3 animate-pulse">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-black text-sm border border-amber-500/30">
                96%
              </div>
              <div>
                <div className="text-xs font-bold text-white">Độ Phù Hợp Mẫu Nhà</div>
                <div className="text-[10px] text-slate-400">Dựa trên khu đất & ngân sách</div>
              </div>
            </div>

            {/* Floating Card 2: Feng Shui Quick Tag */}
            <div className="absolute -bottom-5 -left-4 bg-slate-900/95 border border-slate-700/80 rounded-2xl p-3.5 shadow-2xl backdrop-blur-xl flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                <Compass className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">Phong thủy Bát Trạch</div>
                <div className="text-[10px] text-emerald-400 font-medium">Hướng Đông Nam: Sinh Khí</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
