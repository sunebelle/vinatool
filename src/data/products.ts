export interface ProductComment {
  id: string;
  userName: string;
  rating: number;
  date: string;
  content: string;
}

export interface ProductSpec {
  name: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  code: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  categorySlug: string;
  categoryName: string;
  description: string;
  specs: ProductSpec[];
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  comments: ProductComment[];
  relatedProductIds: string[];
  relatedArticleIds: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  imageUrl: string;
  description: string;
  shortCut: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "cat-1",
    name: "Máy Dùng Pin",
    slug: "may-dung-pin",
    icon: "Battery",
    imageUrl: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=300",
    shortCut: 'MDP',
    description: "Các dòng máy khoan, vặn vít, mài cắt sử dụng pin Lithium-ion cao cấp tiện lợi, linh hoạt và mạnh mẽ.",
  },
  {
    id: "cat-2",
    name: "Máy Dùng Điện",
    slug: "may-dung-dien",
    icon: "Zap",
    imageUrl: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=300",
    shortCut: 'MDĐ',
    description: "Động cơ cắm điện trực tiếp 220V hoạt động liên tục bền bỉ, công suất tối đa cho thợ chuyên nghiệp.",
  },
  {
    id: "cat-3",
    name: "Máy Dùng Hơi",
    slug: "may-dung-hoi",
    icon: "Wind",
    imageUrl: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=300",
    shortCut: 'MDH',
    description: "Thiết bị dùng khí nén từ máy nén khí: súng xiết bu lông, súng đinh, súng phun sơn hiệu năng cao.",
  },
  {
    id: "cat-4",
    name: "Công Cụ Đồ Nghề",
    slug: "cong-cu-do-nghe",
    icon: "Wrench",
    imageUrl: "https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&q=80&w=300",
    shortCut: 'CC',
    description: "Bộ cờ lê, mỏ lết, kìm, búa, tô vít tay cầm bọc cao su chống trượt tiện lợi cho gia đình và nhà xưởng.",
  },
  {
    id: "cat-5",
    name: "Dụng Cụ Tiêu Hao",
    slug: "dung-cu-tieu-hao",
    icon: "Flame",
    imageUrl: "https://images.unsplash.com/photo-1608613304899-ea8098577e38?auto=format&fit=crop&q=80&w=300",
    shortCut: 'DC',
    description: "Mũi khoan, lưỡi cắt, giấy ráp, que hàn và đĩa mài có độ hao mòn cao nhưng chịu nhiệt cực tốt.",
  },
  {
    id: "cat-6",
    name: "Dụng Cụ Bảo Hộ",
    slug: "dung-cu-bao-ho",
    icon: "ShieldAlert",
    imageUrl: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=300",
    shortCut: 'DCBH',
    description: "Kính bảo hộ, găng tay chống cắt, quần áo bảo hộ chống cháy, mũ công trình và giày mũi sắt chống đinh.",
  },
  {
    id: "cat-7",
    name: "Thiết Bị Dụng Cụ Đo",
    slug: "thiet-bi-dung-cu-do",
    icon: "Gauge",
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=300",
    shortCut: 'TB',
    description: "Thước cuộn thép, thước kẹp điện tử, máy cân bằng laser và các dòng máy dò kim loại, máy dò dây điện âm tường.",
  },
  {
    id: "cat-8",
    name: "Phụ Kiện",
    slug: "phu-kien",
    icon: "Layers",
    imageUrl: "https://images.unsplash.com/photo-1597423498219-04418210827d?auto=format&fit=crop&q=80&w=300",
    shortCut: 'PK',
    description: "Đế sạc pin nhanh, hộp đựng đồ nghề chuyên dụng, các đầu chuyển đổi và phụ tùng thay thế chính hãng.",
  },
];

