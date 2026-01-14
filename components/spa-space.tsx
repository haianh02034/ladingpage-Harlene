"use client"

import { motion } from "framer-motion"
import { Sparkles, Shield, Users } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "Không gian sang trọng",
    desc: "Thiết kế hiện đại, sạch sẽ và riêng tư",
  },
  {
    icon: Shield,
    title: "Tiêu chuẩn vệ sinh",
    desc: "Dụng cụ vô trùng dùng riêng cho từng khách",
  },
  {
    icon: Users,
    title: "Dịch vụ tâm lý",
    desc: "Tư vấn tận tình, hỗ trợ sau liệu trình",
  },
]

export default function SpaSpace() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Không gian <span className="text-accent">spa</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden h-96"
          >
            <img
              src="/luxury-beauty-spa-treatment-room-professional-clea.jpg"
              alt="Phòng điều trị spa sang trọng"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {features.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <div key={idx} className="flex gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              )
            })}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="rounded-xl overflow-hidden h-48 border border-border/50 mt-6"
            >
              <img
                src="/professional-beauty-spa-reception-area-clean-moder.jpg"
                alt="Không gian tiếp tân spa"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
