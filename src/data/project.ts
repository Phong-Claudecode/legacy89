// Một phần số liệu mô tả chung (chủ đầu tư, quy mô, tên phân khu, tiện ích) lấy từ nguồn
// tham khảo ngoài — CHƯA được Anh Thuận Group xác nhận trực tiếp với chủ đầu tư, xem ghi chú
// nguồn trong tai-lieu/thong-tin-du-an.md mục 11. Giá bán, chính sách, pháp lý, diện tích/mặt
// tiền từng lô vẫn giữ "CẦN XÁC NHẬN" vì chưa rõ thuộc phần nào trong số lô của Anh Thuận Group.

export const project = {
  name: "Legacy 89",
  location: "Mỹ Hào, Hưng Yên",
  distributor: "Anh Thuận Group",
  distributorRole: "Đơn vị phát triển & phân phối",
  distributorNote: "Anh Thuận Group — đơn vị phát triển & phân phối",
  // Pháp nhân đứng tên đơn vị phát triển & phân phối (KHÔNG phải chủ đầu tư toàn dự án).
  distributorEntity: "Công ty CP Đầu tư đô thị Anh Thuận Group",
  // Chủ đầu tư chính của toàn bộ dự án — nguồn ngoài, xem tai-lieu/thong-tin-du-an.md mục 11.
  developerName: "Công ty CP Đầu tư Dịch vụ Hưng Hải (HUNGHAI., JSC)",
  developerShortName: "Hưng Hải",
  developerRole: "Chủ đầu tư dự án",
  // Đơn vị thi công hợp tác với Anh Thuận Group — anh Phong cung cấp 29/11/2026, xem
  // tai-lieu/thong-tin-du-an.md mục 15. Tên pháp nhân đầy đủ CẦN XÁC NHẬN, dùng tạm tên
  // hiển thị trên logo do Licogi 18.3 cung cấp.
  contractorName: "LICOGI 18.3",
  contractorShortName: "Licogi 18.3",
  contractorRole: "Đơn vị thi công",
  hotline: "0967.210.888",
  zalo: "0967.210.888",
  // Anh Phong cung cấp 01/12/2026, xem tai-lieu/thong-tin-du-an.md mục 20.
  email: "admin.anhthuangroup@gmail.com",
  officeAddress: "Tòa nhà Anh Thuận, 218 KĐT Phúc Thành, Phường Mỹ Hào, Hưng Yên",
  // Anh Phong cung cấp 01/12/2026, sửa lại 01/12/2026 (8h30–16h30 → 8h00–17h30), xem mục 20.
  workingHours: "8h00 – 17h30",
  tagline: "Cùng Chia Sẻ - Cùng Thành Công",
  // Tra cứu mã số thuế trên masothue.com (nguồn Tổng cục Thuế) do anh Phong cung cấp link
  // 01/12/2026, xem tai-lieu/thong-tin-du-an.md mục 19. Tên công ty + địa chỉ khớp đúng dữ liệu
  // đã có — "Ngày hoạt động" trên tra cứu là 2017-10-09, lấy năm làm foundedYear.
  foundedYear: "2017",
  taxCode: "0901020869",
  // Số lô Anh Thuận Group nhận bàn giao tại Legacy 89 — anh Phong yêu cầu bỏ số tuyệt đối "200 lô",
  // chỉ ghi theo tỷ lệ phần trăm (01/12/2026), xem mục 20.
  lotsDeal: "khoảng 65% số lô liền kề & shophouse của dự án",
  // Cam kết tiến độ xây dựng/bàn giao giữa Anh Thuận Group và Licogi 18.3 — anh Phong cung cấp
  // 01/12/2026, xem mục 20. Điều kiện cụ thể từng đợt thanh toán vẫn CẦN XÁC NHẬN riêng.
  handoverCommitment: "Cam kết xây dựng & bàn giao nhà trong 260 ngày kể từ ngày mở bán",
};

