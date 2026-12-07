import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Hisu Store | Đèn decor & đồ trang trí";
const description = "Khám phá đèn decor, đồ trang trí và sản phẩm hot trend tại Hisu Store. Phong cách hiện đại, tối giản, dễ phối với không gian sống của bạn.";

export const metadata = {
  metadataBase: new URL("https://hisu-store-vugiahieu.vercel.app"),
  title,
  description,
  applicationName: "Hisu Store",
  openGraph: {
    title,
    description,
    siteName: "Hisu Store",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/hisu-share.png", width: 1200, height: 630, alt: "Hisu Store — Đèn decor, đồ trang trí và sản phẩm hot trend" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/hisu-share.png"],
  },
  icons: { apple: "/hisu-apple-icon.png" },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
