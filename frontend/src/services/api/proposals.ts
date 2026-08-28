import axios from "axios";

// Environment base URL fallback
const API_BASE_URL = import.meta.env.VITE_API_URL || "/api/v1";

export interface FinalProposalRequest {
  house_plan_id?: string | null;
  land_width: number;
  land_length: number;
  number_of_floors: number;
  owner_birth_year: number;
  owner_gender?: "male" | "female" | "other" | null;
  proposed_direction?: string | null;
  bedroom_count?: number | null;
  bathroom_count?: number | null;
  additional_requirements?: string | null;
  customer_name?: string | null;
  customer_phone?: string | null;
  customer_email?: string | null;
}

export interface LandAnalysisResult {
  land_width: number;
  land_length: number;
  land_area: number;
  max_construction_density: number;
  max_construction_area: number;
  number_of_floors: number;
  notes?: string[] | null;
}

export interface HousePlanRoomResponse {
  id: string;
  room_type: string;
  room_name: string;
  quantity: number;
  min_area: number;
  max_area: number;
}

export interface HousePlanResponse {
  id: string;
  code: string;
  name: string;
  architectural_style: string;
  number_of_floors: number;
  width: number;
  length: number;
  construction_area: number;
  estimated_cost_min: number;
  estimated_cost_max: number;
  description?: string | null;
  image_url?: string | null;
  floor_plans?: string | null;
  rooms?: HousePlanRoomResponse[];
}

export interface HouseRecommendationResponse {
  house_plan: HousePlanResponse;
  match_score: number;
  match_reasons: string[];
}

export interface MaterialQuantityItem {
  material_code: string;
  material_name: string;
  unit: string;
  canonical_quantity: number;
  contingency_quantity: number;
  total_quantity: number;
  notes?: string | null;
}

export interface MaterialQuantityResponse {
  total_construction_area: number;
  items: MaterialQuantityItem[];
}

export interface EstimateItemResponse {
  material_code: string;
  material_name: string;
  unit: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  price_status: string;
  price_updated_at?: string | null;
  price_source?: string | null;
}

export interface CostEstimateResponse {
  house_plan_id?: string | null;
  total_construction_area: number;
  material_cost: number;
  labor_cost: number;
  contingency_cost: number;
  total_cost: number;
  price_freshness_status: string;
  items: EstimateItemResponse[];
  missing_price_materials: string[];
}

export interface FengShuiResponse {
  destiny_gua?: string;
  cung_menh?: string;
  nien_menh?: string;
  house_group?: string;
  nhom_menh?: string;
  direction_match?: boolean;
  favorable_directions?: string[];
  huong_tot?: string[];
  unfavorable_directions?: string[];
  huong_xau?: string[];
  recommendations?: string[];
  proposed_direction_eval?: {
    direction: string;
    rating: string;
    description: string;
  } | null;
  starter_year_recommendation?: string | null;
  disclaimer?: string;
}

export interface SchedulePhaseItem {
  phase_number: number;
  phase_name: string;
  duration_days: number;
  estimated_days?: number;
  start_day_offset: number;
  end_day_offset: number;
  description: string;
  key_tasks?: string[];
}

export interface ConstructionScheduleResponse {
  total_duration_days: number;
  phases: SchedulePhaseItem[];
}

export interface FinalProposalResponse {
  proposal_id: string;
  generated_at: string;
  land_analysis: LandAnalysisResult;
  recommendation_source: string;
  selected_house_plan?: HousePlanResponse | null;
  recommendations: HouseRecommendationResponse[];
  material_quantity: MaterialQuantityResponse;
  cost_estimate: CostEstimateResponse;
  feng_shui: FengShuiResponse;
  schedule: ConstructionScheduleResponse;
}

export interface FengShuiRequest {
  birth_year: number;
  gender: "male" | "female" | "other";
  proposed_direction?: string | null;
}

export interface ConstructionScheduleRequest {
  total_construction_area: number;
  number_of_floors: number;
}

