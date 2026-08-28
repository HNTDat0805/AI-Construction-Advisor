import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api/v1";

function getAuthHeaders() {
  const token = typeof window !== "undefined" ? localStorage.getItem("access_token") : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export interface CustomerStatsResponse {
  total_leads: number;
  new_leads: number;
  contacted_leads: number;
  consulting_leads: number;
  closed_leads: number;
}

export interface CustomerItemResponse {
  id: string;
  full_name: string;
  phone: string;
  email: string | null;
  created_at: string;
  updated_at: string;
  status: string;
  total_selections: number;
  total_surveys: number;
}

export interface CustomerListResponse {
  items: CustomerItemResponse[];
  total: number;
  skip: number;
  limit: number;
}

export interface HouseSelectionDetail {
  id: string;
  house_plan_id: string;
  survey_id: string | null;
  status: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
  house_plan?: {
    id: string;
    code: string;
    name: string;
    architectural_style: string;
    number_of_floors: number;
    construction_area: number;
  } | null;
}

export interface SurveyDetail {
  id: string;
  land_area: number;
  land_length: number;
  land_width: number;
  owner_age: number;
  number_of_floors: number;
  bedroom_count: number;
  bathroom_count: number;
  budget: number;
  created_at: string;
}

export interface CustomerDetailResponse {
  id: string;
  full_name: string;
  phone: string;
  email: string | null;
  created_at: string;
  updated_at: string;
  selections: HouseSelectionDetail[];
  surveys: SurveyDetail[];
}

export interface UpdateCustomerStatusPayload {
  status: "NEW" | "CONTACTED" | "CONSULTING" | "CLOSED";
  notes?: string | null;
}

export const AdminCustomerService = {
  async getDashboardStats(): Promise<CustomerStatsResponse> {
    const response = await axios.get<CustomerStatsResponse>(
      `${API_BASE_URL}/admin/customers/stats`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  async listCustomers(params?: {
    status?: string;
    search?: string;
    skip?: number;
    limit?: number;
  }): Promise<CustomerListResponse> {
    const response = await axios.get<CustomerListResponse>(
      `${API_BASE_URL}/admin/customers`,
      {
        params,
        headers: getAuthHeaders(),
      }
    );
    return response.data;
  },

  async getCustomerDetail(customerId: string): Promise<CustomerDetailResponse> {
    const response = await axios.get<CustomerDetailResponse>(
      `${API_BASE_URL}/admin/customers/${customerId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  async updateCustomerStatus(
    customerId: string,
    payload: UpdateCustomerStatusPayload
  ): Promise<CustomerDetailResponse> {
    const response = await axios.patch<CustomerDetailResponse>(
      `${API_BASE_URL}/admin/customers/${customerId}/status`,
      payload,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },
};
