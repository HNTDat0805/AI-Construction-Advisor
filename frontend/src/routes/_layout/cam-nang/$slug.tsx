import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { ArticlesService } from "@/services/api/articles";
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  FileText,
  CheckCircle2,
} from "lucide-react";

export const Route = createFileRoute("/_layout/cam-nang/$slug")({
  component: ArticleDetailPage,
  head: () => ({
    meta: [
      {
        title: "Chi Tiết Cẩm Nang — Xây Nhà Thông Minh",
      },
    ],
  }),
});

function ArticleDetailPage() {
  const { slug } = useParams({ from: "/_layout/cam-nang/$slug" });
  const article = ArticlesService.getArticleBySlug(slug);

  if (!article) {
    return (
      <div className="py-24 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Không tìm thấy bài viết</h2>
        <Link
          to="/cam-nang"
          className="inline-flex items-center px-4 py-2 text-xs font-bold text-white bg-blue-600 rounded-lg"
        >
          Quay lại danh sách cẩm nang
        </Link>
      </div>
    );
  }

  const otherArticles = ArticlesService.getArticles()
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  return (
    <div className="py-8 bg-slate-50 min-h-[85vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Navigation Back Link */}
        <Link
          to="/cam-nang"
          className="inline-flex items-center text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          <span>Quay lại danh sách cẩm nang</span>
        </Link>

        {/* Main Article Container */}
        <article className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          {/* Header Cover Banner */}
          <div className="relative aspect-[21/9] bg-slate-100 overflow-hidden">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 left-4 px-3 py-1 text-xs font-bold bg-white/95 text-blue-700 rounded-lg shadow-xs">
              {article.category}
            </span>
          </div>

          <div className="p-6 sm:p-10 space-y-6">
            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 border-b border-slate-100 pb-4">
              <div className="flex items-center space-x-1.5">
                <User className="w-3.5 h-3.5 text-blue-600" />
                <span className="font-semibold text-slate-700">{article.author}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>{article.publishDate}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{article.readTime}</span>
              </div>
            </div>

            {/* Title & Summary */}
            <div className="space-y-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                {article.title}
              </h1>
              <p className="text-sm text-slate-600 font-medium leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                {article.summary}
              </p>
            </div>

            {/* Body Content */}
            <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
              <p className="font-medium text-slate-800">{article.content.intro}</p>

              {article.content.sections.map((sec, idx) => (
                <div key={idx} className="space-y-2 pt-2 border-t border-slate-100">
                  <h3 className="text-base font-bold text-slate-900">{sec.heading}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{sec.text}</p>
                  {sec.bullets && (
                    <ul className="space-y-1 pl-2 text-xs text-slate-600">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mr-2 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {article.content.keyTakeaway && (
                <div className="bg-amber-50/80 p-4 rounded-xl border border-amber-200 text-xs font-semibold text-amber-900">
                  {article.content.keyTakeaway}
                </div>
              )}
            </div>

            {/* In-Article CTA Banner */}
            <div className="mt-8 bg-blue-50/80 p-6 rounded-2xl border border-blue-200 space-y-3">
              <h3 className="text-base font-bold text-slate-900">
                Cần tư vấn phương án cho mảnh đất của bạn?
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Áp dụng ngay các kiến thức trên vào thực tế khu đất bằng công cụ khảo sát và dự toán tự động.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/khao-sat"
                  className="inline-flex items-center px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs"
                >
                  <FileText className="w-3.5 h-3.5 mr-1.5" />
                  <span>Bắt đầu khảo sát xây nhà</span>
                </Link>

                <Link
                  to="/du-toan"
                  search={{ house_plan_id: undefined }}
                  className="inline-flex items-center px-4 py-2 text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg"
                >
                  <span>Lập dự toán chi phí</span>
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Related Articles */}
        {otherArticles.length > 0 && (
          <div className="space-y-4 pt-6">
            <h3 className="text-base font-bold text-slate-900">
              Bài viết cùng chủ đề
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {otherArticles.map((item) => (
                <Link
                  key={item.slug}
                  to="/cam-nang/$slug"
                  params={{ slug: item.slug }}
                  className="bg-white p-4 rounded-xl border border-slate-200 hover:border-blue-400 transition-colors flex space-x-3 items-center"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 rounded-lg object-cover shrink-0"
                  />
                  <div>
                    <span className="text-[10px] font-bold text-blue-600 uppercase">
                      {item.category}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                      {item.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
