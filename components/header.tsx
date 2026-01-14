"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <span className="text-accent-foreground font-bold text-sm">H</span>
          </div>
          <div>
            <div className="text-2xl font-bold text-accent" style={{ fontFamily: "Playfair Display, serif" }}>
              Harlene
            </div>
            <div className="text-xs font-medium text-muted-foreground">Hairstrokes</div>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#why-choose" className="text-sm font-medium hover:text-accent transition">
            Tại sao chọn?
          </a>
          <a href="#offers" className="text-sm font-medium hover:text-accent transition">
            Ưu đãi
          </a>
          <a href="#testimonials" className="text-sm font-medium hover:text-accent transition">
            Đánh giá
          </a>
          <a href="#contact" className="text-sm font-medium hover:text-accent transition">
            Liên hệ
          </a>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:0888752239"
            className="px-4 py-2 rounded-lg bg-accent text-accent-foreground text-sm font-medium hover:bg-accent/90 transition"
          >
            Gọi ngay
          </a>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-background border-b border-border md:hidden p-4 flex flex-col gap-4">
            <a href="#why-choose" className="text-sm font-medium hover:text-accent">
              Tại sao chọn?
            </a>
            <a href="#offers" className="text-sm font-medium hover:text-accent">
              Ưu đãi
            </a>
            <a href="#testimonials" className="text-sm font-medium hover:text-accent">
              Đánh giá
            </a>
            <a href="#contact" className="text-sm font-medium hover:text-accent">
              Liên hệ
            </a>
            <a
              href="tel:0888752239"
              className="px-4 py-2 rounded-lg bg-accent text-accent-foreground text-sm font-medium"
            >
              Gọi ngay
            </a>
          </div>
        )}
      </div>
    </header>
  )
}
