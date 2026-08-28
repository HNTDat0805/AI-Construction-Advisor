import React, { useRef, useState, useEffect } from "react";
import { Sparkles, X, Send, Bot, Loader2 } from "lucide-react";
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
      text: "Xin chào! Tôi có thể giúp bạn tìm hiểu về mẫu nhà, công năng, vật tư và chi phí xây dựng.",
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
        id: `err-${Date.now()}`,
        sender: "ai",
        text: "Không thể kết nối với hệ thống tư vấn lúc này. Vui lòng thử lại sau.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="relative inline-flex items-center space-x-2 px-4 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xl shadow-blue-500/30 hover:scale-105 transition-all cursor-pointer"
          aria-label="Mở trợ lý tư vấn xây dựng"
        >
          <Sparkles className="w-4 h-4 fill-white/20" />
          <span>Tư vấn ngay</span>
        </button>
      )}

      {/* Floating Chat Panel */}
      {isOpen && (
        <div className="w-[360px] sm:w-[400px] h-[520px] bg-white border border-slate-200 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          {/* Panel Header */}
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">Trợ lý Xây nhà</h4>
                <span className="text-[10px] text-emerald-600 font-semibold block">
                  ● Trực tuyến
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg bg-white border border-slate-200"
              aria-label="Đóng cửa sổ tư vấn"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Action Chips */}
          <div className="p-2.5 bg-slate-50/50 border-b border-slate-200 flex items-center space-x-1.5 overflow-x-auto text-[10px] font-semibold text-slate-600">
            {QUICK_ACTIONS.map((action) => (
              <button
                key={action}
                onClick={() => handleSend(action)}
                disabled={isLoading}
                className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 shrink-0 border border-blue-200 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              >
                {action.length > 20 ? action.slice(0, 20) + "…" : action}
              </button>
            ))}
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl whitespace-pre-wrap leading-relaxed ${
                    m.sender === "user"
                      ? "bg-blue-600 text-white font-semibold rounded-br-sm"
                      : "bg-slate-100 text-slate-800 border border-slate-200 rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {/* Loading indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-100 border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center space-x-2">
                  <Loader2 className="w-3.5 h-3.5 text-blue-600 animate-spin" />
                  <span className="text-slate-500 text-[11px]">Đang tìm thông tin phù hợp...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
              placeholder="Bạn muốn hỏi gì về ngôi nhà của mình?"
              className="flex-1 bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder-slate-400 outline-none focus:border-blue-500 shadow-xs disabled:opacity-60"
            />
            <button
              onClick={() => handleSend()}
              disabled={isLoading || !input.trim()}
              className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-xs disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              aria-label="Gửi tin nhắn"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
