'use client';

import * as React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { SectionTitle } from '@/components/SectionTitle';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/Card';
import { Button } from '@/components/Button';
import { 
  BookOpen, 
  Users, 
  Calendar, 
  Award, 
  ArrowRight, 
  Heart, 
  Sparkles, 
  Compass, 
  ShieldCheck, 
  Newspaper,
  ChevronRight,
  TrendingUp,
  MapPin
} from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const stats = [
    { value: '100+', label: 'Sinh Viên & Cựu Sinh Viên', icon: Users },
    { value: '1', label: 'Năm Hoạt Động', icon: Award },
    { value: '5+', label: 'Sự Kiện Thường Niên', icon: Calendar },
    { value: '100%', label: 'Hỗ Trợ Tận Tâm', icon: ShieldCheck },
  ];

  const coreSections = [
    {
      title: 'Cẩm Nang Tân Sinh Viên',
      desc: 'Tất cả thông tin từ thủ tục nhập học, thuê nhà, sim thẻ đến cuộc sống thực tế tại Trùng Khánh.',
      icon: Compass,
      link: '/freshman-guide',
      color: 'bg-red-50 text-red-600 border-red-100',
      tag: 'Khởi đầu vững chắc'
    },
    {
      title: 'Tài Nguyên Học Tập',
      desc: 'Kho lưu trữ tài liệu môn học, đề cương, kinh nghiệm xin học bổng và các cơ hội thực tập hấp dẫn.',
      icon: BookOpen,
      link: '/resources',
      color: 'bg-amber-50 text-amber-600 border-amber-100',
      tag: 'Đồng hành tri thức'
    },
    {
      title: 'Ban Chấp Hành VSA CQU',
      desc: 'Gặp gỡ những gương mặt đầy nhiệt huyết đứng sau các hoạt động bùng nổ của hội sinh viên.',
      icon: Users,
      link: '/executive',
      color: 'bg-blue-50 text-blue-600 border-blue-100',
      tag: 'Nhiệt huyết dẫn lối'
    }
  ];

  const recentNews = [
    {
      title: 'Chào Đón Tân Sinh Viên Khóa K26 Nhập Học',
      date: '10 Tháng 9, 2026',
      excerpt: 'Đại diện VSA CQU tổ chức đón tiếp và hỗ trợ tân sinh viên làm thủ tục tại kí túc xá của Đại học Trùng Khánh.',
      tag: 'Tin Tức',
      link: '/news'
    },
    {
      title: 'Giải Bóng Đá Giao Hữu Hè Trùng Khánh 2026',
      date: '15 Tháng 10, 2026',
      excerpt: 'Đội tuyển VSA CQU giành cúp vô địch tại giải giao hữu các trường đại học khu vực Tây Nam Trung Quốc.',
      tag: 'Sự Kiện',
      link: '/events'
    },
    {
      title: 'Tọa Đàm Chia Sẻ Kinh Nghiệm Nghiên Cứu Khoa Học',
      date: '25 Tháng 10, 2026',
      excerpt: 'Buổi tọa đàm trực tuyến quy tụ các học giả, thạc sĩ và tiến sĩ xuất sắc chia sẻ phương pháp viết báo cáo khoa học.',
      tag: 'Tài Nguyên',
      link: '/resources'
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-between selection:bg-red-600 selection:text-white">
      <Navbar />

      <main className="flex-1">
        {/* Dynamic Premium Hero */}
        <Hero
          title={
            <span>
              Cộng Đồng <span className="text-red-600">Du Học Sinh</span> Việt Nam <br className="hidden sm:inline" /> Đại Học Trùng Khánh
            </span>
          }
          subtitle="Nơi gắn kết tình đồng hương, chia sẻ tri thức học thuật, kiến tạo sân chơi bổ ích và đồng hành cùng bạn trên chặng đường du học đầy ý nghĩa tại thành phố Trùng Khánh tươi đẹp."
          ctaText="Cẩm Nang Tân Sinh Viên"
          ctaLink="/freshman-guide"
          secondaryCtaText="Về VSA CQU"
          secondaryCtaLink="/about"
        />

        {/* Core Quick Access Sections (Bento Grid Style) */}
        <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto w-full">
          <SectionTitle 
            badge="Dịch Vụ & Hỗ Trợ"
            title="Đồng Hành Cùng Bạn Mọi Lúc"
            subtitle="Từ học tập đến cuộc sống thường nhật, chúng tôi cung cấp các tài nguyên toàn diện nhất cho hành trình du học của bạn."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreSections.map((section, idx) => (
              <Card key={idx} className="flex flex-col justify-between" hoverEffect>
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl border ${section.color}`}>
                      <section.icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono font-medium text-neutral-400 bg-neutral-100 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {section.tag}
                    </span>
                  </div>
                  <CardTitle className="text-xl mb-2">{section.title}</CardTitle>
                  <CardDescription className="text-neutral-500 leading-relaxed">
                    {section.desc}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="border-t-0 pt-0 mt-2">
                  <Link href={section.link} className="w-full">
                    <Button variant="outline" size="sm" className="w-full group">
                      Tìm hiểu thêm
                      <ChevronRight className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        {/* Community Highlight Figures */}
        <section className="py-16 bg-neutral-900 text-white relative overflow-hidden">
          {/* Subtle design element */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="text-center"
                >
                  <div className="mx-auto w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-red-500">
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-white mb-2">
                    {stat.value}
                  </h3>
                  <p className="text-xs md:text-sm text-neutral-400 font-sans tracking-wide">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Message from the President */}
        <section className="py-20 md:py-28 px-6 max-w-5xl mx-auto w-full">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="md:col-span-5 relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden bg-neutral-200 shadow-xl border border-neutral-200/60 relative">
                <Image 
                  src="/images/exchairman.jpg" 
                  alt="Thư Ngỏ Từ Ban Chấp Hành" 
                  fill
                  className="object-cover transition-all duration-500 hover:scale-105 hover:brightness-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-xl border border-neutral-200/50 z-10">
                  <p className="font-sans font-bold text-neutral-900 text-sm leading-none">Anh Trần Hiếu Kỳ</p>
                  <p className="font-mono text-[10px] text-neutral-500 mt-1 uppercase tracking-wider">Nguyên Chi Hội trưởng VSA</p>
                </div>
              </div>
            </motion.div>

            <div className="md:col-span-7 flex flex-col justify-center">
              <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-red-600 uppercase tracking-widest mb-3">
                <Heart className="w-3.5 h-3.5 text-red-600 fill-red-600" />
                Thư Ngỏ Từ Ban Chấp Hành
              </span>
              <h2 className="text-2xl md:text-3xl font-sans font-bold text-neutral-900 tracking-tight leading-tight mb-6">
                &ldquo;Đoàn kết là sức mạnh, gắn kết là tương lai.&rdquo;
              </h2>
              <div className="space-y-4 text-sm md:text-base text-neutral-600 font-sans leading-relaxed">
                <p>
                  Chào mừng tất cả các bạn học sinh, sinh viên và các bậc phụ huynh đến với Cổng thông tin điện tử của Hội Sinh viên Việt Nam tại Đại học Trùng Khánh.
                </p>
                <p>
                  Được thành lập với sứ mệnh hỗ trợ và phát triển cộng đồng người Việt tại một trong những ngôi trường trọng điểm và năng động nhất Trung Quốc, VSA CQU không ngừng đổi mới để mang lại giá trị thiết thực trong học thuật, đời sống và hướng nghiệp.
                </p>
                <p>
                  Nơi đây không chỉ là điểm tựa vững chắc cho các bạn trẻ Việt Nam học tập xa nhà, mà còn là đại sứ quảng bá nét đẹp văn hóa, tinh thần Việt Nam đến bạn bè quốc tế. Hãy cùng chúng tôi xây dựng một tập thể vững mạnh!
                </p>
              </div>
              <div className="mt-8">
                <Link href="/about">
                  <Button variant="secondary" size="md">
                    Xem Thêm Về Sứ Mệnh
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Featured News & Events */}
        <section className="py-16 md:py-24 bg-neutral-100/50 border-t border-b border-neutral-200/40 px-6">
          <div className="max-w-7xl mx-auto w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-neutral-200 text-neutral-700 mb-3 uppercase tracking-wider">
                  Cập Nhật Thường Xuyên
                </span>
                <h2 className="text-2xl md:text-3xl font-sans font-bold tracking-tight text-neutral-900">
                  Tin Tức & Hoạt Động Mới Nhất
                </h2>
              </div>
              <Link href="/news" className="mt-4 md:mt-0 flex items-center text-sm font-medium text-red-600 hover:text-red-700 transition-colors group">
                Xem tất cả tin tức
                <ArrowRight className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {recentNews.map((news, idx) => (
                <Card key={idx} className="h-full flex flex-col justify-between" hoverEffect>
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-red-600 bg-red-50 px-2 py-0.5 rounded-md border border-red-100">
                        {news.tag}
                      </span>
                      <span className="text-xs text-neutral-400 font-mono">{news.date}</span>
                    </div>
                    <CardTitle className="text-base font-semibold leading-snug line-clamp-2 hover:text-red-600 transition-colors">
                      <Link href={news.link}>{news.title}</Link>
                    </CardTitle>
                    <CardDescription className="text-xs text-neutral-500 mt-2 line-clamp-3 leading-relaxed">
                      {news.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardFooter className="pt-0 border-t-0">
                    <Link href={news.link} className="text-xs font-semibold text-neutral-800 hover:text-red-600 inline-flex items-center group/link">
                      Xem chi tiết
                      <ChevronRight className="w-3.5 h-3.5 ml-0.5 transition-transform duration-200 group-hover/link:translate-x-0.5" />
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner Section */}
        <section className="py-20 md:py-28 px-6 max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl bg-neutral-900 border border-neutral-800 p-8 md:p-16 text-center relative overflow-hidden"
          >
            {/* Ambient Red Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono text-amber-500 bg-amber-500/10 border border-amber-500/20 mb-6 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Cộng Đồng Đang Chờ Đón Bạn
              </span>
              <h2 className="text-3xl md:text-5xl font-sans font-bold text-white tracking-tight leading-tight mb-6">
                Sẵn Sàng Cho Hành Trình Du Học Ý Nghĩa?
              </h2>
              <p className="text-neutral-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed mb-8">
                Hãy chuẩn bị hành trang tốt nhất cho chặng đường học tập tại Đại học Trùng Khánh cùng những kinh nghiệm quý báu từ các thế hệ đi trước.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/freshman-guide" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white border-red-700 shadow-lg shadow-red-600/20">
                    Đọc Cẩm Nang Ngay
                  </Button>
                </Link>
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-neutral-300 hover:text-white hover:bg-white/5 border-neutral-800">
                    Liên hệ Hỗ Trợ
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
