'use client';

import * as React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SectionTitle } from '@/components/SectionTitle';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/Card';
import { Button } from '@/components/Button';
import { Calendar, MapPin, Clock, Users, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const EVENTS = [
  {
    title: 'Gặp Mặt Chào Đón Tân Sinh Viên K2026',
    status: 'Sắp Diễn Ra',
    date: '12 Tháng 9, 2026',
    time: '18:30 - 21:00',
    location: 'Hội trường 101, Học xá B (Huxi Campus), Đại học Trùng Khánh',
    attendees: 'Dự kiến 150 người',
    desc: 'Chương trình thường niên nồng nhiệt chào mừng thế hệ lưu học sinh mới, kết hợp giao lưu văn nghệ, chia sẻ kinh nghiệm thực tế và giải đáp khúc mắc từ thầy cô điều hành.',
    color: 'border-red-200/80 bg-red-50/10',
  },
  {
    title: 'Giải Bóng Đá Nam VSA CQU Autumn Cup 2026',
    status: 'Sắp Diễn Ra',
    date: '18 Tháng 10, 2026',
    time: '08:00 - 17:30',
    location: 'Sân vận động trung tâm Huxi Campus, Đại học Trùng Khánh',
    attendees: 'Đăng ký tự do',
    desc: 'Sân chơi rèn luyện sức khỏe, gắn kết tinh thần đồng đội lành mạnh giữa các khóa sinh viên và giao hữu cùng các hội lưu học sinh quốc gia khác.',
    color: 'border-amber-200/80 bg-amber-50/10',
  },
  {
    title: 'Đêm Nhạc Hội Trung Thu Ấm Áp Tình Đồng Hương',
    status: 'Đã Diễn Ra',
    date: '25 Tháng 9, 2025',
    time: '19:00 - 21:30',
    location: 'Phòng sinh hoạt chung Lưu học sinh, Campus A',
    attendees: '90 thành viên tham dự',
    desc: 'Cùng nhau phá cỗ Trung Thu, thưởng thức bánh nướng bánh dẻo truyền thống và nghe những giai điệu quê hương thắt chặt tình nghĩa lưu học sinh xa xứ.',
    color: 'border-neutral-200 bg-white',
  },
  {
    title: 'Đại Hội Đại Biểu Toàn Thể Lưu Học Sinh Việt Nam CQU',
    status: 'Đã Diễn Ra',
    date: '15 Tháng 6, 2026',
    time: '14:00 - 17:00',
    location: 'Phòng Hội nghị Quốc tế, Thư viện Huxi Campus',
    attendees: 'Toàn thể lưu học sinh',
    desc: 'Đại hội tổng kết hoạt động nhiệm kỳ cũ, thảo luận hiến kế xây dựng phương hướng và bầu ra Ban Chấp Hành VSA CQU khóa mới chính thức.',
    color: 'border-neutral-200 bg-white',
  },
];

export default function EventsPage() {
  const [activeTab, setActiveTab] = React.useState('Tất Cả');
  const [rsvped, setRsvped] = React.useState<Record<number, boolean>>({});

  const handleRsvp = (idx: number) => {
    setRsvped((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const filteredEvents = EVENTS.filter((evt) => {
    if (activeTab === 'Tất Cả') return true;
    return evt.status === activeTab;
  });

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 py-16 md:py-24 px-6 max-w-7xl mx-auto w-full">
        <SectionTitle
          badge="Sự Kiện Kết Nối"
          title="Chương Trình &amp; Sự Kiện"
          subtitle="Khám phá các ngày hội văn hóa, giải đấu thể thao, các buổi giao lưu học thuật và định hướng sự nghiệp do VSA CQU tổ chức."
        />

        {/* Tab filters */}
        <div className="flex gap-2 justify-center mb-12 border-b border-neutral-200/60 pb-8">
          {['Tất Cả', 'Sắp Diễn Ra', 'Đã Diễn Ra'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold font-sans border transition-all duration-200 ${
                activeTab === tab
                  ? 'bg-neutral-900 text-white border-neutral-950'
                  : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 gap-8">
          {filteredEvents.map((evt, idx) => {
            const isUpcoming = evt.status === 'Sắp Diễn Ra';
            const isRegistered = rsvped[idx];

            return (
              <Card key={idx} className={`border p-6 md:p-8 ${evt.color}`} hoverEffect>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
                  {/* Left Metadata Column */}
                  <div className="lg:col-span-4 space-y-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider ${
                      isUpcoming
                        ? 'bg-red-50 text-red-600 border border-red-100'
                        : 'bg-neutral-100 text-neutral-500 border border-neutral-200'
                    }`}>
                      {evt.status}
                    </span>

                    <h3 className="text-xl md:text-2xl font-sans font-bold text-neutral-900 leading-tight">
                      {evt.title}
                    </h3>

                    <div className="space-y-2.5 pt-2 text-xs md:text-sm text-neutral-500 font-sans">
                      <div className="flex items-center gap-2.5">
                        <Calendar className="w-4 h-4 text-neutral-400 shrink-0" />
                        <span>{evt.date}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-neutral-400 shrink-0" />
                        <span>{evt.time}</span>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                        <span>{evt.location}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Users className="w-4 h-4 text-neutral-400 shrink-0" />
                        <span>{evt.attendees}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Description & Action Column */}
                  <div className="lg:col-span-8 flex flex-col justify-between h-full min-h-[140px]">
                    <p className="text-neutral-600 text-sm md:text-base leading-relaxed font-sans">
                      {evt.desc}
                    </p>

                    <div className="mt-8 flex justify-end gap-3 border-t border-neutral-100 pt-6">
                      {isUpcoming ? (
                        <Button
                          size="sm"
                          variant={isRegistered ? 'secondary' : 'primary'}
                          onClick={() => handleRsvp(idx)}
                          className={`font-semibold text-xs ${
                            isRegistered ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-red-600 hover:bg-red-700 text-white border-red-700 shadow-sm shadow-red-600/10'
                          }`}
                        >
                          {isRegistered ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                              Đã Đăng Ký RSVP
                            </>
                          ) : (
                            <>
                              Đăng Ký Tham Gia (RSVP)
                              <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                            </>
                          )}
                        </Button>
                      ) : (
                        <Button size="sm" variant="outline" disabled className="text-xs bg-neutral-50 border-neutral-200">
                          Sự Kiện Đã Kết Thúc
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
