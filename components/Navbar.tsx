'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, Sparkles } from 'lucide-react';
import { Button } from './Button';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { name: 'Trang Chủ', href: '/' },
  { name: 'Giới Thiệu', href: '/about' },
  { name: 'Ban Chấp Hành', href: '/executive' },
  { name: 'Cẩm Nang', href: '/freshman-guide' },
  { name: 'Tài Nguyên', href: '/resources' },
  { name: 'Tin Tức', href: '/news' },
  { name: 'Sự Kiện', href: '/events' },
  { name: 'Thư Viện', href: '/gallery' },
  { name: 'Nhà Tài Trợ', href: '/sponsors' },
  { name: 'Liên Hệ', href: '/contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-neutral-200/50 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo / Brand */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-red-600 flex items-center justify-center text-white font-extrabold shadow-sm shadow-red-500/20 group-hover:scale-105 transition-transform duration-200">
              <span className="font-sans text-sm tracking-tighter">VSA</span>
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-bold text-neutral-900 leading-none text-base tracking-tight">VSA CQU</span>
              <span className="font-mono text-[9px] text-neutral-400 mt-0.5 tracking-wider uppercase">Chongqing University</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'relative px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors font-sans tracking-tight duration-150',
                    isActive
                      ? 'text-red-600 bg-red-50/50'
                      : 'text-neutral-600 hover:text-neutral-950 hover:bg-neutral-50'
                  )}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-3 right-3 h-0.5 bg-red-600 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link href="/freshman-guide" className="hidden sm:inline-block">
              <Button size="sm" variant="outline" className="text-xs">
                <Globe className="w-3.5 h-3.5 text-neutral-500" />
                Tân Sinh Viên
              </Button>
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 top-16 z-40 bg-black/10 backdrop-blur-xs lg:hidden"
            />

            {/* Menu Container */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-x-0 top-16 z-40 bg-white border-b border-neutral-200 shadow-xl px-6 py-6 flex flex-col gap-4 lg:hidden"
            >
              <div className="grid grid-cols-2 gap-2">
                {NAV_LINKS.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        'flex items-center px-4 py-2.5 rounded-xl text-sm font-medium transition-colors font-sans',
                        isActive
                          ? 'bg-red-50 text-red-600'
                          : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                      )}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-neutral-100 flex flex-col gap-2">
                <Link href="/freshman-guide" className="w-full" onClick={() => setIsOpen(false)}>
                  <Button variant="primary" className="w-full text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5 mr-1" />
                    Cẩm Nang Tân Sinh Viên
                  </Button>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
