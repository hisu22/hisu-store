import Image from "next/image";
import Link from "next/link";
import InfoPage from "../../InfoPage";
import { aboutGif, infoMetadata } from "../../../lib/store-info";

export const metadata = infoMetadata("Hisu Store là gì?", "Một góc nhỏ dành cho đèn decor, đồ trang trí và những ý tưởng làm đẹp không gian sống.");

export default function AboutPage() {
  return (
    <InfoPage eyebrow="Chuyện của Hisu" title="Một góc nhỏ. Một chút chất riêng." intro="Hisu Store bắt đầu từ một ý nghĩ rất đơn giản: căn phòng có thể nhỏ, nhưng gu của mình thì không cần nhỏ theo.">
      <div className="grid gap-6 md:grid-cols-[1.3fr_0.7fr]">
        <section className="rounded-[28px] bg-white p-7 md:p-10">
          <h2 className="text-2xl font-semibold">Hisu Store là gì?</h2>
          <div className="mt-5 space-y-4 text-base leading-8 text-black/65">
            <p>Đây là nơi giới thiệu đèn decor, đồ trang trí và những món đồ hot trend cho góc học tập, bàn làm việc hay căn phòng của bạn. Có món để dùng, có món để ngắm, có món nhìn vào là thấy: “Ừ, đúng gu mình rồi.”</p>
            <p>Hisu thích những không gian có cá tính: một chiếc đèn ấm, một món đồ hơi lạ, một góc nhỏ đủ khiến bạn muốn trở về sau một ngày dài.</p>
            <p>Website cũng là một dự án môn học — được ghép lại từ kiến thức, những lần thử sai và khá nhiều lần tự nhủ “sửa nốt lỗi này rồi ngủ”. Nghiêm túc với việc làm web, còn tính cách thì xin phép hơi tinh nghịch.</p>
          </div>
          <Link href="/san-pham" className="mt-7 inline-flex rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:opacity-80">Khám phá đồ xinh →</Link>
        </section>
        <aside className="flex flex-col justify-between rounded-[28px] bg-[#e8dfd2] p-7 md:p-9">
          <p className="text-xs uppercase tracking-[0.2em] text-black/45">Tinh thần Hisu</p>
          <p className="my-10 font-serif text-3xl italic leading-snug">“Phòng có thể chưa gọn.<br />Nhưng nhất định phải có gu.”</p>
          <p className="text-sm leading-7 text-black/55">Một chút decor, một chút vui.<br />Và rất nhiều công sức.</p>
        </aside>
      </div>
      {aboutGif && <figure className="mt-8 overflow-hidden rounded-[28px]"><Image src={aboutGif} alt="Một chút tinh nghịch của Hisu Store" width={960} height={600} unoptimized className="h-auto max-h-[440px] w-full object-contain" /></figure>}
    </InfoPage>
  );
}
