export const SITE_CONFIG = {
  name: "Xây Nhà",
  tagline: "Tư vấn xây dựng uy tín",
  description: "Phân tích khu đất, gợi ý mẫu nhà, tính khối lượng vật tư, dự toán chi phí và tư vấn phong thủy đầy đủ theo nhu cầu của bạn.",
  contactPhone: "0908 123 456",
  contactEmail: "lienhe@xaynha.vn",
  address: "Tòa nhà Innovation, TP. Hồ Chí Minh",
};

export const NAV_LINKS = [
  { name: "Trang chủ", href: "/" },
  { name: "Khảo sát", href: "/khao-sat" },
  { name: "Mẫu nhà", href: "/mau-nha" },
  { name: "Dự toán", href: "/du-toan" },
  { name: "Cẩm nang", href: "/cam-nang" },
];

export const FOOTER_QUICK_LINKS = [
  { name: "Khảo sát xây nhà", href: "/khao-sat" },
  { name: "Danh sách mẫu nhà", href: "/mau-nha" },
  { name: "Dự toán chi phí", href: "/du-toan" },
  { name: "Danh mục vật tư", href: "/vat-tu" },
  { name: "Cẩm nang xây dựng", href: "/cam-nang" },
  { name: "Xem phong thủy", href: "/phong-thuy" },
  { name: "Kế hoạch thi công", href: "/ke-hoach-thi-cong" },
  { name: "Liên hệ tư vấn", href: "/lien-he" },
];

export const ARCHITECTURAL_STYLES = [
  { id: "modern", name: "Hiện đại", desc: "Đường nét vuông vắn, không gian mở, lấy sáng tự nhiên" },
  { id: "neoclassical", name: "Tân cổ điển", desc: "Sang trọng, đường nét phào chỉ mềm mại, đối xứng" },
  { id: "minimalist", name: "Tối giản (Japandi)", desc: "Tinh tế, mộc mạc, tập trung vào công năng" },
  { id: "thai_roof", name: "Mái Thái", desc: "Mái dốc thoát nước tốt, mát mẻ, quen thuộc" },
  { id: "townhouse", name: "Nhà phố hiện đại", desc: "Tối ưu mặt tiền hẹp, thông tầng thoáng mát" },
  { id: "villa", name: "Biệt thự sân vườn", desc: "Rộng rãi, xanh mát, đẳng cấp" },
  { id: "single_story", name: "Nhà cấp 4 mái Nhật", desc: "Tiết kiệm chi phí, sinh hoạt thuận tiện" },
];

export const FEATURED_PROJECTS = [
  {
    id: "proj-1",
    title: "Biệt thự Sân vườn Villa An Phú",
    category: "Biệt thự",
    location: "Thủ Đức, TP. Hồ Chí Minh",
    area: "350 m²",
    floors: "2 tầng",
    style: "Hiện đại",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    completionYear: "2025",
  },
  {
    id: "proj-2",
    title: "Nhà phố Thông tầng Hiện đại",
    category: "Nhà phố",
    location: "Quận 7, TP. Hồ Chí Minh",
    area: "210 m²",
    floors: "3 tầng",
    style: "Tối giản",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    completionYear: "2025",
  },
  {
    id: "proj-3",
    title: "Nhà mái Thái Tân Cổ Điển",
    category: "Mái Thái",
    location: "Biên Hòa, Đồng Nai",
    area: "180 m²",
    floors: "2 tầng",
    style: "Tân cổ điển",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    completionYear: "2026",
  },
  {
    id: "proj-4",
    title: "Nhà Cấp 4 Mái Nhật Sân Vườn",
    category: "Nhà cấp 4",
    location: "Dĩ An, Bình Dương",
    area: "140 m²",
    floors: "1 tầng",
    style: "Hiện đại",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    completionYear: "2026",
  },
];

export const TESTIMONIALS = [
  {
    id: "t1",
    name: "Anh Nguyễn Văn Hùng",
    role: "Chủ đầu tư nhà phố 3 tầng tại Bình Thạnh",
    rating: 5,
    comment: "Nhờ nền tảng Xây Nhà Thông Minh phân tích khu đất 5x16m, gia đình tôi đã chọn được đúng mẫu nhà vừa vặn ngân sách 1.4 tỷ. Dự toán vật tư chính xác đến 95%.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "t2",
    name: "Chị Trần Thị Thanh Mai",
    role: "Chủ biệt thự 2 tầng tại Cần Thơ",
    rating: 5,
    comment: "Tính năng tư vấn phong thủy Bát Trạch cực kỳ trực quan, giúp tôi xác định hướng bếp và cửa chính chuẩn theo tuổi chồng mà không tốn chi phí thuê thầy.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "t3",
    name: "KTS. Lê Hoàng Nam",
    role: "Giám đốc Công ty Kiến trúc Xây dựng",
    rating: 5,
    comment: "Công cụ này giúp đội ngũ KTS của chúng tôi lập phương án sơ bộ cho khách hàng chỉ trong 3 phút thay vì 3 ngày như trước đây. Rất chuyên nghiệp!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
];

export const KNOWLEDGE_POSTS = [
  {
    id: "b1",
    title: "Kinh nghiệm tính mật độ xây dựng chuẩn quy hoạch 2026",
    category: "Quy hoạch & Pháp lý",
    excerpt: "Hướng dẫn chi tiết cách tính diện tích được phép xây dựng tối đa trên khu đất theo quy chuẩn xây dựng Việt Nam.",
    date: "25/08/2026",
    readTime: "5 phút đọc",
    thumbnail: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "b2",
    title: "Bảng giá vật tư xây dựng thô biến động theo tháng",
    category: "Dự toán & Vật tư",
    excerpt: "Cập nhật đơn giá xi măng, thép, cát vàng, gạch tuynel tại khu vực phía Nam năm 2026.",
    date: "22/08/2026",
    readTime: "7 phút đọc",
    thumbnail: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "b3",
    title: "Ứng dụng phong thủy Bát Trạch trong thiết kế nhà phố",
    category: "Phong thủy xây dựng",
    excerpt: "Cách tra cứu Cung Mệnh, Đông Tứ Trạch / Tây Tứ Trạch để bố trí phòng khách, bếp và phòng ngủ vượng khí.",
    date: "18/08/2026",
    readTime: "6 phút đọc",
    thumbnail: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
  },
];
