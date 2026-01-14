"use client"

import { motion } from "framer-motion"
import { useState } from "react"

const beforeAfterPairs = [
  {
    before: "https://images.unsplash.com/photo-1607746882042-f3eed3184515?w=400&h=500&fit=crop",
    after: "https://images.unsplash.com/photo-1605684954213-acde2ee5f75f?w=400&h=500&fit=crop",
    title: "Khách hàng 1",
  },
  {
    before: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400&h=500&fit=crop",
    after: "https://images.unsplash.com/photo-1607746882042-f3eed3184515?w=400&h=500&fit=crop",
    title: "Khách hàng 2",
  },
  {
    before: "https://images.unsplash.com/photo-1617038260149-d5b91031b359?w=400&h=500&fit=crop",
    after: "https://images.unsplash.com/photo-1605684954213-acde2ee5f75f?w=400&h=500&fit=crop",
    title: "Khách hàng 3",
  },
]

export default function BeforeAfter() {
  const [activeSlide, setActiveSlide] = useState(0)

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
            Kết quả <span className="text-accent">thực tế</span>
          </h2>
          <p className="text-muted-foreground">Khách hàng thật - Kết quả thực tế</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {beforeAfterPairs.map((pair, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden border border-border"
            >
              <div className="bg-card h-80 relative group cursor-pointer">
                <img src={pair.before || "/placeholder.svg"} alt="Before" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition flex items-center justify-center">
                  <span className="text-white font-semibold text-lg">Trước</span>
                </div>
              </div>
              <div className="bg-card h-80 relative group cursor-pointer">
                <img src={pair.after || "/placeholder.svg"} alt="After" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition flex items-center justify-center">
                  <span className="text-white font-semibold text-lg">Sau</span>
                </div>
              </div>
              <div className="bg-background p-4 text-center">
                <p className="font-semibold">{pair.title}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="px-8 py-3 rounded-lg border-2 border-accent text-accent font-semibold hover:bg-accent hover:text-accent-foreground transition">
            Xem thêm hình ảnh
          </button>
        </motion.div>
      </div>
    </section>
  )
}
