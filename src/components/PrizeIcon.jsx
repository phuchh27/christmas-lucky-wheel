// Đổi link trang Flaticon -> link ảnh PNG trực tiếp
export function resolveIconUrl(icon) {
  if (!icon) return null;
  const v = String(icon).trim();

  // Đã là link ảnh trực tiếp thì giữ nguyên
  if (/\.(png|jpg|jpeg|webp|svg|gif)(\?.*)?$/i.test(v)) return v;
  if (v.startsWith("/") || v.startsWith("data:image")) return v;

  // Link trang Flaticon: .../free-icon/gift-box_4213958
  //                      .../free-sticker/santa-claus_1234567
  if (v.includes("flaticon.com")) {
    const match = v.match(/_(\d+)(?:[/?#]|$)/);
    if (match) {
      const id = match[1];
      const folder = Math.floor(Number(id) / 1000);
      return `https://cdn-icons-png.flaticon.com/512/${folder}/${id}.png`;
    }
    return null; // link flaticon nhưng không có ID, vd link trang search
  }

  return null; // không phải link ảnh
}

export function isValidIconLink(icon) {
  return resolveIconUrl(icon) !== null;
}

export default function PrizeIcon({ icon, size = 42 }) {
  const url = resolveIconUrl(icon);
  const cssSize = typeof size === "number" ? `${size}px` : size;

  if (!url) {
    // Chưa dán link / link sai thì hiện hộp quà mặc định
    return <span style={{ fontSize: size, lineHeight: 1 }}>🎁</span>;
  }

  return (
    <img
      src={url}
      alt="icon quà"
      style={{
        width: size,
        height: size,
        objectFit: "contain",
        filter: "drop-shadow(0 3px 5px rgba(0,0,0,0.25))",
      }}
      onError={(e) => {
        e.currentTarget.outerHTML = `<span style="font-size:${cssSize};line-height:1">🎁</span>`;
      }}
    />
  );
}