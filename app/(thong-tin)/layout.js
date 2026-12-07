import Link from "next/link";
import Image from "next/image";
import StoreFooter from "../StoreFooter";

export default function InformationLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#f7f3ee] text-[#171717]">
      <header className="border-b border-black/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="flex items-center gap-3 text-xl font-semibold tracking-wide">
            <Image src="/hisu-logo.png" alt="" width={36} height={36} />
            Hisu Store
          </Link>
          <Link href="/" className="text-sm text-black/60 transition hover:text-black">← Về trang chủ</Link>
        </div>
      </header>
      <main id="noi-dung">{children}</main>
      <StoreFooter />
    </div>
  );
}