export const PRODUCTS: Product[] = [
  // Máy dùng pin
  {
    id: "p-1",
    name: "Máy Khoan Động Lực Dùng Pin Makita DHP485Z",
    code: "MKT-DHP485Z",
    price: 2150000,
    originalPrice: 2600000,
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400",
    images: [
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1572982449339-a867c46f45b3?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1534224039826-c7a0dea0e66a?auto=format&fit=crop&q=80&w=400",
    ],
    categorySlug: "may-dung-pin",
    categoryName: "Máy Dùng Pin",
    description: "Máy khoan động lực dùng pin Makita DHP485Z là sản phẩm thế hệ mới từ Makita Nhật Bản, trang bị động cơ không chổi than (BL Motor) giúp tiết kiệm pin hiệu quả và tăng tuổi thọ máy lên gấp 2 lần. Máy tích hợp 3 chức năng: Khoan búa, Khoan thường và Bắt vít với lực vặn tối đa 50Nm, lý tưởng cho thi công nội thất, công trình và sửa chữa dân dụng.",
    specs: [
      { name: "Điện thế pin", value: "18V Lithium-Ion" },
      { name: "Động cơ", value: "Không chổi than (Brushless)" },
      { name: "Tốc độ không tải", value: "Cao: 0-1,900 vòng/phút; Thấp: 0-500 vòng/phút" },
      { name: "Lực vặn tối đa", value: "Cứng: 50 N.m; Mềm: 27 N.m" },
      { name: "Khả năng khoan", value: "Tường: 13mm; Thép: 13mm; Gỗ: 38mm" },
      { name: "Trọng lượng", value: "1.4 kg (chưa sạc)" },
    ],
    rating: 4.8,
    reviewsCount: 34,
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
    comments: [
      { id: "c1", userName: "Trần Anh Tuấn", rating: 5, date: "10/08/2026", content: "Máy chạy cực êm, động cơ không chổi than rất tiết kiệm pin. Đã test khoan tường gạch rất ngọt!" },
      { id: "c2", userName: "Nguyễn Văn Hùng", rating: 4, date: "02/08/2026", content: "Máy nhẹ, cầm chắc tay. Điểm trừ là không kèm sẵn pin sạc trong hộp đựng, phải mua thêm lẻ." },
    ],
    relatedProductIds: ["p-2", "p-8"],
    relatedArticleIds: ["art-1", "art-3"],
  },
  {
    id: "p-2",
    name: "Máy Khoan Búa Dùng Pin Bosch GBH 180-LI",
    code: "BSH-GBH180LI",
    price: 3890000,
    originalPrice: 4500000,
    image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=400",
    images: [
      "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=400",
    ],
    categorySlug: "may-dung-pin",
    categoryName: "Máy Dùng Pin",
    description: "Máy khoan búa dùng pin Bosch GBH 180-LI mang lại sự cơ động tuyệt vời và sức mạnh tương đương máy khoan dùng điện trực tiếp. Với lực đập lên tới 2.0J, sản phẩm này chuyên dụng để khoan bê tông cốt thép, đục phá tường nhẹ mà không tốn công kéo dây điện rườm rà quanh công trình.",
    specs: [
      { name: "Điện thế pin", value: "18V Lithium-Ion" },
      { name: "Lực đập", value: "2.0 J" },
      { name: "Tỷ lệ đập ở tốc độ định mức", value: "0 - 5,100 lần/phút" },
      { name: "Tốc độ định mức", value: "0 - 1,800 vòng/phút" },
      { name: "Đầu kẹp", value: "SDS Plus" },
      { name: "Khả năng khoan bê tông", value: "4 - 20 mm" },
    ],
    rating: 4.9,
    reviewsCount: 19,
    inStock: true,
    isFeatured: true,
    comments: [
      { id: "c3", userName: "Lê Minh Quốc", rating: 5, date: "12/08/2026", content: "Lực búa đập mạnh tương đương máy cắm điện. Rất hài lòng vì đỡ phải kéo dây trên giàn giáo." },
    ],
    relatedProductIds: ["p-1", "p-8"],
    relatedArticleIds: ["art-1"],
  },

  // Máy dùng điện
  {
    id: "p-3",
    name: "Máy Cắt Sắt Bàn Bosch GCO 220 Professional",
    code: "BSH-GCO220",
    price: 2850000,
    originalPrice: 3200000,
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400",
    images: ["https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400"],
    categorySlug: "may-dung-dien",
    categoryName: "Máy Dùng Điện",
    description: "Dòng máy cắt sắt để bàn công suất lớn 2200W mạnh mẽ. Thiết kế cải tiến với hệ thống lò xo nâng đỡ nhẹ nhàng, tấm chắn tia lửa an toàn giúp giảm tải tối đa cho người đứng thao tác cắt thép hộp, ống sắt, thanh ray liên tục.",
    specs: [
      { name: "Công suất", value: "2,200 W" },
      { name: "Điện áp", value: "220-240V ~ 50/60Hz" },
      { name: "Đường kính lưỡi cắt", value: "355 mm" },
      { name: "Tốc độ không tải", value: "3,800 vòng/phút" },
      { name: "Khả năng cắt chữ L", value: "130 x 130 mm" },
      { name: "Trọng lượng", value: "15.0 kg" },
    ],
    rating: 4.7,
    reviewsCount: 22,
    inStock: true,
    isFeatured: false,
    comments: [],
    relatedProductIds: ["p-4"],
    relatedArticleIds: ["art-2"],
  },
  {
    id: "p-4",
    name: "Máy Cưa Đĩa Cầm Tay Makita 5806B",
    code: "MKT-5806B",
    price: 1980000,
    originalPrice: 2250000,
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=400",
    images: ["https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=400"],
    categorySlug: "may-dung-dien",
    categoryName: "Máy Dùng Điện",
    description: "Thiết kế chuẩn mực cho giới thợ mộc công trình. Động cơ bền bỉ truyền thống của dòng Makita Nhật Bản. Mặt đế bằng thép chịu lực cao giúp những nhát cưa thẳng tắp, không bị rung lắc. Độ sâu cắt tối đa 66mm ở góc 90 độ.",
    specs: [
      { name: "Công suất", value: "1,050 W" },
      { name: "Đường kính lưỡi", value: "185 mm" },
      { name: "Khả năng cắt tối đa", value: "Góc 90 độ: 66mm; Góc 45 độ: 44mm" },
      { name: "Tốc độ không tải", value: "4,700 vòng/phút" },
      { name: "Trọng lượng", value: "3.5 kg" },
    ],
    rating: 4.6,
    reviewsCount: 15,
    inStock: true,
    isFeatured: true,
    comments: [
      { id: "c4", userName: "Nguyễn Văn Bảo", rating: 5, date: "22/07/2026", content: "Cưa gỗ cực khỏe và ổn định. Thợ mộc dùng con này bao bền luôn." },
    ],
    relatedProductIds: ["p-3"],
    relatedArticleIds: ["art-2"],
  },

  // Máy dùng hơi
  {
    id: "p-5",
    name: "Súng Xiết Bu Lông Khí Nén Firebird FB-2200P",
    code: "FRB-FB2200P",
    price: 4200000,
    originalPrice: 4800000,
    image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=400",
    images: ["https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=400"],
    categorySlug: "may-dung-hoi",
    categoryName: "Máy Dùng Hơi",
    description: "Súng bắn bulông bằng khí nén 1 inch Firebird chuyên nghiệp cho các tiệm sửa chữa lốp xe tải nặng, gara ô tô và các ngành lắp ráp cơ khí hạng nặng. Lực xiết cực đại 2200Nm giúp xiết chặt và tháo gỡ cực nhanh những loại ốc rỉ sét lớn nhất.",
    specs: [
      { name: "Cỡ đầu lắp khẩu", value: "1 inch" },
      { name: "Lực xiết tối đa", value: "2,200 N.m" },
      { name: "Khả năng xiết bu lông", value: "Tối đa 38 mm" },
      { name: "Áp lực khí khuyên dùng", value: "8 - 12 bar" },
      { name: "Trọng lượng", value: "7.1 kg" },
    ],
    rating: 4.8,
    reviewsCount: 12,
    inStock: true,
    comments: [],
    relatedProductIds: ["p-6"],
    relatedArticleIds: [],
  },
  {
    id: "p-6",
    name: "Súng Bắn Đinh Cuộn Khí Nén Makita AN902",
    code: "MKT-AN902",
    price: 5200000,
    originalPrice: 6000000,
    image: "https://images.unsplash.com/photo-1597423498219-04418210827d?auto=format&fit=crop&q=80&w=400",
    images: ["https://images.unsplash.com/photo-1597423498219-04418210827d?auto=format&fit=crop&q=80&w=400"],
    categorySlug: "may-dung-hoi",
    categoryName: "Máy Dùng Hơi",
    description: "Makita AN902 có cơ chế bắn đinh cuộn bằng áp lực khí nén mạnh mẽ, hỗ trợ cỡ đinh từ 45-90mm. Thích hợp cho lắp ráp pallet gỗ, thi công khung sàn nhà gỗ, các cấu trúc vách chịu lực cực kỳ nhanh chóng và tiết kiệm sức lao động.",
    specs: [
      { name: "Áp lực vận hành", value: "4.9 - 8.3 bar" },
      { name: "Chiều dài đinh hỗ trợ", value: "45 - 90 mm" },
      { name: "Dung lượng chứa đinh", value: "150 - 300 đinh" },
      { name: "Đường kính thân đinh", value: "2.5 - 3.8 mm" },
      { name: "Trọng lượng", value: "3.2 kg" },
    ],
    rating: 4.5,
    reviewsCount: 8,
    inStock: true,
    comments: [],
    relatedProductIds: ["p-5"],
    relatedArticleIds: [],
  },

  // Công cụ đồ nghề
  {
    id: "p-7",
    name: "Bộ Dụng Cụ Cầm Tay Đa Năng 150 Món Kingtony 9503MR",
    code: "KTN-9503MR",
    price: 3650000,
    originalPrice: 4100000,
    image: "https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&q=80&w=400",
    images: ["https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&q=80&w=400"],
    categorySlug: "cong-cu-do-nghe",
    categoryName: "Công Cụ Đồ Nghề",
    description: "Bộ dụng cụ sửa chữa toàn diện 150 chi tiết từ hãng Kingtony nổi tiếng Đài Loan. Bao gồm đầy đủ tay vặn tự động, đầu tuýp 1/4 & 1/2 inch, cờ lê vòng miệng, tua vít các loại chế tạo từ hợp kim thép Chrome Vanadium cứng cáp chống gỉ sét, xếp gọn trong vali nhựa đúc.",
    specs: [
      { name: "Số lượng chi tiết", value: "150 món" },
      { name: "Chất liệu đầu tuýp", value: "Thép Chrome Vanadium (Cr-V)" },
      { name: "Kích cỡ hộp đựng", value: "480 x 380 x 100 mm" },
      { name: "Trọng lượng bộ", value: "9.5 kg" },
    ],
    rating: 5.0,
    reviewsCount: 45,
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
    comments: [
      { id: "c5", userName: "Nguyễn Minh Đức", rating: 5, date: "01/08/2026", content: "Kingtony thì chất lượng miễn bàn rồi. Bộ này mua về sửa ô tô hay việc nhà đều quá đầy đủ." },
    ],
    relatedProductIds: ["p-13"],
    relatedArticleIds: ["art-3"],
  },

  // Dụng cụ tiêu hao
  {
    id: "p-8",
    name: "Bộ Mũi Khoan & Vặn Vít Đa Năng 100 Chi Tiết Bosch X-Line",
    code: "BSH-X100",
    price: 680000,
    originalPrice: 850000,
    image: "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=400",
    images: ["https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=400"],
    categorySlug: "dung-cu-tieu-hao",
    categoryName: "Dụng Cụ Tiêu Hao",
    description: "Bộ phụ kiện tiêu hao đầy đủ nhất cho máy khoan cầm tay của bạn. Thiết kế vỏ hộp chữ X sang trọng. Gồm các mũi khoan gỗ, khoan sắt HSS, khoan tường bê tông đầu carbi chịu nhiệt cao, cùng hàng loạt đầu vặn vít 4 cạnh, lục giác, hình sao.",
    specs: [
      { name: "Số chi tiết", value: "100 món phụ kiện" },
      { name: "Mũi khoan sắt", value: "18 đầu (1-10 mm)" },
      { name: "Mũi khoan bê tông", value: "7 đầu (3-8 mm)" },
      { name: "Mũi khoan gỗ", value: "7 đầu (3-10 mm)" },
      { name: "Đầu vặn vít ngắn/dài", value: "40 chi tiết đầu từ tính" },
    ],
    rating: 4.7,
    reviewsCount: 68,
    inStock: true,
    comments: [],
    relatedProductIds: ["p-1", "p-2"],
    relatedArticleIds: [],
  },

  // Dụng cụ bảo hộ
  {
    id: "p-9",
    name: "Giày Bảo Hộ Lao Động Thể Thao Safety Jogger Raptor S1P",
    code: "SJG-RAPTOR",
    price: 1150000,
    originalPrice: 1350000,
    image: "https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&q=80&w=400",
    images: ["https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&q=80&w=400"],
    categorySlug: "dung-cu-bao-ho",
    categoryName: "Dụng Cụ Bảo Hộ",
    description: "Giày bảo hộ dáng thể thao cực kỳ năng động và thoáng khí của thương hiệu Safety Jogger (Bỉ). Mũi giày bọc Composite siêu nhẹ (chịu lực va đập 200J) kết hợp đế lót Kevlar chống đinh đâm thủng, đế giày đệm túi khí chống mỏi gót khi đi cả ngày.",
    specs: [
      { name: "Tiêu chuẩn bảo hộ", value: "EN ISO 20345:2011 S1P SRC" },
      { name: "Chất liệu mũi giày", value: "Composite chống dập ngón (siêu nhẹ)" },
      { name: "Đế giày", value: "Chống đinh Kevlar, cao su chống trượt SRC" },
      { name: "Trọng lượng", value: "600 gr/chiếc (Size 41)" },
      { name: "Tính năng nổi bật", value: "Chống tĩnh điện ESD, đệm gót túi khí" },
    ],
    rating: 4.9,
    reviewsCount: 30,
    inStock: true,
    isFeatured: true,
    comments: [
      { id: "c6", userName: "Nguyễn Hoàng Nam", rating: 5, date: "15/07/2026", content: "Giày siêu nhẹ và đẹp như giày thể thao đi chơi. Rất êm chân, không bị cứng ngón chân như giày sắt cũ." },
    ],
    relatedProductIds: ["p-10"],
    relatedArticleIds: [],
  },
  {
    id: "p-10",
    name: "Mặt Nạ Phòng Độc 2 Phin Lọc 3M 6200",
    code: "3M-6200",
    price: 380000,
    originalPrice: 450000,
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=400",
    images: ["https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=400"],
    categorySlug: "dung-cu-bao-ho",
    categoryName: "Dụng Cụ Bảo Hộ",
    description: "Mặt nạ nửa mặt 2 phin lọc 3M 6200 chất liệu silicon mềm mại ôm khít khuôn mặt. Kết hợp phin lọc 3M dòng 6001 lọc sạch các hơi hữu cơ độc hại, khói sơn hàn, hóa chất công nghiệp và bụi mịn PM2.5 bảo vệ tối đa đường hô hấp.",
    specs: [
      { name: "Thương hiệu", value: "3M (Mỹ)" },
      { name: "Chất liệu", value: "Nhựa và Silicon cao cấp mềm mại" },
      { name: "Tiêu chuẩn", value: "NIOSH, EN 140:1998" },
      { name: "Loại phin lọc gắn kèm", value: "Sê-ri 3M 6000 hoặc 2000" },
    ],
    rating: 4.8,
    reviewsCount: 52,
    inStock: true,
    comments: [],
    relatedProductIds: ["p-9"],
    relatedArticleIds: [],
  },

  // Thiết bị dụng cụ đo
  {
    id: "p-11",
    name: "Máy Dò Kim Loại Và Dây Điện Âm Tường Bosch GMS 120",
    code: "BSH-GMS120",
    price: 2450000,
    originalPrice: 2900000,
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=400",
    images: [
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=400",
    ],
    categorySlug: "thiet-bi-dung-cu-do",
    categoryName: "Thiết Bị Dụng Cụ Đo",
    description: "Sản phẩm dò tìm vật thể âm tường chính xác nhất trong tầm giá. Máy dò Bosch GMS 120 tự động căn chỉnh và phát hiện nhanh chóng sắt thép, kim loại màu, kết cấu gỗ chịu lực và các đường dây điện có điện âm sâu dưới lớp vôi vữa bê tông lên tới 12cm. Giúp bạn định vị các điểm khoan an toàn tuyệt đối, tránh gây chập điện hay vỡ đường ống nước.",
    specs: [
      { name: "Độ sâu dò kim loại đen", value: "Tối đa 120 mm" },
      { name: "Độ sâu dò kim loại màu (đồng)", value: "Tối đa 80 mm" },
      { name: "Độ sâu dò dây dẫn điện", value: "Tối đa 50 mm" },
      { name: "Độ sâu dò kết cấu gỗ bên trong", value: "Tối đa 38 mm" },
      { name: "Cấp độ bảo vệ nước/bụi", value: "IP 54" },
      { name: "Nguồn cấp", value: "Pin 9V (kèm sẵn)" },
    ],
    rating: 4.7,
    reviewsCount: 26,
    inStock: true,
    isFeatured: true,
    comments: [
      { id: "c7", userName: "Lê Hữu Đạt", rating: 5, date: "09/08/2026", content: "Sản phẩm rất tốt cho dân thi công thạch cao và điện nước. Dò đúng dây điện âm tường tránh được nhiều sự cố." },
    ],
    relatedProductIds: ["p-12"],
    relatedArticleIds: ["art-3"],
  },
  {
    id: "p-12",
    name: "Máy Cân Bằng Laser 5 Tia Xanh Laisai LSG686D",
    code: "LSS-LSG686D",
    price: 1850000,
    originalPrice: 2150000,
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400",
    images: ["https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400"],
    categorySlug: "thiet-bi-dung-cu-do",
    categoryName: "Thiết Bị Dụng Cụ Đo",
    description: "Máy cân mực laser Laisai LSG686D sử dụng bóng laser xanh cường độ sáng cực mạnh, hiển thị rõ nét ngoài trời nắng gắt. Gồm 4 tia đứng, 1 tia ngang và 1 điểm dọi tâm, tự động cân bằng trong phạm vi ±3 độ kèm theo chuông báo động.",
    specs: [
      { name: "Số lượng tia phát ra", value: "5 tia xanh (4 đứng, 1 ngang)" },
      { name: "Bước sóng laser", value: "532 nm (bóng sáng xanh)" },
      { name: "Độ chính xác", value: "± 1 mm / 7 m" },
      { name: "Phạm vi làm việc", value: "25 m (không dùng thiết bị nhận tia)" },
      { name: "Trọng lượng máy", value: "1.2 kg" },
    ],
    rating: 4.6,
    reviewsCount: 14,
    inStock: true,
    comments: [],
    relatedProductIds: ["p-11"],
    relatedArticleIds: ["art-3"],
  },

  // Phụ kiện
  {
    id: "p-13",
    name: "Hộp Đựng Đồ Nghề Nhựa Cứng TSTAK DeWalt DWST17807",
    code: "DEW-DWST17807",
    price: 590000,
    originalPrice: 750000,
    image: "https://images.unsplash.com/photo-1597423498219-04418210827d?auto=format&fit=crop&q=80&w=400",
    images: ["https://images.unsplash.com/photo-1597423498219-04418210827d?auto=format&fit=crop&q=80&w=400"],
    categorySlug: "phu-kien",
    categoryName: "Phụ Kiện",
    description: "Hộp công cụ TSTAK DeWalt DWST17807 có chất liệu nhựa ABS gia cường siêu dày chống nứt vỡ dưới tải trọng nặng đè lên. Hệ thống chốt khóa kim loại bền bỉ và chốt bên hông giúp kết nối các khay hộp TSTAK xếp chồng lên nhau thành tháp dụng cụ di chuyển tiện lợi.",
    specs: [
      { name: "Chất liệu vỏ", value: "Nhựa ABS chịu lực va đập" },
      { name: "Tải trọng chứa đồ", value: "Tối đa 30 kg" },
      { name: "Thể tích chứa", value: "14 lít" },
      { name: "Kích thước ngoài", value: "440 x 331 x 162 mm" },
    ],
    rating: 4.9,
    reviewsCount: 31,
    inStock: true,
    comments: [],
    relatedProductIds: ["p-7"],
    relatedArticleIds: [],
  },
  {
    id: "p-14",
    name: "Bộ Cờ Lê Vòng Miệng Tự Động 14 Chi Tiết Stanley STMT72808",
    code: "STL-STMT72808",
    price: 1450000,
    originalPrice: 1750000,
    image: "https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&q=80&w=400",
    images: ["https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&q=80&w=400"],
    categorySlug: "cong-cu-do-nghe",
    categoryName: "Công Cụ Đồ Nghề",
    description: "Bộ cờ lê vòng miệng tự động Stanley STMT72808 gồm 14 chi tiết từ cỡ 8mm đến 24mm chất liệu hợp kim Chrome Vanadium siêu bền. Cơ cấu bánh răng tự động quay góc nhỏ 5 độ giúp thao tác dễ dàng trong các không gian cực kỳ chật hẹp của khoang máy ô tô.",
    specs: [
      { name: "Số lượng chi tiết", value: "14 món" },
      { name: "Dải kích thước", value: "8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24 mm" },
      { name: "Cơ cấu bánh răng", value: "72 răng (góc quay 5 độ)" },
      { name: "Chất liệu", value: "Thép hợp kim Chrome Vanadium sáng bóng" },
    ],
    rating: 4.8,
    reviewsCount: 16,
    inStock: true,
    comments: [],
    relatedProductIds: ["p-7"],
    relatedArticleIds: [],
  },
  {
    id: "p-15",
    name: "Đá Cắt Kim Loại Makita D-05167 (Hộp 25 Viên)",
    code: "MKT-D05167",
    price: 290000,
    originalPrice: 350000,
    image: "https://images.unsplash.com/photo-1608613304899-ea8098577e38?auto=format&fit=crop&q=80&w=400",
    images: ["https://images.unsplash.com/photo-1608613304899-ea8098577e38?auto=format&fit=crop&q=80&w=400"],
    categorySlug: "dung-cu-tieu-hao",
    categoryName: "Dụng Cụ Tiêu Hao",
    description: "Đá cắt kim loại Makita D-05167 kích thước 100mm chuyên dụng cho các loại máy mài góc cầm tay. Đá cắt mỏng 1.2mm giúp vết cắt ngọt, ít tạo phoi thép bụi và chịu nhiệt cực cao nhờ công nghệ gia cường lưới sợi thủy tinh 2 lớp.",
    specs: [
      { name: "Đường kính ngoài", value: "100 mm" },
      { name: "Chiều dày đá cắt", value: "1.2 mm" },
      { name: "Đường kính lỗ cốt", value: "16 mm" },
      { name: "Tốc độ quay tối đa", value: "15,300 vòng/phút" },
    ],
    rating: 4.7,
    reviewsCount: 42,
    inStock: true,
    comments: [],
    relatedProductIds: ["p-8"],
    relatedArticleIds: [],
  },
  {
    id: "p-16",
    name: "Pin Lithium-Ion 18V 5.0Ah Makita BL1850B",
    code: "MKT-BL1850B",
    price: 1650000,
    originalPrice: 1950000,
    image: "https://images.unsplash.com/photo-1597423498219-04418210827d?auto=format&fit=crop&q=80&w=400",
    images: ["https://images.unsplash.com/photo-1597423498219-04418210827d?auto=format&fit=crop&q=80&w=400"],
    categorySlug: "phu-kien",
    categoryName: "Phụ Kiện",
    description: "Pin Makita BL1850B điện thế 18V, dung lượng cao 5.0Ah được tích hợp đèn LED hiển thị 4 mức dung lượng pin tiện lợi. Trang bị mạch bảo vệ pin STAR protection giúp tự ngắt khi quá tải, quá nhiệt hay quá sạc bảo vệ tối đa động cơ máy khoan pin của bạn.",
    specs: [
      { name: "Điện thế", value: "18 V" },
      { name: "Dung lượng pin", value: "5.0 Ah" },
      { name: "Thời gian sạc đầy", value: "45 phút (với sạc nhanh DC18RC)" },
      { name: "Trọng lượng", value: "0.6 kg" },
    ],
    rating: 4.9,
    reviewsCount: 29,
    inStock: true,
    comments: [],
    relatedProductIds: ["p-1", "p-2", "p-13"],
    relatedArticleIds: [],
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q)
  );
}

export function getSimilarProducts(product: Product, limit = 4): Product[] {
  // Try matching by related ids, or categorySlug
  const byIds = product.relatedProductIds
    .map(getProductById)
    .filter((p): p is Product => !!p);
  
  if (byIds.length >= limit) return byIds.slice(0, limit);
  
  const sameCat = PRODUCTS.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  );
  
  const combined = [...byIds, ...sameCat];
  // Remove duplicates
  const unique = combined.filter(
    (item, index) => combined.findIndex((obj) => obj.id === item.id) === index
  );
  
  return unique.slice(0, limit);
}
