import { useState, useEffect } from "react";
import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { HousePlansService } from "@/services/api/housePlans";
import { HousePlanResponse } from "@/services/api/proposals";
import { ArrowLeft, Calculator, FileText } from "lucide-react";

export const Route = createFileRoute("/_layout/mau-nha/$id")({
  component: HouseDetailPage,
  head: () => ({
    meta: [
      {
        title: "Chi Tiết Mẫu Nhà — Xây Nhà Thông Minh",
      },
    ],
  }),
});

function HouseDetailPage() {
  const { id } = useParams({ from: "/_layout/mau-nha/$id" });
  const [plan, setPlan] = useState<HousePlanResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<"overview" | "floorplan">("overview");

  useEffect(() => {
    let isMounted = true;
    HousePlansService.getById(id).then((res) => {
      if (isMounted) {
        setPlan(res);
        setLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="py-24 text-center">
        <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto" />
        <p className="text-xs text-slate-500 mt-3">Đang tải thông tin mẫu nhà...</p>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="py-24 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Không tìm thấy mẫu nhà</h2>
        <Link
          to="/mau-nha"
          className="inline-flex items-center px-4 py-2 text-xs font-bold text-white bg-blue-600 rounded-lg"
        >
          Quay lại danh sách
        </Link>
      </div>
    );
  }

  return (
    <div className="py-8 bg-slate-50 min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Navigation Back Link */}
        <Link
          to="/mau-nha"
          className="inline-flex items-center text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          <span>Quay lại thư viện mẫu nhà</span>
        </Link>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Image & Floorplan Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              {/* Tab Selector */}
              <div className="flex border-b border-slate-100 pb-2">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                    activeTab === "overview"
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  Phối cảnh 3D
                </button>
                <button
                  onClick={() => setActiveTab("floorplan")}
                  className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                    activeTab === "floorplan"
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  Sơ đồ mặt bằng công năng
                </button>
              </div>

              {/* Main Display Box */}
              <div className="relative aspect-[16/10] bg-slate-100 rounded-xl overflow-hidden">
                {activeTab === "overview" ? (
                  <img
                    src={
                      plan.image_url ||
                      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                    }
                    alt={plan.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full p-6 flex flex-col justify-center bg-slate-900 text-white space-y-3">
                    <h4 className="text-sm font-bold text-blue-400">
                      Bố trí mặt bằng đề xuất:
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed font-mono">
                      {plan.floor_plans ||
                        "Mặt bằng Tầng 1: Phòng khách, Bếp ăn, 1 WC. Tầng 2: 3 Phòng ngủ, 2 WC."}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Specs Summary */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 grid grid-cols-4 gap-4 text-center text-xs">
              <div>
                <span className="text-slate-400 block text-[10px]">Mặt tiền</span>
                <span className="font-bold text-slate-800">{plan.width} m</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Chiều dài</span>
                <span className="font-bold text-slate-800">{plan.length} m</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Số tầng</span>
                <span className="font-bold text-blue-600">{plan.number_of_floors} tầng</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Diện tích sàn</span>
                <span className="font-bold text-slate-800">{plan.construction_area} m²</span>
              </div>
            </div>
          </div>

          {/* Right Column: Details & Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="px-2.5 py-0.5 text-[10px] font-bold bg-blue-50 text-blue-700 rounded-md">
                    {plan.architectural_style}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Mã: {plan.code}</span>
                </div>
                <h1 className="text-2xl font-extrabold text-slate-900 leading-tight">
                  {plan.name}
                </h1>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {plan.description}
              </p>

              {/* Cost Box */}
              <div className="bg-blue-50/70 p-4 rounded-xl border border-blue-100 space-y-1">
                <span className="text-xs text-slate-600 font-medium">Khoảng dự toán xây dựng:</span>
                <p className="text-xl font-black text-blue-700">
                  {(plan.estimated_cost_min / 1000000000).toFixed(2)} –{" "}
                  {(plan.estimated_cost_max / 1000000000).toFixed(2)} Tỷ VNĐ
                </p>
                <p className="text-[10px] text-slate-500">
                  *Ước tính theo đơn giá vật tư & nhân công phổ biến (chưa bao gồm nội thất rời).
                </p>
              </div>

              {/* Rooms breakdown */}
              {plan.rooms && plan.rooms.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <h3 className="text-xs font-bold text-slate-800">
                    Bố trí không gian phòng:
                  </h3>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {plan.rooms.map((room) => (
                      <div
                        key={room.id}
                        className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex justify-between"
                      >
                        <span className="font-semibold text-slate-700">
                          {room.room_name}
                        </span>
                        <span className="text-slate-500 font-mono">
                          {room.min_area} - {room.max_area}m²
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                <Link
                  to="/du-toan"
                  search={{ house_plan_id: plan.id }}
                  className="w-full inline-flex items-center justify-center py-3 px-4 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-colors"
                >
                  <Calculator className="w-4 h-4 mr-2" />
                  <span>Dùng mẫu này để lập dự toán chi tiết</span>
                </Link>

                <Link
                  to="/khao-sat"
                  className="w-full inline-flex items-center justify-center py-3 px-4 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  <span>Khảo sát độ phù hợp với khu đất của tôi</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
