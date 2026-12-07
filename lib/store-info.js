export const footerLinks = [
  { href: "/hisu-store-la-gi", title: "Hisu Store là gì?" },
  { href: "/chinh-sach-va-cam-ket", title: "Chính sách và cam kết" },
  { href: "/truong-dai-hoc-hai-phong", title: "Trường ĐHHP là gì?" },
  { href: "/tuc-canh-thanh-tho", title: "Tức cảnh thành thơ" },
  { href: "/gop-y-va-khieu-nai", title: "Gửi góp ý và khiếu nại" },
];

// Thêm đường dẫn GIF ở đây sau khi chọn ảnh, ví dụ: "/gifs/hisu.gif".
export const aboutGif = null;

export function infoMetadata(title, description) {
  return {
    title: title + " | Hisu Store",
    description,
    openGraph: { title: title + " | Hisu Store", description, siteName: "Hisu Store", locale: "vi_VN", type: "website", images: [{url: "/hisu-share.png", width: 1200, height: 630}] },
    twitter: { card: "summary_large_image", title: title + " | Hisu Store", description, images: ["/hisu-share.png"] },
  };
}
