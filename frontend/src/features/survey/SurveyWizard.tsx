import React, { useState } from "react";
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Home,
  DollarSign,
  Flame,
  Maximize2,
} from "lucide-react";
import { ARCHITECTURAL_STYLES } from "@/config/constants";
import { FinalProposalRequest } from "@/services/api/proposals";

interface SurveyWizardProps {
  onSubmitProposal: (payload: FinalProposalRequest) => void;
}

export const SurveyWizard: React.FC<SurveyWizardProps> = ({
  onSubmitProposal,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form State
  const [landWidth, setLandWidth] = useState<number>(6);
  const [landLength, setLandLength] = useState<number>(18);
  const [province, setProvince] = useState<string>("TP. Hồ Chí Minh");
  const [proposedDirection, setProposedDirection] = useState<string>("Đông Nam");

  const [ownerBirthYear, setOwnerBirthYear] = useState<number>(1988);
  const [ownerGender, setOwnerGender] = useState<"male" | "female">("male");
  const [familyMembers, setFamilyMembers] = useState<number>(4);
  const [numberOfFloors, setNumberOfFloors] = useState<number>(2);
  const [bedroomCount, setBedroomCount] = useState<number>(3);
  const [bathroomCount, setBathroomCount] = useState<number>(2);

  const [hasAltarRoom, setHasAltarRoom] = useState<boolean>(true);
  const [selectedStyle, setSelectedStyle] = useState<string>("Hiện đại");

  const [minBudget, setMinBudget] = useState<number>(1.0); // in Billion VNĐ
  const [maxBudget, setMaxBudget] = useState<number>(1.5);

  const [priorities, setPriorities] = useState<string[]>([
    "Tối đa công năng",
    "Phong thủy",
  ]);

  const landArea = landWidth * landLength;

  const togglePriority = (item: string) => {
    if (priorities.includes(item)) {
      setPriorities(priorities.filter((p) => p !== item));
    } else {
      setPriorities([...priorities, item]);
    }
  };

  const handleFinalSubmit = () => {
    const payload: FinalProposalRequest = {
      land_width: landWidth,
      land_length: landLength,
      number_of_floors: numberOfFloors,
      owner_birth_year: ownerBirthYear,
      owner_gender: ownerGender,
      proposed_direction: proposedDirection,
      bedroom_count: bedroomCount,
      bathroom_count: bathroomCount,
      additional_requirements: `Phong cách: ${selectedStyle}. Ưu tiên: ${priorities.join(
        ", "
      )}. Ngân sách: ${minBudget} - ${maxBudget} tỷ VNĐ.`,
    };
    onSubmitProposal(payload);
  };

  return (
    <section id="survey-wizard" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Wizard Container Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 fill-amber-400" />
            <span>AI Construction Survey Wizard</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Khảo sát nhu cầu & Đất xây dựng
          </h2>
          <p className="text-sm text-slate-400 mt-2">
            Nhập thông tin trong 5 bước đơn giản để AI tính toán phương án tối ưu nhất cho bạn.
          </p>
        </div>

        {/* Progress Stepper Bar */}
        <div className="mb-10 bg-slate-900 p-3 rounded-2xl border border-slate-800">
          <div className="grid grid-cols-5 gap-2 text-center text-xs">
            {[
              { num: 1, label: "Thông tin đất" },
              { num: 2, label: "Gia đình & Công năng" },
              { num: 3, label: "Ngân sách" },
              { num: 4, label: "Ưu tiên" },
              { num: 5, label: "Tổng hợp" },
            ].map((step) => {
              const isActive = currentStep === step.num;
              const isCompleted = currentStep > step.num;
              return (
                <button
                  key={step.num}
                  onClick={() => {
                    if (step.num <= currentStep || currentStep > step.num) {
                      setCurrentStep(step.num);
                    }
                  }}
                  className={`py-2 px-1 rounded-xl font-bold transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 ${
                    isActive
                      ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20"
                      : isCompleted
                      ? "bg-slate-800 text-emerald-400"
                      : "text-slate-500"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                      isActive
                        ? "bg-slate-950 text-amber-400 font-black"
                        : isCompleted
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-slate-950 text-slate-500"
                    }`}
                  >
                    {isCompleted ? "✓" : step.num}
                  </span>
                  <span className="hidden sm:inline text-xs">{step.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Wizard Card Body */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10 backdrop-blur-xl shadow-2xl">
          {/* STEP 1 — LAND INFO */}
          {currentStep === 1 && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="text-xl font-bold text-white flex items-center space-x-2">
                  <Maximize2 className="w-5 h-5 text-amber-400" />
                  <span>Bước 1: Thông tin khu đất</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Cung cấp kích thước và khu vực địa lý của mảnh đất xây dựng.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Inputs */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                        Chiều rộng (mát tiền)
                      </label>
                      <input
                        type="number"
                        min={3}
                        max={30}
                        step={0.5}
                        value={landWidth}
                        onChange={(e) => setLandWidth(Number(e.target.value) || 5)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm font-bold text-amber-400 focus:border-amber-500 outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                        Chiều dài (chiều sâu)
                      </label>
                      <input
                        type="number"
                        min={5}
                        max={60}
                        step={0.5}
                        value={landLength}
                        onChange={(e) => setLandLength(Number(e.target.value) || 15)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm font-bold text-amber-400 focus:border-amber-500 outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                        Tỉnh / Thành phố
                      </label>
                      <select
                        value={province}
                        onChange={(e) => setProvince(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-200 focus:border-amber-500 outline-none"
                      >
                        <option>TP. Hồ Chí Minh</option>
                        <option>Hà Nội</option>
                        <option>Đà Nẵng</option>
                        <option>Bình Dương</option>
                        <option>Đồng Nai</option>
                        <option>Cần Thơ</option>
                        <option>Khác</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                        Hướng đất (nếu biết)
                      </label>
                      <select
                        value={proposedDirection}
                        onChange={(e) => setProposedDirection(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-200 focus:border-amber-500 outline-none"
                      >
                        <option>Đông Nam</option>
                        <option>Đông</option>
                        <option>Nam</option>
                        <option>Bắc</option>
                        <option>Tây Bắc</option>
                        <option>Tây Nam</option>
                        <option>Tây</option>
                        <option>Đông Bắc</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Dynamic Land Visualizer Box */}
                <div className="lg:col-span-5 bg-slate-950/80 p-5 rounded-2xl border border-slate-800 text-center space-y-4">
                  <div className="text-xs font-bold text-slate-300 flex items-center justify-center space-x-1.5">
                    <Maximize2 className="w-3.5 h-3.5 text-amber-400" />
                    <span>Mô phỏng hình học đất</span>
                  </div>

                  <div className="w-full h-44 bg-slate-900/90 rounded-xl border-2 border-dashed border-amber-500/40 p-4 flex flex-col items-center justify-center relative group">
                    <div
                      className="border-2 border-amber-400 bg-amber-500/10 rounded-lg flex items-center justify-center text-xs font-bold text-amber-300 transition-all duration-300 shadow-lg shadow-amber-500/10"
                      style={{
                        width: `${Math.min(100, Math.max(30, (landWidth / landLength) * 80))}%`,
                        height: "80%",
                      }}
                    >
                      <span className="bg-slate-950/80 px-2 py-1 rounded border border-amber-500/30">
                        {landWidth}m × {landLength}m
                      </span>
                    </div>
                  </div>

                  <div className="bg-slate-900 p-3 rounded-xl flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-medium">Tổng diện tích đất:</span>
                    <span className="font-extrabold text-amber-400 text-base">{landArea} m²</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 — FAMILY NEEDS & FUNCTION */}
          {currentStep === 2 && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="text-xl font-bold text-white flex items-center space-x-2">
                  <Home className="w-5 h-5 text-amber-400" />
                  <span>Bước 2: Nhu cầu gia đình & Quy mô</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Thông tin tuổi gia chủ để tính phong thủy Bát Trạch & bố trí phòng công năng.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Năm sinh gia chủ (Âm lịch)
                  </label>
                  <input
                    type="number"
                    min={1940}
                    max={2010}
                    value={ownerBirthYear}
                    onChange={(e) => setOwnerBirthYear(Number(e.target.value) || 1988)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm font-bold text-amber-400 focus:border-amber-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Giới tính gia chủ
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setOwnerGender("male")}
                      className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                        ownerGender === "male"
                          ? "bg-amber-500 text-slate-950 border-amber-400"
                          : "bg-slate-950 text-slate-400 border-slate-800"
                      }`}
                    >
                      Nam
                    </button>
                    <button
                      type="button"
                      onClick={() => setOwnerGender("female")}
                      className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                        ownerGender === "female"
                          ? "bg-amber-500 text-slate-950 border-amber-400"
                          : "bg-slate-950 text-slate-400 border-slate-800"
                      }`}
                    >
                      Nữ
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Số tầng mong muốn
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={6}
                    value={numberOfFloors}
                    onChange={(e) => setNumberOfFloors(Number(e.target.value) || 2)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm font-bold text-amber-400 focus:border-amber-500 outline-none"
                  />
                </div>
              </div>

              {/* Room Counters */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-center">
                  <span className="text-[11px] text-slate-400 block mb-1">Số phòng ngủ</span>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={bedroomCount}
                    onChange={(e) => setBedroomCount(Number(e.target.value) || 3)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg py-1 text-center font-bold text-amber-400"
                  />
                </div>
                <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-center">
                  <span className="text-[11px] text-slate-400 block mb-1">Số phòng WC</span>
                  <input
                    type="number"
                    min={1}
                    max={8}
                    value={bathroomCount}
                    onChange={(e) => setBathroomCount(Number(e.target.value) || 2)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg py-1 text-center font-bold text-amber-400"
                  />
                </div>
                <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-center">
                  <span className="text-[11px] text-slate-400 block mb-1">Số thành viên</span>
                  <input
                    type="number"
                    min={1}
                    max={15}
                    value={familyMembers}
                    onChange={(e) => setFamilyMembers(Number(e.target.value) || 4)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg py-1 text-center font-bold text-slate-200"
                  />
                </div>
                <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-center">
                  <span className="text-[11px] text-slate-400 block mb-1">Phòng thờ</span>
                  <button
                    type="button"
                    onClick={() => setHasAltarRoom(!hasAltarRoom)}
                    className={`w-full py-1 text-xs font-bold rounded-lg ${
                      hasAltarRoom ? "bg-amber-500/20 text-amber-400 border border-amber-500/30" : "bg-slate-900 text-slate-500"
                    }`}
                  >
                    {hasAltarRoom ? "Có phòng thờ" : "Không"}
                  </button>
                </div>
              </div>

              {/* Architectural Style Selection */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">
                  Phong cách kiến trúc yêu thích
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {ARCHITECTURAL_STYLES.slice(0, 4).map((style) => (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setSelectedStyle(style.name)}
                      className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                        selectedStyle === style.name
                          ? "bg-amber-500/10 border-amber-400 text-amber-300 font-bold"
                          : "bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700"
                      }`}
                    >
                      <div className="text-xs font-bold mb-0.5">{style.name}</div>
                      <div className="text-[10px] text-slate-500 line-clamp-1">{style.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3 — BUDGET */}
          {currentStep === 3 && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="text-xl font-bold text-white flex items-center space-x-2">
                  <DollarSign className="w-5 h-5 text-amber-400" />
                  <span>Bước 3: Ngân sách đầu tư</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Xác định khoảng chi phí dự kiến để AI lọc mẫu nhà và chủng loại vật tư phù hợp.
                </p>
              </div>

              <div className="bg-slate-950/90 p-6 rounded-2xl border border-slate-800 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      Ngân sách tối thiểu (Tỷ VNĐ)
                    </label>
                    <input
                      type="number"
                      min={0.5}
                      max={20}
                      step={0.1}
                      value={minBudget}
                      onChange={(e) => setMinBudget(Number(e.target.value) || 0.8)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm font-bold text-amber-400 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      Ngân sách tối đa (Tỷ VNĐ)
                    </label>
                    <input
                      type="number"
                      min={0.8}
                      max={30}
                      step={0.1}
                      value={maxBudget}
                      onChange={(e) => setMaxBudget(Number(e.target.value) || 1.5)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm font-bold text-amber-400 outline-none"
                    />
                  </div>
                </div>

                {/* Range Visualizer Box */}
                <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">Khoảng ngân sách dự kiến:</span>
                  <span className="text-lg font-black text-amber-400">
                    {minBudget} – {maxBudget} Tỷ VNĐ
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4 — PRIORITIES */}
          {currentStep === 4 && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="text-xl font-bold text-white flex items-center space-x-2">
                  <Flame className="w-5 h-5 text-amber-400" />
                  <span>Bước 4: Tiêu chí ưu tiên</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Chọn các yếu tố bạn coi trọng nhất khi xây nhà.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  "Tiết kiệm chi phí",
                  "Tối đa công năng",
                  "Thẩm mỹ sang trọng",
                  "Không gian xanh thoáng",
                  "Phong thủy Bát Trạch",
                  "Tiến độ thi công nhanh",
                ].map((item) => {
                  const isSelected = priorities.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => togglePriority(item)}
                      className={`p-4 rounded-2xl border text-left font-bold text-xs transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? "bg-amber-500/10 border-amber-400 text-amber-300 shadow-md"
                          : "bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700"
                      }`}
                    >
                      <span>{item}</span>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-400" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 5 — SUMMARY & SUBMIT */}
          {currentStep === 5 && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="text-xl font-bold text-white flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>Bước 5: Xác nhận & Phân tích bằng AI</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Kiểm tra lại toàn bộ thông tin trước khi AI bắt đầu phân tích dữ liệu.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-slate-500 block font-semibold">Khu đất:</span>
                  <span className="text-sm font-bold text-white">
                    {landWidth}m × {landLength}m ({landArea} m²)
                  </span>
                  <span className="text-slate-400 block">{province} - Hướng {proposedDirection}</span>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-slate-500 block font-semibold">Quy mô & Gia chủ:</span>
                  <span className="text-sm font-bold text-white">
                    {numberOfFloors} tầng ({bedroomCount} Phòng ngủ, {bathroomCount} WC)
                  </span>
                  <span className="text-slate-400 block">Tuổi gia chủ: {ownerBirthYear}</span>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-slate-500 block font-semibold">Ngân sách:</span>
                  <span className="text-sm font-bold text-amber-400">
                    {minBudget} – {maxBudget} Tỷ VNĐ
                  </span>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-slate-500 block font-semibold">Phong cách & Ưu tiên:</span>
                  <span className="text-sm font-bold text-slate-200">
                    {selectedStyle} ({priorities.join(", ")})
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Stepper Buttons */}
          <div className="pt-8 border-t border-slate-800 flex items-center justify-between">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={() => setCurrentStep(currentStep - 1)}
                className="inline-flex items-center px-4 py-2.5 rounded-xl bg-slate-950 text-slate-300 hover:text-white border border-slate-800 text-xs font-semibold cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 mr-1.5" />
                <span>Quay lại</span>
              </button>
            ) : (
              <div />
            )}

            {currentStep < 5 ? (
              <button
                type="button"
                onClick={() => setCurrentStep(currentStep + 1)}
                className="inline-flex items-center px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold hover:bg-amber-400 shadow-lg shadow-amber-500/20 cursor-pointer"
              >
                <span>Tiếp theo</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinalSubmit}
                className="inline-flex items-center px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 text-sm font-bold hover:scale-105 shadow-xl shadow-amber-500/30 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 mr-2 fill-slate-950" />
                <span>Phân tích bằng AI ngay</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
