import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/features/hero/HeroSection";
import { SurveyWizard } from "@/features/survey/SurveyWizard";
import { AnalysisLoading } from "@/features/survey/AnalysisLoading";
import { ProposalDashboard } from "@/features/dashboard/ProposalDashboard";
import { HousePlanDetailModal } from "@/features/house/HousePlanDetailModal";
import { ProjectGallery } from "@/features/landing/ProjectGallery";
import { Testimonials } from "@/features/landing/Testimonials";
import { KnowledgeBlog } from "@/features/landing/KnowledgeBlog";
import { FloatingAIAssistant } from "@/features/ai-assistant/FloatingAIAssistant";
import {
  ProposalService,
  FinalProposalRequest,
  FinalProposalResponse,
  HousePlanResponse,
} from "@/services/api/proposals";

export const Route = createFileRoute("/_layout/")({
  component: IndexPage,
  head: () => ({
    meta: [
      {
        title: "Xây Nhà Thông Minh — Tư Vấn Và Hỗ Trợ Xây Nhà",
      },
      {
        name: "description",
        content:
          "Phân tích khu đất, gợi ý mẫu nhà, tính toán khối lượng vật tư, dự toán chi phí & tư vấn phong thủy Bát Trạch đầy đủ và chính xác.",
      },
    ],
  }),
});

function IndexPage() {
  const [viewState, setViewState] = useState<
    "landing" | "survey" | "loading" | "result"
  >("landing");

  const [activeProposal, setActiveProposal] =
    useState<FinalProposalResponse | null>(null);
  const [inspectingPlan, setInspectingPlan] =
    useState<HousePlanResponse | null>(null);

  const handleStartSurvey = () => {
    setViewState("survey");
    const el = document.getElementById("survey-wizard");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleExploreWorkflow = () => {
    const el = document.getElementById("survey-wizard");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmitProposalRequest = async (payload: FinalProposalRequest) => {
    setViewState("loading");
    try {
      const response = await ProposalService.generateProposal(payload);
      setActiveProposal(response);
    } catch {
      // Handled via fallback inside ProposalService
    }
  };

  const handleLoadingComplete = () => {
    setViewState("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectPlan = async (plan: HousePlanResponse) => {
    if (!activeProposal) return;
    // Re-generate proposal with specific selected house plan
    const updatedProposal = await ProposalService.generateProposal({
      house_plan_id: plan.id,
      land_width: activeProposal.land_analysis.land_width,
      land_length: activeProposal.land_analysis.land_length,
      number_of_floors: plan.number_of_floors,
      owner_birth_year: 1988,
    });
    setActiveProposal(updatedProposal);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      <Header onStartSurvey={handleStartSurvey} />

      <main className="flex-1">
        {/* VIEW STATE: RESULT DASHBOARD */}
        {viewState === "result" && activeProposal ? (
          <ProposalDashboard
            proposal={activeProposal}
            onOpenPlanDetail={(plan) => setInspectingPlan(plan)}
            onSelectPlan={handleSelectPlan}
            onResetSurvey={() => setViewState("survey")}
          />
        ) : viewState === "loading" ? (
          /* VIEW STATE: LOADING SCANNER */
          <AnalysisLoading onComplete={handleLoadingComplete} />
        ) : (
          /* VIEW STATE: LANDING PAGE & SURVEY WIZARD */
          <>
            <HeroSection
              onStartSurvey={handleStartSurvey}
              onExploreWorkflow={handleExploreWorkflow}
            />

            <SurveyWizard onSubmitProposal={handleSubmitProposalRequest} />

            <ProjectGallery />

            <Testimonials />

            <KnowledgeBlog />
          </>
        )}
      </main>

      <Footer />

      {/* House Plan Detail Modal */}
      <HousePlanDetailModal
        plan={inspectingPlan}
        onClose={() => setInspectingPlan(null)}
        onSelectPlan={handleSelectPlan}
      />

      {/* AI Chat Assistant */}
      <FloatingAIAssistant />

    </div>
  );
}
