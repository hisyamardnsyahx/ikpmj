"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Beranda", href: "/" },
  { name: "Tentang", href: "/sejarah" },
  { name: "Layanan", href: "/struktur" },
  { name: "Program", href: "/kabinet" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-white/70 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.08)]"
            : "bg-white/40 backdrop-blur-xl"
        )}
      >
        {/* Liquid glass gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/60 to-white/80 pointer-events-none" />
        
        {/* Subtle shine effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/50 to-transparent pointer-events-none" />
        
        <div className="container relative">
          <nav className="flex items-center justify-between h-16 md:h-[72px]">
            
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <motion.div 
                className="relative w-9 h-9 md:w-10 md:h-10"
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Image
                  src="/img/IKPMJ.png"
                  alt="IKPMJ Logo"
                  fill
                  className="object-contain drop-shadow-sm"
                />
              </motion.div>
              <span className="font-bold text-lg md:text-xl text-gray-900 tracking-tight">
                IKPMJ
              </span>
            </Link>

            {/* Desktop Navigation - Center */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link, idx) => {
                const isActive = pathname === link.href;
                
                return (
                  <React.Fragment key={link.name}>
                    <Link
                      href={link.href}
                      className={cn(
                        "relative px-3 lg:px-4 py-2 text-sm font-medium transition-all duration-300",
                        isActive
                          ? "text-gray-900"
                          : "text-gray-500 hover:text-gray-900"
                      )}
                    >
                      {link.name}
                      {isActive && (
                        <motion.span
                          layoutId="navbar-indicator"
                          className="absolute inset-x-2 -bottom-0.5 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                    </Link>
                    {idx < navLinks.length - 1 && (
                      <span className="text-gray-300 text-xs">•</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Right Side - Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/alumni"
                className="px-5 py-2 text-sm font-medium text-gray-700 bg-white/60 backdrop-blur-sm rounded-full hover:bg-white/80 transition-all duration-300 shadow-sm"
              >
                Login
              </Link>
              <Link
                href="/kontak"
                className="relative px-5 py-2 text-sm font-medium text-white rounded-full overflow-hidden group shadow-lg shadow-blue-500/25"
              >
                {/* Button gradient background */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600" />
                {/* Shine effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span className="relative z-10">Register</span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2.5 rounded-xl bg-white/60 backdrop-blur-sm text-gray-600 hover:bg-white/80 transition-all"
              aria-label="Open menu"
              whileTap={{ scale: 0.95 }}
            >
              <Menu className="w-5 h-5" />
            </motion.button>
          </nav>
        </div>
      </header>

      {/* Spacer for fixed navbar */}
      <div className="h-16 md:h-[72px]" />

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[60]"
            />

            {/* Drawer - Liquid Glass Style */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed inset-y-0 right-0 w-full max-w-[320px] z-[70] flex flex-col"
            >
              {/* Glass background */}
              <div className="absolute inset-0 bg-white/80 backdrop-blur-2xl" />
              <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-white/70 to-white/90" />
              
              {/* Content */}
              <div className="relative flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-5">
                  <div className="flex items-center gap-2.5">
                    <div className="relative w-9 h-9">
                      <Image
                        src="/img/IKPMJ.png"
                        alt="IKPMJ Logo"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <span className="font-bold text-lg text-gray-900">IKPMJ</span>
                  </div>
                  <motion.button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2.5 rounded-xl bg-gray-100/80 text-gray-500 hover:bg-gray-200/80 transition-colors"
                    whileTap={{ scale: 0.95 }}
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </div>

                {/* Navigation Links */}
                <div className="flex-1 overflow-y-auto p-5">
                  <div className="flex flex-col space-y-1">
                    {navLinks.map((link, i) => (
                      <motion.div
                        key={link.name}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.05 }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={cn(
                            "flex items-center justify-between p-4 rounded-2xl transition-all duration-300",
                            pathname === link.href
                              ? "bg-blue-500/10 text-blue-600"
                              : "text-gray-600 hover:bg-gray-100/80"
                          )}
                        >
                          <span className="font-medium">{link.name}</span>
                          <ArrowRight
                            className={cn(
                              "w-4 h-4 transition-all",
                              pathname === link.href
                                ? "text-blue-500 opacity-100"
                                : "text-gray-300"
                            )}
                          />
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Bottom Buttons */}
                <div className="p-5 space-y-3">
                  <Link
                    href="/alumni"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center w-full py-3.5 text-sm font-medium text-gray-700 bg-white/80 rounded-full hover:bg-white transition-colors shadow-sm"
                  >
                    Login
                  </Link>
                  <Link
                    href="/kontak"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center w-full py-3.5 text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-blue-600 rounded-full hover:shadow-lg hover:shadow-blue-500/25 transition-all"
                  >
                    Register
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
