"use client";

import { useRef, useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../lib/firebase";

export default function FeedbackForm() {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const sending = useRef(false);
  const feedbackRef = useRef(null);
  const fieldClass = "mt-2 w-full rounded-2xl border border-black/15 bg-[#f7f3ee]/60 px-4 py-3 text-base outline-none transition focus:border-black/50 focus:ring-2 focus:ring-black/5 disabled:opacity-60";

  async function submit(event) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const content = String(values.get("content") || "").trim();
    const name = String(values.get("name") || "").trim();
    const email = String(values.get("email") || "").trim();
    const type = String(values.get("type") || "gop-y");
    if (content.length < 10) {
      setStatus("error");
      setMessage("Bạn viết ít nhất 10 ký tự để Hisu hiểu rõ hơn nhé.");
      feedbackRef.current?.focus();
      return;
    }
    sending.current = true;
    setStatus("sending");
    setMessage("");
    try {
      await addDoc(collection(db, "feedback"), {
        name: name.slice(0, 80), email: email.slice(0, 254),
        type: ["gop-y", "bao-loi", "khieu-nai"].includes(type) ? type : "gop-y",
        content: content.slice(0, 3000), status: "new", createdAt: serverTimestamp(),
      });
      form.reset();
      setStatus("success");
      setMessage("Hisu đã nhận được phản hồi. Cảm ơn bạn đã dành thời gian góp ý!");
    } catch (error) {
      console.error("Không gửi được phản hồi:", error);
      setStatus("error");
      setMessage("Chưa gửi được phản hồi. Bạn kiểm tra kết nối và thử lại sau nhé. Nội dung của bạn vẫn được giữ trong form.");
    } finally {
      sending.current = false;
    }
  }

  return (
    <form onSubmit={submit} aria-label="Gửi góp ý và khiếu nại" className="max-w-3xl rounded-[28px] bg-white p-7 md:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">Tên của bạn <span className="font-normal text-black/40">(không bắt buộc)</span><input name="name" autoComplete="name" maxLength={80} disabled={status === "sending"} className={fieldClass} placeholder="Hisu gọi bạn là gì?" /></label>
        <label className="text-sm font-medium">Email <span className="font-normal text-black/40">(không bắt buộc)</span><input name="email" type="email" autoComplete="email" maxLength={254} disabled={status === "sending"} className={fieldClass} placeholder="Để tiện liên hệ lại" /></label>
      </div>
      <label className="mt-5 block text-sm font-medium">Bạn muốn gửi điều gì?<select name="type" disabled={status === "sending"} className={fieldClass}><option value="gop-y">Góp ý</option><option value="bao-loi">Báo lỗi website</option><option value="khieu-nai">Khiếu nại</option></select></label>
      <label className="mt-5 block text-sm font-medium">Nội dung <span className="text-black/40">*</span><textarea ref={feedbackRef} name="content" required minLength={10} maxLength={3000} rows={6} disabled={status === "sending"} className={fieldClass + " resize-y"} placeholder="Bạn gặp vấn đề ở đâu, hoặc muốn Hisu cải thiện điều gì?" /></label>
      <p className="mt-2 text-xs leading-6 text-black/45">Từ 10 đến 3.000 ký tự. Email chỉ dùng để liên hệ về phản hồi nếu bạn cung cấp.</p>
      <div aria-live="polite" aria-atomic="true">{message && <p role={status === "error" ? "alert" : "status"} className={"mt-5 rounded-2xl px-4 py-3 text-sm leading-7 " + (status === "error" ? "bg-[#fff2ed] text-[#8a3d24]" : "bg-[#eef4e9] text-[#36562b]")}>{message}</p>}</div>
      <button type="submit" disabled={status === "sending"} className="mt-6 rounded-full bg-black px-7 py-3 text-sm font-medium text-white transition hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black disabled:cursor-wait disabled:opacity-50">{status === "sending" ? "Đang gửi…" : "Gửi phản hồi →"}</button>
    </form>
  );
}
