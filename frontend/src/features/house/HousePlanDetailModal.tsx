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
  const [showLeadForm, setShowLeadForm] = React.useState(false);
  const [fullName, setFullName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [submitSuccess, setSubmitSuccess] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  if (!plan) return null;

  const handleConfirmLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || !fullName) return;
    setLoading(true);
    try {
      const { HouseSelectionService } = await import("@/services/api/houseSelections");
      await HouseSelectionService.confirmSelection({
        house_plan_id: plan.id,
        full_name: fullName,
        phone,
        email,
      });
      setSubmitSuccess(true);
    } catch {
      setSubmitSuccess(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white border border-slate-200 w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] text-slate-900">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200 rounded uppercase">
                  {plan.code}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Phong cách: {plan.architectural_style} • {plan.number_of_floors} tầng
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setShowLeadForm(false);
              setSubmitSuccess(false);
              onClose();
            }}
            className="p-2 text-slate-500 hover:text-slate-800 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Scroll Area */}
        <div className="p-6 overflow-y-auto space-y-6">
          {submitSuccess ? (
            <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h4 className="text-lg font-bold text-emerald-800">Đã chốt mẫu nhà thành công!</h4>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Cảm ơn bạn {fullName}! Kiến trúc sư của AI Construction Advisor đã nhận được lựa chọn mẫu nhà <strong className="text-blue-600">{plan.name}</strong> và sẽ liên hệ qua SĐT <strong className="text-slate-900">{phone}</strong> trong vòng 24h.
              </p>
            </div>
          ) : showLeadForm ? (
            <form onSubmit={handleConfirmLead} className="bg-blue-50/60 p-6 rounded-2xl border border-blue-200 space-y-4">
              <h4 className="text-sm font-bold text-blue-800">
                Xác nhận thông tin chốt mẫu nhà {plan.name}
              </h4>
              <p className="text-xs text-slate-600">
                Đội ngũ KTS sẽ chuẩn bị hồ sơ thi công chi tiết và tư vấn trực tiếp cho bạn.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Họ và tên *</label>
                  <input
                    type="text"
                    required
                    placeholder="Nguyễn Văn A"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none focus:border-blue-500 shadow-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Số điện thoại *</label>
                  <input
                    type="tel"
                    required
                    placeholder="0987654321"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none focus:border-blue-500 shadow-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Email (nếu có)</label>
                  <input
                    type="email"
                    placeholder="khachhang@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none focus:border-blue-500 shadow-xs"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowLeadForm(false)}
                  className="px-4 py-2 rounded-xl bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100 border border-slate-300"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20"
                >
                  {loading ? "Đang gửi..." : "Gửi thông tin chốt mẫu"}
                </button>
              </div>
            </form>
          ) : null}

          {/* Main Visual Image Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-8 rounded-2xl overflow-hidden aspect-video border border-slate-200">
              <img
                src={plan.image_url || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"}
                alt={plan.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-4 bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                  Ước tính chi phí
                </span>
                <div className="text-xl font-black text-blue-600">
                  {((plan.estimated_cost_min || 0) / 1000000000).toFixed(2)} –{" "}
                  {((plan.estimated_cost_max || 0) / 1000000000).toFixed(2)} Tỷ VNĐ
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Bao gồm phần thô & hoàn thiện cơ bản
                </p>
              </div>

              <div className="space-y-2 border-t border-slate-200 pt-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Kích thước mẫu:</span>
                  <span className="font-bold text-slate-900">{plan.width}m × {plan.length}m</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Diện tích sàn:</span>
                  <span className="font-bold text-blue-600">{plan.construction_area} m²</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Số tầng:</span>
                  <span className="font-bold text-slate-900">{plan.number_of_floors} tầng</span>
                </div>
              </div>
            </div>
          </div>

          {/* Description & Floor Plan */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Mô tả & Bố trí công năng
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {plan.description}
            </p>
            {plan.floor_plans && (
              <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs font-medium text-blue-700">
                {plan.floor_plans}
              </div>
            )}
          </div>

          {/* Room Breakdown */}
          {plan.rooms && plan.rooms.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
                Danh sách phòng chức năng ({plan.rooms.length} loại)
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {plan.rooms.map((r) => (
                  <div key={r.id} className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
                    <span className="text-slate-500 block text-[10px]">{r.room_type}</span>
                    <span className="font-bold text-slate-900 block mt-0.5">{r.room_name}</span>
                    <span className="text-blue-600 text-[10px] font-semibold mt-1 block">
                      {r.quantity} phòng ({r.min_area} - {r.max_area}m²)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer CTA */}
        <div className="p-6 border-t border-slate-100 bg-slate-50/80 flex items-center justify-between">
          <button
            onClick={() => {
              setShowLeadForm(false);
              setSubmitSuccess(false);
              onClose();
            }}
            className="px-5 py-2.5 rounded-xl bg-white text-slate-700 border border-slate-300 hover:bg-slate-100 text-xs font-semibold"
          >
            Đóng xem thử
          </button>

          <div className="flex items-center space-x-3">
            {!showLeadForm && !submitSuccess && (
              <button
                onClick={() => setShowLeadForm(true)}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm"
              >
                Chốt mẫu nhà này
              </button>
            )}

            <button
              onClick={() => {
                onSelectPlan(plan);
                onClose();
              }}
              className="inline-flex items-center px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 mr-1.5" />
              <span>Xem dự toán cho mẫu này</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
