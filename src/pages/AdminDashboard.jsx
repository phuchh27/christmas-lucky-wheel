import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePrizes } from "../hooks/usePrizes";
import PrizeIcon, { isValidIconLink } from "../components/PrizeIcon";
import { cookieStore } from "../utils/cookies";

const COLORS = ["#FF5A5A", "#F9A8C9", "#14B8A6", "#FACC15", "#A7E8C5", "#60A5FA", "#C084FC", "#FB923C"];

export default function AdminDashboard() {
  const { prizes, setPrizes, totalRate } = usePrizes();
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("christmas gift");

  const update = (id, field, value) => {
    setPrizes(prizes.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const addPrize = () => {
    setPrizes([
      ...prizes,
      {
        id: Date.now(),
        name: "Quà mới",
        icon: "",
        rate: 0,
        color: COLORS[prizes.length % COLORS.length],
        isSpecial: false,
      },
    ]);
  };

  const deletePrize = (id) => setPrizes(prizes.filter((p) => p.id !== id));

  // Mở Flaticon tìm icon theo từ khoá tiếng Anh
  const openFlaticon = (word) => {
    const q = encodeURIComponent(word.trim() || "christmas gift");
    window.open(`https://www.flaticon.com/search?word=${q}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF7E6] via-[#FFE9F0] to-[#E0F7FF] p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl md:text-3xl font-black text-red-600">🎄 Admin - Quản lý quà</h1>
          <div className="flex gap-2">
            <button
              onClick={() => navigate("/wheel")}
              className="bg-white px-4 py-2 rounded-full shadow font-bold text-sm"
            >
              Xem vòng quay
            </button>
            <button
              onClick={() => {
                cookieStore.logout();
                navigate("/login");
              }}
              className="bg-red-500 text-white px-4 py-2 rounded-full shadow font-bold text-sm"
            >
              Đăng xuất
            </button>
          </div>
        </header>

        <div
          className={`mb-4 px-4 py-3 rounded-2xl font-bold text-sm text-center ${
            totalRate === 100 ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-800"
          }`}
        >
          Tổng tỷ lệ: {totalRate}% {totalRate === 100 ? "✅ Chuẩn rồi" : "⚠ Cần chỉnh cho đủ 100%"}
        </div>

        {/* HƯỚNG DẪN LẤY ICON FLATICON */}
        <div className="bg-white rounded-3xl shadow p-4 mb-6">
          <p className="font-black mb-2">🖼️ Cách lấy icon từ Flaticon</p>
          <ol className="text-sm text-gray-600 list-decimal ml-5 space-y-1">
            <li>Nhập từ khoá tiếng Anh rồi bấm <b>Tìm trên Flaticon</b> (vd: gift, santa, iphone, money, motorbike)</li>
            <li>Trên Flaticon, bấm vào icon ưng ý để mở trang của icon đó</li>
            <li>Copy link trên thanh địa chỉ, dạng <code className="bg-gray-100 px-1 rounded">flaticon.com/free-icon/..._1234567</code></li>
            <li>Dán vào ô <b>Link icon Flaticon</b> của quà bên dưới, icon hiện ngay ở ô xem trước</li>
          </ol>
          <div className="flex gap-2 mt-3">
            <input
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && openFlaticon(keyword)}
              placeholder="Từ khoá tiếng Anh: christmas gift, santa claus, iphone..."
              className="flex-1 border rounded-xl px-3 py-2 text-sm"
            />
            <button
              onClick={() => openFlaticon(keyword)}
              className="px-4 py-2 rounded-xl font-bold text-sm bg-teal-500 text-white"
            >
              🔍 Tìm trên Flaticon
            </button>
          </div>
        </div>

        {/* DANH SÁCH QUÀ */}
        <div className="flex flex-col gap-4">
          {prizes.map((p) => {
            const hasIcon = p.icon?.trim();
            const valid = isValidIconLink(p.icon);
            return (
              <div key={p.id} className="bg-white rounded-3xl shadow p-4">
                <div className="flex gap-4">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ background: p.color }}
                  >
                    <PrizeIcon icon={p.icon} size={52} />
                  </div>

                  <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-3">
                    <label className="col-span-2 md:col-span-1">
                      <span className="text-xs font-bold text-gray-500">Tên quà</span>
                      <input
                        value={p.name}
                        onChange={(e) => update(p.id, "name", e.target.value)}
                        className="w-full border rounded-xl px-3 py-2 font-bold"
                      />
                    </label>

                    <label>
                      <span className="text-xs font-bold text-gray-500">Tỷ lệ %</span>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={p.rate}
                        onChange={(e) => update(p.id, "rate", Number(e.target.value))}
                        className="w-full border rounded-xl px-3 py-2 font-bold"
                      />
                    </label>

                    <label>
                      <span className="text-xs font-bold text-gray-500">Màu ô</span>
                      <input
                        type="color"
                        value={p.color || "#FF5A5A"}
                        onChange={(e) => update(p.id, "color", e.target.value)}
                        className="w-full h- border rounded-xl cursor-pointer"
                      />
                    </label>

                    <label className="flex items-end gap-2 pb-2">
                      <input
                        type="checkbox"
                        checked={!!p.isSpecial}
                        onChange={(e) =>
                          setPrizes(
                            prizes.map((x) => ({
                              ...x,
                              isSpecial: x.id === p.id ? e.target.checked : false,
                            }))
                          )
                        }
                        className="w-5 h-5 accent-red-500"
                      />
                      <span className="font-bold text-sm">⭐ Đặc biệt</span>
                    </label>
                  </div>
                </div>

                {/* Ô LINK ICON FLATICON */}
                <div className="flex flex-col md:flex-row gap-2 mt-3">
                  <input
                    value={p.icon || ""}
                    onChange={(e) => update(p.id, "icon", e.target.value.trim())}
                    placeholder="Dán link icon Flaticon: https://www.flaticon.com/free-icon/gift-box_4213958"
                    className={`flex-1 border rounded-xl px-3 py-2 text-sm ${
                      hasIcon && !valid ? "border-red-400 bg-red-50" : ""
                    }`}
                  />
                  <button
                    onClick={() => openFlaticon(keyword)}
                    className="px-4 py-2 rounded-xl font-bold text-sm bg-teal-50 text-teal-700"
                  >
                    🔍 Tìm icon
                  </button>
                  {hasIcon && (
                    <button
                      onClick={() => update(p.id, "icon", "")}
                      className="px-4 py-2 rounded-xl font-bold text-sm bg-gray-100"
                    >
                      Xoá icon
                    </button>
                  )}
                  <button
                    onClick={() => deletePrize(p.id)}
                    className="px-4 py-2 rounded-xl font-bold text-sm bg-red-500 text-white"
                  >
                    Xoá quà
                  </button>
                </div>

                {hasIcon && valid && (
                  <p className="text- text-green-600 font-bold mt-1">✅ Link icon hợp lệ</p>
                )}
                {hasIcon && !valid && (
                  <p className="text- text-red-500 font-bold mt-1">
                    ❌ Link chưa đúng. Hãy bấm vào 1 icon trên Flaticon rồi copy link trang của icon đó
                    (có số ở cuối, vd _4213958), đừng copy link trang tìm kiếm.
                  </p>
                )}
                {!hasIcon && (
                  <p className="text- text-gray-400 mt-1">
                    Chưa có icon thì vòng quay hiện 🎁 mặc định.
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <button
          onClick={addPrize}
          className="w-full mt-6 py-4 rounded-3xl bg-red-500 text-white font-black text-lg shadow-lg hover:bg-red-600"
        >
          ➕ Thêm quà
        </button>
        <p className="text-center text-xs text-gray-400 mt-3">
          Mọi thay đổi tự lưu vào cookie ngay khi sửa.
        </p>
      </div>
    </div>
  );
}