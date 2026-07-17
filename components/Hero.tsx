'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Button } from './Button';
import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface HeroProps {
  badge?: string;
  title: React.ReactNode;
  subtitle: string;
  ctaText?: string;
  ctaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
}

export function Hero({
  badge = 'Vietnamese Students Association @ Chongqing University',
  title,
  subtitle,
  ctaText = 'Khám Phá Ngay',
  ctaLink = '/freshman-guide',
  secondaryCtaText = 'Về Chúng Tôi',
  secondaryCtaLink = '/about',
}: HeroProps) {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28 bg-radial from-neutral-50 via-white to-neutral-50">
      {/* Background Decorative Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[5%] w-[400px] h-[400px] rounded-full bg-red-500/5 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] rounded-full bg-yellow-500/5 blur-[150px]" />
      </div>

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        {/* Badge */}
        {badge && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-neutral-100 text-neutral-800 border border-neutral-200/60 mb-6 cursor-default"
          >
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            <span className="font-sans font-medium tracking-wide">{badge}</span>
          </motion.div>
        )}

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl font-sans font-extrabold tracking-tight text-neutral-900 leading-[1.1] mb-6"
        >
          {title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-base sm:text-lg md:text-xl text-neutral-500 max-w-3xl mx-auto font-sans leading-relaxed mb-10"
        >
          {subtitle}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href={ctaLink}>
            <Button size="lg" className="w-full sm:w-auto font-semibold">
              {ctaText}
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
          <Link href={secondaryCtaLink}>
            <Button variant="outline" size="lg" className="w-full sm:w-auto font-semibold">
              {secondaryCtaText}
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
