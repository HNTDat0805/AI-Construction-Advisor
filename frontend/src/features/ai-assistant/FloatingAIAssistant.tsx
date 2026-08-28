import React, { useState } from "react";
import {
  Sparkles,
  X,
  Send,
  Bot,
} from "lucide-react";

interface Message {
  id: string;
  sender: "ai" | "user";
  text: string;
}

export const FloatingAIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [input, setInput] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m1",
      sender: "ai",
      text: "Xin chào! Tôi là Trợ lý AI Construction Advisor. Tôi có thể giúp bạn phân tích khu đất, ước tính chi phí, tìm mẫu nhà và tư vấn phong thủy.",
    },
  ]);

  const handleSend = (textToSend?: string) => {
    const msgText = textToSend || input;
    if (!msgText.trim()) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: msgText,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");

    // Simulate AI thinking and response abstraction
    setTimeout(() => {
      let replyText = "Tôi đã ghi nhận yêu cầu của bạn. Bạn có thể sử dụng công cụ Khảo sát AI trực tiếp trên màn hình chính để nhận báo cáo dự toán đầy đủ!";
      if (msgText.includes("chi phí") || msgText.includes("dự toán")) {
        replyText = "Dự toán chi phí được tính bằng công thức: Diện tích sàn × (Đơn giá vật tư + Nhân công). Hãy nhập kích thước đất ở phần Khảo sát để có con số chính xác!";
      } else if (msgText.includes("phong thủy")) {
        replyText = "Tư vấn phong thủy Bát Trạch xác định Cung Mệnh theo năm sinh âm lịch. Ví dụ: Gia chủ 1988 (Mậu Thìn) thuộc Cung Khôn (Tây Tứ Mệnh).";
      }

      const aiMsg: Message = {
        id: `a-${Date.now()}`,
        sender: "ai",
        text: replyText,
      };
      setMessages((prev) => [...prev, aiMsg]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="relative inline-flex items-center space-x-2 px-4 py-3 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 text-slate-950 font-extrabold text-xs shadow-2xl shadow-amber-500/40 hover:scale-105 transition-all cursor-pointer group"
        >
          <Sparkles className="w-4 h-4 fill-slate-950 animate-bounce" />
          <span>AI Advisor</span>
        </button>
      )}

      {/* Floating Chat Panel Drawer */}
      {isOpen && (
        <div className="w-[360px] sm:w-[400px] h-[520px] bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          {/* Panel Header */}
          <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">AI Construction Assistant</h4>
                <span className="text-[10px] text-emerald-400 font-semibold block">● Online (AI Active)</span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Action Chips */}
          <div className="p-2.5 bg-slate-950/60 border-b border-slate-800/80 flex items-center space-x-1.5 overflow-x-auto text-[10px] font-semibold text-slate-300">
            <button
              onClick={() => handleSend("Phân tích khu đất 5x15m")}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 shrink-0"
            >
              Phân tích khu đất
            </button>
            <button
              onClick={() => handleSend("Tính dự toán nhà 2 tầng")}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 shrink-0"
            >
              Dự toán chi phí
            </button>
            <button
              onClick={() => handleSend("Tư vấn phong thủy tuổi 1988")}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 shrink-0"
            >
              Phong thủy
            </button>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${
                  m.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    m.sender === "user"
                      ? "bg-amber-500 text-slate-950 font-semibold rounded-br-xs"
                      : "bg-slate-800 text-slate-200 border border-slate-700/80 rounded-bl-xs"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Hỏi AI về chi phí, mẫu nhà, phong thủy..."
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-amber-500"
            />
            <button
              onClick={() => handleSend()}
              className="p-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