// Lĩnh vực hoạt động của Anh Thuận Group (không chỉ riêng dự án Legacy 89) — anh Phong cung cấp
// 01/12/2026, xem tai-lieu/thong-tin-du-an.md mục 20.
export const businessFields = [
  {
    title: "Đầu tư và phát triển dự án",
    description: "Tham gia đầu tư, chuyển nhượng và mua bán các dự án bất động sản tại Hưng Yên.",
  },
  {
    title: "Phân phối và môi giới nhà ở",
    description:
      "Phân phối nhà liền kề, shophouse, nhà ở thương mại và nhà ở xã hội. Đội ngũ hỗ trợ khách từ khâu tìm hiểu đến hoàn thiện hồ sơ.",
  },
  {
    title: "Bất động sản công nghiệp",
    description:
      "Tư vấn, môi giới và cho thuê đất, nhà xưởng tại các khu công nghiệp trong tỉnh Hưng Yên. Khách hàng gồm doanh nghiệp trong nước và nhà đầu tư nước ngoài.",
  },
  {
    title: "Chuyển nhượng",
    description: "Kết nối nhu cầu mua bán thứ cấp minh bạch, đúng quy định.",
  },
];

// Quy trình "một đầu mối duy nhất" Anh Thuận Group cam kết với khách hàng tại Legacy 89.
export const serviceSteps = [
  { title: "Tư vấn và bán hàng trực tiếp", description: "Thông tin rõ ràng, chính sách nhất quán." },
  { title: "Xây dựng và bàn giao nhà", description: "Thi công bài bản, đúng tiến độ đã cam kết." },
  { title: "Hỗ trợ thủ tục cấp sổ", description: "Đồng hành cùng khách cho đến khi hoàn tất." },
];

// Giá trị cốt lõi Anh Thuận Group theo đuổi.
export const coreValues = [
  { title: "Minh bạch", description: "Công bố rõ thông tin sản phẩm, giá và tiến độ." },
  {
    title: "Đồng hành",
    description: "Giúp khách hàng hiểu đúng quyết định của mình, không chỉ để bán được một sản phẩm.",
  },
  { title: "Cam kết tiến độ", description: "Chịu trách nhiệm đến lúc bàn giao, không dừng lại ở hợp đồng." },
  { title: "Cùng chia sẻ, cùng thành công", description: "Khách hàng, đối tác và đội ngũ cùng phát triển." },
];

export const vision =
  "Trở thành đơn vị bất động sản uy tín hàng đầu Hưng Yên ở cả hai mảng: giúp các gia đình an cư trên mảnh đất mình chọn, và giúp doanh nghiệp tìm được nơi đặt nhà máy phù hợp.";

export const paymentProgress = [
  { step: "Đặt cọc giữ chỗ", note: "CẦN XÁC NHẬN tỷ lệ, điều kiện" },
  { step: "Ký hợp đồng mua bán", note: "CẦN XÁC NHẬN tỷ lệ, thời điểm" },
  { step: "Các đợt thanh toán theo tiến độ", note: "CẦN XÁC NHẬN lịch thanh toán" },
  { step: "Bàn giao & ra sổ", note: `${project.handoverCommitment} — điều kiện ra sổ cụ thể CẦN XÁC NHẬN` },
];

export const quickStats = [
  { label: "Quy mô", value: "9,3 ha" },
  { label: "Loại hình", value: "Liền kề, shophouse, biệt thự song lập, chung cư" },
  { label: "Đơn vị phát triển & phân phối", value: project.distributorEntity },
  { label: "Bàn giao dự kiến", value: "Quý 3/2028" },
];

export const distances = [
  { place: "Chợ Bao Bì", value: "0,3 km" },
  { place: "Bệnh viện Đa khoa Phố Nối", value: "0,6 km" },
  { place: "KCN Thăng Long & Phố Nối B", value: "1,5 km" },
  { place: "Trung tâm Hà Nội", value: "~30 km" },
];

