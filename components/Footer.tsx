'use client';

import * as React from 'react';
import Link from 'next/link';
import { Mail, Globe, MapPin, ExternalLink } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 bg-neutral-50/50 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
        {/* Brand Section */}
        <div className="md:col-span-2 flex flex-col space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white font-extrabold shadow-sm">
              <span className="font-sans text-xs">VSA</span>
            </div>
            <span className="font-sans font-bold text-neutral-900 tracking-tight text-base">VSA CQU</span>
          </Link>
          <p className="text-sm text-neutral-500 max-w-sm leading-relaxed">
            Hội Sinh viên Việt Nam tại Đại học Trùng Khánh (VSA CQU) - Cầu nối đoàn kết, hỗ trợ học tập và phát triển toàn diện cho cộng đồng du học sinh Việt Nam.
          </p>
          <div className="flex flex-col space-y-2 pt-2">
            <div className="flex items-center gap-2 text-xs text-neutral-500 font-sans">
              <MapPin className="w-4 h-4 text-neutral-400 shrink-0" />
              <span>Chongqing University, Chongqing, China</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-neutral-500 font-sans">
              <Mail className="w-4 h-4 text-neutral-400 shrink-0" />
              <a href="mailto:Pikachuahihi123@gmail.com" className="hover:text-neutral-900 transition-colors underline">
                Pikachuahihi123@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xs font-mono font-semibold text-neutral-400 uppercase tracking-wider mb-4">
            Khám Phá
          </h4>
          <ul className="space-y-2.5">
            <li>
              <Link href="/about" className="text-sm text-neutral-600 hover:text-neutral-950 transition-colors font-sans">
                Giới Thiệu
              </Link>
            </li>
            <li>
              <Link href="/executive" className="text-sm text-neutral-600 hover:text-neutral-950 transition-colors font-sans">
                Ban Chấp Hành
              </Link>
            </li>
            <li>
              <Link href="/freshman-guide" className="text-sm text-neutral-600 hover:text-neutral-950 transition-colors font-sans">
                Cẩm Nang Tân Sinh Viên
              </Link>
            </li>
            <li>
              <Link href="/resources" className="text-sm text-neutral-600 hover:text-neutral-950 transition-colors font-sans">
                Tài Nguyên Học Tập
              </Link>
            </li>
          </ul>
        </div>

        {/* Community Links */}
        <div>
          <h4 className="text-xs font-mono font-semibold text-neutral-400 uppercase tracking-wider mb-4">
            Liên Kết Ngoài
          </h4>
          <ul className="space-y-2.5">
            <li>
              <a
                href="https://www.cqu.edu.cn/"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-neutral-600 hover:text-neutral-950 transition-colors inline-flex items-center gap-1 font-sans"
              >
                Đại Học Trùng Khánh
                <ExternalLink className="w-3 h-3 text-neutral-400" />
              </a>
            </li>
            <li>
              <Link href="/news" className="text-sm text-neutral-600 hover:text-neutral-950 transition-colors font-sans">
                Tin Tức & Hoạt Động
              </Link>
            </li>
            <li>
              <Link href="/sponsors" className="text-sm text-neutral-600 hover:text-neutral-950 transition-colors font-sans">
                Nhà Tài Trợ
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-sm text-neutral-600 hover:text-neutral-950 transition-colors font-sans">
                Liên Hệ & Hỗ Trợ
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-neutral-200/60 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-neutral-400 font-sans">
          &copy; {currentYear} Vietnamese Students Association at Chongqing University. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
