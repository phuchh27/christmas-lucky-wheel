import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { cookieStore } from "../utils/cookies";

// TK MẪU - sau này thay bằng API
// Admin: admin / admin123
// Client: bất kỳ tên nào cũng vào được, hoặc tạo tk mới
const ADMIN_ACCOUNT = { username: "admin", password: "admin123" };

export default function Login() {
  const [tab, setTab] = useState("client"); // 'client' | 'admin'
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (tab === "admin") {
      if (username === ADMIN_ACCOUNT.username && password === ADMIN_ACCOUNT.password) {
        cookieStore.setUser({ username, role: "admin", name: "Quản trị viên" });
        navigate("/admin");
      } else {
        setError("Sai tài khoản hoặc mật khẩu Admin!");
      }
      return;
    }

    // Client: chỉ cần nhập tên là vào, không cần mật khẩu
    if (!username.trim()) {
      setError("Nhập tên của bạn để vào quay nhé!");
      return;
    }
    cookieStore.setUser({ username: username.trim(), role: "client", name: username.trim() });
    navigate("/wheel");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#FFF7E6] via-[#FFE9F0] to-[#E0F7FF] p-4">
      <form onSubmit={handleLogin} className="w-full max-w-md bg-white rounded- shadow-2xl p-6">
        <div className="text-center">
          <div className="text-6xl">🎄</div>
          <h1 className="text-2xl font-black text-red-600 mt-2">NOEL LUCKY SPIN</h1>
          <p className="text-gray-500 text-sm">Đăng nhập để quay trúng thưởng</p>
        </div>

        {/* Tabs */}
        <div className="flex bg-gray-100 rounded-full p-1 mt-6">
          {[
            { id: "client", label: "🎅 Client" },
            { id: "admin", label: "🔐 Admin" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => { setTab(t.id); setError(""); }}
              className={`flex-1 py-2.5 rounded-full font-bold text-sm transition ${
                tab === t.id ? "bg-red-500 text-white shadow" : "text-gray-600"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-3">
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder={tab === "admin" ? "Tài khoản Admin" : "Tên của bạn"}
            className="w-full px-4 py-3 rounded-2xl border-2 border-gray-100 focus:border-red-400 outline-none font-medium"
          />
          {tab === "admin" && (
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mật khẩu"
              className="w-full px-4 py-3 rounded-2xl border-2 border-gray-100 focus:border-red-400 outline-none font-medium"
            />
          )}
        </div>

        {error && <p className="text-red-500 text-sm font-medium mt-3 text-center">{error}</p>}

        <button className="w-full mt-5 py-3.5 rounded-full bg-gradient-to-r from-red-500 to-orange-400 text-white font-black text-lg shadow-lg">
          {tab === "admin" ? "ĐĂNG NHẬP ADMIN" : "VÀO QUAY NGAY 🎄"}
        </button>

        {tab === "admin" && (
          <p className="text-center text-xs text-gray-400 mt-3">Demo: admin / admin123</p>
        )}
      </form>
    </div>
  );
}