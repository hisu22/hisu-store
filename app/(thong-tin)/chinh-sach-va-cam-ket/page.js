import InfoPage from "../../InfoPage";
import { infoMetadata } from "../../../lib/store-info";

export const metadata = infoMetadata("Chính sách và cam kết", "Bộ quy tắc rất riêng của Hisu: chăm sửa lỗi, không bỏ cuộc và mong một ngày qua môn trong hạnh phúc.");
const promises = [
  ["01", "Chính sách qua môn", "Dốc thời gian, công sức và lượng pin laptop còn lại để hoàn thành bài. Điểm số chưa dám hứa, tinh thần chiến đấu thì luôn bật chế độ hiệu suất cao."],
  ["02", "Cam kết với từng cú click", "Nút phải có việc của nút, link phải có nơi để đến. Nếu gặp lỗi, chúng mình sẽ nhìn thẳng vào vấn đề — sau khi nhìn trần nhà khoảng ba phút."],
  ["03", "Bảo hành tinh thần", "Một lần web chạy được đổi lấy một nụ cười. Một lần web lỗi đổi lấy một bài học. Không hoàn lại số giờ đã ngồi tìm dấu chấm phẩy."],
  ["04", "Chính sách không bỏ cuộc", "Được nghỉ uống nước, được than hơi mệt, được mở nhạc chữa lành. Tuyệt đối không để câu “mai làm” tự động gia hạn đến ngày báo cáo."],
  ["05", "Cam kết tiếp thu góp ý", "Khen thì vui, góp ý thì sửa. Nếu bạn bắt được một lỗi mà chúng mình chưa thấy, xin nhận trước một lời cảm ơn và sự nể phục chân thành."],
];
export default function PolicyPage() {
  return (
    <InfoPage eyebrow="Bộ luật hơi thiếu ngủ" title="Chính sách và cam kết" intro="Đọc cho vui, góp ý cho thật. Đây là những cam kết tinh thần của một dự án môn học, viết bằng sự nghiêm túc có pha một chút tấu hài.">
      <div className="overflow-hidden rounded-[28px] bg-white px-7 md:px-10">
        {promises.map(([number, title, text]) => <section key={number} className="grid gap-3 border-b border-black/10 py-7 last:border-0 md:grid-cols-[48px_1fr]"><span className="font-serif text-2xl italic text-black/35">{number}</span><div><h2 className="text-xl font-semibold">{title}</h2><p className="mt-3 max-w-2xl text-base leading-8 text-black/65">{text}</p></div></section>)}
      </div>
      <p className="mt-6 text-sm leading-7 text-black/50">Các điều khoản trên mang tính hài hước cho dự án học tập, không phải chính sách giao dịch, bảo hành hoặc đổi trả hàng hóa.</p>
    </InfoPage>
  );
}
