import React from "react";
import { TESTIMONIALS } from "@/config/constants";
import { Star, Quote, MessageSquareQuote } from "lucide-react";

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50 text-slate-900 relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Đánh Giá Khách Hàng</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Khách hàng nói gì?
          </h2>

          <p className="text-sm text-slate-600">
            Trải nghiệm thực tế từ các gia chủ và chuyên gia kiến trúc xây dựng trên toàn quốc.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200/90 rounded-2xl p-6 relative flex flex-col justify-between shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300"
            >
              <Quote className="w-10 h-10 text-blue-100 absolute top-4 right-4" />

              <div className="space-y-4 relative z-10">
                {/* Rating Stars */}
                <div className="flex items-center space-x-1">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                <p className="text-sm text-slate-700 italic leading-relaxed">
                  "{item.comment}"
                </p>
              </div>

              {/* User Bio */}
              <div className="flex items-center space-x-3 pt-6 mt-6 border-t border-slate-100 relative z-10">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-blue-200"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{item.name}</h4>
                  <p className="text-xs text-slate-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
