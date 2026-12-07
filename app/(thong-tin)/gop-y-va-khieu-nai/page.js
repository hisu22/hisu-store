import InfoPage from "../../InfoPage";
import FeedbackForm from "../../FeedbackForm";
import { infoMetadata } from "../../../lib/store-info";

export const metadata = infoMetadata("Gửi góp ý và khiếu nại", "Gửi góp ý, báo lỗi hoặc phản ánh về trải nghiệm của bạn tại Hisu Store.");
export default function FeedbackPage() {
  return <InfoPage eyebrow="Hisu nghe bạn nói" title="Góp ý một chút, tốt hơn một chút." intro="Khen cũng được, chê cũng được. Bạn cứ nói rõ điều chưa ổn, Hisu sẽ có thêm cơ hội làm tốt hơn."><FeedbackForm /></InfoPage>;
}
