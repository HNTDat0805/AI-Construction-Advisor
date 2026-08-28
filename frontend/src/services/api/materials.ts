import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api/v1";

export interface MaterialPriceItem {
  material_code: string;
  material_name: string;
  category: string;
  unit: string;
  price?: {
    price: number;
    currency: string;
    source?: string | null;
    collected_at?: string | null;
    status: string;
  } | null;
  status: string;
}

export const FALLBACK_MATERIALS: MaterialPriceItem[] = [
  {
    material_code: "MAT-CEM-01",
    material_name: "Xi măng Hà Tiên PCB40 (Xây tô & Đổ bê tông)",
    category: "Xi măng",
    unit: "Bao (50kg)",
    price: {
      price: 92000,
      currency: "VND",
      source: "Nhà máy Hà Tiên TPHCM",
      collected_at: "2026-02-15",
      status: "FRESH",
    },
    status: "FRESH",
  },
  {
    material_code: "MAT-CEM-02",
    material_name: "Xi măng Nghi Sơn PCB40",
    category: "Xi măng",
    unit: "Bao (50kg)",
    price: {
      price: 89000,
      currency: "VND",
      source: "Đại lý Nghi Sơn Miền Nam",
      collected_at: "2026-02-14",
      status: "FRESH",
    },
    status: "FRESH",
  },
  {
    material_code: "MAT-STL-01",
    material_name: "Thép vằn Hòa Phát CB300-V (D10, D12, D14, D16)",
    category: "Thép",
    unit: "Kg",
    price: {
      price: 16500,
      currency: "VND",
      source: "Niêm yết Thép Hòa Phát",
      collected_at: "2026-02-15",
      status: "FRESH",
    },
    status: "FRESH",
  },
  {
    material_code: "MAT-STL-02",
    material_name: "Thép cuộn Việt Nhật Ø6 - Ø8",
    category: "Thép",
    unit: "Kg",
    price: {
      price: 16800,
      currency: "VND",
      source: "Sở Xây dựng TPHCM",
      collected_at: "2026-02-15",
      status: "FRESH",
    },
    status: "FRESH",
  },
  {
    material_code: "MAT-SND-01",
    material_name: "Cát vàng đổ bê tông (Sông Đồng Nai)",
    category: "Cát & Đá",
    unit: "m³",
    price: {
      price: 380000,
      currency: "VND",
      source: "Vựa cát Quận 9",
      collected_at: "2026-02-10",
      status: "FRESH",
    },
    status: "FRESH",
  },
  {
    material_code: "MAT-BRK-01",
    material_name: "Gạch tuynel 4 lỗ 8x8x18 (Bình Dương)",
    category: "Gạch",
    unit: "Viên",
    price: {
      price: 1400,
      currency: "VND",
      source: "Nhà máy Tuynel Bình Dương",
      collected_at: "2026-02-12",
      status: "FRESH",
    },
    status: "FRESH",
  },
  {
    material_code: "MAT-CONC-01",
    material_name: "Bê tông thương phẩm M250 (Đá 1x2)",
    category: "Bê tông",
    unit: "m³",
    price: {
      price: 1350000,
      currency: "VND",
      source: "Trạm trộn bê tông Thế Giới Nhà",
      collected_at: "2026-02-01",
      status: "FRESH",
    },
    status: "FRESH",
  },
];

export const MaterialsService = {
  async getAll(): Promise<MaterialPriceItem[]> {
    try {
      const response = await axios.get<MaterialPriceItem[]>(
        `${API_BASE_URL}/materials/`
      );
      if (response.data && response.data.length > 0) {
        return response.data;
      }
      return FALLBACK_MATERIALS;
    } catch {
      return FALLBACK_MATERIALS;
    }
  },
};
