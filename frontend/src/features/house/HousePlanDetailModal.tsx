import React from "react";
import { HousePlanResponse } from "@/services/api/proposals";
import {
  X,
  Building2,
  CheckCircle2,
} from "lucide-react";

interface HousePlanDetailModalProps {
  plan: HousePlanResponse | null;
  onClose: () => void;
  onSelectPlan: (plan: HousePlanResponse) => void;
}

export const HousePlanDetailModal: React.FC<HousePlanDetailModalProps> = ({
  plan,
  onClose,
  onSelectPlan,
}) => {
  if (!plan) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-black text-white">{plan.name}</h3>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded uppercase">
                  {plan.code}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Phong cách: {plan.architectural_style} • {plan.number_of_floors} tầng
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/80 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Scroll Area */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Main Visual Image Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-8 rounded-2xl overflow-hidden aspect-video border border-slate-800">
              <img
                src={plan.image_url || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"}
                alt={plan.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-4 bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                  Ước tính chi phí
                </span>
                <div className="text-xl font-black text-amber-400">
                  {((plan.estimated_cost_min || 0) / 1000000000).toFixed(2)} –{" "}
                  {((plan.estimated_cost_max || 0) / 1000000000).toFixed(2)} Tỷ VNĐ
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Bao gồm phần thô & hoàn thiện cơ bản
                </p>
              </div>

              <div className="space-y-2 border-t border-slate-800 pt-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Kích thước mẫu:</span>
                  <span className="font-bold text-white">{plan.width}m × {plan.length}m</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Diện tích sàn:</span>
                  <span className="font-bold text-amber-400">{plan.construction_area} m²</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Số tầng:</span>
                  <span className="font-bold text-white">{plan.number_of_floors} tầng</span>
                </div>
              </div>
            </div>
          </div>

          {/* Description & Floor Plan */}
          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Mô tả & Bố trí công năng
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {plan.description}
            </p>
            {plan.floor_plans && (
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-xs font-medium text-amber-300">
                {plan.floor_plans}
              </div>
            )}
          </div>

          {/* Room Breakdown */}
          {plan.rooms && plan.rooms.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">
                Danh sách phòng chức năng ({plan.rooms.length} loại)
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {plan.rooms.map((r) => (
                  <div key={r.id} className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
                    <span className="text-slate-400 block text-[10px]">{r.room_type}</span>
                    <span className="font-bold text-white block mt-0.5">{r.room_name}</span>
                    <span className="text-amber-400 text-[10px] font-semibold mt-1 block">
                      {r.quantity} phòng ({r.min_area} - {r.max_area}m²)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer CTA */}
        <div className="p-6 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold"
          >
            Đóng xem thử
          </button>

          <button
            onClick={() => {
              onSelectPlan(plan);
              onClose();
            }}
            className="inline-flex items-center px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold shadow-lg shadow-amber-500/20 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4 mr-1.5" />
            <span>Chọn mẫu nhà này cho dự toán</span>
          </button>
        </div>
      </div>
    </div>
  );
};
