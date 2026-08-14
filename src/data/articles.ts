export interface Article {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  image: string;
  date: string;
  author: string;
  category: "guide" | "news" | "review";
  relatedProductIds: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "purchase" | "warranty" | "delivery" | "general";
}

export const ARTICLES: Article[] = [
  {
    id: "art-1",
    slug: "huong-dan-chon-mua-may-khoan-pin-cho-gia-dinh",
    title: "Hướng Dẫn Cách Chọn Mua Máy Khoan Pin Phù Hợp Cho Gia Đình",
    summary: "Nên mua máy khoan pin 12V, 18V hay loại có búa? Bài viết tổng hợp các kinh nghiệm thực tế giúp bạn chọn mua chiếc máy khoan pin gia đình bền bỉ và tiết kiệm nhất.",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=600",
    date: "14/08/2026",
    author: "Kỹ sư Nguyễn Minh Tuấn",
    category: "guide",
    content: `
### Tại sao gia đình nên sở hữu một chiếc máy khoan pin?
Khoan pin mang lại sự tự do tối đa khi thao tác. Bạn không còn phải loay hoay tìm ổ cắm điện, kéo cuộn dây rườm rà hay lo sợ chập cháy điện khi khoan ngoài trời nắng hay khoan trên cao.

### 3 Yếu tố cốt lõi khi lựa chọn máy khoan pin cho gia đình:

1. **Điện thế pin (Voltage):**
   - **Dưới 12V:** Thích hợp bắt vít nhẹ, lắp ráp bàn ghế gỗ công nghiệp, khoan gỗ mỏng.
   - **12V - 14.4V:** Vừa đủ cho nhu cầu sửa chữa vặt trong nhà, khoan gỗ thường, sắt mỏng và tường gạch nhẹ.
   - **18V trở lên:** Lực khỏe nhất. Thích hợp nếu gia đình bạn thường xuyên khoan bê tông, tường gạch dày hoặc tự đóng đồ gỗ tự nhiên cứng.

2. **Chế độ búa (Hammer action):**
   - Nếu bạn chỉ bắt vít và khoan gỗ, nhựa, sắt: Chọn máy khoan thường (2 chế độ).
   - Nếu cần khoan tường treo tranh ảnh, lắp kệ tủ tivi lên tường gạch: Bắt buộc chọn máy khoan có chế độ động lực/búa (3 chế độ).

3. **Thương hiệu và chế độ bảo hành:**
   - Ưu tiên các thương hiệu lớn như Bosch, Makita, Dewalt vì máy chạy êm, độ bền cơ học cao, pin lâu chai và rất dễ tìm mua mũi khoan, pin thay thế sau này.

### Đề xuất từ VinaTool:
Đối với nhu cầu gia đình, dòng máy khoan Makita DHP485Z lực vặn 50Nm là lựa chọn cân bằng hoàn hảo nhất giữa hiệu năng và giá cả.
    `,
    relatedProductIds: ["p-1", "p-2"],
  },
  {
    id: "art-2",
    slug: "quy-tac-an-toan-khi-su-dung-may-cua-dia-may-cat-ban",
    title: "5 Quy Tắc Vàng An Toàn Khi Sử Dụng Máy Cưa Đĩa Và Máy Cắt Sắt Bàn",
    summary: "Máy cắt sắt bàn và máy cưa đĩa là những công cụ có vận tốc cắt cực lớn. Chỉ một giây lơ là có thể dẫn đến tai nạn nghiêm trọng. Xem ngay hướng dẫn bảo vệ bản thân.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600",
    date: "12/08/2026",
    author: "Chuyên gia an toàn lao động Lê Văn Thắng",
    category: "news",
    content: `
### An toàn lao động luôn là ưu tiên số một
Trong thi công và cơ khí, các dòng máy dùng điện công suất lớn luôn đi kèm rủi ro mất an toàn nếu người thợ bỏ qua các quy tắc cơ bản. Dưới đây là 5 quy tắc bắt buộc:

1. **Không bao giờ tháo tấm chắn bảo vệ lưỡi (Blade Guard):**
   Nhiều thợ có thói quen tháo bỏ chắn lưỡi của máy cưa gỗ hoặc máy cắt sắt bàn để nhìn rõ mạch cắt hơn. Đây là nguyên nhân hàng đầu gây ra các tai nạn khi lưỡi cưa bị vỡ hoặc văng phoi sắt trực tiếp vào mặt thợ.

2. **Sử dụng đúng chủng loại lưỡi cắt và tốc độ vòng quay:**
   Lưỡi cắt sắt không được dùng cho máy cưa gỗ và ngược lại. Tốc độ vòng quay tối đa cho phép ghi trên lưỡi cắt phải lớn hơn tốc độ vòng quay của máy.

3. **Trang bị đầy đủ dụng cụ bảo hộ cá nhân (PPE):**
   - Kính bảo hộ chống văng bắn (mắt kính chịu lực).
   - Khẩu trang lọc bụi (tránh hít bụi gỗ, bụi sắt độc hại).
   - Không đeo găng tay rộng khi thao tác máy quay tốc độ cao vì dễ bị cuốn chỉ găng tay vào trục quay.

4. **Đợi lưỡi dừng hẳn mới di chuyển phôi hoặc nhấc máy:**
   Khi kết thúc nhát cắt, hãy nhả cò công tắc và chờ đến khi lưỡi dừng quay hoàn toàn mới nhấc máy lên khỏi bề mặt hoặc di chuyển thanh sắt cần cắt.

5. **Ngắt nguồn điện khi thay thế phụ tùng hoặc căn chỉnh:**
   Rút phích cắm điện của máy trước khi thay lưỡi hoặc thay đá cắt để loại bỏ hoàn toàn khả năng vô tình ấn vào cò khởi động máy.
    `,
    relatedProductIds: ["p-3", "p-4"],
  },
  {
    id: "art-3",
    slug: "cong-nghe-do-luong-hien-dai-trong-xay-dung",
    title: "Ứng Dụng Công Nghệ Máy Dò Và Cân Bằng Laser Trong Xây Dựng Hiện Đại",
    summary: "Tại sao các dòng máy cân bằng laser tia xanh và máy dò tường âm bê tông lại trở thành vật bất ly thân của các đội thợ hoàn thiện chuyên nghiệp?",
    image: "https://images.unsplash.com/photo-1534224039826-c7a0dea0e66a?auto=format&fit=crop&q=80&w=600",
    date: "05/08/2026",
    author: "KTS Hoàng Quốc Huy",
    category: "review",
    content: `
### Từ thước cuộn truyền thống đến kỷ nguyên số hóa đo lường
Công việc hoàn thiện nội thất đòi hỏi độ chính xác tính bằng milimet. Các lỗi sai lệch cao độ trần thạch cao, ốp lát gạch bị nghiêng hay khoan nhầm đường điện nước âm tường sẽ gây tổn thất lớn về chi phí và thời gian sửa chữa.

### Tác dụng thực tế vượt trội của máy đo laser:

1. **Máy cân bằng laser tia xanh:**
   - Thay thế hoàn toàn ống nước cân thăng bằng và dây dọi truyền thống.
   - Chiếu các tia ngang dọc vuông góc 90 độ chuẩn xác xung quanh phòng. Giúp thợ ốp tường, treo tủ bếp, lát gạch sàn hay dựng vách thạch cao siêu nhanh chỉ trong vài phút.
   - Tia xanh có độ sáng mạnh hơn gấp 4 lần tia đỏ, hỗ trợ thi công hiệu quả ở cả môi trường ánh sáng ngoài trời.

2. **Máy dò kim loại và dây điện âm tường:**
   - Giúp thợ xác định chính xác vị trí cốt thép trong cột bê tông, các đường ống nước nhựa hoặc dây điện âm sâu dưới tường gạch trước khi bắt đầu khoan lỗ định vị.
   - Đảm bảo an toàn tính mạng cho thợ, ngăn ngừa triệt để tai nạn cháy nổ chập điện hoặc ngập lụt công trình do khoan trúng ống nước.

### Lựa chọn thiết bị đo chuyên nghiệp:
Hãng Bosch cung cấp dòng máy dò Bosch GMS 120 chất lượng cao, có khả năng dò sâu tới 12cm, hiển thị rõ nét trên màn hình LCD sắc nét.
    `,
    relatedProductIds: ["p-11", "p-12"],
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "VinaTool có giao hàng toàn quốc không? Thời gian giao hàng là bao lâu?",
    answer: "Có, VinaTool giao hàng tận nhà trên toàn bộ 63 tỉnh thành Việt Nam. Đối với đơn hàng nội thành Hà Nội và TP.HCM, thời gian giao hàng là trong vòng 2-4 giờ làm việc. Đối với các tỉnh thành khác, thời gian nhận hàng từ 1-3 ngày tùy khu vực huyện xã.",
    category: "delivery",
  },
  {
    id: "faq-2",
    question: "Chính sách bảo hành sản phẩm tại VinaTool như thế nào?",
    answer: "Tất cả máy móc thiết bị chính hãng mua tại VinaTool đều được bảo hành điện tử chính hãng từ 6 đến 12 tháng theo đúng tiêu chuẩn của nhà sản xuất (Bosch, Makita, DeWalt...). Quý khách chỉ cần đọc số điện thoại hoặc mã đơn hàng để được tiếp nhận bảo hành nhanh chóng tại tất cả showroom VinaTool.",
    category: "warranty",
  },
  {
    id: "faq-3",
    question: "Tôi có được kiểm tra thử máy trước khi thanh toán tiền không?",
    answer: "Được. Với tiêu chí đặt lợi ích khách hàng lên hàng đầu, khi nhận hàng từ nhân viên giao hàng của VinaTool, quý khách hoàn toàn được quyền cắm điện thử máy, kiểm tra đầy đủ phụ kiện đi kèm trong hóa đơn trước khi đồng ý thanh toán tiền (đối với phương thức thanh toán COD).",
    category: "purchase",
  },
  {
    id: "faq-4",
    question: "VinaTool có xuất hóa đơn đỏ VAT cho doanh nghiệp không?",
    answer: "Có. VinaTool là công ty cổ phần, toàn bộ đơn hàng đều có thể xuất hóa đơn điện tử VAT (hóa đơn đỏ GTGT) đầy đủ theo yêu cầu của doanh nghiệp mua hàng làm dự án hoặc công trình. Quý khách vui lòng cung cấp thông tin xuất hóa đơn (Tên công ty, MST, Địa chỉ) tại bước thanh toán.",
    category: "general",
  },
];
