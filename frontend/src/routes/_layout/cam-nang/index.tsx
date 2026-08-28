import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticlesService } from "@/services/api/articles";
import { Search, BookOpen, Calendar, Clock, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/_layout/cam-nang/")({
  component: ArticlesCatalogPage,
  head: () => ({
    meta: [
      {
        title: "Cẩm Nang Xây Dựng — Xây Nhà Thông Minh",
      },
      {
        name: "description",
        content:
          "Tổng hợp kinh nghiệm xây nhà, quy trình xin giấy phép xây dựng, bóc tách khối lượng vật tư và cẩm nang phong thủy Bát Trạch.",
      },
    ],
  }),
});

function ArticlesCatalogPage() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Tất cả");

  const categories = [
    "Tất cả",
    "Pháp lý & Giấy phép",
    "Dự toán & Vật tư",
    "Phong thủy xây dựng",
  ];

  const articles = ArticlesService.getArticles();

  const filteredArticles = articles.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "Tất cả" || post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="py-8 bg-slate-50 min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Header */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Cẩm Nang Kiến Thức</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Cẩm nang tư vấn & kinh nghiệm xây nhà
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
            Các bài viết chuyên sâu về thủ tục pháp lý, mẹo chọn vật tư chuẩn chất lượng, kinh nghiệm tính mật độ xây dựng và ứng dụng phong thủy Bát Trạch.
          </p>
        </div>

        {/* Toolbar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Tìm kiếm bài viết kinh nghiệm..."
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

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center text-slate-500 text-xs">
            Không tìm thấy bài viết phù hợp với từ khóa.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((post) => (
              <Link
                key={post.slug}
                to="/cam-nang/$slug"
                params={{ slug: post.slug }}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-blue-400 transition-all duration-200 shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold bg-white/90 text-blue-700 rounded-md shadow-xs">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-center space-x-4 text-[11px] text-slate-500">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5 text-blue-600" />
                        <span>{post.publishDate}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <h2 className="text-base font-bold text-slate-900 leading-snug line-clamp-2">
                      {post.title}
                    </h2>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {post.summary}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 flex items-center justify-between text-xs font-bold text-blue-600">
                  <span className="text-[11px] text-slate-400 font-normal">Tác giả: {post.author}</span>
                  <div className="flex items-center">
                    <span>Đọc bài viết</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
