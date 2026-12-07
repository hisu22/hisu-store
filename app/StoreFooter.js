import Link from "next/link";
import { footerLinks } from "../lib/store-info";

export default function StoreFooter() {
  return (
    <footer id="lien-he" className="mt-8 border-t border-black/10 bg-[#eee7dd]/50">
      <div className="mx-auto max-w-7xl px-6 py-10 md:py-14">
        <p className="mb-4 text-xs uppercase tracking-[0.2em] text-black/45">Một chút về chúng mình</p>
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start gap-5 sm:gap-8 md:gap-16">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Hisu Store</h2>
            <p className="mt-3 max-w-sm text-sm leading-7 text-black/60">
              Đèn decor, đồ trang trí và những ý tưởng nhỏ cho một không gian mang phong cách của bạn.
            </p>
            <p className="mt-5 text-xs text-black/45">Dự án môn học · Học hỏi và hoàn thiện mỗi ngày</p>
          </div>
          <nav aria-label="Tìm hiểu Hisu Store" className="min-w-0 w-full">
            <ul>
              {footerLinks.map((link) => (
                <li key={link.href} className="border-b border-black/10">
                  <Link href={link.href} className="group flex items-center justify-between gap-2 py-2 text-xs leading-6 text-black/70 sm:text-sm transition hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
                    <span>{link.title}</span>
                    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4 shrink-0 text-black transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none">
                      <path d="m7.5 5 5 5-5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-9 flex flex-col gap-2 border-t border-black/10 pt-5 text-xs leading-6 text-black/45 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Hisu Store</p>
          <p>Phong cách - Phong cách - Phong cách - mck</p>
        </div>
      </div>
    </footer>
  );
}
