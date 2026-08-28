import React from "react";
import { Link } from "@tanstack/react-router";
import { ArticlesService } from "@/services/api/articles";
import { BookOpen, Calendar, Clock, ArrowRight } from "lucide-react";

export const KnowledgeBlog: React.FC = () => {
  const articles = ArticlesService.getArticles().slice(0, 3);

  return (
    <section className="py-16 bg-slate-50 text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 space-y-4 md:space-y-0">
          <div>
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-3 border border-blue-200">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Kiến Thức Xây Dựng</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Cẩm nang tư vấn & kinh nghiệm xây nhà
            </h2>
            <p className="text-slate-600 text-sm mt-1 max-w-xl">
              Cập nhật thông tin quy hoạch, thủ tục pháp lý, kinh nghiệm chọn vật tư và cẩm nang phong thủy.
            </p>
          </div>

          <Link
            to="/cam-nang"
            className="inline-flex items-center text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
          >
            <span>Xem tất cả bài viết</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Link>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((post) => (
            <Link
              key={post.slug}
              to="/cam-nang/$slug"
              params={{ slug: post.slug }}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden group hover:border-blue-400 transition-all duration-200 shadow-xs hover:shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold bg-white/90 text-blue-700 rounded-md shadow-xs">
                    {post.category}
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center space-x-4 text-[11px] text-slate-500">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3 text-blue-600" />
                      <span>{post.publishDate}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {post.summary}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 flex items-center text-xs font-bold text-blue-600">
                <span>Đọc bài viết</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
