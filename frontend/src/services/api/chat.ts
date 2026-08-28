import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api/v1";

export interface ChatRequest {
  message: string;
}

export interface ChatResponse {
  message: string;
}

export const ChatService = {
  async sendMessage(payload: ChatRequest): Promise<ChatResponse> {
    const response = await axios.post<ChatResponse>(
      `${API_BASE_URL}/chat`,
      payload
    );
    return response.data;
  },
};
