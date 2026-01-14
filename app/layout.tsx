import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Montserrat } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600", "700"] })
const montserrat = Montserrat({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] })

export const metadata: Metadata = {
  title: "Hairstrokes – Lông mày nghệ thuật | Harlene Hằng Nguyen",
  description:
    "Thiết kế dáng mày chuẩn khuôn mặt – tự nhiên, sang trọng. Chuyên gia kinh nghiệm 6 năm. Đẹp ngay sau khi làm!",
  keywords: "lông mày, phun xăm, microblading, trang điểm thẩm mỹ, Bắc Giang",
  authors: [{ name: "Harlene Hằng Nguyen" }],
  openGraph: {
    title: "Hairstrokes – Lông mày nghệ thuật | Harlene Hằng Nguyen",
    description: "Thiết kế dáng mày chuẩn khuôn mặt – tự nhiên, sang trọng. Đẹp ngay sau khi làm!",
    type: "website",
    locale: "vi_VN",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    userScalable: false,
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" style={{ fontFamily: montserrat.style.fontFamily }}>
      <body className={`antialiased bg-background text-foreground`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
