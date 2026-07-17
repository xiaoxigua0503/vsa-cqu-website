'use client';

import * as React from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SectionTitle } from '@/components/SectionTitle';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/Card';
import { Button } from '@/components/Button';
import { Calendar, User, Eye, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const NEWS_ARTICLES = [
  {
    title: 'Chào Đón Tân Sinh Viên Khóa K2026 Nhập Học',
    date: '10 Tháng 7, 2026',
    author: 'Ban Thường Trực',
    category: 'Tin Tức',
    views: 124,
    excerpt: 'Đại diện VSA CQU đã tổ chức chiến dịch tiếp đón, hỗ trợ và dẫn dắt các bạn tân sinh viên Việt Nam thế hệ K2026 làm các thủ tục nhập học thuận lợi nhất tại các khu học xá của Đại học Trùng Khánh.',
    image: 'https://picsum.photos/seed/news1/600/400',
  },
  {
    title: 'Họp Mặt Ban Chấp Hành VSA CQU Nhiệm Kỳ Mới',
    date: '02 Tháng 7, 2026',
    author: 'Ban Văn Phòng',
    category: 'Đại Hội',
    views: 95,
    excerpt: 'Buổi họp mặt chính thức đầu tiên của Ban Chấp Hành khóa mới đã thống nhất dự thảo phương hướng hoạt động cả năm học, phân công phân nhiệm cụ thể cho các ban chuyên môn nhằm mục tiêu phục vụ lưu học sinh tốt nhất.',
    image: 'https://picsum.photos/seed/news2/600/400',
  },
  {
    title: 'Tọa Đàm Phương Pháp Viết Luận Án Khoa Học Cấp Cao',
    date: '15 Tháng 5, 2026',
    author: 'Ban Học Thuật',
    category: 'Học Thuật',
    views: 245,
    excerpt: 'Sự kiện trực tuyến chia sẻ các mẹo định dạng luận văn thạc sĩ/tiến sĩ, cách lựa chọn tạp chí khoa học uy tín SCI/EI để đăng bài của các nghiên cứu sinh xuất sắc đang làm việc tại các lab lớn của CQU.',
    image: 'https://picsum.photos/seed/news3/600/400',
  },
  {
    title: 'Lễ Hội Văn Hóa Quốc Tế CQU 2026: Bản Sắc Việt',
    date: '12 Tháng 4, 2026',
    author: 'Ban Văn Thể',
    category: 'Sự Kiện',
    views: 310,
    excerpt: 'Gian hàng ẩm thực và nghệ thuật của Việt Nam tại Lễ hội văn hóa quốc tế Đại học Trùng Khánh đã thu hút hàng ngàn lượt khách quốc tế tham quan, thưởng thức cà phê và nem rán truyền thống.',
    image: 'https://picsum.photos/seed/news4/600/400',
  },
];

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = React.useState('Tất Cả');
  const categories = ['Tất Cả', 'Tin Tức', 'Đại Hội', 'Học Thuật', 'Sự Kiện'];

  const filteredNews = NEWS_ARTICLES.filter((item) => {
    return selectedCategory === 'Tất Cả' || item.category === selectedCategory;
  });

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 py-16 md:py-24 px-6 max-w-7xl mx-auto w-full">
        <SectionTitle
          badge="Bản Tin Hoạt Động"
          title="Tin Tức &amp; Thông Báo"
          subtitle="Cập nhật nhanh chóng những tin tức, hoạt động nổi bật, thông báo quan trọng và các phong trào bổ ích từ VSA CQU."
        />

        {/* Filter categories */}
        <div className="flex flex-wrap gap-2 justify-center mb-16 border-b border-neutral-200/50 pb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium font-sans border transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-neutral-900 text-white border-neutral-950 shadow-sm'
                  : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-100 hover:text-neutral-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {filteredNews.map((art, idx) => (
            <Card key={idx} className="flex flex-col h-full justify-between overflow-hidden p-0 border border-neutral-200" hoverEffect>
              <div className="aspect-video w-full bg-neutral-100 border-b border-neutral-100 relative overflow-hidden">
                <Image 
                  src={art.image} 
                  alt={art.title} 
                  fill
                  className="object-cover filter grayscale hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 text-[10px] font-mono font-semibold uppercase tracking-wider text-red-600 bg-white px-2.5 py-1 rounded-md border border-neutral-200/50 shadow-sm z-10">
                  {art.category}
                </span>
              </div>

              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 text-xs text-neutral-400 font-mono mb-4">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {art.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      {art.author}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5" />
                      {art.views} lượt xem
                    </span>
                  </div>

                  <CardTitle className="text-xl mb-3 hover:text-red-600 transition-colors">
                    <Link href="/news">{art.title}</Link>
                  </CardTitle>
                  <CardDescription className="text-neutral-500 text-sm leading-relaxed line-clamp-3">
                    {art.excerpt}
                  </CardDescription>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-100 flex justify-end">
                  <Button size="sm" variant="ghost" className="text-xs font-semibold hover:text-red-600 group p-0">
                    Đọc tiếp
                    <ChevronRight className="w-4 h-4 ml-0.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
