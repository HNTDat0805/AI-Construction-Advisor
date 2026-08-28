import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ProposalService, FengShuiResponse } from "@/services/api/proposals";
import { Compass, CheckCircle2, AlertTriangle, RefreshCw } from "lucide-react";

export const Route = createFileRoute("/_layout/phong-thuy")({
  component: FengShuiPage,
  head: () => ({
    meta: [
      {
        title: "Tra Cứu Phong Thủy Bát Trạch — Xây Nhà Thông Minh",
      },
      {
        name: "description",
        content:
          "Tra cứu Cung Mệnh Bát Trạch, xác định Trạch Cung (Đông Tứ Trạch / Tây Tứ Trạch), các hướng Cát và Họa theo tuổi gia chủ.",
      },
    ],
  }),
});

function FengShuiPage() {
  const [birthYear, setBirthYear] = useState<number>(1988);
  const [gender, setGender] = useState<"male" | "female">("male");
  const [proposedDirection, setProposedDirection] = useState<string>("Đông Nam");

  const [result, setResult] = useState<FengShuiResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const res = await ProposalService.analyzeFengShui({
        birth_year: birthYear,
        gender: gender,
        proposed_direction: proposedDirection,
      });
      setResult(res);
    } finally {
      setLoading(false);
    }
  };

  const directions = [
    "Đông",
    "Tây",
    "Nam",
    "Bắc",
    "Đông Nam",
    "Đông Bắc",
    "Tây Nam",
    "Tây Bắc",
  ];

  const favorableList = result?.favorable_directions || result?.huong_tot || [];
  const unfavorableList = result?.unfavorable_directions || result?.huong_xau || [];
  const recommendationsList = result?.recommendations || [];

  return (
    <div className="py-8 bg-slate-50 min-h-[85vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Header */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200">
            <Compass className="w-3.5 h-3.5" />
            <span>Tra Cứu Bát Trạch</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Tư vấn phong thủy Bát Trạch gia chủ
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Nhập năm sinh và giới tính của gia chủ để xác định Cung Mệnh (Càn, Khảm, Cấn, Chấn, Tốn, Ly, Khôn, Đoài) và đánh giá độ hợp của hướng nhà.
          </p>
        </div>

        {/* Input Form */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
            Thông tin gia chủ & hướng đất:
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">Năm sinh âm/dương:</label>
              <input
                type="number"
                min={1950}
                max={2010}
                value={birthYear}
                onChange={(e) => setBirthYear(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 font-bold"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">Giới tính gia chủ:</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setGender("male")}
                  className={`py-2 text-xs font-bold rounded-xl border transition-colors ${
                    gender === "male"
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-slate-50 text-slate-700 border-slate-200"
                  }`}
                >
                  Nam
                </button>
                <button
                  type="button"
                  onClick={() => setGender("female")}
                  className={`py-2 text-xs font-bold rounded-xl border transition-colors ${
                    gender === "female"
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-slate-50 text-slate-700 border-slate-200"
                  }`}
                >
                  Nữ
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">Hướng đất dự kiến:</label>
              <select
                value={proposedDirection}
                onChange={(e) => setProposedDirection(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 font-bold text-slate-800"
              >
                {directions.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="inline-flex items-center px-6 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              {loading ? (
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Compass className="w-4 h-4 mr-2" />
              )}
              <span>Phân tích Bát Trạch</span>
            </button>
          </div>
        </div>

        {/* Results Panel */}
        {result && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                  Cung Mệnh Gia Chủ
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Mệnh Cung: {result.destiny_gua || result.cung_menh} ({result.house_group || result.nhom_menh})
                </h3>
              </div>
              <span
                className={`px-3 py-1 text-xs font-bold rounded-lg border ${
                  result.direction_match ?? true
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-amber-50 text-amber-700 border-amber-200"
                }`}
              >
                {result.direction_match ?? true
                  ? "Hướng đất Đại Cát / Hợp Mệnh"
                  : "Hướng đất Cần Hóa Giải"}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Good directions */}
              <div className="bg-emerald-50/60 p-4 rounded-xl border border-emerald-200 space-y-2">
                <h4 className="text-xs font-bold text-emerald-800 flex items-center">
                  <CheckCircle2 className="w-4 h-4 mr-1.5 text-emerald-600" />
                  <span>Các Hướng Cát (Nên làm cửa chính/bếp/phòng ngủ):</span>
                </h4>
                <div className="flex flex-wrap gap-2 pt-1">
                  {favorableList.map((dir: string) => (
                    <span
                      key={dir}
                      className="px-2.5 py-1 bg-white text-emerald-700 border border-emerald-300 rounded-md text-xs font-bold shadow-xs"
                    >
                      {dir}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bad directions */}
              <div className="bg-rose-50/60 p-4 rounded-xl border border-rose-200 space-y-2">
                <h4 className="text-xs font-bold text-rose-800 flex items-center">
                  <AlertTriangle className="w-4 h-4 mr-1.5 text-rose-600" />
                  <span>Các Hướng Hung (Nên đặt WC/kho/xả uế):</span>
                </h4>
                <div className="flex flex-wrap gap-2 pt-1">
                  {unfavorableList.map((dir: string) => (
                    <span
                      key={dir}
                      className="px-2.5 py-1 bg-white text-rose-700 border border-rose-300 rounded-md text-xs font-bold shadow-xs"
                    >
                      {dir}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Recommendations */}
            {recommendationsList.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-800">
                  Lời khuyên hóa giải & Bố trí mặt bằng:
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {recommendationsList.map((rec: string, idx: number) => (
                    <li key={idx} className="flex items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 mr-2 shrink-0" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
