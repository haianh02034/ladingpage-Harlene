"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

export default function LeadForm() {
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    demand: "",
    desiredTime: "",
    notes: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        toast({
          title: "Thành công!",
          description: "Đã nhận thông tin! Spa sẽ liên hệ ngay.",
        })
        setFormData({ name: "", phone: "", demand: "", desiredTime: "", notes: "" })
      } else {
        toast({
          title: "Lỗi",
          description: "Vui lòng thử lại sau.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Lỗi",
        description: "Đã xảy ra lỗi. Vui lòng thử lại.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="contact" className="py-20 px-4 bg-card">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Đặt lịch <span className="text-accent">tư vấn</span>
          </h2>
          <p className="text-muted-foreground">Điền thông tin để nhận tư vấn miễn phí</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="hidden md:block rounded-2xl overflow-hidden h-full border border-border"
          >
            <img
              src="/confident-woman-beautiful-eyebrows-natural-microbl.jpg"
              alt="Khách hàng hài lòng với kết quả"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Form on the right */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-background rounded-2xl p-8 border border-border space-y-6"
          >
            <div>
              <label className="block text-sm font-semibold mb-2">Họ tên *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="Nhập họ tên"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Số điện thoại *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="0888752239"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Nhu cầu *</label>
              <select
                name="demand"
                value={formData.demand}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="">Chọn nhu cầu</option>
                <option value="Hairstrokes">Hairstrokes lần đầu</option>
                <option value="Retouching">Duy trì/Làm lại</option>
                <option value="Fixing">Khắc phục phun xăm hỏng</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Thời gian mong muốn</label>
              <input
                type="text"
                name="desiredTime"
                value={formData.desiredTime}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="VD: Thứ Bảy tuần này"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Ghi chú thêm</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                placeholder="Chia sẻ thêm về nhu cầu của bạn..."
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full px-6 py-4 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition disabled:opacity-50"
            >
              {isLoading ? "Đang gửi..." : "Gửi thông tin"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
