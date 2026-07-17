'use client';

import * as React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SectionTitle } from '@/components/SectionTitle';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/Card';
import { Button } from '@/components/Button';
import { FileText, Download, Search, ExternalLink, GraduationCap, Code, Briefcase, BookOpen } from 'lucide-react';

const RESOURCES = [
  {
    title: 'Đề Thi & Tài Liệu Giải Tích - Đại Số Tuyến Tính CQU',
    category: 'Giáo Trình',
    type: 'PDF',
    size: '14.2 MB',
    author: 'Ban Học Thuật VSA',
    downloads: 324,
    desc: 'Tổng hợp đề cương ôn tập, đề thi mẫu các năm học trước kèm lời giải chi tiết hệ đại học năm thứ nhất.',
    icon: BookOpen,
  },
  {
    title: 'Cẩm Nang Hướng Dẫn Xin Học Bổng CSC Toàn Phần',
    category: 'Học Bổng',
    type: 'DOCX',
    size: '4.8 MB',
    author: 'Bùi Minh Quân (Chủ tịch)',
    downloads: 512,
    desc: 'Kinh nghiệm thực tế, cách viết kế hoạch học tập (study plan) và chuẩn bị thư giới thiệu từ giáo sư để xin học bổng chính phủ.',
    icon: GraduationCap,
  },
  {
    title: 'Tài Liệu Ôn Thi Chứng Chỉ Tiếng Trung HSK 5 - HSK 6',
    category: 'Ngôn Ngữ',
    type: 'ZIP',
    size: '128 MB',
    author: 'Lưu Học Sinh Khóa Trước',
    downloads: 418,
    desc: 'Bao gồm từ vựng cốt lõi, đề thi thử thực tế và file nghe kèm đáp án chuẩn bị cho kỳ thi năng lực Hán ngữ mới nhất.',
    icon: Code,
  },
  {
    title: 'Danh Sách Doanh Nghiệp Nhận Thực Tập Sinh Việt Nam 2026',
    category: 'Tuyển Dụng',
    type: 'XLSX',
    size: '2.1 MB',
    author: 'Ban Đối Ngoại VSA',
    downloads: 189,
    desc: 'Danh sách các công ty đa quốc gia tại Trùng Khánh, Thượng Hải, Thâm Quyến chào đón du học sinh Việt Nam thực tập.',
    icon: Briefcase,
  },
];

export default function ResourcesPage() {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState('Tất Cả');

  const categories = ['Tất Cả', 'Giáo Trình', 'Học Bổng', 'Ngôn Ngữ', 'Tuyển Dụng'];

  const filteredResources = RESOURCES.filter((res) => {
    const matchesSearch = res.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          res.desc.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Tất Cả' || res.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 py-16 md:py-24 px-6 max-w-7xl mx-auto w-full">
        <SectionTitle
          badge="Kho Học Liệu"
          title="Tài Nguyên Học Tập &amp; Sự Nghiệp"
          subtitle="Kho lưu trữ tài liệu, đề cương môn học, giáo trình, hướng dẫn học bổng và cơ hội nghề nghiệp dành riêng cho thành viên VSA CQU."
        />

        {/* Search & Filter bar */}
        <div className="mb-12 flex flex-col md:flex-row gap-4 items-center justify-between border-b border-neutral-200/60 pb-8">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-lg text-xs font-medium border font-sans transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-neutral-900 text-white border-neutral-950'
                    : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50 hover:text-neutral-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Tìm kiếm tài nguyên..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs font-sans px-4 py-2.5 pl-10 rounded-xl border border-neutral-200 bg-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all duration-200"
            />
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
          </div>
        </div>

        {/* Resources Grid */}
        {filteredResources.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredResources.map((res, idx) => (
              <Card key={idx} className="flex flex-col h-full justify-between border border-neutral-200" hoverEffect>
                <CardHeader className="p-0">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-red-600 bg-red-50 px-2.5 py-1 rounded-md border border-red-100">
                      {res.category}
                    </span>
                    <span className="text-xs text-neutral-400 font-mono">
                      Dung lượng: {res.size} &bull; Định dạng: {res.type}
                    </span>
                  </div>
                  <CardTitle className="text-lg font-bold leading-tight mb-2 hover:text-red-600 transition-colors">
                    {res.title}
                  </CardTitle>
                  <CardDescription className="text-sm text-neutral-500 leading-relaxed">
                    {res.desc}
                  </CardDescription>
                </CardHeader>

                <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-mono text-neutral-400 leading-none">Tác giả</span>
                    <span className="text-xs font-semibold text-neutral-700 mt-1 font-sans">{res.author}</span>
                  </div>
                  <Button size="sm" variant="outline" className="text-xs gap-1.5 font-semibold bg-white">
                    <Download className="w-3.5 h-3.5" />
                    Tải về ({res.downloads})
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-neutral-200 rounded-2xl bg-white">
            <p className="text-neutral-400 text-sm font-sans mb-2">Không tìm thấy tài nguyên phù hợp.</p>
            <p className="text-neutral-500 text-xs font-sans">Vui lòng thử từ khóa hoặc danh mục khác.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
