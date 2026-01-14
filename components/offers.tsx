"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Gift, Users, CreditCard } from "lucide-react"

const offers = [
  {
    icon: Gift,
    title: "Miễn phí tư vấn & thiết kế",
    desc: "Thiết kế dáng mày/môi theo khuôn mặt của bạn",
  },
  {
    icon: Users,
    title: "Ưu đãi nhóm bạn bè",
    desc: "Giảm thêm khi đi cùng bạn bè/người thân",
  },
  {
    icon: CreditCard,
    title: "Hỗ trợ chia nhỏ chi phí",
    desc: "Linh hoạt thanh toán theo liệu trình",
  },
]

export default function Offers() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
  }

  return (
    <section id="offers" className="py-20 px-4 bg-card">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ưu đãi <span className="text-accent">đặc biệt</span>
          </h2>
          <p className="text-muted-foreground text-lg">Không giới hạn - áp dụng cho tất cả khách hàng</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mb-12"
        >
          {offers.map((offer, idx) => {
            const Icon = offer.icon
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-background rounded-2xl p-8 border border-border text-center hover:border-accent transition"
              >
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="text-accent" size={32} />
                </div>
                <h3 className="font-bold text-xl mb-2">{offer.title}</h3>
                <p className="text-muted-foreground">{offer.desc}</p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Promo Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-accent/10 to-transparent rounded-2xl p-8 border border-accent/20"
        >
          <div className="text-center">
            <h3
              className="text-3xl font-bold mb-4"
              style={{ fontFamily: "Playfair Display, serif", letterSpacing: "-0.5px" }}
            >
              Đặt lịch ngay hôm nay
            </h3>
            <p className="text-muted-foreground mb-6">Giá ưu đãi: 3.500.000₫ (từ 12.000.000₫)</p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link
                href="https://www.facebook.com"
                target="_blank"
                className="px-8 py-4 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition"
              >
                Inbox Fanpage
              </Link>
              <Link
                href="tel:0888752239"
                className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition"
              >
                Gọi: 0888752239
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
