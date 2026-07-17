'use client';

import * as React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SectionTitle } from '@/components/SectionTitle';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/Card';
import { Button } from '@/components/Button';
import { Mail, Phone, MapPin, Send, MessageSquareCode, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactPage() {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    role: 'Sinh Viên Hiện Tại',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', role: 'Sinh Viên Hiện Tại', message: '' });
    }, 1000);
  };

  const contactOptions = [
    {
      title: 'Hỗ Trợ Học Tập & Thủ Tục',
      desc: 'Giải đáp học tập, giáo trình, thủ tục nhập cảnh và gia hạn trú học xá.',
      email: 'minhquan.cqu@gmail.com',
      icon: MessageSquareCode,
    },
    {
      title: 'Hợp Tác & Tài Trợ',
      desc: 'Mời tài trợ, liên kết truyền thông và hợp tác doanh nghiệp.',
      email: 'Pikachuahihi123@gmail.com',
      icon: Mail,
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 py-16 md:py-24 px-6 max-w-7xl mx-auto w-full">
        <SectionTitle
          badge="Kết Nối Với Chúng Tôi"
          title="Liên Hệ &amp; Hỗ Trợ Lưu Học Sinh"
          subtitle="Hãy gửi thông tin cho chúng tôi nếu bạn có bất kỳ thắc mắc nào về cuộc sống, học tập, thủ tục nhập học hay cơ hội hợp tác tại Đại học Trùng Khánh."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contacts */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl font-sans font-bold text-neutral-900 pb-3 border-b border-neutral-200">
                Kênh Hỗ Trợ Trực Tiếp
              </h3>
              <p className="text-sm text-neutral-500 font-sans leading-relaxed">
                Các ban ngành chuyên môn của VSA CQU sẽ trả lời email của bạn trong thời gian tối đa là 24 giờ.
              </p>
            </div>

            <div className="space-y-6">
              {contactOptions.map((opt, idx) => (
                <Card key={idx} className="border border-neutral-200" hoverEffect>
                  <div className="flex gap-4 items-start">
                    <div className="p-3 rounded-xl bg-red-50 text-red-600 border border-red-100 shrink-0">
                      <opt.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-neutral-900 text-sm mb-1">{opt.title}</h4>
                      <p className="text-xs text-neutral-500 font-sans leading-relaxed mb-2.5">{opt.desc}</p>
                      <a href={`mailto:${opt.email}`} className="text-xs font-mono font-semibold text-red-600 hover:underline">
                        {opt.email}
                      </a>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Address Info */}
            <div className="bg-neutral-100/75 border border-neutral-200/60 rounded-2xl p-6 space-y-4">
              <h4 className="font-sans font-bold text-neutral-900 text-sm">Văn phòng hỗ trợ lưu học sinh VSA CQU</h4>
              <div className="space-y-3 text-xs md:text-sm text-neutral-500 font-sans">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                  <span>Chongqing University Huxi Campus (Học xá B), Shapingba District, Chongqing, China.</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-neutral-400 shrink-0" />
                  <span>Pikachuahihi123@gmail.com</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <Card className="border border-neutral-200 p-6 md:p-8" hoverEffect={false}>
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="font-sans font-bold text-lg text-neutral-900 mb-2">Gửi Tin Nhắn / Thắc Mắc</h3>
                    <p className="text-xs text-neutral-400 font-sans leading-relaxed mb-6">
                      Bất kỳ câu hỏi nào về visa, chỗ ở ký túc xá, giáo trình, sim thẻ ngân hàng... chúng tôi luôn sẵn sàng hỗ trợ các bạn.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1.5 font-sans">Họ Và Tên</label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Nguyễn Văn A"
                            className="w-full text-xs font-sans px-3.5 py-2.5 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1.5 font-sans">Email Liên Hệ</label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="vanya@example.com"
                            className="w-full text-xs font-sans px-3.5 py-2.5 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1.5 font-sans">Bạn là ai?</label>
                        <select
                          value={formData.role}
                          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                          className="w-full text-xs font-sans px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all"
                        >
                          <option>Tân Sinh Viên K2026</option>
                          <option>Sinh Viên Hiện Tại</option>
                          <option>Cựu Sinh Viên (Alumni)</option>
                          <option>Phụ Huynh Học Sinh</option>
                          <option>Đối Tác / Nhà Tài Trợ</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1.5 font-sans">Nội Dung Cần Hỗ Trợ</label>
                        <textarea
                          required
                          rows={5}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Nhập chi tiết thắc mắc của bạn tại đây để VSA CQU kịp thời phản hồi..."
                          className="w-full text-xs font-sans px-3.5 py-2.5 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all"
                        />
                      </div>

                      <div className="pt-2">
                        <Button type="submit" className="w-full font-semibold text-xs py-2.5 bg-red-600 hover:bg-red-700 text-white border-red-700 shadow-md shadow-red-600/10">
                          <Send className="w-3.5 h-3.5 mr-1" />
                          Gửi Tin Nhắn Hỗ Trợ
                        </Button>
                      </div>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-center py-12 space-y-4"
                  >
                    <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-500 border border-emerald-100 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h3 className="font-sans font-bold text-xl text-neutral-900">Gửi Tin Nhắn Thành Công!</h3>
                    <p className="text-xs md:text-sm text-neutral-500 max-w-sm mx-auto leading-relaxed">
                      Cảm ơn bạn đã liên hệ với VSA CQU. Chúng tôi đã ghi nhận thắc mắc và bộ phận phụ trách sẽ liên hệ phản hồi qua email sớm nhất có thể.
                    </p>
                    <div className="pt-6">
                      <Button size="sm" variant="outline" onClick={() => setIsSubmitted(false)} className="text-xs font-semibold bg-white">
                        Gửi Lại Tin Nhắn Khác
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
