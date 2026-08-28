import React, { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Calculator,
  FileText,
} from "lucide-react";

export const HeroSection: React.FC = () => {
  // Demo interactive calculator states on the visual card
  const [demoWidth, setDemoWidth] = useState<number>(6);
  const [demoLength, setDemoLength] = useState<number>(18);
  const [demoFloors, setDemoFloors] = useState<number>(2);

  const demoLandArea = demoWidth * demoLength;
  const demoConstArea = Math.round(demoLandArea * 0.8 * demoFloors);
  const demoMinCost = Math.round((demoConstArea * 6.2) / 100) / 10; // in tỷ VNĐ
  const demoMaxCost = Math.round((demoConstArea * 7.5) / 100) / 10;

  return (
    <section className="relative pt-6 pb-12 lg:pt-10 lg:pb-16 bg-slate-50/50 border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Content */}
          <div className="lg:col-span-7 space-y-5 text-left">
            {/* Category Tag */}
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-blue-700 uppercase tracking-wider">
              <Building2 className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Dịch vụ tư vấn & lập dự toán xây dựng</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.2]">
              Lập phương án xây dựng tối ưu cho{" "}
              <span className="text-blue-700">khu đất</span> &{" "}
              <span className="text-slate-900">ngân sách</span> của bạn
            </h1>

            {/* Subheadline */}
            <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-2xl">
              Tư vấn quy mô xây dựng, đề xuất mẫu nhà phù hợp, bóc tách khối lượng vật tư và tính toán chi phí thực tế minh bạch trước khi khởi công.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-3">
              <Link
                to="/khao-sat"
                className="inline-flex items-center justify-center px-5 py-3 text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs transition-colors group"
              >
                <FileText className="w-4 h-4 mr-2" />
                <span>Bắt đầu khảo sát ngay</span>
                <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <Link
                to="/mau-nha"
                className="inline-flex items-center justify-center px-4.5 py-3 text-xs sm:text-sm font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors"
              >
                <span>Xem danh sách mẫu nhà</span>
              </Link>
            </div>

            {/* Key Trust Points */}
            <div className="pt-5 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-medium text-slate-600">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Khối lượng vật tư bóc tách chuẩn</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Đơn giá niêm yết thực tế</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-slate-700 shrink-0" />
                <span>Đánh giá phong thủy Bát Trạch</span>
              </div>
            </div>
          </div>

          {/* Right Column: Construction Calculation Card */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Mô phỏng sơ bộ dự toán
                  </h3>
                  <p className="text-xs text-slate-500">
                    Điều chỉnh thông số khu đất để tính nhanh
                  </p>
                </div>
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                  <Calculator className="w-4 h-4" />
                </div>
              </div>

              {/* Sliders */}
              <div className="space-y-3.5 text-xs">
                <div>
                  <div className="flex justify-between mb-1 font-medium text-slate-700">
                    <span>Chiều rộng mặt tiền:</span>
                    <span className="font-bold text-blue-700">{demoWidth} m</span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={15}
                    value={demoWidth}
                    onChange={(e) => setDemoWidth(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1 font-medium text-slate-700">
                    <span>Chiều dài khu đất:</span>
                    <span className="font-bold text-blue-700">{demoLength} m</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={30}
                    value={demoLength}
                    onChange={(e) => setDemoLength(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1.5 font-medium text-slate-700">
                    <span>Số tầng dự kiến:</span>
                    <span className="font-bold text-blue-700">{demoFloors} tầng</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3, 4].map((f) => (
                      <button
                        key={f}
                        onClick={() => setDemoFloors(f)}
                        className={`py-1.5 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                          demoFloors === f
                            ? "bg-blue-600 text-white border-blue-600 font-bold"
                            : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {f} tầng
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Summary Calculation Display */}
              <div className="bg-slate-50 rounded-lg p-3.5 border border-slate-200/80 space-y-2 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Diện tích đất:</span>
                  <span className="font-bold text-slate-900">{demoLandArea} m²</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Tổng diện tích sàn dự tính:</span>
                  <span className="font-bold text-slate-900">{demoConstArea} m²</span>
                </div>
                <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline">
                  <span className="font-bold text-slate-800">Khoảng chi phí tham khảo:</span>
                  <span className="text-base font-extrabold text-blue-700">
                    {demoMinCost} - {demoMaxCost} tỷ VNĐ
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <Link
                to="/khao-sat"
                className="w-full inline-flex items-center justify-center py-2.5 px-4 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-xs"
              >
                <span>Khảo sát chi tiết cho mảnh đất này</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
