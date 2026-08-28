import React, { useState } from "react";
import { Link } from "@tanstack/react-router";
import { FEATURED_PROJECTS } from "@/config/constants";
import { Building, MapPin, ArrowRight } from "lucide-react";

export const ProjectGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("Tất cả");

  const categories = ["Tất cả", "Nhà phố", "Biệt thự", "Mái Thái", "Nhà cấp 4"];

  const filteredProjects =
    selectedCategory === "Tất cả"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section className="py-16 bg-white text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 space-y-4 md:space-y-0">
          <div>
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-3 border border-blue-200">
              <Building className="w-3.5 h-3.5" />
              <span>Dự Án & Mẫu Nhà</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Mẫu nhà & Công trình thực tế
            </h2>
            <p className="text-slate-600 text-sm mt-1 max-w-xl">
              Các dự án nhà phố, biệt thự và nhà cấp 4 được thiết kế tối ưu công năng, dễ dàng lập dự toán và bóc tách khối lượng.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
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

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProjects.map((proj, idx) => (
            <Link
              key={proj.id}
              to="/mau-nha/$id"
              params={{ id: `plan-0${(idx % 3) + 1}` }}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden group hover:border-blue-400 transition-all duration-200 shadow-xs hover:shadow-md flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold bg-white/90 text-blue-700 rounded-md shadow-xs">
                  {proj.category}
                </span>
              </div>

              <div className="p-4 space-y-2.5">
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                  {proj.title}
                </h3>

                <div className="flex items-center text-xs text-slate-500 space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span className="truncate">{proj.location}</span>
                </div>

                <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-slate-100 text-[11px]">
                  <div className="bg-slate-50 p-1.5 rounded-md text-center border border-slate-100">
                    <span className="text-slate-500 block text-[10px]">Diện tích</span>
                    <span className="font-bold text-slate-800">{proj.area}</span>
                  </div>
                  <div className="bg-slate-50 p-1.5 rounded-md text-center border border-slate-100">
                    <span className="text-slate-500 block text-[10px]">Quy mô</span>
                    <span className="font-bold text-blue-600">{proj.floors}</span>
                  </div>
                  <div className="bg-slate-50 p-1.5 rounded-md text-center border border-slate-100">
                    <span className="text-slate-500 block text-[10px]">Phong cách</span>
                    <span className="font-bold text-slate-800 truncate block">{proj.style}</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs font-bold text-blue-600">
                  <span>Xem chi tiết mẫu</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/mau-nha"
            className="inline-flex items-center space-x-2 px-6 py-3 text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
          >
            <span>Xem toàn bộ danh sách mẫu nhà</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
