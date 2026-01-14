"use client"

import { useState } from "react"
import { Phone, MessageCircle, X } from "lucide-react"

export default function FloatingCTA() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-40 md:hidden">
      {isOpen && (
        <div className="absolute bottom-24 right-0 bg-card border border-border rounded-2xl shadow-lg overflow-hidden min-w-64">
          <div className="p-4 space-y-2">
            <a href="tel:0888752239" className="flex items-center gap-3 p-3 rounded-lg hover:bg-primary/10 transition">
              <Phone size={20} className="text-accent" />
              <span className="font-medium">Gọi: 0888752239</span>
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-primary/10 transition"
              rel="noreferrer"
            >
              <MessageCircle size={20} className="text-accent" />
              <span className="font-medium">Inbox Fanpage</span>
            </a>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full bg-accent text-accent-foreground shadow-lg flex items-center justify-center hover:scale-110 transition"
      >
        {isOpen ? <X size={24} /> : <Phone size={24} />}
      </button>
    </div>
  )
}
