'use client';

import * as React from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SectionTitle } from '@/components/SectionTitle';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/Card';
import { Target, Users, Landmark, Flame } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutPage() {
  const values = [
    {
      title: 'Đoàn Kết (Solidarity)',
      desc: 'Tạo dựng một ngôi nhà thứ hai ấm cúng, tương trợ lẫn nhau vượt qua mọi khó khăn thử thách nơi xứ người.',
      icon: Users,
      color: 'text-red-600 bg-red-50 border-red-100',
    },
    {
      title: 'Học Thuật (Excellence)',
      desc: 'Khích lệ, hỗ trợ và chia sẻ tài nguyên để cùng nhau gặt hái thành tích học tập và nghiên cứu xuất sắc nhất.',
      icon: Target,
      color: 'text-amber-600 bg-amber-50 border-amber-100',
    },
    {
      title: 'Kết Nối (Networking)',
      desc: 'Xây dựng mối quan hệ hữu nghị bền chặt với nhà trường, các hội sinh viên bạn và các tổ chức đối tác.',
      icon: Landmark,
      color: 'text-blue-600 bg-blue-50 border-blue-100',
    },
    {
      title: 'Cống Hiến (Contribution)',
      desc: 'Đóng góp tích cực vào các phong trào văn hóa thể thao, chung tay xây dựng cộng đồng du học sinh văn minh.',
      icon: Flame,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 py-16 md:py-24 px-6 max-w-7xl mx-auto w-full">
        {/* Banner */}
        <SectionTitle
          badge="Giới Thiệu"
          title="Về Chúng Tôi — VSA CQU"
          subtitle="Khám phá câu chuyện hành trình kiến tạo một cộng đồng du học sinh Việt Nam vững mạnh, đoàn kết và phát triển tại Đại học Trùng Khánh."
        />

        {/* Vision & Mission Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <Card className="p-8 border border-neutral-200" hoverEffect={false}>
            <CardHeader className="p-0">
              <span className="text-xs font-mono font-semibold text-red-600 uppercase tracking-widest mb-2 block">Sứ Mệnh</span>
              <CardTitle className="text-2xl mb-4">Kết Nối &amp; Nâng Tầm</CardTitle>
            </CardHeader>
            <CardContent className="p-0 text-neutral-600 space-y-4 text-base leading-relaxed">
              <p>
                VSA CQU ra đời nhằm gắn kết tất cả các bạn học sinh, sinh viên, học viên cao học và nghiên cứu sinh Việt Nam đang học tập tại Đại học Trùng Khánh.
              </p>
              <p>
                Chúng tôi không chỉ đại diện bảo vệ quyền lợi hợp pháp, giúp đỡ hỗ trợ đời sống thường nhật cho lưu học sinh, mà còn là bệ phóng giúp các thành viên trao đổi tri thức khoa học, phát huy năng lực sáng tạo cá nhân và nâng cao giá trị bản thân.
              </p>
            </CardContent>
          </Card>

          <Card className="p-8 border border-neutral-200" hoverEffect={false}>
            <CardHeader className="p-0">
              <span className="text-xs font-mono font-semibold text-red-600 uppercase tracking-widest mb-2 block">Tầm Nhìn</span>
              <CardTitle className="text-2xl mb-4">Cộng Đồng Tiên Phong</CardTitle>
            </CardHeader>
            <CardContent className="p-0 text-neutral-600 space-y-4 text-base leading-relaxed">
              <p>
                Trở thành một trong những tổ chức Hội Sinh viên Việt Nam xuất sắc, hoạt động bài bản, chuyên nghiệp và năng động nhất tại khu vực Tây Nam Trung Quốc.
              </p>
              <p>
                Tạo lập nền tảng số hóa toàn diện giúp quản lý, tương tác và truyền tải thông tin hiệu quả đến từng thế hệ thành viên, đồng thời kiến tạo mạng lưới cựu sinh viên (alumni) bền chặt kết nối đa phương để mở ra nhiều cơ hội sự nghiệp tương lai.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Core Values */}
        <div className="mb-20">
          <SectionTitle
            title="Giá Trị Cốt Lõi"
            subtitle="Kim chỉ nam dẫn đường cho mọi hoạt động, phong trào và định hướng phát triển của VSA CQU."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, idx) => (
              <Card key={idx} className="h-full border border-neutral-200/80" hoverEffect>
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${val.color}`}>
                  <val.icon className="w-5 h-5" />
                </div>
                <h3 className="font-sans font-bold text-neutral-900 text-lg mb-2">{val.title}</h3>
                <p className="text-sm text-neutral-500 font-sans leading-relaxed">{val.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* History / About CQU */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-mono font-semibold text-red-600 uppercase tracking-widest mb-2 block">Về Đại Học Trùng Khánh (CQU)</span>
            <h2 className="text-2xl md:text-3xl font-sans font-bold text-neutral-900 tracking-tight leading-tight mb-6">
              Môi Trường Học Tập Đẳng Cấp Quốc Tế
            </h2>
            <div className="space-y-4 text-sm md:text-base text-neutral-600 leading-relaxed">
              <p>
                Được thành lập từ năm 1929, Đại học Trùng Khánh (Chongqing University) là trường đại học trọng điểm quốc gia trực thuộc Bộ Giáo dục Trung Quốc, thuộc dự án xây dựng đại học đẳng cấp thế giới song song (&ldquo;Song nhất lưu&rdquo; - Double First-Class).
              </p>
              <p>
                Với thế mạnh vượt trội trong các ngành kỹ thuật, kiến trúc, công nghệ và kinh tế, CQU thu hút hàng ngàn du học sinh từ hơn 100 quốc gia và vùng lãnh thổ đến nghiên cứu và học tập mỗi năm, trong đó sinh viên Việt Nam luôn là một bộ phận năng động và đông đảo hàng đầu.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-neutral-200 border border-neutral-200 relative shadow-lg">
              <Image 
                src="/images/campus.jpg" 
                alt="Chongqing University Campus" 
                fill
                className="object-cover filter"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
