"use client"
import { MapPin, Phone, MessageCircle } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* About */}
          <div>
            <h3
              className="text-2xl font-bold mb-4"
              style={{ fontFamily: "Playfair Display, serif", letterSpacing: "-0.5px" }}
            >
              Harlene
            </h3>
            <p className="text-primary-foreground/80 mb-4">Hairstrokes – Lông mày nghệ thuật</p>
            <p className="text-sm text-primary-foreground/60">
              Chuyên gia trang điểm thẩm mỹ phun xăm lông mày chuẩn khuôn mặt
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Liên hệ</h4>
            <div className="space-y-3">
              <a href="tel:0888752239" className="flex items-center gap-2 hover:opacity-80 transition">
                <Phone size={18} />
                <span>0888752239</span>
              </a>
              <a href="tel:0932569868" className="flex items-center gap-2 hover:opacity-80 transition">
                <Phone size={18} />
                <span>0932569868</span>
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                className="flex items-center gap-2 hover:opacity-80 transition"
                rel="noreferrer"
              >
                <MessageCircle size={18} />
                <span>Inbox Fanpage</span>
              </a>
            </div>
          </div>

          {/* Address */}
          <div>
            <h4 className="font-semibold mb-4">Địa chỉ</h4>
            <div className="flex gap-2">
              <MapPin size={18} className="flex-shrink-0 mt-1" />
              <p className="text-sm text-primary-foreground/80">
                Tầng 5 – Tòa TrubyHilton
                <br />
                Số 08 Nguyễn Văn Cừ
                <br />
                P. Trần Phú, TP Bắc Giang
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>© 2026 Harlene Hằng Nguyen. Bản quyền được bảo vệ.</p>
        </div>
      </div>
    </footer>
  )
}