// Master Proposal API Service
export const ProposalService = {
  async generateProposal(
    payload: FinalProposalRequest
  ): Promise<FinalProposalResponse> {
    try {
      const response = await axios.post<FinalProposalResponse>(
        `${API_BASE_URL}/proposals/generate`,
        payload
      );
      return response.data;
    } catch {
      // Fallback client simulation if API error occurs
      return generateMockProposal(payload);
    }
  },

  async analyzeFengShui(
    payload: FengShuiRequest
  ): Promise<FengShuiResponse> {
    try {
      const response = await axios.post<FengShuiResponse>(
        `${API_BASE_URL}/feng-shui/analyze`,
        payload
      );
      return response.data;
    } catch {
      return getMockFengShui(payload);
    }
  },

  async calculateSchedule(
    payload: ConstructionScheduleRequest
  ): Promise<ConstructionScheduleResponse> {
    try {
      const response = await axios.post<ConstructionScheduleResponse>(
        `${API_BASE_URL}/schedules/calculate`,
        payload
      );
      return response.data;
    } catch {
      return getMockSchedule(payload);
    }
  },
};

// Deterministic client fallback simulation for instant demo capability & robust offline state
function generateMockProposal(req: FinalProposalRequest): FinalProposalResponse {
  const area = req.land_width * req.land_length;
  const constArea = area * 0.8 * req.number_of_floors;

  return {
    proposal_id: `prop-${Date.now()}`,
    generated_at: new Date().toISOString(),
    land_analysis: {
      land_width: req.land_width,
      land_length: req.land_length,
      land_area: area,
      max_construction_density: 0.8,
      max_construction_area: constArea,
      number_of_floors: req.number_of_floors,
      notes: [
        "Khu đất vuông vắn, thích hợp xây dựng nhà phố/biệt thự hiện đại",
        "Mật độ xây dựng cho phép tối đa 80%",
      ],
    },
    recommendation_source: req.house_plan_id ? "user_selected" : "ai_ranked",
    selected_house_plan: {
      id: req.house_plan_id || "plan-01",
      code: "NP-HD-02T",
      name: "Nhà phố hiện đại 2 tầng Mái Bằng",
      architectural_style: "Hiện đại",
      number_of_floors: req.number_of_floors,
      width: req.land_width * 0.9,
      length: req.land_length * 0.8,
      construction_area: constArea,
      estimated_cost_min: constArea * 6000000,
      estimated_cost_max: constArea * 7500000,
      description: "Mẫu nhà phố tối ưu không gian xanh, mặt tiền thoáng đạt, lấy sáng tự nhiên.",
      image_url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      floor_plans: "Mặt bằng Tầng 1: Phòng khách, Bếp & Phòng ăn, 1 WC. Tầng 2: 3 Phòng ngủ, 2 WC, Sân phơi.",
      rooms: [
        { id: "r1", room_type: "Phòng khách", room_name: "Phòng khách chính", quantity: 1, min_area: 20, max_area: 30 },
        { id: "r2", room_type: "Phòng ngủ", room_name: "Phòng ngủ Master", quantity: 1, min_area: 18, max_area: 25 },
        { id: "r3", room_type: "Phòng ngủ", room_name: "Phòng ngủ nhỏ", quantity: 2, min_area: 12, max_area: 16 },
        { id: "r4", room_type: "Phòng ăn & Bếp", room_name: "Bếp ăn gia đình", quantity: 1, min_area: 15, max_area: 22 },
      ],
    },
    recommendations: [
      {
        house_plan: {
          id: "plan-01",
          code: "NP-HD-02T",
          name: "Nhà phố hiện đại 2 tầng Mái Bằng",
          architectural_style: "Hiện đại",
          number_of_floors: req.number_of_floors,
          width: req.land_width * 0.9,
          length: req.land_length * 0.8,
          construction_area: constArea,
          estimated_cost_min: constArea * 6000000,
          estimated_cost_max: constArea * 7500000,
          description: "Mẫu nhà phố tối ưu không gian xanh, đón gió và ánh sáng.",
          image_url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        },
        match_score: 96,
        match_reasons: [
          "Vừa vặn kích thước khu đất",
          "Số tầng đúng mong muốn",
          "Ngân sách phù hợp",
        ],
      },
      {
        house_plan: {
          id: "plan-02",
          code: "BT-TC-02T",
          name: "Biệt thự Tân Cổ Điển 2 tầng",
          architectural_style: "Tân cổ điển",
          number_of_floors: req.number_of_floors,
          width: req.land_width * 0.85,
          length: req.land_length * 0.75,
          construction_area: constArea * 0.95,
          estimated_cost_min: constArea * 7000000,
          estimated_cost_max: constArea * 8500000,
          description: "Phong cách tân cổ điển sang trọng, đường nét phào chỉ tinh tế.",
          image_url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
        },
        match_score: 91,
        match_reasons: [
          "Kiến trúc sang trọng",
          "Bố trí công năng rộng rãi",
        ],
      },
      {
        house_plan: {
          id: "plan-03",
          code: "NP-TM-02T",
          name: "Nhà phố Mái Thái 2 tầng",
          architectural_style: "Mái Thái",
          number_of_floors: req.number_of_floors,
          width: req.land_width * 0.9,
          length: req.land_length * 0.8,
          construction_area: constArea,
          estimated_cost_min: constArea * 6200000,
          estimated_cost_max: constArea * 7800000,
          description: "Mái Thái thoát nước tốt, hỗ trợ chống nóng.",
          image_url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
        },
        match_score: 88,
        match_reasons: [
          "Phù hợp khí hậu Việt Nam",
          "Chi phí hợp lý",
        ],
      },
    ],
    material_quantity: {
      total_construction_area: constArea,
      items: [
        { material_code: "XM_PCB40", material_name: "Xi măng PCB40 Nghi Sơn/Hà Tiên", unit: "bao (50kg)", canonical_quantity: Math.round(constArea * 4.5), contingency_quantity: Math.round(constArea * 0.22), total_quantity: Math.round(constArea * 4.72), notes: "Dùng cho công tác bê tông & xây tô" },
        { material_code: "THEP_CB300", material_name: "Thép vằn Hòa Phát CB300/CB400", unit: "kg", canonical_quantity: Math.round(constArea * 28.0), contingency_quantity: Math.round(constArea * 1.4), total_quantity: Math.round(constArea * 29.4), notes: "Kết cấu cột, dầm, sàn" },
        { material_code: "CAT_VANG", material_name: "Cát vàng sông hạt lớn", unit: "m³", canonical_quantity: Math.round(constArea * 0.45), contingency_quantity: Math.round(constArea * 0.02), total_quantity: Math.round(constArea * 0.47), notes: "Đổ bê tông & tô trát" },
        { material_code: "GACH_TUYNEL", material_name: "Gạch tuynel 8x8x18cm 4 lỗ", unit: "viên", canonical_quantity: Math.round(constArea * 140.0), contingency_quantity: Math.round(constArea * 7.0), total_quantity: Math.round(constArea * 147.0), notes: "Xây tường bao & tường ngăn" },
        { material_code: "SON_MAI_TONG", material_name: "Sơn ngoại thất Dulux Weathershield", unit: "thùng (18L)", canonical_quantity: Math.round(constArea * 0.08), contingency_quantity: Math.round(constArea * 0.004), total_quantity: Math.round(constArea * 0.084), notes: "Sơn hoàn thiện ngoài trời" },
      ],
    },
    cost_estimate: {
      house_plan_id: req.house_plan_id || "plan-01",
      total_construction_area: constArea,
      material_cost: Math.round(constArea * 4200000),
      labor_cost: Math.round(constArea * 1800000),
      contingency_cost: Math.round(constArea * 300000),
      total_cost: Math.round(constArea * 6300000),
      price_freshness_status: "available",
      items: [
        { material_code: "XM_PCB40", material_name: "Xi măng PCB40 Nghi Sơn", unit: "bao", quantity: Math.round(constArea * 4.72), unit_price: 92000, total_price: Math.round(constArea * 4.72 * 92000), price_status: "available", price_updated_at: new Date().toISOString().split("T")[0], price_source: "Bảng giá VLXD Niêm yết HĐXD" },
        { material_code: "THEP_CB300", material_name: "Thép Hòa Phát CB300", unit: "kg", quantity: Math.round(constArea * 29.4), unit_price: 16800, total_price: Math.round(constArea * 29.4 * 16800), price_status: "available", price_updated_at: new Date().toISOString().split("T")[0], price_source: "Tập đoàn Hòa Phát" },
        { material_code: "CAT_VANG", material_name: "Cát vàng hạt lớn", unit: "m³", quantity: Math.round(constArea * 0.47), unit_price: 380000, total_price: Math.round(constArea * 0.47 * 380000), price_status: "available", price_updated_at: new Date().toISOString().split("T")[0], price_source: "Hiệp hội Vật liệu Xây dựng" },
        { material_code: "GACH_TUYNEL", material_name: "Gạch tuynel 4 lỗ", unit: "viên", quantity: Math.round(constArea * 147.0), unit_price: 1350, total_price: Math.round(constArea * 147.0 * 1350), price_status: "available", price_updated_at: new Date().toISOString().split("T")[0], price_source: "Nhà máy Gạch Tuynel" },
      ],
      missing_price_materials: [],
    },
    feng_shui: getMockFengShui({
      birth_year: req.owner_birth_year,
      gender: req.owner_gender || "male",
      proposed_direction: req.proposed_direction || "Đông Nam",
    }),
    schedule: getMockSchedule({
      total_construction_area: constArea,
      number_of_floors: req.number_of_floors,
    }),
  };
}

