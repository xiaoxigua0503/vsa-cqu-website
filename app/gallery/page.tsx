'use client';

import * as React from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SectionTitle } from '@/components/SectionTitle';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { X, ZoomIn, Calendar, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const IMAGES = [
  {
    src: 'https://picsum.photos/seed/gall1/800/600',
    title: 'Giao lưu bóng đá hữu nghị hè 2026',
    category: 'Thể Thao',
    date: 'Tháng 6, 2026',
    location: 'Sân bóng Huxi',
  },
  {
    src: 'https://picsum.photos/seed/gall2/800/600',
    title: 'Chào đón Tân sinh viên khóa K2025',
    category: 'Gặp Gỡ',
    date: 'Tháng 9, 2025',
    location: 'Hội trường Huxi',
  },
  {
    src: 'https://picsum.photos/seed/gall3/800/600',
    title: 'Đại hội lưu học sinh toàn quốc',
    category: 'Hội Thảo',
    date: 'Tháng 5, 2026',
    location: 'Phòng hội nghị Quốc tế',
  },
  {
    src: 'https://picsum.photos/seed/gall4/800/600',
    title: 'Gian hàng ẩm thực Việt Nam 2026',
    category: 'Văn Hóa',
    date: 'Tháng 4, 2026',
    location: 'Khu ẩm thực Campus A',
  },
  {
    src: 'https://picsum.photos/seed/gall5/800/600',
    title: 'Đêm văn nghệ Tết cổ truyền ấm áp',
    category: 'Văn Hóa',
    date: 'Tháng 2, 2026',
    location: 'Nhà hát Huxi',
  },
  {
    src: 'https://picsum.photos/seed/gall6/800/600',
    title: 'Team building gắn kết Ban chấp hành',
    category: 'Gặp Gỡ',
    date: 'Tháng 7, 2026',
    location: 'Công viên trung tâm Trùng Khánh',
  },
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = React.useState('Tất Cả');
  const [activeImage, setActiveImage] = React.useState<typeof IMAGES[0] | null>(null);

  const categories = ['Tất Cả', 'Gặp Gỡ', 'Thể Thao', 'Hội Thảo', 'Văn Hóa'];

  const filteredImages = IMAGES.filter((img) => {
    return selectedCategory === 'Tất Cả' || img.category === selectedCategory;
  });

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 py-16 md:py-24 px-6 max-w-7xl mx-auto w-full">
        <SectionTitle
          badge="Khoảnh Khắc Kỷ Niệm"
          title="Thư Viện Ảnh &amp; Hoạt Động"
          subtitle="Nơi lưu giữ những nụ cười, nhiệt huyết tuổi trẻ, những chặng đường phát triển và các hoạt động sôi nổi của tập thể VSA CQU."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-12 border-b border-neutral-200/50 pb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold font-sans border transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-neutral-900 text-white border-neutral-950'
                  : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-100 hover:text-neutral-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredImages.map((img, idx) => (
            <motion.div
              key={idx}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              onClick={() => setActiveImage(img)}
              className="group cursor-pointer"
            >
              <Card className="p-0 overflow-hidden border border-neutral-200 h-full flex flex-col justify-between" hoverEffect>
                <div className="aspect-video w-full bg-neutral-100 relative overflow-hidden">
                  <Image 
                    src={img.src} 
                    alt={img.title} 
                    fill
                    className="object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                    <div className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-xs flex items-center justify-center shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <ZoomIn className="w-5 h-5 text-neutral-900" />
                    </div>
                  </div>
                  <span className="absolute bottom-4 left-4 text-[9px] font-mono font-semibold uppercase tracking-wider text-neutral-900 bg-white/90 backdrop-blur-md px-2 py-0.5 rounded-md border border-neutral-200">
                    {img.category}
                  </span>
                </div>

                <div className="p-5">
                  <h4 className="font-sans font-semibold text-neutral-900 text-sm group-hover:text-red-600 transition-colors line-clamp-1 mb-2">
                    {img.title}
                  </h4>
                  <div className="flex items-center justify-between text-[11px] text-neutral-400 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {img.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {img.location}
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Overlay */}
        <AnimatePresence>
          {activeImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveImage(null)}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xs flex items-center justify-center p-6"
            >
              <button
                onClick={() => setActiveImage(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-4xl w-full flex flex-col gap-4"
              >
                <div className="aspect-video w-full rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 shadow-2xl relative">
                  <Image 
                    src={activeImage.src} 
                    alt={activeImage.title} 
                    fill
                    className="object-contain" 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-white px-2">
                  <span className="text-xs font-mono text-red-500 uppercase tracking-widest block mb-1">
                    {activeImage.category}
                  </span>
                  <h3 className="text-lg md:text-xl font-sans font-bold leading-tight">
                    {activeImage.title}
                  </h3>
                  <p className="text-xs md:text-sm text-neutral-400 font-sans mt-1.5 flex items-center gap-4">
                    <span>Thời gian: {activeImage.date}</span>
                    <span>Địa điểm: {activeImage.location}</span>
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
