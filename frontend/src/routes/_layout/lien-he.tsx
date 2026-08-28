import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SITE_CONFIG } from "@/config/constants";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/_layout/lien-he")({
  component: ContactPage,
  head: () => ({
    meta: [
      {
        title: "Liên Hệ Hỗ Trợ Tư Vấn — Xây Nhà Thông Minh",
      },
      {
        name: "description",
        content:
          "Liên hệ với đội ngũ kiến trúc sư và kỹ sư tư vấn để nhận giải đáp trực tiếp về khảo sát đất, thiết kế mẫu nhà và dự toán chi phí.",
      },
    ],
  }),
});

function ContactPage() {
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-8 bg-slate-50 min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Header */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200">
            <Phone className="w-3.5 h-3.5" />
            <span>Hỗ Trợ Khách Hàng</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Liên hệ tư vấn xây dựng
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
            Đội ngũ chuyên gia luôn sẵn sàng giải đáp thắc mắc về mật độ xây dựng, thủ tục cấp phép và bóc tách dự toán vật tư cho công trình của bạn.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
              <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                Thông tin liên hệ trực tiếp
              </h3>

              <div className="space-y-4 text-xs text-slate-600">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-800 block mb-0.5">Văn phòng tư vấn:</span>
                    <span>{SITE_CONFIG.address}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-800 block mb-0.5">Hotline hỗ trợ:</span>
                    <a href={`tel:${SITE_CONFIG.contactPhone}`} className="text-blue-600 font-bold hover:underline">
                      {SITE_CONFIG.contactPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-800 block mb-0.5">Email tiếp nhận:</span>
                    <span>{SITE_CONFIG.contactEmail}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-800 block mb-0.5">Thời gian làm việc:</span>
                    <span>Thứ 2 - Thứ 7 (8:00 - 17:30)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Gửi thông tin tư vấn thành công!
                  </h3>
                  <p className="text-xs text-slate-600 max-w-md mx-auto">
                    Cảm ơn bạn đã gửi yêu cầu. Chuyên viên sẽ liên hệ phản hồi lại theo số điện thoại {phone} trong vòng 24h làm việc.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 text-xs font-bold text-blue-600 bg-blue-50 rounded-lg"
                  >
                    Gửi câu hỏi khác
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                    Gửi yêu cầu hỗ trợ tư vấn
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 block">Họ và tên *</label>
                      <input
                        type="text"
                        required
                        placeholder="Nguyễn Văn A"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 focus:outline-hidden focus:border-blue-600"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 block">Số điện thoại *</label>
                      <input
                        type="tel"
                        required
                        placeholder="0901234567"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 focus:outline-hidden focus:border-blue-600"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Địa chỉ Email</label>
                    <input
                      type="email"
                      placeholder="example@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 focus:outline-hidden focus:border-blue-600"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Nội dung thắc mắc / Nhu cầu tư vấn</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Nhập chi tiết diện tích đất, vị trí hoặc câu hỏi bạn cần tư vấn..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 focus:outline-hidden focus:border-blue-600"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center py-3 px-4 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5 mr-2" />
                      <span>Gửi thông tin cho chuyên viên tư vấn</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
