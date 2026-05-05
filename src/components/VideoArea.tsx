"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Heart } from "lucide-react";

const VideoArea = () => {
  return (
    <section className="relative w-full py-32 md:py-48 overflow-hidden bg-background">
      {/* 1. Background System - No Green */}
      <div className="absolute inset-0 bg-background z-0" />
      
      {/* Gradient Mesh - Violet/Cyan */}
      <div className="absolute inset-0 opacity-30 z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/30 via-background to-transparent blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/20 via-background to-transparent blur-[120px]" />
      </div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-fade opacity-[0.15] z-10 pointer-events-none" />

      {/* Floating Elements */}
      <motion.div 
        className="absolute top-20 right-[15%] w-64 h-64 bg-primary/10 rounded-full blur-[80px] z-0"
        animate={{
          y: [-20, 20, -20],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container relative z-20 px-4 mx-auto">
        <div className="max-w-5xl mx-auto">
          
          <div className="relative group">
            {/* Glow Effect behind the main content */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary rounded-[3rem] opacity-20 blur-xl group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
            
            <div className="relative bg-card/30 backdrop-blur-2xl rounded-[2.5rem] border border-white/10 p-8 md:p-20 overflow-hidden">
              
              {/* Internal decorative gradients */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-b from-primary/10 to-transparent opacity-50 pointer-events-none" />
              
              <div className="flex flex-col items-center text-center relative z-10">
                
                {/* Badge */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="mb-8"
                >
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary-foreground text-xs font-bold uppercase tracking-widest shadow-lg shadow-primary/10 hover:bg-primary/20 transition-colors cursor-default">
                    <Heart className="w-3 h-3 text-primary fill-primary animate-pulse" />
                    Open Recruitment 2024
                  </span>
                </motion.div>

                {/* Headline */}
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[0.9]"
                >
                  Bergabung dengan <br />
                  <span className="gradient-text-animated">Keluarga Kami</span>
                </motion.h2>

                {/* Subtext */}
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-12 leading-relaxed font-light"
                >
                  Temukan rumah kedua di tanah rantau. Kembangkan potensi, bangun relasi seumur hidup, dan ciptakan kenangan tak terlupakan bersama IKPMJ.
                </motion.p>

                {/* Buttons */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto"
                >
                  <Link href="/kontak" className="w-full sm:w-auto group/btn">
                    <Button 
                      size="xl" 
                      className="w-full sm:w-auto h-14 px-8 bg-primary hover:bg-primary/90 text-white font-semibold rounded-full shadow-[0_0_40px_-10px_rgba(124,58,237,0.5)] hover:shadow-[0_0_60px_-10px_rgba(124,58,237,0.7)] transition-all duration-300 border-0 text-base"
                    >
                      Daftar Sekarang
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </Link>
                  
                  <Link href="/sejarah" className="w-full sm:w-auto">
                    <Button 
                      variant="outline" 
                      size="xl" 
                      className="w-full sm:w-auto h-14 px-8 border-white/10 bg-white/5 hover:bg-white/10 text-white font-medium rounded-full backdrop-blur-md transition-all duration-300 text-base"
                    >
                      <Sparkles className="mr-2 h-5 w-5 text-accent" />
                      Pelajari Lebih Lanjut
                    </Button>
                  </Link>
                </motion.div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoArea;
