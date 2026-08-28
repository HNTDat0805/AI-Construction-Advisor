import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SurveyWizard } from "@/features/survey/SurveyWizard";
import { ProposalDashboard } from "@/features/dashboard/ProposalDashboard";
import {
  ProposalService,
  FinalProposalRequest,
  FinalProposalResponse,
} from "@/services/api/proposals";


export const Route = createFileRoute("/_layout/khao-sat")({
  component: SurveyPage,
  head: () => ({
    meta: [
      {
        title: "Khảo Sát Nhu Cầu & Khu Đất — Xây Nhà Thông Minh",
      },
      {
        name: "description",
        content:
          "Nhập diện tích đất, quy mô xây dựng, số phòng và khoảng ngân sách để nhận phân tích mật độ xây dựng, gợi ý mẫu nhà và dự toán chi tiết.",
      },
    ],
  }),
});

function SurveyPage() {
  const [viewState, setViewState] = useState<"survey" | "loading" | "result">(
    "survey"
  );
  const [activeProposal, setActiveProposal] =
    useState<FinalProposalResponse | null>(null);

  const handleSubmitProposal = async (payload: FinalProposalRequest) => {
    setViewState("loading");
    try {
      const result = await ProposalService.generateProposal(payload);
      setActiveProposal(result);
      setViewState("result");
    } catch {
      setViewState("survey");
    }
  };

  const handleReset = () => {
    setActiveProposal(null);
    setViewState("survey");
  };

  return (
    <div className="py-8 bg-slate-50 min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {viewState === "survey" && (
          <SurveyWizard onSubmitProposal={handleSubmitProposal} />
        )}

        {viewState === "loading" && (
          <div className="py-24 text-center space-y-4">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto" />
            <h3 className="text-xl font-bold text-slate-900">
              Đang tổng hợp dữ liệu & tính toán dự toán...
            </h3>
            <p className="text-sm text-slate-600">
              Vui lòng chờ trong giây lát. Hệ thống đang bóc tách khối lượng và truy vấn đơn giá vật tư.
            </p>
          </div>
        )}

        {viewState === "result" && activeProposal && (
          <div className="space-y-6">
            <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
              <div>
                <h1 className="text-xl font-bold text-slate-900">
                  Kết Quả Phân Tích & Hồ Sơ Tư Vấn
                </h1>
                <p className="text-xs text-slate-500">
                  Mã hồ sơ: {activeProposal.proposal_id} • Khởi tạo lúc:{" "}
                  {new Date(activeProposal.generated_at).toLocaleString("vi-VN")}
                </p>
              </div>

              <button
                onClick={handleReset}
                className="px-4 py-2 text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
              >
                Khảo sát lại
              </button>
            </div>

            <ProposalDashboard proposal={activeProposal} />
          </div>
        )}
      </div>
    </div>
  );
}
