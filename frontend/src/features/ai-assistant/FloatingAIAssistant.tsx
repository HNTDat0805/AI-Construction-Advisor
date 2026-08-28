import React, { useRef, useState, useEffect } from "react";
import { MessageSquare, X, Send, User, Loader2, Building2 } from "lucide-react";
import { ChatService } from "@/services/api/chat";

interface Message {
  id: string;
  sender: "ai" | "user";
  text: string;
}

const QUICK_ACTIONS = [
  "Nhà 2 tầng 5×15m ngân sách 1.5 tỷ được không?",
  "Cách tính mật độ xây dựng cho phép?",
  "Tuổi 1988 nên xây nhà hướng nào?",
];

export const FloatingAIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [input, setInput] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m1",
      sender: "ai",
      text: "Xin chào! Tôi là trợ lý tư vấn xây dựng. Tôi có thể giải đáp các thắc mắc về mẫu nhà, bóc tách vật tư, mật độ xây dựng và chi phí.",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const appendMessage = (msg: Message) => {
    setMessages((prev) => [...prev, msg]);
  };

  const handleSend = async (textOverride?: string) => {
    const msgText = (textOverride ?? input).trim();
    if (!msgText || isLoading) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: msgText,
    };

    appendMessage(userMsg);
    if (!textOverride) setInput("");
    setIsLoading(true);

    try {
      const response = await ChatService.sendMessage({ message: msgText });
      appendMessage({
        id: `a-${Date.now()}`,
        sender: "ai",
        text: response.message,
      });
    } catch {
      appendMessage({
        id: `a-err-${Date.now()}`,
        sender: "ai",
        text: "Hệ thống tư vấn hiện chưa phản hồi. Vui lòng gửi lại câu hỏi sau ít phút.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center space-x-2 px-3.5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold shadow-md transition-all duration-200 cursor-pointer group"
          aria-label="Mở Trợ lý tư vấn"
        >
          <MessageSquare className="w-4 h-4 text-blue-400" />
          <span className="text-xs">Trợ lý tư vấn</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[360px] sm:w-[400px] h-[520px] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold">Trợ Lý Tư Vấn Xây Dựng</h3>
                <p className="text-[10px] text-blue-300">Giải đáp trực tuyến 24/7</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50 text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex items-start space-x-2 ${
                  m.sender === "user" ? "flex-row-reverse space-x-reverse" : ""
                }`}
              >
                {m.sender === "ai" ? (
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Building2 className="w-3.5 h-3.5" />
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded-full bg-slate-300 text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`p-3 rounded-2xl max-w-[80%] leading-relaxed ${
                    m.sender === "user"
                      ? "bg-blue-600 text-white rounded-tr-none font-medium"
                      : "bg-white text-slate-800 border border-slate-200 shadow-2xs rounded-tl-none"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center space-x-2 text-slate-500">
                <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                <span className="text-[11px]">Đang soạn câu trả lời...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto text-[11px] no-scrollbar">
            {QUICK_ACTIONS.map((action, i) => (
              <button
                key={i}
                onClick={() => handleSend(action)}
                className="whitespace-nowrap px-2.5 py-1 rounded-full bg-slate-100 hover:bg-blue-50 hover:text-blue-600 text-slate-600 font-medium border border-slate-200 transition-colors shrink-0"
              >
                {action}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-white border-t border-slate-200 flex items-center space-x-2">
            <input
              type="text"
              placeholder="Nhập câu hỏi xây dựng..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-hidden focus:border-blue-600 bg-slate-50"
            />
            <button
              onClick={() => handleSend()}
              disabled={isLoading || !input.trim()}
              className="p-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl shadow-xs transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
