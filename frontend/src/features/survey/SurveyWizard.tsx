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

  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");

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
      customer_name: customerName.trim() || undefined,
      customer_phone: customerPhone.trim() || undefined,
      customer_email: customerEmail.trim() || undefined,
    };
    onSubmitProposal(payload);
  };

  return (
    <section id="survey-wizard" className="py-20 bg-slate-50 text-slate-900 relative border-t border-slate-200/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Wizard Container Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 fill-blue-600 text-blue-600" />
            <span>Khảo Sát Tư Vấn Xây Nhà</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Khảo sát nhu cầu & Mảnh đất xây dựng
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Nhập thông tin trong 5 bước đơn giản để hệ thống phân tích và thiết lập giải pháp tối ưu cho bạn.
          </p>
        </div>

        {/* Progress Stepper Bar */}
        <div className="mb-8 bg-white p-2.5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="grid grid-cols-5 gap-2 text-center text-xs">
            {[
              { num: 1, label: "Thông tin đất" },
              { num: 2, label: "Công năng" },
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
                      ? "bg-blue-600 text-white shadow-sm shadow-blue-500/20"
                      : isCompleted
                      ? "bg-emerald-50 text-emerald-700"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                      isActive
                        ? "bg-white text-blue-700 font-black"
                        : isCompleted
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-100 text-slate-600"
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
        <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-lg">
          {/* STEP 1 — LAND INFO */}
          {currentStep === 1 && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
                  <Maximize2 className="w-5 h-5 text-blue-600" />
                  <span>Bước 1: Thông tin mảnh đất</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Cung cấp kích thước và khu vực địa lý của mảnh đất xây dựng.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Inputs */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                        Chiều rộng mặt tiền (m)
                      </label>
                      <input
                        type="number"
                        min={3}
                        max={30}
                        step={0.5}
                        value={landWidth}
                        onChange={(e) => setLandWidth(Number(e.target.value) || 5)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-blue-700 focus:border-blue-500 outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                        Chiều dài chiều sâu (m)
                      </label>
                      <input
                        type="number"
                        min={5}
                        max={60}
                        step={0.5}
                        value={landLength}
                        onChange={(e) => setLandLength(Number(e.target.value) || 15)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-blue-700 focus:border-blue-500 outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                        Tỉnh / Thành phố
                      </label>
                      <select
                        value={province}
                        onChange={(e) => setProvince(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-800 focus:border-blue-500 outline-none"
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
                      <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                        Hướng đất (nếu biết)
                      </label>
                      <select
                        value={proposedDirection}
                        onChange={(e) => setProposedDirection(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-800 focus:border-blue-500 outline-none"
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
                <div className="lg:col-span-5 bg-slate-50 p-5 rounded-2xl border border-slate-200/80 text-center space-y-4">
                  <div className="text-xs font-bold text-slate-700 flex items-center justify-center space-x-1.5">
                    <Maximize2 className="w-3.5 h-3.5 text-blue-600" />
                    <span>Mô phỏng hình học đất</span>
                  </div>

                  <div className="w-full h-40 bg-white rounded-xl border-2 border-dashed border-blue-300 p-4 flex flex-col items-center justify-center relative shadow-xs">
                    <div
                      className="border-2 border-blue-600 bg-blue-50 rounded-lg flex items-center justify-center text-xs font-bold text-blue-700 transition-all duration-300"
                      style={{
                        width: `${Math.min(100, Math.max(30, (landWidth / landLength) * 80))}%`,
                        height: "80%",
                      }}
                    >
                      <span className="bg-white px-2 py-1 rounded border border-blue-200 shadow-xs">
                        {landWidth}m × {landLength}m
                      </span>
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-slate-600 font-medium">Tổng diện tích đất:</span>
                    <span className="font-extrabold text-blue-600 text-base">{landArea} m²</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 — FAMILY NEEDS & FUNCTION */}
          {currentStep === 2 && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
                  <Home className="w-5 h-5 text-blue-600" />
                  <span>Bước 2: Nhu cầu gia đình & Quy mô</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Thông tin tuổi gia chủ để tính phong thủy Bát Trạch & bố trí phòng công năng.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                    Năm sinh gia chủ (Âm lịch)
                  </label>
                  <input
                    type="number"
                    min={1940}
                    max={2010}
                    value={ownerBirthYear}
                    onChange={(e) => setOwnerBirthYear(Number(e.target.value) || 1988)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-blue-700 focus:border-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                    Giới tính gia chủ
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setOwnerGender("male")}
                      className={`py-2.5 text-xs font-bold rounded-xl border transition-all ${
                        ownerGender === "male"
                          ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                          : "bg-slate-50 text-slate-700 border-slate-300"
                      }`}
                    >
                      Nam
                    </button>
                    <button
                      type="button"
                      onClick={() => setOwnerGender("female")}
                      className={`py-2.5 text-xs font-bold rounded-xl border transition-all ${
                        ownerGender === "female"
                          ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                          : "bg-slate-50 text-slate-700 border-slate-300"
                      }`}
                    >
                      Nữ
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                    Số tầng mong muốn
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={6}
                    value={numberOfFloors}
                    onChange={(e) => setNumberOfFloors(Number(e.target.value) || 2)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-blue-700 focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              {/* Room Counters */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-center">
                  <span className="text-[11px] text-slate-600 block mb-1 font-medium">Số phòng ngủ</span>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={bedroomCount}
                    onChange={(e) => setBedroomCount(Number(e.target.value) || 3)}
                    className="w-full bg-white border border-slate-300 rounded-lg py-1 text-center font-bold text-blue-700 shadow-xs"
                  />
                </div>
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-center">
                  <span className="text-[11px] text-slate-600 block mb-1 font-medium">Số phòng WC</span>
                  <input
                    type="number"
                    min={1}
                    max={8}
                    value={bathroomCount}
                    onChange={(e) => setBathroomCount(Number(e.target.value) || 2)}
                    className="w-full bg-white border border-slate-300 rounded-lg py-1 text-center font-bold text-blue-700 shadow-xs"
                  />
                </div>
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-center">
                  <span className="text-[11px] text-slate-600 block mb-1 font-medium">Số thành viên</span>
                  <input
                    type="number"
                    min={1}
                    max={15}
                    value={familyMembers}
                    onChange={(e) => setFamilyMembers(Number(e.target.value) || 4)}
                    className="w-full bg-white border border-slate-300 rounded-lg py-1 text-center font-bold text-slate-800 shadow-xs"
                  />
                </div>
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-center">
                  <span className="text-[11px] text-slate-600 block mb-1 font-medium">Phòng thờ</span>
                  <button
                    type="button"
                    onClick={() => setHasAltarRoom(!hasAltarRoom)}
                    className={`w-full py-1.5 text-xs font-bold rounded-lg ${
                      hasAltarRoom ? "bg-blue-100 text-blue-700 border border-blue-300" : "bg-white text-slate-500 border border-slate-300"
                    }`}
                  >
                    {hasAltarRoom ? "Có phòng thờ" : "Không"}
                  </button>
                </div>
              </div>

              {/* Architectural Style Selection */}
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-2">
                  Phong cách kiến trúc yêu thích
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {ARCHITECTURAL_STYLES.slice(0, 4).map((style) => (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setSelectedStyle(style.name)}
                      className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer ${
                        selectedStyle === style.name
                          ? "bg-blue-50 border-blue-500 text-blue-700 font-bold shadow-xs"
                          : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="text-xs font-bold mb-0.5 text-slate-900">{style.name}</div>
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
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
                  <DollarSign className="w-5 h-5 text-blue-600" />
                  <span>Bước 3: Ngân sách đầu tư</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Xác định khoảng chi phí dự kiến để lọc mẫu nhà và chủng loại vật tư phù hợp.
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                      Ngân sách tối thiểu (Tỷ VNĐ)
                    </label>
                    <input
                      type="number"
                      min={0.5}
                      max={20}
                      step={0.1}
                      value={minBudget}
                      onChange={(e) => setMinBudget(Number(e.target.value) || 0.8)}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-blue-700 outline-none shadow-xs"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                      Ngân sách tối đa (Tỷ VNĐ)
                    </label>
                    <input
                      type="number"
                      min={0.8}
                      max={30}
                      step={0.1}
                      value={maxBudget}
                      onChange={(e) => setMaxBudget(Number(e.target.value) || 1.5)}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-blue-700 outline-none shadow-xs"
                    />
                  </div>
                </div>

                {/* Range Visualizer Box */}
                <div className="p-4 bg-white rounded-xl border border-slate-200 flex items-center justify-between shadow-xs">
                  <span className="text-xs text-slate-600 font-medium">Khoảng ngân sách dự kiến:</span>
                  <span className="text-lg font-black text-blue-600">
                    {minBudget} – {maxBudget} Tỷ VNĐ
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4 — PRIORITIES */}
          {currentStep === 4 && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
                  <Flame className="w-5 h-5 text-blue-600" />
                  <span>Bước 4: Tiêu chí ưu tiên</span>
                </h3>
                <p className="text-xs text-slate-500">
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
                          ? "bg-blue-50 border-blue-500 text-blue-700 shadow-xs"
                          : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <span>{item}</span>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-blue-600" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 5 — SUMMARY & SUBMIT */}
          {currentStep === 5 && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Bước 5: Xác nhận & Gửi yêu cầu tư vấn</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Kiểm tra lại toàn bộ thông tin trước khi hệ thống lập phương án đề xuất cho bạn.
                </p>
              </div>

              <div className="bg-blue-50/60 p-5 rounded-2xl border border-blue-200 space-y-4">
                <h4 className="text-sm font-bold text-blue-800">
                  Thông tin liên hệ nhận tư vấn (Không bắt buộc)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-medium text-slate-700 block mb-1">Họ và tên</label>
                    <input
                      type="text"
                      placeholder="Nguyễn Văn A"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-blue-500 outline-none shadow-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-700 block mb-1">Số điện thoại</label>
                    <input
                      type="tel"
                      placeholder="0987654321"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-blue-500 outline-none shadow-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-700 block mb-1">Email</label>
                    <input
                      type="email"
                      placeholder="khachhang@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-blue-500 outline-none shadow-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-slate-500 block font-semibold">Khu đất:</span>
                  <span className="text-sm font-bold text-slate-900">
                    {landWidth}m × {landLength}m ({landArea} m²)
                  </span>
                  <span className="text-slate-600 block">{province} - Hướng {proposedDirection}</span>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-slate-500 block font-semibold">Quy mô & Gia chủ:</span>
                  <span className="text-sm font-bold text-slate-900">
                    {numberOfFloors} tầng ({bedroomCount} Phòng ngủ, {bathroomCount} WC)
                  </span>
                  <span className="text-slate-600 block">Tuổi gia chủ: {ownerBirthYear}</span>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-slate-500 block font-semibold">Ngân sách:</span>
                  <span className="text-sm font-bold text-blue-600">
                    {minBudget} – {maxBudget} Tỷ VNĐ
                  </span>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-slate-500 block font-semibold">Phong cách & Ưu tiên:</span>
                  <span className="text-sm font-bold text-slate-800">
                    {selectedStyle} ({priorities.join(", ")})
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Stepper Buttons */}
          <div className="pt-8 border-t border-slate-200 flex items-center justify-between">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={() => setCurrentStep(currentStep - 1)}
                className="inline-flex items-center px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300 text-xs font-semibold cursor-pointer"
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
                className="inline-flex items-center px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 shadow-md shadow-blue-500/20 cursor-pointer"
              >
                <span>Tiếp theo</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinalSubmit}
                className="inline-flex items-center px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 mr-2 fill-white/20" />
                <span>Nhận đề xuất phương án ngay</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
