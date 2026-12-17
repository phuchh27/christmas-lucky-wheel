import Cookies from "js-cookie";

// Cookie tồn tại 30 ngày, dùng được cho cả Client + Admin
const OPTIONS = { expires: 30, path: "/" };

export const cookieStore = {
  // ---- AUTH ----
  getUser: () => {
    try {
      const raw = Cookies.get("lucky_user");
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  },
  setUser: (user) => Cookies.set("lucky_user", JSON.stringify(user), OPTIONS),
  logout: () => Cookies.remove("lucky_user", { path: "/" }),

  // ---- PRIZES ----
  getPrizes: () => {
    try {
      const raw = Cookies.get("lucky_prizes");
      if (!raw) return []; // KHÔNG còn DEFAULT_PRIZES, chưa có quà = mảng rỗng
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch { return []; }
  },
  setPrizes: (prizes) => Cookies.set("lucky_prizes", JSON.stringify(prizes), OPTIONS),

  // ---- LỊCH SỬ QUAY ----
  getHistory: () => {
    try {
      const raw = Cookies.get("lucky_history");
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  },
  setHistory: (history) => Cookies.set("lucky_history", JSON.stringify(history.slice(0, 50)), OPTIONS),
};