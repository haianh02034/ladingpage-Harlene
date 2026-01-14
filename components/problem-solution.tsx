"use client"

import { motion } from "framer-motion"

const issues = [
  {
    title: "Dáng mày không phù hợp khuôn mặt",
    solution: "Thiết kế dáng mày chuẩn khuôn mặt bạn với kinh nghiệm 6 năm của chuyên gia",
    icon: "✓",
  },
  {
    title: "Chưa từng phun xăm, lo sợ lần đầu",
    solution: "Miễn phí tư vấn & thiết kế. Kỹ thuật hạn chế đau, ít sưng, lên màu tự nhiên",
    icon: "✓",
  },
]

export default function ProblemSolution() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section className="py-20 px-4 bg-card">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Vấn đề của bạn, <span className="text-accent">giải pháp của chúng tôi</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          {issues.map((issue, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="bg-background rounded-2xl p-8 border border-border hover:shadow-lg transition"
            >
              <div className="flex gap-4">
                <div className="text-2xl text-accent flex-shrink-0">★</div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-3 text-foreground">{issue.title}</h3>
                  <p className="text-muted-foreground">{issue.solution}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 rounded-2xl overflow-hidden h-64 border border-border md:float-left md:mr-8 md:mb-4 md:w-80"
        >
          <img
            src="/eyebrow-design-examples-hairstrokes-microblading-s.jpg"
            alt="Ví dụ về các dáng mày phù hợp"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 bg-background rounded-2xl p-8 border border-border clear-both"
        >
          <h3 className="text-2xl font-bold mb-6 text-foreground">Câu hỏi thường gặp</h3>
          <div className="space-y-4">
            <div>
              <p className="font-semibold text-foreground mb-2">❓ Có hiệu quả thật không?</p>
              <p className="text-muted-foreground">
                Chắc chắn! Chúng tôi có hình ảnh khách thật với kết quả thực tế. Tất cả khách hàng đều hài lòng và quay
                lại duy trì.
              </p>
            </div>
            <div>
              <p className="font-semibold text-foreground mb-2">❓ Bao lâu thì có kết quả?</p>
              <p className="text-muted-foreground">
                Đẹp ngay sau khi làm! Bạn sẽ thấy kết quả hoàn toàn trong ngay hôm đó. Màu sẽ ổn định sau 7-10 ngày.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
