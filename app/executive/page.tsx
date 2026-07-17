'use client';

import * as React from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SectionTitle } from '@/components/SectionTitle';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/Card';
import { Mail, Briefcase, GraduationCap } from 'lucide-react';

export default function ExecutivePage() {
  const leaders = [
    {
      name: 'Nguyễn Tuấn Kiệt',
      role: 'Chi Hội trưởng',
      major: 'Cử nhân - Khoa Marketing',
      email: 'iker.ngy03@qq.com',
      quote: 'Hãy làm việc hết mình để tạo dựng một cộng đồng VSA đoàn kết và luôn đi đầu trong đổi mới sáng tạo.',
      image: '/images/kiet.jpg',
    },
    {
      name: 'Lê Hương Ly',
      role: 'Bí Thư Chi Hội',
      major: 'Cử nhân - Khoa Giáo dục Quốc tế Hán ngữ',
      email: 'huongly8205@gmail.com ',
      quote: 'Du học không chỉ là tích lũy tri thức mà còn là trải nghiệm kết nối, xây dựng tình đồng hương quý giá.',
      image: '/images/huongly.jpg',
    },
    {
      name: 'Đào Thị Ty',
      role: 'Đại diện LHS Việt Nam tại Trường Đại học Trùng Khánh',
      major: 'Cử nhân - Khoa Giáo dục Quốc tế Hán ngữ',
      email: 'tyuting27@gmail.com ',
      quote: 'Kiến tạo quan hệ đối tác bền chặt, quảng bá hình ảnh năng động của lưu học sinh Việt Nam đến bạn bè quốc tế.',
      image: '/images/tyy.jpg',
    }
  ];

  const TTdepartments = [
  {
    name: 'Phan Thị Thu Hương',
    role: 'TV Ban Truyền Thông',
    major: 'Nghiên cứu sinh - Khoa Nghệ thuật Sân khấu và Biên đạo',
    email: 'phanthuhuong295@gmail.com ',
    quote: 'Chịu trách nhiệm tổ chức các buổi tọa đàm khoa học, chia sẻ tài liệu, hướng dẫn viết luận án và tổ chức các câu lạc bộ ôn thi học thuật.',
    image: '/images/xigua.jpg',
  },
  {
    name: 'Nguyễn Thị Tường Vy ',
    role: 'TV Ban Truyền Thông',
    major: 'Cử nhân - Khoa Truyền thông và Báo chí',
    email: 'rosamultiflora0105@gmail.com ',
    quote: 'Phụ trách biên tập nội dung, vận hành mạng xã hội, thiết kế hình ảnh truyền thông và điều phối tổ chức các chương trình lễ hội thường niên.',
    image: '/images/tuongvy.jpg',
  },
  {
    name: 'Nguyễn Phương Anh',
    role: 'TV Ban Truyền Thông',
    major: 'Cử nhân - Khoa Nghệ thuật Sân khấu và Biên đạo',
    email: 'anhphuong025106@gmail.com ',
    quote: 'Tổ chức các hoạt động giải bóng đá nam nữ, hội thao, đội văn nghệ xung kích biểu diễn trong các ngày lễ lớn của lưu học sinh.',
    image: 'https://picsum.photos/seed/dept3/400/400',
  },
];

  const NDdepartments = [
  {
    name: 'Nguyễn Ngọc Anh',
    role: 'TV Ban Nội Dung',
    major: 'Cử nhân - Khoa Giáo dục Quốc tế Hán ngữ',
    email: 'vuongnhuoclam1203@gmail.com ',
    quote: 'Chịu trách nhiệm tổ chức các buổi tọa đàm khoa học, chia sẻ tài liệu, hướng dẫn viết luận án và tổ chức các câu lạc bộ ôn thi học thuật.',
    image: 'https://picsum.photos/seed/dept1/400/400',
  },
  {
    name: 'Nguyễn Đình Sinh Quảng',
    role: 'TV Ban Nội Dung',
    major: 'Cử nhân - Khoa Marketing',
    email: 'pikachuahihi123@gmail.com',
    quote: 'Phụ trách biên tập nội dung, vận hành mạng xã hội, thiết kế hình ảnh truyền thông và điều phối tổ chức các chương trình lễ hội thường niên.',
    image: 'https://picsum.photos/seed/dept2/400/400',
  },
];

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 py-16 md:py-24 px-6 max-w-7xl mx-auto w-full">
        <SectionTitle
          badge="Nhân Sự Ban Chấp Hành"
          title="Ban Chấp Hành VSA CQU"
          subtitle="Gặp gỡ đội ngũ điều hành đầy nhiệt huyết, năng động và trách nhiệm của Hội Sinh viên Việt Nam tại Đại học Trùng Khánh nhiệm kỳ 2026 - 2027."
        />

        {/* Core Leadership Group */}
        <div className="mb-20">
          <h3 className="text-xl font-sans font-bold text-neutral-900 mb-8 pb-3 border-b border-neutral-200">
            Thường Trực Ban Chấp Hành
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leaders.map((leader, idx) => (
              <Card key={idx} className="flex flex-col h-full border border-neutral-200" hoverEffect>
                <div className="aspect-square w-full rounded-xl overflow-hidden bg-neutral-100 mb-6 border border-neutral-100 relative">
                  <Image 
                    src={leader.image} 
                    alt={leader.name} 
                    fill
                    className="object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm z-10">
                    {leader.role}
                  </div>
                </div>

                <CardHeader className="p-0 mb-4">
                  <CardTitle className="text-xl">{leader.name}</CardTitle>
                  <CardDescription className="text-red-600 font-medium text-xs uppercase tracking-wide mt-1">
                    {leader.role}
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-0 text-neutral-600 space-y-3 flex-1 text-sm">
                  <div className="flex items-start gap-2">
                    <GraduationCap className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                    <span>{leader.major}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-neutral-400 shrink-0" />
                    <a href={`mailto:${leader.email}`} className="hover:text-red-600 transition-colors underline">
                      {leader.email}
                    </a>
                  </div>
                  <p className="italic text-neutral-500 pt-3 border-t border-neutral-100 mt-2">
                    &ldquo;{leader.quote}&rdquo;
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* TT Department */}
        <div className="mb-20">
          <h3 className="text-xl font-sans font-bold text-neutral-900 mb-8 pb-3 border-b border-neutral-200">
            Thành viên Ban Truyền Thông
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TTdepartments.map((TT, idx) => (
              <Card key={idx} className="flex flex-col h-full border border-neutral-200" hoverEffect>
                <div className="aspect-square w-full rounded-xl overflow-hidden bg-neutral-100 mb-6 border border-neutral-100 relative">
                  <Image 
                    src={TT.image} 
                    alt={TT.name} 
                    fill
                    className="object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm z-10">
                    {TT.role}
                  </div>
                </div>

                <CardHeader className="p-0 mb-4">
                  <CardTitle className="text-xl">{TT.name}</CardTitle>
                  <CardDescription className="text-red-600 font-medium text-xs uppercase tracking-wide mt-1">
                    {TT.role}
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-0 text-neutral-600 space-y-3 flex-1 text-sm">
                  <div className="flex items-start gap-2">
                    <GraduationCap className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                    <span>{TT.major}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-neutral-400 shrink-0" />
                    <a href={`mailto:${TT.email}`} className="hover:text-red-600 transition-colors underline">
                      {TT.email}
                    </a>
                  </div>
                  <p className="italic text-neutral-500 pt-3 border-t border-neutral-100 mt-2">
                    &ldquo;{TT.quote}&rdquo;
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* ND Department */}
        <div className="mb-20">
          <h3 className="text-xl font-sans font-bold text-neutral-900 mb-8 pb-3 border-b border-neutral-200">
            Thành viên Ban Nội Dung
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {NDdepartments.map((ND, idx) => (
              <Card key={idx} className="flex flex-col h-full border border-neutral-200" hoverEffect>
                <div className="aspect-square w-full rounded-xl overflow-hidden bg-neutral-100 mb-6 border border-neutral-100 relative">
                  <Image 
                    src={ND.image} 
                    alt={ND.name} 
                    fill
                    className="object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm z-10">
                    {ND.role}
                  </div>
                </div>

                <CardHeader className="p-0 mb-4">
                  <CardTitle className="text-xl">{ND.name}</CardTitle>
                  <CardDescription className="text-red-600 font-medium text-xs uppercase tracking-wide mt-1">
                    {ND.role}
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-0 text-neutral-600 space-y-3 flex-1 text-sm">
                  <div className="flex items-start gap-2">
                    <GraduationCap className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                    <span>{ND.major}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-neutral-400 shrink-0" />
                    <a href={`mailto:${ND.email}`} className="hover:text-red-600 transition-colors underline">
                      {ND.email}
                    </a>
                  </div>
                  <p className="italic text-neutral-500 pt-3 border-t border-neutral-100 mt-2">
                    &ldquo;{ND.quote}&rdquo;
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
