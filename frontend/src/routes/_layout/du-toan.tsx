import { useState, useEffect } from "react";
import { createFileRoute, useSearch } from "@tanstack/react-router";
import { HousePlansService } from "@/services/api/housePlans";
import { EstimatesService } from "@/services/api/estimates";
import { HousePlanResponse, CostEstimateResponse } from "@/services/api/proposals";
import { Calculator, RefreshCw } from "lucide-react";

export const Route = createFileRoute("/_layout/du-toan")({
  component: CostEstimatorPage,
  validateSearch: (search: Record<string, unknown>) => {
    return {
      house_plan_id: (search.house_plan_id as string) || undefined,
    };
  },
  head: () => ({
    meta: [
      {
        title: "Dự Toán Chi Phí Xây Dựng — Xây Nhà Thông Minh",
      },
      {
        name: "description",
        content:
          "Tính toán bóc tách khối lượng vật tư và lập dự toán chi phí xây dựng theo đơn giá niêm yết thực tế.",
      },
    ],
  }),
});

function CostEstimatorPage() {
  const search = useSearch({ from: "/_layout/du-toan" });
  const [plans, setPlans] = useState<HousePlanResponse[]>([]);
  const [selectedPlanId, setSelectedPlanId] = useState<string>(search.house_plan_id || "");

  // Custom land inputs
  const [width, setWidth] = useState<number>(6);
  const [length, setLength] = useState<number>(18);
  const [floors, setFloors] = useState<number>(2);

  const [estimate, setEstimate] = useState<CostEstimateResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    HousePlansService.getAll().then((data) => {
      setPlans(data);
      if (search.house_plan_id) {
        setSelectedPlanId(search.house_plan_id);
      }
    });
  }, [search.house_plan_id]);

  const handleCalculate = async () => {
    setLoading(true);
    try {
      const payload = selectedPlanId
        ? { house_plan_id: selectedPlanId }
        : { land_width: width, land_length: length, number_of_floors: floors };
      const res = await EstimatesService.calculate(payload);
      setEstimate(res);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleCalculate();
  }, [selectedPlanId]);

  return (
    <div className="py-8 bg-slate-50 min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Header */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200">
            <Calculator className="w-3.5 h-3.5" />
            <span>Công Cụ Dự Toán</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Lập dự toán & Bóc tách khối lượng vật tư
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
            Hệ thống tự động quy đổi tổng diện tích sàn xây dựng, tính toán số lượng xi măng, thép, gạch, cát và áp đơn giá niêm yết thực tế.
          </p>
        </div>

        {/* Input Form Panel */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
            Chọn phương thức lập dự toán:
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            {/* Option 1: Select House Plan */}
            <div className="md:col-span-6 space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                1. Theo mẫu nhà thiết kế sẵn:
              </label>
              <select
                value={selectedPlanId}
                onChange={(e) => setSelectedPlanId(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:outline-hidden focus:border-blue-600 bg-slate-50 font-medium text-slate-800"
              >
                <option value="">-- Chọn mẫu nhà từ thư viện --</option>
                {plans.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.code} — {p.name} ({p.number_of_floors} tầng, {p.construction_area}m²)
                  </option>
                ))}
              </select>
            </div>

            {/* Option 2: Custom dimensions if no house plan selected */}
            {!selectedPlanId && (
              <>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs font-semibold text-slate-600">Rộng (m):</label>
                  <input
                    type="number"
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 font-bold"
                  />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs font-semibold text-slate-600">Dài (m):</label>
                  <input
                    type="number"
                    value={length}
                    onChange={(e) => setLength(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 font-bold"
                  />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs font-semibold text-slate-600">Số tầng:</label>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={floors}
                    onChange={(e) => setFloors(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 font-bold"
                  />
                </div>
              </>
            )}

            <div className="md:col-span-12 pt-2 flex justify-end">
              <button
                onClick={handleCalculate}
                disabled={loading}
                className="inline-flex items-center px-6 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                {loading ? (
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Calculator className="w-4 h-4 mr-2" />
                )}
                <span>Tính toán lại dự toán</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results View */}
        {estimate && (
          <div className="space-y-6">
            {/* Cost Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                <span className="text-xs text-slate-500 font-medium">Chi phí vật tư thô</span>
                <p className="text-xl font-extrabold text-slate-900">
                  {estimate.material_cost.toLocaleString("vi-VN")} đ
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                <span className="text-xs text-slate-500 font-medium">Chi phí nhân công thô</span>
                <p className="text-xl font-extrabold text-slate-900">
                  {estimate.labor_cost.toLocaleString("vi-VN")} đ
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                <span className="text-xs text-slate-500 font-medium">Chi phí dự phòng (5%)</span>
                <p className="text-xl font-extrabold text-amber-600">
                  {estimate.contingency_cost.toLocaleString("vi-VN")} đ
                </p>
              </div>
              <div className="bg-blue-600 text-white p-5 rounded-2xl shadow-md space-y-1">
                <span className="text-xs text-blue-100 font-medium">TỔNG NGHĨA DỤ DỰ TOÁN</span>
                <p className="text-2xl font-black">
                  {estimate.total_cost.toLocaleString("vi-VN")} đ
                </p>
              </div>
            </div>

            {/* Material Items Table */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs space-y-4 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Bảng Bóc Tách Khối Lượng & Đơn Giá Vật Tư
                  </h3>
                  <p className="text-xs text-slate-500">
                    Tổng diện tích sàn quy đổi: {estimate.total_construction_area} m²
                  </p>
                </div>
                <span className="px-2.5 py-1 text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-md">
                  Nguồn dữ liệu: Cơ sở dữ liệu vật tư real-time
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-700 border-y border-slate-200 uppercase font-semibold">
                    <tr>
                      <th className="py-3 px-4">Mã VT</th>
                      <th className="py-3 px-4">Tên Vật Tư</th>
                      <th className="py-3 px-4">Đơn Vị</th>
                      <th className="py-3 px-4 text-right">Khối Lượng</th>
                      <th className="py-3 px-4 text-right">Đơn Giá (đ)</th>
                      <th className="py-3 px-4 text-right">Thành Tiền (đ)</th>
                      <th className="py-3 px-4">Nguồn Giá</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {estimate.items.map((item) => (
                      <tr key={item.material_code} className="hover:bg-slate-50/80">
                        <td className="py-3 px-4 font-mono text-slate-500">{item.material_code}</td>
                        <td className="py-3 px-4 font-bold text-slate-900">{item.material_name}</td>
                        <td className="py-3 px-4 text-slate-600">{item.unit}</td>
                        <td className="py-3 px-4 text-right font-bold text-slate-900">
                          {item.quantity.toLocaleString("vi-VN")}
                        </td>
                        <td className="py-3 px-4 text-right text-slate-700">
                          {item.unit_price.toLocaleString("vi-VN")}
                        </td>
                        <td className="py-3 px-4 text-right font-bold text-blue-700">
                          {item.total_price.toLocaleString("vi-VN")}
                        </td>
                        <td className="py-3 px-4 text-slate-500 text-[11px]">
                          {item.price_source || "Sở Xây dựng TPHCM"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
