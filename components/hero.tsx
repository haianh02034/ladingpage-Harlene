"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/luxury-beauty-spa-hero-background.jpg')",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto px-4 text-center text-white">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1
            className="text-5xl md:text-6xl font-bold mb-4 text-white"
            style={{ fontFamily: "Playfair Display, serif", letterSpacing: "-0.5px" }}
          >
            Hairstrokes
            <span className="block text-accent">Lông mày nghệ thuật</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-lg md:text-xl mb-6 text-gray-100 max-w-lg mx-auto"
        >
          Thiết kế dáng mày chuẩn khuôn mặt – tự nhiên, sang trọng
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-8 border border-white/20 inline-block"
        >
          <div className="mb-4">
            <p className="text-sm text-gray-200 mb-2">Giá thông thường:</p>
            <p className="text-gray-300 line-through text-lg">12.000.000₫</p>
          </div>
          <div>
            <p className="text-sm text-accent mb-2">Giá ưu đãi</p>
            <p className="text-4xl font-bold text-accent">3.500.000₫</p>
            <p className="text-xs text-gray-300 mt-2">Không giới hạn ưu đãi</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col md:flex-row gap-4 justify-center"
        >
          <Link
            href="https://www.facebook.com"
            target="_blank"
            className="px-8 py-4 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition transform hover:scale-105"
          >
            Inbox Fanpage để tư vấn
          </Link>
          <Link
            href="tel:0888752239"
            className="px-8 py-4 bg-white/20 backdrop-blur text-white rounded-lg font-semibold hover:bg-white/30 transition border border-white/30"
          >
            Gọi: 0888752239
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-sm text-gray-200 mt-8"
        >
          Đẹp ngay sau khi làm!
        </motion.p>
      </div>
    </section>
  )
}
