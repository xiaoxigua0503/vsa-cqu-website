import type {Metadata} from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'VSA CQU - Hội Sinh viên Việt Nam Đại học Trùng Khánh',
  description: 'Nền tảng số chính thức của Hội Sinh viên Việt Nam tại Đại học Trùng Khánh (VSA CQU). Đồng hành, hỗ trợ và phát triển cộng đồng du học sinh.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="vi" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased bg-neutral-50 text-neutral-900" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