// Tên 4 phân khu lấy theo cách gọi chung của thị trường cho dự án Legacy 89 (nguồn tham khảo
// ngoài, xem ghi chú trong tai-lieu/thong-tin-du-an.md). Diện tích/mặt tiền/số tầng để
// CẦN XÁC NHẬN vì còn phụ thuộc đúng phần nào trong số lô thuộc về Anh Thuận Group.
export const subZones = [
  {
    id: "elite",
    name: "The Elite Collection",
    productType: "Shophouse",
    area: "CẦN XÁC NHẬN",
    frontage: "CẦN XÁC NHẬN",
    floors: "CẦN XÁC NHẬN",
  },
  {
    id: "greenia",
    name: "The Greenia Collection",
    productType: "Liền kề",
    area: "CẦN XÁC NHẬN",
    frontage: "CẦN XÁC NHẬN",
    floors: "CẦN XÁC NHẬN",
  },
  {
    id: "signature",
    name: "The Signature Collection",
    productType: "Shopvilla",
    area: "CẦN XÁC NHẬN",
    frontage: "CẦN XÁC NHẬN",
    floors: "CẦN XÁC NHẬN",
  },
  {
    id: "villa",
    name: "Biệt thự song lập",
    productType: "Biệt thự",
    area: "CẦN XÁC NHẬN",
    frontage: "CẦN XÁC NHẬN",
    floors: "CẦN XÁC NHẬN",
  },
];

// Chung cư không nằm trong "4 phân khu chính" theo quy hoạch — tách riêng cho trang /chung-cu-signature.
export const apartmentTower = {
  name: "Chung cư Legacy 89",
  productType: "Căn hộ chung cư (2 tòa)",
};

export const amenities = [
  { label: "Hồ cảnh quan", value: "Whispering Lake" },
  { label: "Vườn & công viên trung tâm", value: "Four Seasons Garden" },
  { label: "Trung tâm thương mại", value: "Khối đế thương mại nội khu" },
  { label: "Khu vui chơi trẻ em", value: "Rainbow Kids Zone" },
  { label: "Khu thể thao ngoài trời", value: "Elite Outdoor Sports Arena" },
  { label: "Câu lạc bộ cộng đồng", value: "Club House" },
];

export const legalDocs = [
  { name: "Văn bản chấp thuận chủ trương đầu tư", ref: "CẦN XÁC NHẬN số hiệu, ngày" },
  { name: "Quyết định giao đất", ref: "CẦN XÁC NHẬN số hiệu, ngày" },
  { name: "Giấy phép xây dựng", ref: "CẦN XÁC NHẬN số hiệu, ngày" },
  { name: "Văn bản đủ điều kiện bán hàng", ref: "CẦN XÁC NHẬN số hiệu, ngày" },
];

export const progressUpdate = {
  date: "CẦN XÁC NHẬN",
  note: "Ảnh/video tiến độ thi công mới nhất sẽ cập nhật khi có từ chủ đầu tư.",
};

export const faqs = [
  {
    q: "Legacy 89 có sổ đỏ không?",
    a: "CẦN XÁC NHẬN theo văn bản pháp lý chính thức từ chủ đầu tư trước khi đăng công khai.",
  },
  {
    q: "Vay mua Legacy 89 ngân hàng nào hỗ trợ?",
    a: "CẦN XÁC NHẬN chính sách liên kết ngân hàng hiện hành.",
  },
  {
    q: "Dự kiến bàn giao khi nào?",
    a: "CẦN XÁC NHẬN theo tiến độ thực tế của chủ đầu tư.",
  },
  {
    q: "Anh Thuận Group có phải chủ đầu tư dự án không?",
    a: `Không. Anh Thuận Group là đơn vị phát triển & phân phối, đã mua lại ${project.lotsDeal} và có toàn quyền bán hàng, xây dựng, ra sổ, bàn giao cho khách đối với các lô này.`,
  },
];
