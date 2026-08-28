import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MaterialsService, MaterialPriceItem } from "@/services/api/materials";
import { Search, Layers, RefreshCw } from "lucide-react";

export const Route = createFileRoute("/_layout/vat-tu")({
  component: MaterialPricesPage,
  head: () => ({
    meta: [
      {
        title: "Danh Mục & Đơn Giá Vật Tư — Xây Nhà Thông Minh",
      },
      {
        name: "description",
        content:
          "Tra cứu bảng đơn giá xi măng, thép, cát, gạch tuynel và bê tông thương phẩm niêm yết mới nhất.",
      },
    ],
  }),
});

function MaterialPricesPage() {
  const [materials, setMaterials] = useState<MaterialPriceItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Tất cả");

  useEffect(() => {
    let isMounted = true;
    MaterialsService.getAll().then((data) => {
      if (isMounted) {
        setMaterials(data);
        setLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const categories = ["Tất cả", "Xi măng", "Thép", "Cát & Đá", "Gạch", "Bê tông"];

  const filteredMaterials = materials.filter((item) => {
    const matchesSearch =
      item.material_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.material_code.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "Tất cả" || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="py-8 bg-slate-50 min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Header */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200">
            <Layers className="w-3.5 h-3.5" />
            <span>Thị Trường Vật Liệu</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Danh mục & Đơn giá vật tư xây dựng
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
            Tra cứu đơn giá niêm yết xi măng, thép xây dựng, cát vàng, gạch tuynel và bê tông thương phẩm thực tế tại khu vực đô thị.
          </p>
        </div>

        {/* Filters & Search Toolbar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Tìm theo tên vật tư hoặc mã (ví dụ: MAT-CEM-01)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-hidden focus:border-blue-600 bg-slate-50/50"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    selectedCategory === cat
                      ? "bg-blue-600 text-white font-bold"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Data Table View */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          {loading ? (
            <div className="py-16 text-center space-y-3">
              <RefreshCw className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
              <p className="text-xs text-slate-500">Đang tải bảng giá vật tư...</p>
            </div>
          ) : filteredMaterials.length === 0 ? (
            <div className="py-16 text-center text-slate-500 text-xs">
              Không tìm thấy vật tư phù hợp với từ khóa.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 uppercase font-semibold">
                  <tr>
                    <th className="py-3.5 px-5">Mã VT</th>
                    <th className="py-3.5 px-5">Tên Vật Tư</th>
                    <th className="py-3.5 px-5">Nhóm</th>
                    <th className="py-3.5 px-5">Đơn Vị</th>
                    <th className="py-3.5 px-5 text-right">Đơn Giá Niêm Yết</th>
                    <th className="py-3.5 px-5">Nguồn Dữ Liệu</th>
                    <th className="py-3.5 px-5">Cập Nhật</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {filteredMaterials.map((mat) => {
                    const priceVal = mat.price?.price;
                    const formattedPrice = priceVal
                      ? `${priceVal.toLocaleString("vi-VN")} đ`
                      : "Đang cập nhật";

                    return (
                      <tr key={mat.material_code} className="hover:bg-slate-50/80">
                        <td className="py-3.5 px-5 font-mono text-slate-500 font-bold">
                          {mat.material_code}
                        </td>
                        <td className="py-3.5 px-5 font-bold text-slate-900">
                          {mat.material_name}
                        </td>
                        <td className="py-3.5 px-5">
                          <span className="px-2.5 py-0.5 text-[10px] font-bold bg-slate-100 text-slate-700 rounded-md">
                            {mat.category}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-slate-600">{mat.unit}</td>
                        <td className="py-3.5 px-5 text-right font-extrabold text-blue-700 text-sm">
                          {formattedPrice}
                        </td>
                        <td className="py-3.5 px-5 text-slate-500 text-[11px]">
                          {mat.price?.source || "Sở Xây dựng / Đại lý TPHCM"}
                        </td>
                        <td className="py-3.5 px-5 text-slate-500 text-[11px]">
                          {mat.price?.collected_at || "Vừa cập nhật"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
