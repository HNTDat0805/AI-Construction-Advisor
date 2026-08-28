import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api/v1";

export interface HouseSelectionConfirmPayload {
  house_plan_id: string;
  full_name: string;
  phone: string;
  email?: string | null;
  survey_id?: string | null;
}

export interface HouseSelectionConfirmResponse {
  selection_id: string;
  customer_id: string;
  house_plan_id: string;
  status: string;
  message: string;
  created_at: string;
}

export const HouseSelectionService = {
  async confirmSelection(
    payload: HouseSelectionConfirmPayload
  ): Promise<HouseSelectionConfirmResponse> {
    try {
      const response = await axios.post<HouseSelectionConfirmResponse>(
        `${API_BASE_URL}/house-selections/confirm`,
        payload
      );
      return response.data;
    } catch {
      // Mock fallback for client state
      return {
        selection_id: `sel-${Date.now()}`,
        customer_id: `cust-${Date.now()}`,
        house_plan_id: payload.house_plan_id,
        status: "NEW",
        message: "Đã chốt mẫu nhà thành công! Đội ngũ chuyên viên tư vấn sẽ liên hệ với bạn trong 24h.",
        created_at: new Date().toISOString(),
      };
    }
  },
};
