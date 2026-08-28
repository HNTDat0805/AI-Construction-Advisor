import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ProposalService, ConstructionScheduleResponse } from "@/services/api/proposals";
import { Calendar, CheckCircle2, RefreshCw } from "lucide-react";

export const Route = createFileRoute("/_layout/ke-hoach-thi-cong")({
  component: ConstructionSchedulePage,
  head: () => ({
    meta: [
      {
        title: "Kế Hoạch Thi Công 5 Giai Đoạn — Xây Nhà Thông Minh",
      },
      {
        name: "description",
        content:
          "Lập tiến độ thi công xây dựng chi tiết theo 5 giai đoạn: từ xin giấy phép, thi công móng thô đến hoàn thiện nội thất và nghiệm thu.",
      },
    ],
  }),
});

function ConstructionSchedulePage() {
  const [totalArea, setTotalArea] = useState<number>(180);
  const [floors, setFloors] = useState<number>(2);

  const [schedule, setSchedule] = useState<ConstructionScheduleResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await ProposalService.calculateSchedule({
        total_construction_area: totalArea,
        number_of_floors: floors,
      });
      setSchedule(res);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-8 bg-slate-50 min-h-[85vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Header */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200">
            <Calendar className="w-3.5 h-3.5" />
            <span>Tiến Độ Thi Công</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Kế hoạch & Tiến độ thi công 5 giai đoạn
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Ước tính thời gian thực hiện chi tiết cho từng hạng mục công trình dựa trên diện tích sàn và số tầng thi công.
          </p>
        </div>

        {/* Input Form */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">Tổng diện tích sàn (m²):</label>
              <input
                type="number"
                value={totalArea}
                onChange={(e) => setTotalArea(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 font-bold"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">Số tầng thi công:</label>
              <input
                type="number"
                min={1}
                max={5}
                value={floors}
                onChange={(e) => setFloors(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 font-bold"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="inline-flex items-center px-6 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              {loading ? (
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Calendar className="w-4 h-4 mr-2" />
              )}
              <span>Lập kế hoạch tiến độ</span>
            </button>
          </div>
        </div>

        {/* Results Timeline View */}
        {schedule && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                  Tổng thời gian dự kiến
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">
                  {schedule.total_duration_days} ngày thi công ({Math.round(schedule.total_duration_days / 30)} tháng)
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              {schedule.phases.map((phase) => (
                <div
                  key={phase.phase_number}
                  className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                        {phase.phase_number}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900">
                        {phase.phase_name}
                      </h4>
                    </div>
                    <span className="px-2.5 py-1 text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 rounded-md">
                      {phase.estimated_days || phase.duration_days} ngày
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {phase.description}
                  </p>

                  {phase.key_tasks && phase.key_tasks.length > 0 && (
                    <div className="pt-2 border-t border-slate-200/80">
                      <span className="text-[11px] font-bold text-slate-700 block mb-1.5">
                        Hạng mục công việc chính:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {phase.key_tasks.map((task: string, idx: number) => (
                          <div key={idx} className="flex items-center text-xs text-slate-600">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mr-1.5 shrink-0" />
                            <span>{task}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
