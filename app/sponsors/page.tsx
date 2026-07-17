'use client';

import * as React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SectionTitle } from '@/components/SectionTitle';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/Card';
import { Button } from '@/components/Button';
import { Award, Star, Compass, Send, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const SPONSORS = [
  {
    name: 'Chongqing Education & Culture Group',
    tier: 'Platinum Partner',
    desc: 'Đơn vị đi đầu trong xúc tiến giáo dục quốc tế, hợp tác trao đổi văn hóa và cung cấp học bổng toàn diện cho học sinh Đông Nam Á.',
    badge: 'Đơn vị Kim Cương',
    color: 'border-yellow-200 bg-yellow-50/10 text-yellow-600',
  },
  {
    name: 'Vietnam-China Logistics & Trading Corp',
    tier: 'Gold Sponsor',
    desc: 'Cầu nối vận tải hàng hóa chuyên nghiệp tuyến Việt - Trung, hỗ trợ đắc lực trong vận chuyển đồ dùng cá nhân và quà tặng sự kiện của VSA CQU.',
    badge: 'Nhà Tài Trợ Vàng',
    color: 'border-amber-200 bg-amber-50/10 text-amber-600',
  },
  {
    name: 'GouGou Translation & Visa Solutions',
    tier: 'Gold Sponsor',
    desc: 'Dịch vụ dịch thuật công chứng tư pháp siêu tốc, hỗ trợ thủ tục hồ sơ visa, gia hạn thẻ cư trú cho lưu học sinh Việt Nam tại Trùng Khánh.',
    badge: 'Nhà Tài Trợ Vàng',
    color: 'border-amber-200 bg-amber-50/10 text-amber-600',
  }
];

export default function SponsorsPage() {
  const benefits = [
    'Quảng bá logo và thương hiệu trên toàn bộ kênh truyền thông của VSA CQU (Facebook, TikTok, Web).',
    'Đặt gian hàng/phát biểu trực tiếp tại các sự kiện lớn đông đảo lưu học sinh (Đại hội, Trung Thu, Chào Tân Sinh Viên).',
    'Tiếp cận sớm nguồn nhân lực chất lượng cao, lưu học sinh có thành tích xuất sắc phục vụ tuyển dụng.',
    'Nhận chứng nhận đồng hành danh dự và thư cảm ơn từ Hiệu trưởng/đại diện Đại học Trùng Khánh.',
  ];

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 py-16 md:py-24 px-6 max-w-7xl mx-auto w-full">
        <SectionTitle
          badge="Hợp Tác Phát Triển"
          title="Nhà Tài Trợ &amp; Đối Tác"
          subtitle="Cảm ơn sự đồng hành quý báu của các tổ chức, doanh nghiệp đã chung tay hỗ trợ VSA CQU thực hiện sứ mệnh kiến tạo cộng đồng sinh viên vững mạnh."
        />

        {/* Current Sponsors Grid */}
        <div className="mb-20">
          <h3 className="text-xl font-sans font-bold text-neutral-900 mb-8 pb-3 border-b border-neutral-200">
            Các Đối Tác Đồng Hành Nhiệm Kỳ 2026 - 2027
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SPONSORS.map((sp, idx) => (
              <Card key={idx} className={`border p-6 flex flex-col justify-between ${sp.color}`} hoverEffect>
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider bg-white px-2.5 py-1 rounded-md border border-neutral-200/50 shadow-xs">
                      {sp.tier}
                    </span>
                    <span className="text-[10px] font-sans font-bold text-red-600">
                      {sp.badge}
                    </span>
                  </div>
                  <CardTitle className="text-lg font-bold mb-3 text-neutral-900">
                    {sp.name}
                  </CardTitle>
                  <CardDescription className="text-xs md:text-sm text-neutral-500 leading-relaxed font-sans">
                    {sp.desc}
                  </CardDescription>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-100">
                  <span className="text-[11px] text-neutral-400 font-mono">Trạng thái: Đang đồng hành</span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Call for Sponsorship */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-mono font-semibold text-red-600 uppercase tracking-widest block">Gói Tài Trợ &amp; Hợp Tác</span>
            <h2 className="text-2xl md:text-3xl font-sans font-bold text-neutral-900 tracking-tight leading-tight">
              Quyền Lợi Khi Đồng Hành Cùng VSA CQU
            </h2>
            <p className="text-sm md:text-base text-neutral-500 font-sans leading-relaxed">
              Chúng tôi luôn nỗ lực tối đa hóa giá trị thương hiệu cho các nhà tài trợ thông qua các hoạt động bài bản, truyền thông diện rộng và sự ủng hộ nồng nhiệt của lưu học sinh.
            </p>

            <div className="space-y-4">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <div className="w-5 h-5 rounded-full bg-red-50 border border-red-100 flex items-center justify-center text-red-600 shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs md:text-sm text-neutral-600 leading-relaxed font-sans">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card className="p-6 md:p-8 border border-neutral-200" hoverEffect={false}>
              <h3 className="font-sans font-bold text-lg text-neutral-900 mb-2">Đăng Ký Tài Trợ / Hợp Tác</h3>
              <p className="text-xs text-neutral-400 font-sans leading-relaxed mb-6">
                Vui lòng điền thông tin liên hệ, bộ phận Đối Ngoại của VSA CQU sẽ kết nối lại gửi Hồ sơ mời tài trợ chi tiết trong vòng 24 giờ.
              </p>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1.5 font-sans">Tên Doanh Nghiệp/Tổ Chức</label>
                  <input
                    type="text"
                    required
                    placeholder="Công ty TNHH Giải Pháp Giáo Dục..."
                    className="w-full text-xs font-sans px-3.5 py-2.5 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1.5 font-sans">Email Liên Hệ</label>
                  <input
                    type="email"
                    required
                    placeholder="partner@example.com"
                    className="w-full text-xs font-sans px-3.5 py-2.5 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all"
                  />
                </div>
                <div className="pt-2">
                  <Button type="submit" className="w-full font-semibold text-xs py-2.5 bg-red-600 hover:bg-red-700 text-white border-red-700 shadow-md shadow-red-600/10">
                    <Send className="w-3.5 h-3.5 mr-1" />
                    Gửi Đăng Ký Liên Hệ
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
