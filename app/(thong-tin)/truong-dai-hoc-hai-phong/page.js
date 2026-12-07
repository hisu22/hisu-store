import Image from "next/image";
import InfoPage from "../../InfoPage";
import { infoMetadata } from "../../../lib/store-info";

export const metadata = infoMetadata("Trường ĐHHP là gì?", "Tìm hiểu Trường Đại học Hải Phòng: ngôi trường đại học công lập đa ngành tại thành phố Cảng.");
export default function UniversityPage() {
  return (
    <InfoPage eyebrow="Một chút về ngôi trường" title="Trường Đại học Hải Phòng" intro="ĐHHP là tên viết tắt của Trường Đại học Hải Phòng — một trường đại học công lập đa ngành tại thành phố Cảng.">
      <figure className="overflow-hidden rounded-[28px] bg-[#e8dfd2]">
        <Image src="https://media.thhp.vn/upload/image/202507/thumbnail/37171_dai_hoc_hai_phong_tang_cuong_nang_cao_chat_luong_dao_tao_mp4_snapshot_00_00_259_19205714.jpg" alt="Toàn cảnh khuôn viên Trường Đại học Hải Phòng với các dãy nhà mái đỏ và hàng cây xanh" width={1200} height={675} unoptimized className="h-auto w-full object-cover" />
        <figcaption className="px-5 py-3 text-xs leading-6 text-black/55">Khuôn viên Trường Đại học Hải Phòng. Ảnh: <a className="underline underline-offset-4" href="https://thhp.vn/dai-hoc-hai-phong-tang-cuong-nang-cao-chat-luong-dao-tao-42469.html" target="_blank" rel="noreferrer">Báo và Phát thanh, truyền hình Hải Phòng</a>.</figcaption>
      </figure>
      <div className="mt-7 grid gap-5 sm:grid-cols-3">
        {[['1959', 'Mốc khởi đầu truyền thống'], ['2004', 'Mang tên Đại học Hải Phòng'], ['171', 'Phan Đăng Lưu, Hải Phòng']].map(([number, label]) => <div key={number} className="rounded-2xl border border-black/10 p-6"><p className="font-serif text-4xl">{number}</p><p className="mt-3 text-sm leading-6 text-black/55">{label}</p></div>)}
      </div>
      <section className="mt-8 rounded-[28px] bg-white p-7 md:p-10">
        <h2 className="text-2xl font-semibold">Từ truyền thống đến những bước đi mới</h2>
        <div className="mt-5 space-y-4 text-base leading-8 text-black/65">
          <p>Tiền thân đầu tiên của trường là Trường Sư phạm Trung cấp Hải Phòng, được thành lập năm 1959. Năm 2000, bốn cơ sở đào tạo được hợp nhất thành Trường Đại học Sư phạm Hải Phòng; đến ngày 9/4/2004, trường được đổi tên thành Trường Đại học Hải Phòng.</p>
          <p>Từ nền tảng sư phạm, nhà trường phát triển theo hướng đa ngành, với các lĩnh vực như sư phạm, khoa học, kinh tế và công nghệ – kỹ thuật. Hoạt động đào tạo gắn với nhu cầu phát triển của Hải Phòng và vùng Duyên hải Bắc Bộ.</p>
          <p>Địa chỉ được cổng thông tin trường công bố: số 171 Phan Đăng Lưu, phường Phù Liễn, Hải Phòng. Thông tin tuyển sinh và chương trình đào tạo mới nhất nên được xem trực tiếp trên website chính thức.</p>
        </div>
        <a href="https://dhhp.edu.vn/" target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:opacity-80">Ghé website của trường ↗</a>
      </section>
      <aside className="mt-7 border-t border-black/10 pt-5 text-xs leading-7 text-black/55">
        <p className="font-medium text-black/70">Nguồn tham khảo · Tra cứu ngày 08/12/2026</p>
        <ul className="mt-2 space-y-1"><li><a className="underline underline-offset-4" href="https://next.dhhp.edu.vn/category/details/371" target="_blank" rel="noreferrer">Cổng thông tin Trường Đại học Hải Phòng — Giới thiệu chung</a></li><li><a className="underline underline-offset-4" href="https://lib.dhhp.edu.vn/ContentBrowser.aspx?catid=2000&contentid=4318" target="_blank" rel="noreferrer">Trung tâm Thông tin – Thư viện — Lịch sử hình thành và phát triển</a></li></ul>
      </aside>
    </InfoPage>
  );
}
