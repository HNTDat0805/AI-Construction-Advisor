import React from "react";
import { KNOWLEDGE_POSTS } from "@/config/constants";
import { BookOpen, Calendar, Clock, ArrowRight } from "lucide-react";

export const KnowledgeBlog: React.FC = () => {
  return (
    <section id="blog" className="py-24 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4 md:space-y-0">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-semibold mb-3 border border-amber-500/20">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Kiến Thức Xây Dựng</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Cẩm nang tư vấn & Kinh nghiệm
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl">
              Cập nhật thông tin pháp lý xây dựng, biến động giá vật tư và cẩm nang phong thủy mới nhất năm 2026.
            </p>
          </div>

          <a
            href="#blog"
            className="inline-flex items-center text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
          >
            <span>Xem tất cả bài viết</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </a>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {KNOWLEDGE_POSTS.map((post) => (
            <article
              key={post.id}
              className="bg-slate-900/80 rounded-2xl border border-slate-800 overflow-hidden group hover:border-amber-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={post.thumbnail}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold bg-slate-950/80 backdrop-blur-md text-amber-400 border border-amber-500/30 rounded-lg">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center space-x-4 text-[11px] text-slate-400">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3 text-amber-500" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-slate-500" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <a
                  href="#"
                  className="inline-flex items-center text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
                >
                  <span>Đọc tiếp</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
