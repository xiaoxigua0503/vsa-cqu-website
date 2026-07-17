'use client';

import * as React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SectionTitle } from '@/components/SectionTitle';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/Card';
import { Button } from '@/components/Button';
import { CheckCircle2, Plane, CreditCard, Shield, Download, MapPin, Smartphone, HelpCircle} from 'lucide-react';
import { motion } from 'motion/react';
import Link from "next/link";

export default function FreshmanGuidePage() {
  const [activeStep, setActiveStep] = React.useState(0);

  const steps = [
    {
      title: 'Bước 1: Chuẩn Bị Tại Việt Nam',
      subtitle: 'Trước khi xuất phát',
      icon: Shield,
      items: [
        { label: 'Visa du học (X1/X2)', desc: 'Hoàn tất xin visa tại Đại sứ quán hoặc Lãnh sự quán Trung Quốc tại Việt Nam.' },
        { label: 'Hồ sơ bản gốc', desc: 'Giấy báo nhập học (JW201/JW202), Học bạ/Bằng tốt nghiệp dịch thuật công chứng, Ảnh thẻ (nền trắng).' },
        { label: 'Cài đặt các app thiết yếu', desc: 'WeChat, Alipay, Taobao, Gaode Map (bản đồ), và đặc biệt là các phần mềm VPN để truy cập MXH Việt Nam.' },
        { label: 'Chuẩn bị tiền mặt', desc: 'Nên đổi sẵn khoảng 2000 - 3000 Nhân dân tệ (RMB) mặt để chi tiêu ban đầu khi chưa mở được thẻ ngân hàng.' },
      ],
    },
    {
      title: 'Bước 2: Di Chuyển & Đến Trùng Khánh',
      subtitle: 'Đặt chân tới kí túc xá',
      icon: Plane,
      items: [
        { label: 'Cách di chuyển từ Sân bay Giang Bắc (CKG)', desc: 'Có thể đi Tàu điện ngầm tuyến số 3 hoặc 10, hoặc bắt taxi trực tiếp về trường (khoảng 80-120 RMB).' },
        { label: 'Đăng ký phòng ký túc xá', desc: 'Đến trực tiếp văn phòng quản lý lưu học sinh tại học xá (Campus A hoặc Huxi Campus D) để nhận phòng.' },
        { label: 'Đăng ký tạm trú công an', desc: 'Cực kỳ quan trọng! Phải hoàn thành khai báo tạm trú tại Đồn công an địa phương hoặc thông qua hệ thống online của trường trong vòng 24 giờ.' },
      ],
    },
    {
      title: 'Bước 3: Thủ Tục Tài Chính & Sim Thẻ',
      subtitle: 'Ổn định kết nối và chi tiêu',
      icon: CreditCard,
      items: [
        { label: 'Đăng ký SIM điện thoại Trung Quốc', desc: 'Mang hộ chiếu ra các nhà mạng China Mobile, China Unicom hoặc China Telecom gần trường để đăng ký gói cước học sinh.' },
        { label: 'Mở tài khoản Ngân hàng', desc: 'Cần chuẩn bị tài liệu đến Bank of Chongqing để làm thẻ ngân hàng đối với DHS có nhận được sinh hoạt phí hàng tháng. Tài liệu bao gồm:Hộ chiếu, SIM chính chủ, và mã số sinh viên.' },
        { label: 'Liên kết WeChat/Alipay', desc: 'Sau khi có thẻ ngân hàng và SIM nội địa, liên kết ngay vào WeChat/Alipay để trải nghiệm cuộc sống không tiền mặt.' },
      ],
    },
    {
      title: 'Bước 4: Hòa Nhập Học Tập & Cuộc Sống',
      subtitle: 'Trở thành CQUer thực thụ',
      icon: Smartphone,
      items: [
        { label: 'Khám sức khỏe & Đăng ký môn', desc: 'Tham gia khám sức khỏe đổi giấy chứng nhận kiểm dịch tại trung tâm y tế(trường sẽ tổ chức một buổi chung cho tân sinh viên), sau đó lên ISO và viện làm thủ tục nhập học và đăng ký môn học.' },
        { label: 'Ăn uống & Căng tin', desc: 'Trường có hệ thống căng tin phong phú ở các cơ sở với chi phí hợp lý (khoảng 15-25 RMB/bữa).' },
        { label: 'Mua sắm & Nhận hàng Taobao', desc: 'Trải nghiệm mua sắm online trên Taobao/Pinduoduo, nhận hàng tại các bốt Cainiao (菜鸟驿站) bố trí quanh trường.' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 py-16 md:py-24 px-6 max-w-7xl mx-auto w-full">
        {/* Banner */}
        <SectionTitle
          badge="Cẩm Nang Nhập Học"
          title="Chào Mừng Khóa K26 Đến Với CQU"
          subtitle="Cẩm nang hướng dẫn chi tiết từng bước chuẩn bị từ Việt Nam cho đến khi hoàn toàn ổn định cuộc sống du học tại Trùng Khánh."
        />

        {/* Highlight Alert Box */}
        <div className="bg-red-50 border border-red-200/60 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start gap-4 mb-16">
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 shrink-0">
            <Shield className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h4 className="font-sans font-bold text-neutral-900 text-base mb-1">Cảnh Báo Quan Trọng Về Thủ Tục Tạm Trú</h4>
            <p className="text-xs md:text-sm text-neutral-600 leading-relaxed font-sans">
              Theo quy định của Luật quản lý xuất nhập cảnh Trung Quốc, du học sinh nước ngoài phải thực hiện đăng ký tạm trú tại Đồn Công an khu vực trong vòng 24 giờ kể từ khi nhập cảnh. Ban Chấp Hành VSA CQU sẽ hướng dẫn trực tiếp các bạn hoàn thành thủ tục này trực tuyến ngay khi nhận phòng ký túc xá.
            </p>
          </div>
        </div>

        {/* Step-by-Step Interactive Guide */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          {/* Navigation panel */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="font-sans font-bold text-xs font-mono uppercase text-neutral-400 tracking-wider mb-4 pl-2">
              Các giai đoạn chuẩn bị
            </h3>
            {steps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-start gap-3.5 focus:outline-none ${
                    isActive
                      ? 'bg-neutral-900 text-white border-neutral-950 shadow-sm'
                      : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-100/50 hover:text-neutral-900'
                  }`}
                >
                  <div className={`p-2 rounded-lg shrink-0 ${
                    isActive ? 'bg-neutral-800 text-white' : 'bg-neutral-50 text-neutral-500'
                  }`}>
                    <step.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-sans font-semibold text-[13px] leading-tight mb-0.5">{step.title}</h4>
                    <p className={`text-[11px] font-sans ${isActive ? 'text-neutral-400' : 'text-neutral-400'}`}>
                      {step.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
            
            <div className="pt-6 border-t border-neutral-200/60 mt-6 px-2">
              <Button size="sm" variant="outline" className="w-full text-xs font-semibold gap-1.5 bg-white">
                <Download className="w-3.5 h-3.5 text-neutral-500" />
                Tải Toàn Bộ Checklist (PDF)
              </Button>
            </div>
          </div>

          {/* Details panel */}
          <div className="lg:col-span-8">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="border border-neutral-200 bg-white rounded-2xl p-6 md:p-8 shadow-sm">
                <h3 className="text-xl font-sans font-bold text-neutral-900 mb-2">
                  {steps[activeStep].title}
                </h3>
                <p className="text-xs text-neutral-400 font-mono mb-6 uppercase tracking-wider">
                  Giai đoạn: {steps[activeStep].subtitle}
                </p>

                <div className="space-y-6">
                  {steps[activeStep].items.map((item, itemIdx) => (
                    <div key={itemIdx} className="flex gap-4 items-start pb-5 border-b border-neutral-100 last:border-b-0 last:pb-0">
                      <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <h4 className="font-sans font-bold text-sm text-neutral-900 mb-1">{item.label}</h4>
                        <p className="text-xs md:text-sm text-neutral-500 font-sans leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Help / Q&A Banner */}
        <Card className="p-8 border border-neutral-200 text-center max-w-3xl mx-auto" hoverEffect={false}>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-500 border border-amber-100 flex items-center justify-center mx-auto mb-4">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h3 className="font-sans font-bold text-lg text-neutral-900 mb-2">Bạn Gặp Khó Khăn Trong Quá Trình Làm Thủ Tục?</h3>
          <p className="text-xs md:text-sm text-neutral-500 max-w-xl mx-auto leading-relaxed mb-6">
            Đừng ngần ngại liên hệ trực tiếp với Ban Chấp Hành hoặc Đội hỗ trợ Tân sinh viên thông qua trang liên hệ của chúng tôi. Chúng tôi luôn sẵn sàng hỗ trợ các bạn 24/7.
          </p>
          <div className="flex justify-center">
            <Link href="/contact" className="w-full sm:w-auto">
              <Button size="sm" variant="outline" className="text-xs font-semibold">
                Gửi Câu Hỏi Hỗ Trợ
              </Button>
            </Link>
          </div>
        </Card>
      </main>

      <Footer />
    </div>
  );
}
