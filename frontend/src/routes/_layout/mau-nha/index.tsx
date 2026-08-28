import { useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { HousePlansService } from "@/services/api/housePlans";
import { HousePlanResponse } from "@/services/api/proposals";
import { Search, Building2, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/_layout/mau-nha/")({
  component: HouseCatalogPage,
  head: () => ({
    meta: [
      {
        title: "Danh Sách Mẫu Nhà — Xây Nhà Thông Minh",
      },
      {
        name: "description",
        content:
          "Bộ sưu tập các mẫu nhà phố, biệt thự, nhà cấp 4 thiết kế tối ưu công năng, phù hợp với nhiều kích thước khu đất và ngân sách xây dựng.",
      },
    ],
  }),
});

function HouseCatalogPage() {
  const [plans, setPlans] = useState<HousePlanResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Filters state
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedStyle, setSelectedStyle] = useState<string>("Tất cả");
  const [selectedFloors, setSelectedFloors] = useState<string>("Tất cả");
  const [sortBy, setSortBy] = useState<string>("default");

  useEffect(() => {
    let isMounted = true;
    HousePlansService.getAll().then((data) => {
      if (isMounted) {
        setPlans(data);
        setLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredPlans = plans.filter((plan) => {
    const matchesSearch =
      plan.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plan.code.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStyle =
      selectedStyle === "Tất cả" || plan.architectural_style === selectedStyle;

    const matchesFloors =
      selectedFloors === "Tất cả" ||
      plan.number_of_floors === Number(selectedFloors);

    return matchesSearch && matchesStyle && matchesFloors;
  });

  const sortedPlans = [...filteredPlans].sort((a, b) => {
    if (sortBy === "price_asc") {
      return a.estimated_cost_min - b.estimated_cost_min;
    }
    if (sortBy === "price_desc") {
      return b.estimated_cost_min - a.estimated_cost_min;
    }
    if (sortBy === "area_desc") {
      return b.construction_area - a.construction_area;
    }
    return 0;
  });

  return (
    <div className="py-8 bg-slate-50 min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Header */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200">
            <Building2 className="w-3.5 h-3.5" />
            <span>Thư Viện Kiến Trúc</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Danh sách mẫu nhà tham khảo
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
            Các mẫu nhà phố, biệt thự và nhà cấp 4 được chuẩn hóa kết cấu, giúp gia chủ xem trước diện tích sàn, bố trí phòng và dự toán chi phí xây dựng.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Tìm theo tên mẫu nhà hoặc mã (ví dụ: NP-HD-02T)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-hidden focus:border-blue-600 bg-slate-50/50"
              />
            </div>

            {/* Style Filter */}
            <div className="md:col-span-3">
              <select
                value={selectedStyle}
                onChange={(e) => setSelectedStyle(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-hidden focus:border-blue-600 bg-slate-50/50 font-medium text-slate-700"
              >
                <option value="Tất cả">Phong cách: Tất cả</option>
                <option value="Hiện đại">Hiện đại</option>
                <option value="Tân cổ điển">Tân cổ điển</option>
                <option value="Tối giản">Tối giản</option>
                <option value="Mái Nhật">Mái Nhật</option>
                <option value="Mái Thái">Mái Thái</option>
              </select>
            </div>

            {/* Floors Filter */}
            <div className="md:col-span-2">
              <select
                value={selectedFloors}
                onChange={(e) => setSelectedFloors(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-hidden focus:border-blue-600 bg-slate-50/50 font-medium text-slate-700"
              >
                <option value="Tất cả">Số tầng: Tất cả</option>
                <option value="1">1 tầng</option>
                <option value="2">2 tầng</option>
                <option value="3">3 tầng</option>
              </select>
            </div>

            {/* Sort */}
            <div className="md:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-hidden focus:border-blue-600 bg-slate-50/50 font-medium text-slate-700"
              >
                <option value="default">Sắp xếp: Mặc định</option>
                <option value="price_asc">Giá: Thấp đến Cao</option>
                <option value="price_desc">Giá: Cao đến Thấp</option>
                <option value="area_desc">Diện tích sàn giảm dần</option>
              </select>
            </div>
          </div>
        </div>

        {/* Catalog Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-white rounded-2xl p-4 border border-slate-200 animate-pulse space-y-4"
              >
                <div className="h-48 bg-slate-200 rounded-xl" />
                <div className="h-5 bg-slate-200 rounded w-3/4" />
                <div className="h-4 bg-slate-100 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : sortedPlans.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-3">
            <Building2 className="w-10 h-10 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900">
              Không tìm thấy mẫu nhà phù hợp
            </h3>
            <p className="text-xs text-slate-500">
              Vui lòng thử thay đổi từ khóa tìm kiếm hoặc bỏ bớt các bộ lọc.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedStyle("Tất cả");
                setSelectedFloors("Tất cả");
              }}
              className="px-4 py-2 text-xs font-bold text-blue-600 bg-blue-50 rounded-lg"
            >
              Xóa bộ lọc
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedPlans.map((plan) => (
              <div
                key={plan.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-blue-400 transition-all duration-200 shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={
                        plan.image_url ||
                        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                      }
                      alt={plan.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold bg-white/90 text-blue-700 rounded-md shadow-xs">
                      {plan.architectural_style}
                    </span>
                    <span className="absolute top-3 right-3 px-2.5 py-1 text-[10px] font-bold bg-slate-900/80 text-white rounded-md">
                      Mã: {plan.code}
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
                    <h2 className="text-base font-bold text-slate-900 leading-snug line-clamp-1">
                      {plan.name}
                    </h2>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {plan.description}
                    </p>

                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-center text-xs">
                      <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                        <span className="text-slate-400 block text-[10px]">Kích thước</span>
                        <span className="font-bold text-slate-800">
                          {plan.width} x {plan.length}m
                        </span>
                      </div>
                      <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                        <span className="text-slate-400 block text-[10px]">Quy mô</span>
                        <span className="font-bold text-blue-600">
                          {plan.number_of_floors} tầng
                        </span>
                      </div>
                      <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                        <span className="text-slate-400 block text-[10px]">Diện tích sàn</span>
                        <span className="font-bold text-slate-800">
                          {plan.construction_area} m²
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 space-y-3">
                  <div className="bg-blue-50/60 p-3 rounded-xl border border-blue-100 flex items-center justify-between">
                    <span className="text-xs text-slate-600 font-medium">Dự toán chi phí:</span>
                    <span className="text-sm font-extrabold text-blue-700">
                      {(plan.estimated_cost_min / 1000000000).toFixed(2)} -{" "}
                      {(plan.estimated_cost_max / 1000000000).toFixed(2)} Tỷ
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      to="/mau-nha/$id"
                      params={{ id: plan.id }}
                      className="flex-1 inline-flex items-center justify-center py-2.5 px-3 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors"
                    >
                      <span>Xem chi tiết mẫu</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </Link>

                    <Link
                      to="/du-toan"
                      search={{ house_plan_id: plan.id }}
                      className="inline-flex items-center justify-center py-2.5 px-3 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                    >
                      Lập dự toán
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
