'use client';

import React, { useState, FormEvent } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  MapPin, 
  Send, 
  CheckCircle2, 
  ChevronRight, 
  MessageSquare, 
  HelpCircle,
  ArrowRight,
  Home,
  Phone
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ name: '', email: '', subject: '', message: '' });

    // Reset success message after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'ikpmj.jogja@gmail.com',
      link: 'mailto:ikpmj.jogja@gmail.com',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: Phone,
      title: 'Instagram',
      value: '@ikpmj_jogja',
      link: 'https://instagram.com/ikpmj_jogja',
      color: 'bg-pink-100 text-pink-600',
    },
    {
      icon: MapPin,
      title: 'Lokasi',
      value: 'Yogyakarta, Indonesia',
      link: null,
      color: 'bg-amber-100 text-amber-600',
    }
  ];

  const faqs = [
    {
      question: "Bagaimana cara bergabung dengan IKPMJ?",
      answer: "Anda dapat bergabung dengan mengisi formulir pendaftaran anggota baru yang biasanya dibuka pada awal tahun ajaran, atau dengan menghubungi kami langsung melalui DM Instagram untuk informasi lebih lanjut."
    },
    {
      question: "Apakah ada biaya keanggotaan?",
      answer: "Tidak ada biaya pendaftaran untuk bergabung dengan IKPMJ. Kami menjunjung tinggi asas kekeluargaan dan gotong royong dalam setiap kegiatan kami."
    },
    {
      question: "Siapa saja yang bisa menjadi anggota?",
      answer: "Seluruh mahasiswa yang berasal dari Jember dan sedang menempuh pendidikan di Yogyakarta berhak menjadi anggota IKPMJ."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#F3F4F6]">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-40 pb-20 overflow-hidden bg-[#FAFAFA]">
          {/* Background Grid Lines */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 flex justify-between px-4 md:px-8 lg:px-16">
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
            </div>
          </div>

          <div className="container relative z-10 mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {/* Breadcrumb */}
              <div className="flex justify-center items-center gap-2 text-gray-500 font-medium mb-6 bg-white w-fit mx-auto px-6 py-2 rounded-full border border-gray-200 shadow-sm">
                <Link href="/" className="hover:text-blue-600 transition-colors flex items-center gap-2">
                    <Home size={16} />
                    Beranda
                </Link>
                <ChevronRight className="w-4 h-4 text-gray-300" />
                <span className="text-gray-900">Kontak</span>
              </div>
              
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 mb-6">
                <span className="text-sm font-semibold text-black">Hubungi Kami</span>
              </span>
              
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
                <span className="text-gray-900">Kontak</span>{' '}
                <span className="text-gray-400">Kami</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
                Punya pertanyaan, saran, atau ingin berkolaborasi? 
                Kami senang mendengar dari Anda. Jangan ragu untuk menghubungi kami.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 lg:py-24 relative bg-[#F3F4F6]">
          {/* Background Grid Lines */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 flex justify-between px-4 md:px-8 lg:px-16">
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
            </div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-3 gap-8">
              
              {/* Left Column: Contact Form */}
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="lg:col-span-2"
              >
                <div className="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-sm p-8 md:p-10">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                        <MessageSquare className="w-6 h-6" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">Kirim Pesan</h2>
                        <p className="text-sm text-gray-500">Kami akan membalas secepat mungkin</p>
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="name" className="text-sm font-medium text-gray-700">
                            Nama Lengkap
                          </label>
                          <Input
                            id="name"
                            name="name"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="bg-gray-50 border-gray-200 focus:bg-white focus:border-blue-500 text-gray-900 placeholder:text-gray-400 transition-all rounded-xl h-12"
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="email" className="text-sm font-medium text-gray-700">
                            Alamat Email
                          </label>
                          <Input
                            id="email"
                            type="email"
                            name="email"
                            placeholder="nama@email.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="bg-gray-50 border-gray-200 focus:bg-white focus:border-blue-500 text-gray-900 placeholder:text-gray-400 transition-all rounded-xl h-12"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="subject" className="text-sm font-medium text-gray-700">
                          Subjek
                        </label>
                        <Input
                          id="subject"
                          name="subject"
                          placeholder="Apa yang ingin Anda sampaikan?"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="bg-gray-50 border-gray-200 focus:bg-white focus:border-blue-500 text-gray-900 placeholder:text-gray-400 transition-all rounded-xl h-12"
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium text-gray-700">
                          Pesan
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={6}
                          placeholder="Tulis pesan Anda di sini..."
                          value={formData.message}
                          onChange={handleChange}
                          required
                          className={cn(
                            "flex min-h-[150px] w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:border-blue-500 disabled:cursor-not-allowed disabled:opacity-50 transition-all focus:bg-white",
                          )}
                        />
                      </div>

                      <div className="pt-2">
                        <Button 
                          type="submit" 
                          disabled={isSubmitting || isSuccess}
                          className="w-full md:w-auto min-w-[160px] h-12 text-base font-medium rounded-xl bg-blue-600 text-white hover:bg-blue-700"
                        >
                          {isSubmitting ? (
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              <span>Mengirim...</span>
                            </div>
                          ) : isSuccess ? (
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-5 h-5" />
                              <span>Terkirim!</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-2">
                              <span>Kirim Pesan</span>
                              <Send className="w-4 h-4" />
                            </div>
                          )}
                        </Button>
                      </div>

                      <AnimatePresence>
                        {isSuccess && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="bg-green-50 text-green-600 border border-green-200 px-4 py-3 rounded-xl flex items-center gap-3 text-sm"
                          >
                            <CheckCircle2 className="w-5 h-5 shrink-0" />
                            <p>Terima kasih! Pesan Anda telah berhasil dikirim. Kami akan segera menghubungi Anda.</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </form>
                </div>
              </motion.div>

              {/* Right Column: Info Cards */}
              <div className="space-y-6 lg:mt-0">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + (index * 0.1) }}
                  >
                    <div className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:border-blue-200 transition-all duration-300 hover:shadow-md">
                      <div className="flex items-start gap-5">
                        <div className={cn(
                          "p-3.5 rounded-xl transition-colors duration-300 shrink-0",
                          info.color,
                        )}>
                          <info.icon className="w-6 h-6" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-gray-900 mb-1">{info.title}</h3>
                          {info.link ? (
                            <a 
                              href={info.link} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-gray-500 hover:text-blue-600 transition-colors break-words text-sm leading-relaxed block"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <p className="text-gray-500 text-sm leading-relaxed">{info.value}</p>
                          )}
                        </div>
                        {info.link && (
                          <div className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600" />
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}

                <motion.div
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ duration: 0.5, delay: 0.7 }}
                   className="bg-blue-50 rounded-2xl p-6 relative overflow-hidden mt-8 border border-blue-100"
                >
                  <div className="relative z-10">
                    <h3 className="font-bold text-lg mb-2 text-blue-600">Mari Berkunjung!</h3>
                    <p className="text-gray-600 text-sm mb-4">Sekretariat kami terbuka untuk silaturahmi.</p>
                    <Button variant="outline" size="sm" className="bg-transparent border-blue-300 text-blue-600 hover:bg-blue-600 hover:text-white">
                      Lihat di Maps
                    </Button>
                  </div>
                  <div className="absolute -bottom-4 -right-4 opacity-10 text-blue-600">
                    <MapPin className="w-32 h-32" />
                  </div>
                </motion.div>
              </div>

            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-[#FAFAFA] border-t border-gray-200">
          {/* Background Grid Lines */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 flex justify-between px-4 md:px-8 lg:px-16">
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
              <div className="w-px h-full border-l border-dashed border-gray-300/60"></div>
            </div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 mb-6">
                <span className="text-sm font-semibold text-black">FAQ</span>
              </span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2">Pertanyaan <span className="text-gray-400">Umum</span></h2>
              <p className="text-gray-500 mt-3">Beberapa pertanyaan yang sering diajukan seputar IKPMJ</p>
            </div>

            <div className="max-w-3xl mx-auto grid gap-6">
              {faqs.map((faq, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 hover:shadow-md border border-gray-200 hover:border-blue-200 transition-all duration-300"
                >
                  <div className="flex gap-4 items-start">
                    <div className="mt-1 p-2 bg-blue-100 rounded-full text-blue-600 shrink-0">
                      <HelpCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