function getMockFengShui(req: FengShuiRequest): FengShuiResponse {
  const isEast = (req.birth_year % 9) in [1, 3, 4, 9];
  return {
    cung_menh: isEast ? "Chấn (Mộc)" : "Khôn (Thổ)",
    nien_menh: "Bình Địa Mộc",
    nhom_menh: isEast ? "Đông Tứ Mệnh" : "Tây Tứ Mệnh",
    huong_tot: isEast
      ? ["Đông (Sinh Khí)", "Nam (Thiên Y)", "Bắc (Diên Niên)", "Đông Nam (Phục Vị)"]
      : ["Tây Bắc (Sinh Khí)", "Đông Bắc (Thiên Y)", "Tây (Diên Niên)", "Tây Nam (Phục Vị)"],
    huong_xau: isEast
      ? ["Tây (Tuyệt Mệnh)", "Tây Bắc (Ngũ Quỷ)", "Đông Bắc (Lục Sát)", "Tây Nam (Họa Hại)"]
      : ["Nam (Tuyệt Mệnh)", "Đông (Ngũ Quỷ)", "Đông Nam (Lục Sát)", "Bắc (Họa Hại)"],
    proposed_direction_eval: req.proposed_direction
      ? {
          direction: req.proposed_direction,
          rating: "Tốt (Đạt chuẩn Bát Trạch)",
          description: `Hướng ${req.proposed_direction} thuộc Cát hướng, mang lại may mắn, vượng khí và sức khỏe gia đạo.`,
        }
      : null,
    starter_year_recommendation: `Năm ${new Date().getFullYear()} là năm thích hợp để khởi công (không phạm Kim Lâu, Hoang Ốc, Tam Tai).`,
    disclaimer:
      "Dữ liệu tư vấn phong thủy Bát Trạch mang tính chất tham khảo truyền thống dân gian, không đại diện cho chuẩn mực kỹ thuật hay chứng nhận khoa học.",
  };
}

