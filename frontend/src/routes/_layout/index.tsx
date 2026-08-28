import { createFileRoute, Link } from "@tanstack/react-router";
import { HeroSection } from "@/features/hero/HeroSection";
import { WorkflowSection } from "@/features/workflow/WorkflowSection";
import { ProjectGallery } from "@/features/landing/ProjectGallery";
import { KnowledgeBlog } from "@/features/landing/KnowledgeBlog";
import { FileText, ArrowRight, Building2, Calculator, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/_layout/")({
  component: IndexPage,
  head: () => ({
    meta: [
      {
        title: "Xây Nhà Thông Minh — Nền Tảng Tư Vấn & Hỗ Trợ Xây Nhà",
      },
      {
        name: "description",
        content:
          "Phân tích khu đất, gợi ý mẫu nhà, tính toán khối lượng vật tư, dự toán chi phí & tư vấn phong thủy Bát Trạch đầy đủ.",
      },
    ],
  }),
});

function IndexPage() {
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <HeroSection />

      {/* 5-Step Workflow Process */}
      <WorkflowSection />

      {/* Featured House Plans & Projects */}
      <ProjectGallery />

      {/* Key Advantages Grid */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Vì sao nên tư vấn phương án trước khi khởi công?
            </h2>
            <p className="text-sm text-slate-400">
              Chủ động ngân sách và giải pháp kỹ thuật giúp tối ưu chi phí và tránh phát sinh khi xây dựng.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 text-blue-400 flex items-center justify-center font-bold">
                <Calculator className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Minh bạch khối lượng & đơn giá</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Bóc tách chi tiết từng loại vật tư (xi măng, cát, đá, thép, gạch) theo công thức diện tích sàn thi công thực tế.
              </p>
            </div>

            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-400 flex items-center justify-center font-bold">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Mẫu nhà tối ưu quy hoạch</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Tính toán chính xác mật độ xây dựng cho phép và gợi ý các mẫu nhà phố, biệt thự vừa vặn mảnh đất.
              </p>
            </div>

            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/30 text-amber-400 flex items-center justify-center font-bold">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Chủ động tiến độ thi công</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Lập danh mục các công việc theo 5 giai đoạn thi công phần thô và hoàn thiện để gia chủ dễ dàng giám sát.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <KnowledgeBlog />

      {/* Final Call to Action */}
      <section className="py-16 bg-blue-600 text-white relative">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Sẵn sàng chuẩn bị phương án cho ngôi nhà tương lai?
          </h2>
          <p className="text-sm sm:text-base text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Chỉ mất 2 phút nhập kích thước khu đất và nhu cầu sử dụng để nhận ngay hồ sơ đánh giá và bảng dự toán chi tiết.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/khao-sat"
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold text-blue-700 bg-white hover:bg-blue-50 rounded-xl shadow-md transition-all duration-200"
            >
              <FileText className="w-4 h-4 mr-2" />
              <span>Bắt đầu khảo sát xây nhà</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>

            <Link
              to="/mau-nha"
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-all duration-200"
            >
              <Building2 className="w-4 h-4 mr-2" />
              <span>Xem danh sách mẫu nhà</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
