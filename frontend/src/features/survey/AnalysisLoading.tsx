import React, { useEffect, useState } from "react";
import { Cpu, CheckCircle2, Loader2, Sparkles } from "lucide-react";

interface AnalysisLoadingProps {
  onComplete: () => void;
}

export const AnalysisLoading: React.FC<AnalysisLoadingProps> = ({
  onComplete,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

  const steps = [
    "Phân tích kích thước khu đất & mật độ xây dựng",
    "Kiểm tra khả năng bố trí công năng & số tầng",
    "Khớp dữ liệu mẫu nhà 3D phù hợp",
    "Bóc tách khối lượng vật tư xây dựng chính",
    "Cập nhật đơn giá thị trường & tính dự toán",
    "Tư vấn phong thủy Bát Trạch & lập tiến độ",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 600);
          return prev;
        }
      });
    }, 600);

    return () => clearInterval(timer);
  }, [onComplete, steps.length]);

  return (
    <div className="py-24 bg-slate-950 text-white min-h-[60vh] flex items-center justify-center">
      <div className="max-w-md w-full mx-auto px-6 text-center space-y-8">
        {/* Animated Scanner Hexagon */}
        <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-amber-500/20 border-t-amber-400 animate-spin" />
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-xl shadow-amber-500/20">
            <Cpu className="w-8 h-8 animate-pulse" />
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-black text-white flex items-center justify-center space-x-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span>AI đang phân tích dữ liệu...</span>
          </h3>
          <p className="text-xs text-slate-400 mt-2">
            Vui lòng chờ trong giây lát. Thuật toán đang thực thi bóc tách khối lượng & dự toán.
          </p>
        </div>

        {/* Step Progress Checklist */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-left space-y-3 shadow-2xl">
          {steps.map((step, idx) => {
            const isFinished = idx < currentStepIndex;
            const isCurrent = idx === currentStepIndex;

            return (
              <div
                key={step}
                className={`flex items-center space-x-3 text-xs font-semibold transition-all duration-300 ${
                  isFinished
                    ? "text-emerald-400"
                    : isCurrent
                    ? "text-amber-400 font-bold"
                    : "text-slate-600"
                }`}
              >
                {isFinished ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : isCurrent ? (
                  <Loader2 className="w-4 h-4 text-amber-400 animate-spin shrink-0" />
                ) : (
                  <div className="w-4 h-4 rounded-full border border-slate-800 shrink-0" />
                )}
                <span>{step}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