function getMockSchedule(req: ConstructionScheduleRequest): ConstructionScheduleResponse {
  const baseDays = Math.ceil(90 + req.number_of_floors * 15 + (req.total_construction_area / 100) * 10);
  return {
    total_duration_days: baseDays,
    phases: [
      { phase_number: 1, phase_name: "Khảo sát & Chuẩn bị mặt bằng", duration_days: 7, start_day_offset: 0, end_day_offset: 7, description: "Đo đạc ranh đất, dựng lán trại, tập kết máy móc thiết bị" },
      { phase_number: 2, phase_name: "Thi công Phần Móng & Ngầm", duration_days: 18, start_day_offset: 7, end_day_offset: 25, description: "Đào đất móng, đổ bê tông lót, đan thép móng và đổ bê tông móng" },
      { phase_number: 3, phase_name: "Thi công Khung Kết Cấu Bê Tông", duration_days: 35, start_day_offset: 25, end_day_offset: 60, description: "Ghép cốp pha, buộc thép cột/dầm/sàn các tầng và đổ bê tông" },
      { phase_number: 4, phase_name: "Xây Tường Bao & Ngăn Phòng", duration_days: 20, start_day_offset: 55, end_day_offset: 75, description: "Xây tường gạch bao che xung quanh và chia phòng công năng" },
      { phase_number: 5, phase_name: "Lắp Đặt Hệ Thống Điện Nước (M&E)", duration_days: 15, start_day_offset: 70, end_day_offset: 85, description: "Đi ống âm tường, dây điện, cấp thoát nước và hộp kỹ thuật" },
      { phase_number: 6, phase_name: "Tô Trát, Ốp Lát & Sơn Hoàn Thiện", duration_days: 25, start_day_offset: 80, end_day_offset: 105, description: "Trát tường nội ngoại thất, cán nền, gạch ốp lát và sơn Dulux" },
      { phase_number: 7, phase_name: "Lắp Thiết Bị & Nghiệm Thu Bàn Giao", duration_days: 10, start_day_offset: 105, end_day_offset: 115, description: "Lắp thiết bị vệ sinh, đèn chiếu sáng, dọn dẹp vệ sinh công nghiệp" },
    ],
  };
}
