import React, { useState } from "react";
import { FEATURED_PROJECTS } from "@/config/constants";
import { Building, MapPin } from "lucide-react";

export const ProjectGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("Tất cả");

  const categories = ["Tất cả", "Nhà phố", "Biệt thự", "Mái Thái", "Nhà cấp 4"];

  const filteredProjects =
    selectedCategory === "Tất cả"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4 md:space-y-0">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-semibold mb-3 border border-amber-500/20">
              <Building className="w-3.5 h-3.5" />
              <span>Dự Án Đã Thực Hiện</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Công trình thực tế AI tham vấn
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl">
              Các dự án nhà phố, biệt thự và nhà cấp 4 được triển khai thành công theo hồ sơ đề xuất kỹ thuật từ AI Construction Advisor.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 font-bold"
                    : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className="bg-slate-900/80 rounded-2xl border border-slate-800 overflow-hidden group hover:border-amber-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold bg-slate-950/80 backdrop-blur-md text-amber-400 border border-amber-500/30 rounded-lg">
                  {proj.category}
                </span>
                <span className="absolute top-3 right-3 px-2.5 py-1 text-[10px] font-bold bg-slate-950/80 backdrop-blur-md text-slate-300 rounded-lg">
                  {proj.completionYear}
                </span>
              </div>

              <div className="p-5 space-y-3">
                <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-1">
                  {proj.title}
                </h3>

                <div className="flex items-center text-xs text-slate-400 space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span className="truncate">{proj.location}</span>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 text-[11px]">
                  <div className="bg-slate-950/60 p-2 rounded-lg text-center">
                    <span className="text-slate-500 block text-[10px]">Diện tích</span>
                    <span className="font-bold text-slate-200">{proj.area}</span>
                  </div>
                  <div className="bg-slate-950/60 p-2 rounded-lg text-center">
                    <span className="text-slate-500 block text-[10px]">Quy mô</span>
                    <span className="font-bold text-amber-400">{proj.floors}</span>
                  </div>
                  <div className="bg-slate-950/60 p-2 rounded-lg text-center">
                    <span className="text-slate-500 block text-[10px]">Phong cách</span>
                    <span className="font-bold text-slate-200 truncate block">{proj.style}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
