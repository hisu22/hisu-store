import InfoPage from "../../InfoPage";
import { infoMetadata } from "../../../lib/store-info";

export const metadata = infoMetadata("Tức cảnh thành thơ", "Một góc thơ nhỏ của Hisu: có ánh đèn, thành phố Cảng và vài đêm chạy deadline.");
const poems = [
  {title: "Một ngọn đèn", note: "Cho những tối cần một chút dịu dàng", lines: ["Đèn nghiêng một vệt vàng êm,", "Rót lên trang vở những đêm chưa tròn.", "Ngoài kia phố đã ngủ ngon,", "Trong căn phòng nhỏ vẫn còn một tôi.", "", "Đặt buồn xuống cạnh ly vơi,", "Bật thêm chút sáng, thấy đời nhẹ hơn."]},
  {title: "Thành phố trong ngăn bàn", note: "Gửi một buổi chiều ở Hải Phòng", lines: ["Tôi cất Hải Phòng trong ngăn bàn nhỏ,", "Có tiếng còi tàu, có gió ngang vai.", "Có con đường quen mùa hoa cháy đỏ,", "Có những ngày xanh chưa kịp gọi dài.", "", "Mai đi đâu giữa muôn trùng phố lạ,", "Vẫn mang theo một góc nắng quê nhà."]},
  {title: "Trước giờ báo cáo", note: "Một bài thơ dành cho người còn thức", lines: ["Nửa đêm ngồi đếm sao trời,", "Đếm luôn mấy lỗi chưa rời màn xanh.", "Cà phê nguội, tóc mong manh,", "Một câu “chạy được!” hóa thành mùa xuân.", "", "Mai lên báo cáo một lần,", "Mong thầy cô thấy chuyên cần trong em."]},
];
export default function PoetryPage() {
  return (
    <InfoPage eyebrow="Gác lại một chút ồn ào" title="Tức cảnh thành thơ" intro="Có hôm ngắm đèn thấy đẹp. Có hôm nhìn deadline thấy… thơ. Mời bạn ngồi lại, đọc vài câu cho ngày chậm hơn một chút.">
      <div className="space-y-8">
        {poems.map((poem, index) => <section key={poem.title} className={"relative overflow-hidden rounded-[28px] px-7 py-10 md:px-14 md:py-14 " + (index % 2 ? "bg-[#e8dfd2]" : "bg-white")}><span aria-hidden="true" className="absolute right-6 top-0 select-none font-serif text-[140px] leading-none text-black/5">“</span><p className="text-[11px] uppercase tracking-[0.22em] text-black/40">Khúc 0{index + 1}</p><h2 className="relative mt-3 font-serif text-3xl italic md:text-4xl">{poem.title}</h2><p className="mt-3 text-xs text-black/45">{poem.note}</p><div className="relative mt-8 space-y-1 font-serif text-[17px] leading-9 text-black/75 md:text-xl">{poem.lines.map((line, lineIndex) => line ? <p key={lineIndex}>{line}</p> : <div key={lineIndex} className="h-4" />)}</div></section>)}
      </div>
      <p className="mt-6 text-right text-xs italic text-black/45">Những bài thơ tự viết dành riêng cho góc nhỏ Hisu.</p>
    </InfoPage>
  );
}
