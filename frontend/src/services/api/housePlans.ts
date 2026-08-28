import axios from "axios";
import { HousePlanResponse } from "@/services/api/proposals";

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api/v1";

export const MOCK_HOUSE_PLANS: HousePlanResponse[] = [
  {
    id: "plan-01",
    code: "NP-HD-02T",
    name: "Nhà phố hiện đại 2 tầng Mái Bằng",
    architectural_style: "Hiện đại",
    number_of_floors: 2,
    width: 5.5,
    length: 16.0,
    construction_area: 176.0,
    estimated_cost_min: 1100000000,
    estimated_cost_max: 1400000000,
    description: "Mẫu nhà phố thiết kế giếng trời lấy sáng tự nhiên, mặt tiền ốp gỗ nhựa composite sang trọng và thoáng mát.",
    image_url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    floor_plans: "Tầng 1: Sân trước, Phòng khách, Bếp & Phòng ăn, 1 WC. Tầng 2: 3 Phòng ngủ, 2 WC, Sân phơi.",
    rooms: [
      { id: "r1", room_type: "Phòng khách", room_name: "Phòng khách sang trọng", quantity: 1, min_area: 20, max_area: 28 },
      { id: "r2", room_type: "Phòng ngủ", room_name: "Phòng ngủ Master", quantity: 1, min_area: 18, max_area: 24 },
      { id: "r3", room_type: "Phòng ngủ", room_name: "Phòng ngủ phụ", quantity: 2, min_area: 12, max_area: 16 },
      { id: "r4", room_type: "Phòng ăn & Bếp", room_name: "Bếp ăn gia đình", quantity: 1, min_area: 16, max_area: 22 },
    ],
  },
  {
    id: "plan-02",
    code: "BT-SV-02T",
    name: "Biệt thự Tân Cổ Điển 2 tầng Sân Vườn",
    architectural_style: "Tân cổ điển",
    number_of_floors: 2,
    width: 8.5,
    length: 15.0,
    construction_area: 255.0,
    estimated_cost_min: 1800000000,
    estimated_cost_max: 2300000000,
    description: "Đường nét phào chỉ mềm mại, hệ cột tròn đối xứng, sân vườn bao quanh mang lại sự bề thế và thượng lưu.",
    image_url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    floor_plans: "Tầng 1: Sân sảnh chính, Phòng khách lớn, Bếp đảo, 1 Phòng ngủ gia chủ. Tầng 2: 3 Phòng ngủ khép kín, Phòng thờ, Ban công vòm.",
    rooms: [
      { id: "r1", room_type: "Phòng khách", room_name: "Đại sảnh phòng khách", quantity: 1, min_area: 30, max_area: 40 },
      { id: "r2", room_type: "Phòng ngủ", room_name: "Phòng ngủ Suite", quantity: 2, min_area: 22, max_area: 30 },
      { id: "r3", room_type: "Phòng thờ", room_name: "Phòng thờ trang nghiêm", quantity: 1, min_area: 15, max_area: 20 },
    ],
  },
  {
    id: "plan-03",
    code: "NC4-MN-01T",
    name: "Nhà cấp 4 Mái Nhật Sân Vườn Tiện Nghi",
    architectural_style: "Mái Nhật",
    number_of_floors: 1,
    width: 7.0,
    length: 18.0,
    construction_area: 126.0,
    estimated_cost_min: 750000000,
    estimated_cost_max: 950000000,
    description: "Mẫu nhà cấp 4 kiểu Mái Nhật thiết kế liền khối, sinh hoạt thuận tiện cho gia đình đa thế hệ.",
    image_url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    floor_plans: "Tầng trệt: Hiên chính, Phòng khách rộng, 3 Phòng ngủ liền kề, Bếp & Phòng ăn thoáng mát.",
    rooms: [
      { id: "r1", room_type: "Phòng khách", room_name: "Phòng khách trung tâm", quantity: 1, min_area: 22, max_area: 30 },
      { id: "r2", room_type: "Phòng ngủ", room_name: "Phòng ngủ ấm cúng", quantity: 3, min_area: 14, max_area: 18 },
    ],
  },
  {
    id: "plan-04",
    code: "NP-TT-03T",
    name: "Nhà phố 3 tầng Thông Tầng Tối Giản",
    architectural_style: "Tối giản",
    number_of_floors: 3,
    width: 4.5,
    length: 16.0,
    construction_area: 216.0,
    estimated_cost_min: 1400000000,
    estimated_cost_max: 1800000000,
    description: "Giải pháp kiến trúc tối ưu cho nhà phố hẹp ngang, khoảng thông tầng cao đón gió tự nhiên từ mái.",
    image_url: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
    floor_plans: "Tầng 1: Gara / Phòng khách, Bếp. Tầng 2: 2 Phòng ngủ. Tầng 3: 1 Phòng ngủ, Sân thượng BBQ.",
    rooms: [
      { id: "r1", room_type: "Phòng khách", room_name: "Phòng khách mở", quantity: 1, min_area: 18, max_area: 24 },
      { id: "r2", room_type: "Phòng ngủ", room_name: "Phòng ngủ yên tĩnh", quantity: 3, min_area: 14, max_area: 20 },
    ],
  },
];

export const HousePlansService = {
  async getAll(): Promise<HousePlanResponse[]> {
    try {
      const response = await axios.get<{ data: HousePlanResponse[] }>(
        `${API_BASE_URL}/house-plans/`
      );
      if (response.data?.data && response.data.data.length > 0) {
        return response.data.data;
      }
      return MOCK_HOUSE_PLANS;
    } catch {
      return MOCK_HOUSE_PLANS;
    }
  },

  async getById(id: string): Promise<HousePlanResponse | null> {
    try {
      const response = await axios.get<HousePlanResponse>(
        `${API_BASE_URL}/house-plans/${id}`
      );
      return response.data;
    } catch {
      const found = MOCK_HOUSE_PLANS.find((p) => p.id === id || p.code === id);
      return found || MOCK_HOUSE_PLANS[0];
    }
  },
};
