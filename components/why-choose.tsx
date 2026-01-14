"use client"

import { motion } from "framer-motion"
import { Star, Shield, Zap, Users } from "lucide-react"

const reasons = [
  {
    icon: Star,
    title: "6 năm kinh nghiệm",
    desc: "Chuyên gia thiết kế lông mày với kinh nghiệm phong phú",
  },
  {
    icon: Shield,
    title: "Truyền nhân bậc thầy",
    desc: "Học từ các bậc thầy nổi tiếng tại Trung Quốc, Sài Gòn, Hà Nội",
  },
  {
    icon: Zap,
    title: "Xử lý ca hỏng",
    desc: "Chuyên xử lý khắc phục phun xăm hỏng từ các nơi khác",
  },
  {
    icon: Users,
    title: "Công nghệ hiện đại",
    desc: "Máy móc phun xăm hiện đại - ít sưng, hạn chế đau",
  },
]

export default function WhyChoose() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="why-choose" className="py-20 px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Vì sao chọn <span className="text-accent">Harlene Hằng Nguyen</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {reasons.map((reason, idx) => {
            const Icon = reason.icon
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-card rounded-2xl p-6 border border-border hover:shadow-lg hover:border-accent transition"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                  <Icon className="text-accent" size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2">{reason.title}</h3>
                <p className="text-sm text-muted-foreground">{reason.desc}</p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Expert specialist photo section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 rounded-2xl overflow-hidden h-80 border border-border"
        >
          <img
            src="/professional-beauty-specialist-headshot-makeup-art.jpg"
            alt="Chuyên gia trang điểm Harlene Hằng Nguyen"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Trust factors */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 bg-card rounded-2xl p-8 border border-border"
        >
          <h3 className="text-2xl font-bold mb-6">Tiêu chuẩn chất lượng</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <span className="text-accent font-bold">✓</span>
              <span className="text-muted-foreground">Lên màu tự nhiên, bền màu theo thời gian</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-accent font-bold">✓</span>
              <span className="text-muted-foreground">Kim/dụng cụ vô trùng dùng riêng từng khách</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-accent font-bold">✓</span>
              <span className="text-muted-foreground">Không gian sạch sẽ, riêng tư</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-accent font-bold">✓</span>
              <span className="text-muted-foreground">Hình ảnh khách thật – kết quả thực tế</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
