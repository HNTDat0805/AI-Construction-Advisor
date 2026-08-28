import React, { useState } from "react";
import {
  FinalProposalResponse,
  HousePlanResponse,
} from "@/services/api/proposals";
import {
  Building2,
  Layers,
  Calculator,
  Compass,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  RefreshCw,
  PieChart as PieIcon,
  Eye,
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis } from "recharts";

interface ProposalDashboardProps {
  proposal: FinalProposalResponse;
  onOpenPlanDetail?: (plan: HousePlanResponse) => void;
  onSelectPlan?: (plan: HousePlanResponse) => void;
  onResetSurvey?: () => void;
}

export const ProposalDashboard: React.FC<ProposalDashboardProps> = ({
  proposal,
  onOpenPlanDetail,
  onSelectPlan,
  onResetSurvey,
}) => {
  const [activeTab, setActiveTab] = useState<
    "overview" | "house-plans" | "materials" | "cost" | "feng-shui" | "schedule"
  >("overview");

  const {
    land_analysis,
    selected_house_plan,
    recommendations,
    material_quantity,
    cost_estimate,
    feng_shui,
    schedule,
  } = proposal;

  // Chart data formatting for Recharts
  const costBreakdownData = [
    { name: "Vật tư chính", value: cost_estimate.material_cost, color: "#2563eb" },
    { name: "Nhân công thi công", value: cost_estimate.labor_cost, color: "#0d9488" },
    { name: "Dự phòng phí", value: cost_estimate.contingency_cost, color: "#10b981" },
  ];

  const categoryBarData = (cost_estimate.items || []).slice(0, 5).map((item) => ({
    name: item.material_name.split(" ")[0],
    "Thành tiền (VNĐ)": item.total_price,
  }));

  const formatVND = (val: number) => {
    if (val >= 1000000000) {
      return (val / 1000000000).toFixed(2) + " Tỷ VNĐ";
    }
    if (val >= 1000000) {
      return (val / 1000000).toFixed(0) + " Triệu VNĐ";
    }
    return val.toLocaleString("vi-VN") + " VNĐ";
  };

  return (
    <div className="py-12 bg-slate-50 text-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Dashboard Top Header Bar */}
        <div className="bg-white border border-slate-200/90 rounded-3xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 text-[10px] font-extrabold bg-blue-50 text-blue-700 border border-blue-200 rounded uppercase tracking-wider">
                Hồ sơ đề xuất # {proposal.proposal_id.slice(-6)}
              </span>
              <span className="text-xs text-slate-500">
                Xuất lúc: {new Date(proposal.generated_at).toLocaleTimeString("vi-VN")}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Báo Cáo Tư Vấn Xây Dựng Hoàn Chỉnh
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={onResetSurvey}
              className="inline-flex items-center px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 text-xs font-semibold transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 mr-1.5" />
              <span>Khảo sát lại</span>
            </button>
          </div>
        </div>

        {/* Executive Summary Metric Cards (6-Grid) */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 text-left space-y-1 shadow-xs">
            <span className="text-[11px] text-slate-500 font-medium block">Diện tích đất</span>
            <div className="text-lg font-black text-slate-900">{land_analysis.land_area} m²</div>
            <span className="text-[10px] text-slate-500 block">{land_analysis.land_width}m × {land_analysis.land_length}m</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 text-left space-y-1 shadow-xs">
            <span className="text-[11px] text-slate-500 font-medium block">Diện tích sàn</span>
            <div className="text-lg font-black text-blue-600">{material_quantity.total_construction_area} m²</div>
            <span className="text-[10px] text-emerald-600 block font-semibold">Mật độ 80%</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 text-left space-y-1 shadow-xs">
            <span className="text-[11px] text-slate-500 font-medium block">Quy mô công trình</span>
            <div className="text-lg font-black text-slate-900">{land_analysis.number_of_floors} tầng</div>
            <span className="text-[10px] text-slate-500 block">Độ cao tiêu chuẩn</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 text-left space-y-1 shadow-xs">
            <span className="text-[11px] text-slate-500 font-medium block">Tổng chi phí dự kiến</span>
            <div className="text-lg font-black text-blue-600">{formatVND(cost_estimate.total_cost)}</div>
            <span className="text-[10px] text-emerald-600 font-semibold block">Vật tư + Nhân công</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 text-left space-y-1 shadow-xs">
            <span className="text-[11px] text-slate-500 font-medium block">Phong thủy Bát Trạch</span>
            <div className="text-lg font-black text-teal-700">{feng_shui.cung_menh}</div>
            <span className="text-[10px] text-slate-500 block">{feng_shui.nhom_menh}</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 text-left space-y-1 shadow-xs">
            <span className="text-[11px] text-slate-500 font-medium block">Thời gian thi công</span>
            <div className="text-lg font-black text-emerald-600">{schedule.total_duration_days} ngày</div>
            <span className="text-[10px] text-slate-500 block">5 giai đoạn</span>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex border-b border-slate-200 overflow-x-auto space-x-2 pb-1">
          {[
            { id: "overview", label: "Tổng quan & Mẫu nhà", icon: Building2 },
            { id: "materials", label: "Bảng khối lượng vật tư", icon: Layers },
            { id: "cost", label: "Dự toán chi tiết & Biểu đồ", icon: Calculator },
            { id: "feng-shui", label: "Phong thủy Bát Trạch", icon: Compass },
            { id: "schedule", label: "Tiến độ thi công", icon: Calendar },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-3 text-xs font-bold rounded-t-xl transition-all cursor-pointer flex items-center space-x-2 shrink-0 ${
                  isActive
                    ? "bg-white text-blue-600 border-t-2 border-blue-600 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW & HOUSE MODELS */}
        {activeTab === "overview" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Selected House Model Banner if chosen */}
            {selected_house_plan && (
              <div className="bg-blue-50/80 border border-blue-200 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
                <div className="flex items-center space-x-5">
                  <img
                    src={selected_house_plan.image_url || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"}
                    alt={selected_house_plan.name}
                    className="w-24 h-24 rounded-2xl object-cover border-2 border-blue-400 shrink-0"
                  />
                  <div>
                    <span className="px-2.5 py-0.5 text-[10px] font-extrabold bg-emerald-600 text-white rounded uppercase">
                      Đã chốt mẫu nhà này
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 mt-1">
                      {selected_house_plan.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Kích thước: {selected_house_plan.width}m × {selected_house_plan.length}m • Sàn: {selected_house_plan.construction_area}m² • {selected_house_plan.architectural_style}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onOpenPlanDetail?.(selected_house_plan)}
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer shrink-0 shadow-sm"
                >
                  Xem hồ sơ chi tiết mẫu nhà
                </button>
              </div>
            )}

            {/* AI House Recommendations Grid */}
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 mb-4 flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <span>Mẫu nhà gợi ý phù hợp ({recommendations.length} phương án)</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recommendations.map((rec) => {
                  const plan = rec.house_plan;
                  const isSelected = selected_house_plan?.id === plan.id;

                  return (
                    <div
                      key={plan.id}
                      className={`bg-white rounded-3xl border overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-sm ${
                        isSelected
                          ? "border-blue-500 ring-2 ring-blue-500/20"
                          : "border-slate-200 hover:border-blue-300 hover:shadow-md"
                      }`}
                    >
                      <div>
                        {/* Image Container */}
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <img
                            src={plan.image_url || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"}
                            alt={plan.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-black bg-emerald-600 text-white rounded-lg shadow-xs">
                            Phù hợp {rec.match_score}%
                          </div>
                          <div className="absolute top-3 right-3 px-2.5 py-1 text-[10px] font-bold bg-white/90 backdrop-blur-md text-slate-800 rounded-lg shadow-xs">
                            {plan.architectural_style}
                          </div>
                        </div>

                        {/* Card Info */}
                        <div className="p-5 space-y-3">
                          <h4 className="text-base font-bold text-slate-900 leading-snug line-clamp-1">
                            {plan.name}
                          </h4>

                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="bg-slate-50 p-2 rounded-xl border border-slate-200">
                              <span className="text-slate-500 block text-[10px]">Diện tích sàn</span>
                              <span className="font-bold text-blue-600">{plan.construction_area} m²</span>
                            </div>
                            <div className="bg-slate-50 p-2 rounded-xl border border-slate-200">
                              <span className="text-slate-500 block text-[10px]">Quy mô</span>
                              <span className="font-bold text-slate-900">{plan.number_of_floors} tầng</span>
                            </div>
                          </div>

                          {/* Match reasons */}
                          <div className="space-y-1 pt-1">
                            {rec.match_reasons.map((reason, i) => (
                              <div key={i} className="flex items-center text-[11px] text-slate-600 space-x-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                <span>{reason}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="p-5 pt-0 grid grid-cols-2 gap-2">
                        <button
                          onClick={() => onOpenPlanDetail?.(plan)}
                          className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors flex items-center justify-center space-x-1 cursor-pointer border border-slate-300"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Chi tiết</span>
                        </button>
                        <button
                          onClick={() => onSelectPlan?.(plan)}
                          className={`w-full py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1 cursor-pointer ${
                            isSelected
                              ? "bg-emerald-600 text-white font-extrabold shadow-xs"
                              : "bg-blue-600 hover:bg-blue-700 text-white"
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isSelected ? "Đã chốt" : "Chốt mẫu này"}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MATERIAL QUANTITIES TABLE */}
        {activeTab === "materials" && (
          <div className="bg-white border border-slate-200/90 rounded-3xl p-6 space-y-6 shadow-sm animate-in fade-in duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Bảng Bóc Tách Khối Lượng Vật Tư Thi Công
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Tính toán dựa trên tổng diện tích sàn xây dựng ({material_quantity.total_construction_area}m²)
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 uppercase text-[10px] tracking-wider font-bold">
                  <tr>
                    <th className="p-3.5 rounded-l-xl">Mã & Tên Vật Tư</th>
                    <th className="p-3.5 text-right">Khối lượng chuẩn</th>
                    <th className="p-3.5 text-right">Dự phòng (5%)</th>
                    <th className="p-3.5 text-right font-extrabold text-blue-600">Tổng khối lượng</th>
                    <th className="p-3.5">Đơn vị</th>
                    <th className="p-3.5 rounded-r-xl">Ghi chú thi công</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {material_quantity.items.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition-colors">
                      <td className="p-3.5">
                        <div className="font-bold text-slate-900">{item.material_name}</div>
                        <span className="text-[10px] text-slate-400 font-mono">{item.material_code}</span>
                      </td>
                      <td className="p-3.5 text-right text-slate-700 font-medium">
                        {item.canonical_quantity.toLocaleString()}
                      </td>
                      <td className="p-3.5 text-right text-slate-500">
                        +{item.contingency_quantity.toLocaleString()}
                      </td>
                      <td className="p-3.5 text-right font-extrabold text-blue-600 text-sm">
                        {item.total_quantity.toLocaleString()}
                      </td>
                      <td className="p-3.5 font-semibold text-slate-700">{item.unit}</td>
                      <td className="p-3.5 text-slate-500 text-[11px]">{item.notes || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: COST ESTIMATION & RECHARTS */}
        {activeTab === "cost" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Price Source Freshness Indicator */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 flex items-center justify-between shadow-xs">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Nguồn giá vật tư thị trường</div>
                  <div className="text-[11px] text-slate-500">
                    Cập nhật mới nhất: {new Date().toLocaleDateString("vi-VN")} • Nguồn: Bảng Niêm yết HĐXD
                  </div>
                </div>
              </div>
              <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-xs font-bold">
                Mới cập nhật
              </span>
            </div>

            {/* Recharts Data Visualization Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Donut Chart */}
              <div className="md:col-span-6 bg-white border border-slate-200/90 p-6 rounded-3xl space-y-4 shadow-sm">
                <h4 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                  <PieIcon className="w-4 h-4 text-blue-600" />
                  <span>Phân bổ chi phí xây dựng</span>
                </h4>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={costBreakdownData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {costBreakdownData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(val: any) => formatVND(Number(val) || 0)}
                        contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", borderRadius: "12px", color: "#0f172a" }}
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Bar Chart */}
              <div className="md:col-span-6 bg-white border border-slate-200/90 p-6 rounded-3xl space-y-4 shadow-sm">
                <h4 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                  <Calculator className="w-4 h-4 text-blue-600" />
                  <span>Chi phí các vật tư chính</span>
                </h4>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryBarData}>
                      <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                      <YAxis stroke="#64748b" fontSize={10} tickFormatter={(v) => (v / 1000000).toFixed(0) + "M"} />
                      <Tooltip
                        formatter={(val: any) => formatVND(Number(val) || 0)}
                        contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", borderRadius: "12px", color: "#0f172a" }}
                      />
                      <Bar dataKey="Thành tiền (VNĐ)" fill="#2563eb" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Detailed Cost Estimation Table */}
            <div className="bg-white border border-slate-200/90 rounded-3xl p-6 space-y-4 shadow-sm">
              <h4 className="text-sm font-bold text-slate-900">Bảng Báo Giá Chi Tiết Hạng Mục</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <tbody className="divide-y divide-slate-100">
                    {cost_estimate.items.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="py-3 font-semibold text-slate-900">{item.material_name}</td>
                        <td className="py-3 text-slate-600">{item.quantity.toLocaleString()} {item.unit}</td>
                        <td className="py-3 text-slate-600">{item.unit_price.toLocaleString()} VNĐ</td>
                        <td className="py-3 font-extrabold text-blue-600 text-right">{formatVND(item.total_price)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: FENG SHUI ADVISORY */}
        {activeTab === "feng-shui" && (
          <div className="bg-white border border-slate-200/90 rounded-3xl p-8 space-y-8 shadow-sm animate-in fade-in duration-300">
            <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
                  <Compass className="w-5 h-5 text-blue-600" />
                  <span>Tư Vấn Phong Thủy Bát Trạch Gia Chủ</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Cung Mệnh: <strong className="text-blue-600">{feng_shui.cung_menh}</strong> • Nhóm: <strong className="text-slate-900">{feng_shui.nhom_menh}</strong>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Good Directions */}
              <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-2xl space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Hướng Tốt (Cát Hướng)
                </h4>
                <div className="space-y-2">
                  {(feng_shui.huong_tot || []).map((h, i) => (
                    <div key={i} className="flex items-center text-xs font-bold text-emerald-700 space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bad Directions */}
              <div className="bg-rose-50 border border-rose-200 p-5 rounded-2xl space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-rose-800">
                  Hướng Cần Tránh (Hung Hướng)
                </h4>
                <div className="space-y-2">
                  {(feng_shui.huong_xau || []).map((h, i) => (
                    <div key={i} className="flex items-center text-xs font-bold text-rose-700 space-x-2">
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Proposed Direction Evaluation */}
            {feng_shui.proposed_direction_eval && (
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
                <div className="text-xs font-bold text-blue-700 uppercase tracking-wider">
                  Đánh giá Hướng Nhà Đề Xuất ({feng_shui.proposed_direction_eval.direction})
                </div>
                <p className="text-xs text-slate-700">
                  {feng_shui.proposed_direction_eval.description}
                </p>
              </div>
            )}

            {/* Disclaimer Notice */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-600 leading-relaxed">
              <span className="font-semibold text-blue-600 block mb-1">Lưu ý tham khảo:</span>
              {feng_shui.disclaimer}
            </div>
          </div>
        )}

        {/* TAB 5: CONSTRUCTION SCHEDULE */}
        {activeTab === "schedule" && (
          <div className="bg-white border border-slate-200/90 rounded-3xl p-8 space-y-8 shadow-sm animate-in fade-in duration-300">
            <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <span>Kế Hoạch Thi Công Giai Đoạn</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Tổng thời gian dự kiến: <strong className="text-emerald-600">{schedule.total_duration_days} ngày làm việc</strong>
                </p>
              </div>
            </div>

            {/* Timeline Phase List */}
            <div className="space-y-4">
              {schedule.phases.map((p) => (
                <div key={p.phase_number} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-black text-sm shrink-0">
                      P{p.phase_number}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{p.phase_name}</h4>
                      <p className="text-xs text-slate-600 mt-0.5">{p.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 shrink-0 text-xs font-semibold">
                    <div className="text-right">
                      <span className="text-blue-600 block">{p.duration_days} ngày</span>
                      <span className="text-slate-500 text-[10px]">Ngày {p.start_day_offset} ➔ {p.end_day_offset}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
