export interface ArticleSection {
  heading: string;
  text: string;
  bullets?: string[];
}

export interface Article {
  slug: string;
  title: string;
  category: string;
  publishDate: string;
  readTime: string;
  author: string;
  image: string;
  summary: string;
  content: {
    intro: string;
    sections: ArticleSection[];
    keyTakeaway: string;
  };
}

export const ARTICLES_DATA: Article[] = [
  {
    slug: "quy-trinh-xin-giay-phep-xay-dung-nha-o-2026",
    title: "Quy trình xin giấy phép xây dựng nhà ở chi tiết từ A-Z năm 2026",
    category: "Pháp lý & Giấy phép",
    publishDate: "15/02/2026",
    readTime: "7 phút đọc",
    author: "Kỹ sư Nguyễn Văn Nam",
    image: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=1200&q=80",
    summary: "Hướng dẫn các bước chuẩn bị hồ sơ, thủ tục nộp sơ đồ thiết kế và lưu ý quan trọng để gia chủ tự xin cấp phép xây dựng nhanh chóng.",
    content: {
      intro: "Giấy phép xây dựng là thủ tục pháp lý bắt buộc trước khi tiến hành khởi công xây dựng công trình nhà ở riêng lẻ tại khu vực đô thị. Việc nắm rõ quy định và chuẩn bị bộ hồ sơ hoàn chỉnh giúp chủ nhà tiết kiệm đáng kể thời gian và tránh các rủi ro bị đình chỉ thi công.",
      sections: [
        {
          heading: "1. Hồ sơ xin phép xây dựng gồm những gì?",
          text: "Chủ nhà cần chuẩn bị 02 bộ hồ sơ gửi đến Ủy ban nhân dân cấp quận/huyện nơi có đất xây dựng. Các giấy tờ cơ bản gồm:",
          bullets: [
            "Đơn đề nghị cấp giấy phép xây dựng theo mẫu quy định.",
            "Bản sao chứng thực một trong những giấy tờ chứng minh quyền sử dụng đất (Sổ đỏ/Sổ hồng).",
            "Bản vẽ thiết kế kỹ thuật thi công đã được duyệt (gồm Mặt bằng ranh giới đất, Mặt bằng các tầng, Mặt đứng, Mặt cắt chính, Mặt bằng móng).",
            "Bản cam kết bảo đảm an toàn đối với công trình liền kề (nếu nhà ở có công trình lân cận).",
          ],
        },
        {
          heading: "2. Thời gian xử lý & Lệ phí xin cấp phép",
          text: "Theo quy định hiện hành, thời gian cấp giấy phép xây dựng cho nhà ở riêng lẻ tại đô thị là 15 ngày làm việc kể từ ngày nhận đủ hồ sơ hợp lệ.",
          bullets: [
            "Thời hạn giải quyết: 15 ngày làm việc (không tính T7, CN & ngày lễ).",
            "Lệ phí cấp phép: Từ 50.000đ - 100.000đ/lần cấp tùy từng tỉnh/thành phố.",
            "Thời hạn hiệu lực của giấy phép: 12 tháng kể từ ngày cấp (được gia hạn tối đa 2 lần).",
          ],
        },
        {
          heading: "3. Các lưu ý quan trọng về lộ giới & chỉ giới xây dựng",
          text: "Mặt tiền nhà phải tuân thủ nghiêm ngặt mật độ xây dựng và khoảng lùi theo quy hoạch đường phố. Gia chủ tuyệt đối không được xây dựng vượt quá chỉ giới đỏ hoặc vi phạm chiều cao tầng cho phép trong chứng chỉ quy hoạch.",
        },
      ],
      keyTakeaway: "Lời khuyên: Nộp hồ sơ xin phép trước ngày dự định khởi công ít nhất 30 ngày để chủ động thời gian chuẩn bị vật tư và làm việc với các bên thi công.",
    },
  },
  {
    slug: "kinh-nghiem-tinh-toan-mat-do-xay-dung-khu-dat",
    title: "Bí quyết tính chính xác diện tích & mật độ xây dựng cho nhà phố",
    category: "Dự toán & Vật tư",
    publishDate: "10/02/2026",
    readTime: "6 phút đọc",
    author: "KTS. Lê Thị Mai",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    summary: "Cách phân biệt diện tích đất, diện tích xây dựng sàn, hệ số sử dụng đất và cách tính diện tích móng mái chuẩn xác khi lập dự toán.",
    content: {
      intro: "Một trong những nguyên nhân khiến dự toán chi phí nhà ở bị chênh lệch lớn so với thực tế là do chủ nhà chưa nắm rõ cách quy đổi diện tích xây dựng từ diện tích đất.",
      sections: [
        {
          heading: "1. Công thức tính diện tích sàn xây dựng quy đổi",
          text: "Thông thường diện tích tính tiền thi công thô và hoàn thiện được tính bằng tổng diện tích các phần có hệ số quy đổi:",
          bullets: [
            "Diện tích phần Móng: Tính từ 30% - 50% diện tích trệt (móng băng/móng cọc).",
            "Diện tích Tầng trệt & Tầng lầu: Tính 100% diện tích sàn.",
            "Diện tích Sân thượng / Ban công có mái: Tính 70% - 80% diện tích.",
            "Diện tích Mái bằng / Mái Thái: Tính từ 30% - 70% diện tích tùy vật liệu mái.",
          ],
        },
        {
          heading: "2. Mật độ xây dựng cho phép theo diện tích đất",
          text: "Mật độ xây dựng giảm dần khi diện tích lô đất tăng lên. Với lô đất hẹp dưới 50m², mật độ xây dựng được phép đạt 100%. Lô đất từ 100m² mật độ tối đa khoảng 80%.",
        },
      ],
      keyTakeaway: "Bắt đầu khảo sát trên ứng dụng để hệ thống tự động quy đổi diện tích sàn chuẩn xác theo đúng quy chuẩn kiến trúc hiện hành.",
    },
  },
  {
    slug: "huong-dan-chon-gach-xay-va-xi-mang-chat-luong",
    title: "Hướng dẫn chọn xi măng, thép & gạch xây cho phần thô kiên cố",
    category: "Dự toán & Vật tư",
    publishDate: "28/01/2026",
    readTime: "8 phút đọc",
    author: "Kỹ sư Trần Đức Trọng",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80",
    summary: "Phân biệt các thương hiệu thép xây dựng, loại xi măng đổ bê tông và kinh nghiệm kiểm tra gạch tuynel chất lượng trước khi nhận hàng.",
    content: {
      intro: "Vật tư phần thô như thép, xi măng, gạch tuynel và đá xây dựng quyết định trực tiếp tới khả năng chịu lực và độ bền vững của ngôi nhà trong hàng chục năm.",
      sections: [
        {
          heading: "1. Tiêu chuẩn chọn Thép xây dựng (Hòa Phát, Pomina, Việt Nhật)",
          text: "Nên ưu tiên các thương hiệu thép chính hãng có tem mác rõ ràng. Thép thanh phi 10 đến phi 25 dùng cho cột dầm móng cần đạt chuẩn gân nổi rõ, không bị rỉ sét mục.",
        },
        {
          heading: "2. Phân biệt Xi măng xây tô và Xi măng đổ bê tông",
          text: "Nên tách biệt loại xi măng dùng cho kết cấu (PCB40) và loại dùng cho xây tô trát (PCB30). Điều này giúp vừa bảo đảm cường độ chịu nén của bê tông vừa giúp bề mặt trát mịn màng không nứt chân chim.",
        },
      ],
      keyTakeaway: "Chủ nhà nên theo dõi biến động giá vật tư niêm yết trên ứng dụng để chủ động đàm phán với đại lý vật liệu xây dựng local.",
    },
  },
  {
    slug: "phong-thuy-bat-trach-trong-thiet-ke-nha-o",
    title: "Ứng dụng Phong thủy Bát Trạch bố trí hướng cửa, bếp & phòng ngủ",
    category: "Phong thủy xây dựng",
    publishDate: "18/01/2026",
    readTime: "5 phút đọc",
    author: "Chuyên gia Phong Thủy Lý Văn Hùng",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    summary: "Nguyên tắc 'Tọa xống Hướng cát' trong Bát Trạch, cách xác định Tây Tứ Mệnh và Đông Tứ Mệnh khi chọn hướng nhà phù hợp tuổi gia chủ.",
    content: {
      intro: "Phong thủy Bát Trạch là phương pháp truyền thống giúp gia chủ xác định các hướng hài hòa với năng lượng tuổi mệnh, tạo cảm giác an tâm và thoải mái khi sinh sống.",
      sections: [
        {
          heading: "1. Đông Tứ Mệnh và Tây Tứ Mệnh",
          text: "Tuổi gia chủ được quy ra Quẻ Cung Mệnh. Nhóm Đông Tứ Mệnh hợp các hướng Đông, Nam, Đông Nam, Bắc. Nhóm Tây Tứ Mệnh hợp các hướng Tây, Tây Bắc, Tây Nam, Đông Bắc.",
        },
        {
          heading: "2. Bố trí Cửa chính, Bếp và Phòng ngủ",
          text: "Cửa chính nên mở về hướng Sinh Khí hoặc Diên Niên. Bếp nấu áp dụng nguyên tắc 'Tọa xống Hướng cát' - tức đặt ở cung hướng xấu nhưng mặt bếp nhìn về hướng tốt.",
        },
      ],
      keyTakeaway: "Hãy dùng công cụ tra cứu phong thủy Bát Trạch trên website để xem đánh giá chi tiết theo năm sinh của bạn.",
    },
  },
];

export const ArticlesService = {
  getArticles(): Article[] {
    return ARTICLES_DATA;
  },

  getArticleBySlug(slug: string): Article | undefined {
    return ARTICLES_DATA.find((a) => a.slug === slug);
  },

  getArticlesByCategory(category: string): Article[] {
    if (!category || category === "Tất cả") return ARTICLES_DATA;
    return ARTICLES_DATA.filter((a) => a.category === category);
  },
};
