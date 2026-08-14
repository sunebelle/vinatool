"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { HelpCircle, Shield, Truck, Search, ChevronDown, CheckCircle, AlertTriangle } from "lucide-react";
import { FAQ_ITEMS } from "@/data/articles";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

function SupportContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [activeTab, setActiveTab] = useState<"faq" | "warranty" | "delivery" | "lookup">("faq");
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  // Warranty lookup states
  const [serialCode, setSerialCode] = useState("");
  const [lookupResult, setLookupResult] = useState<any | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);

  useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam === "purchase" || tabParam === "warranty") {
      setActiveTab("warranty");
    } else if (tabParam === "delivery") {
      setActiveTab("delivery");
    } else if (tabParam === "lookup") {
      setActiveTab("lookup");
    }
  }, [searchParams]);

  const handleTabChange = (tab: typeof activeTab) => {
    setActiveTab(tab);
    // Update query params
    const current = new URLSearchParams();
    if (tab !== "faq") {
      current.set("tab", tab);
    }
    const query = current.toString() ? `?${current.toString()}` : "";
    router.push(`/support${query}`);
  };

  const handleFaqToggle = (id: string) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  const handleWarrantyLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setLookupResult(null);
    setLookupError(null);

    const code = serialCode.trim().toUpperCase();
    if (!code) {
      setLookupError("Vui lòng nhập mã bảo hành hoặc số seri của máy.");
      return;
    }

    // Match code
    if (code.startsWith("VT-") && code.length >= 6) {
      setLookupResult({
        serial: code,
        product: "Máy Khoan Động Lực Dùng Pin Makita DHP485Z",
        customer: "Anh Nguyễn Văn Minh",
        activatedDate: "15/02/2026",
        expiryDate: "15/02/2027",
        status: "active",
        daysRemaining: 185,
      });
    } else {
      setLookupError(
        "Không tìm thấy số seri sản phẩm trên hệ thống. Hãy chắc chắn mã bắt đầu bằng chữ 'VT-' (Ví dụ: VT-9922)."
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 flex flex-col">
      {/* Title */}
      <div className="mb-10 text-center max-w-2xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight">
          Hỗ Trợ Khách Hàng & Dịch Vụ
        </h1>
        <div className="h-1 w-16 bg-accent mx-auto mt-3 mb-4 rounded-full"></div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Trung tâm giải quyết thắc mắc, hướng dẫn kích hoạt bảo hành điện tử chính hãng và thông báo biểu phí giao nhận hàng.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Left Sidebar buttons */}
        <aside className="lg:col-span-1 bg-card border border-border rounded-2xl p-4 shadow-xs flex flex-col gap-1.5">
          <button
            onClick={() => handleTabChange("faq")}
            className={`w-full text-left px-4 py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer flex items-center gap-2.5 ${
              activeTab === "faq"
                ? "bg-primary text-primary-foreground shadow"
                : "text-foreground/80 hover:bg-muted"
            }`}
          >
            <HelpCircle className="h-4.5 w-4.5" />
            Câu Hỏi Thường Gặp
          </button>
          <button
            onClick={() => handleTabChange("lookup")}
            className={`w-full text-left px-4 py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer flex items-center gap-2.5 ${
              activeTab === "lookup"
                ? "bg-primary text-primary-foreground shadow"
                : "text-foreground/80 hover:bg-muted"
            }`}
          >
            <Search className="h-4.5 w-4.5" />
            Tra Cứu Bảo Hành
          </button>
          <button
            onClick={() => handleTabChange("warranty")}
            className={`w-full text-left px-4 py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer flex items-center gap-2.5 ${
              activeTab === "warranty"
                ? "bg-primary text-primary-foreground shadow"
                : "text-foreground/80 hover:bg-muted"
            }`}
          >
            <Shield className="h-4.5 w-4.5" />
            Chính Sách Bảo Hành
          </button>
          <button
            onClick={() => handleTabChange("delivery")}
            className={`w-full text-left px-4 py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer flex items-center gap-2.5 ${
              activeTab === "delivery"
                ? "bg-primary text-primary-foreground shadow"
                : "text-foreground/80 hover:bg-muted"
            }`}
          >
            <Truck className="h-4.5 w-4.5" />
            Chính Sách Vận Chuyển
          </button>
        </aside>

        {/* Right Section: Tab Content panels */}
        <main className="lg:col-span-3 bg-card border border-border rounded-3xl p-6 md:p-8 shadow-xs min-h-[400px]">
          
          {/* FAQ PANEL */}
          {activeTab === "faq" && (
            <div className="flex flex-col gap-5">
              <h2 className="font-extrabold text-lg text-foreground border-b border-border/60 pb-3">
                Các Câu Hỏi Giải Đáp Thắc Mắc
              </h2>
              <div className="flex flex-col gap-3">
                {FAQ_ITEMS.map((faq) => (
                  <div
                    key={faq.id}
                    className="border border-border/80 rounded-xl overflow-hidden bg-muted/5 transition-all"
                  >
                    <button
                      onClick={() => handleFaqToggle(faq.id)}
                      className="w-full flex items-center justify-between text-left p-4 font-bold text-sm text-foreground hover:text-primary transition-colors cursor-pointer select-none"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4.5 w-4.5 shrink-0 transition-transform text-muted-foreground ${
                          expandedFaq === faq.id ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    
                    {expandedFaq === faq.id && (
                      <div className="px-4 pb-4 text-xs text-foreground/80 leading-relaxed border-t border-border/30 pt-3 animate-fade-in bg-card">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* WARRANTY LOOKUP PANEL */}
          {activeTab === "lookup" && (
            <div className="flex flex-col gap-6">
              <h2 className="font-extrabold text-lg text-foreground border-b border-border/60 pb-3">
                Tra Cứu Thời Hạn Bảo Hành Điện Tử
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Nhập số seri sản phẩm in trên thân máy hoặc trên phiếu bảo hành kèm theo hộp hàng để xem thời hạn kích hoạt và ngày hết hạn bảo hành chính thức.
              </p>

              <form onSubmit={handleWarrantyLookup} className="flex gap-2 max-w-md items-end">
                <div className="flex-1">
                  <Input
                    label="Nhập Số Seri / Mã Bảo Hành (Gợi ý: nhập thử 'VT-9922')"
                    placeholder="Ví dụ: VT-9922..."
                    value={serialCode}
                    onChange={(e) => setSerialCode(e.target.value)}
                  />
                </div>
                <Button type="submit" className="font-bold py-2.5 cursor-pointer">
                  Tra Cứu
                </Button>
              </form>

              {/* Lookup Result Displays */}
              {lookupResult && (
                <div className="border border-green-500/20 bg-green-500/5 rounded-2xl p-5 flex flex-col gap-3 mt-4 animate-fade-in text-xs text-foreground">
                  <div className="flex items-center gap-2 text-green-700 dark:text-green-400 font-extrabold text-sm mb-1">
                    <CheckCircle className="h-5 w-5" />
                    KÍCH HOẠT HỢP LỆ - ĐANG BẢO HÀNH
                  </div>
                  <div className="grid grid-cols-2 gap-y-2 gap-x-4 max-w-md font-semibold">
                    <div className="text-muted-foreground">Mã bảo hành:</div>
                    <div className="uppercase tracking-wide font-bold">{lookupResult.serial}</div>
                    <div className="text-muted-foreground">Tên sản phẩm:</div>
                    <div className="font-bold text-primary">{lookupResult.product}</div>
                    <div className="text-muted-foreground">Khách hàng sở hữu:</div>
                    <div>{lookupResult.customer}</div>
                    <div className="text-muted-foreground">Ngày kích hoạt:</div>
                    <div>{lookupResult.activatedDate}</div>
                    <div className="text-muted-foreground">Ngày hết hạn:</div>
                    <div className="text-accent font-bold">{lookupResult.expiryDate}</div>
                    <div className="text-muted-foreground">Số ngày còn lại:</div>
                    <div>{lookupResult.daysRemaining} ngày</div>
                  </div>
                </div>
              )}

              {lookupError && (
                <div className="border border-red-500/20 bg-red-500/5 rounded-2xl p-4 flex items-start gap-2.5 mt-4 text-xs text-red-700 dark:text-red-400 font-semibold leading-relaxed animate-fade-in">
                  <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
                  <span>{lookupError}</span>
                </div>
              )}
            </div>
          )}

          {/* WARRANTY POLICY PANEL */}
          {activeTab === "warranty" && (
            <div className="flex flex-col gap-4 text-sm text-foreground/80 leading-relaxed">
              <h2 className="font-extrabold text-lg text-foreground border-b border-border/60 pb-3 mb-1">
                Chính Sách Bảo Hành & Đổi Trả Sản Phẩm
              </h2>
              <h4 className="font-bold text-foreground mt-2">1. Thời gian áp dụng bảo hành:</h4>
              <p>
                Toàn bộ các dòng máy cơ khí (khoan pin, máy mài, cưa đĩa, súng hơi, máy dò tường) đều được bảo hành chính hãng từ <strong>6 đến 12 tháng</strong> kể từ ngày quý khách kích hoạt mã bảo hành điện tử trên website.
              </p>

              <h4 className="font-bold text-foreground mt-2">2. Quy định đổi trả lỗi sản xuất:</h4>
              <p>
                Trong vòng <strong>7 ngày đầu tiên</strong> kể từ lúc nhận hàng thành công, nếu sản phẩm gặp lỗi nghiêm trọng từ khâu sản xuất (không lên nguồn, bó động cơ, lệch tâm trục cưa), VinaTool hỗ trợ đổi sản phẩm mới 100% cùng loại hoặc hoàn tiền mà không phát sinh thêm bất cứ phụ phí nào.
              </p>

              <h4 className="font-bold text-foreground mt-2">3. Các trường hợp từ chối bảo hành:</h4>
              <ul>
                <li>- Sản phẩm bị nứt vỡ, móp méo do rơi rớt từ trên cao hoặc va đập mạnh trong quá trình sử dụng.</li>
                <li>- Có dấu hiệu tự tháo dỡ linh kiện bên trong máy hoặc sửa chữa tại các cơ sở bên ngoài không thuộc hệ thống VinaTool.</li>
                <li>- Máy bị ẩm mốc, rỉ sét do bảo quản kém hoặc bị ngâm trong nước (trừ các thiết bị có tính năng chống nước chuyên dụng).</li>
              </ul>
            </div>
          )}

          {/* DELIVERY POLICY PANEL */}
          {activeTab === "delivery" && (
            <div className="flex flex-col gap-4 text-sm text-foreground/80 leading-relaxed">
              <h2 className="font-extrabold text-lg text-foreground border-b border-border/60 pb-3 mb-1">
                Chính Sách Vận Chuyển & Đồng Kiểm Hàng
              </h2>
              
              <h4 className="font-bold text-foreground mt-2">1. Phạm vi và Biểu phí giao hàng:</h4>
              <p>
                VinaTool giao hàng tận nơi trên toàn bộ 63 tỉnh thành Việt Nam. Đối với các đơn hàng có tổng trị giá từ <strong>2.000.000 đ trở lên</strong>, chúng tôi miễn phí hoàn toàn cước vận chuyển tiêu chuẩn. Với đơn hàng dưới 2.000.000 đ, cước vận chuyển đồng giá là <strong>40.000 đ</strong> trên mỗi đơn hàng.
              </p>

              <h4 className="font-bold text-foreground mt-2">2. Thời gian nhận hàng ước tính:</h4>
              <ul>
                <li>- <strong>Khu vực Hà Nội & TP.HCM:</strong> Giao hàng hỏa tốc trong vòng 2-4 giờ làm việc.</li>
                <li>- <strong>Các tỉnh lân cận và miền Trung:</strong> Nhận hàng từ 1-2 ngày.</li>
                <li>- <strong>Khu vực vùng sâu vùng xa hải đảo:</strong> Thời gian nhận hàng từ 2-4 ngày.</li>
              </ul>

              <h4 className="font-bold text-foreground mt-2">3. Quyền lợi Đồng kiểm hàng:</h4>
              <p>
                Khi nhân viên bưu tá giao hàng, quý khách được quyền mở hộp hàng, cắm thử điện trực tiếp (hoặc lắp pin thử máy) và đếm đầy đủ phiếu bảo hành, sách hướng dẫn, phụ kiện đi kèm hóa đơn. Quý khách chỉ thanh toán tiền cho shipper sau khi đã hoàn toàn hài lòng về chất lượng đóng gói và máy móc thực tế.
              </p>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

export default function SupportPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-20 flex justify-center items-center flex-1">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
      </div>
    }>
      <SupportContent />
    </Suspense>
  );
}
