import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Santa from "../components/Santa";
import Wheel from "../components/Wheel";
import Snowfall from "../components/Snowfall";
import PrizePopup from "../components/PrizePopup";
import PrizeIcon from "../components/PrizeIcon";
import { pickPrizeByRate } from "../utils/random";
import { useSound } from "../hooks/useSound";
import { usePrizes } from "../hooks/usePrizes";
import { cookieStore } from "../utils/cookies";

export default function ClientWheel() {
  const { prizes, totalRate } = usePrizes();
  const user = cookieStore.getUser();
  const navigate = useNavigate();
  const { play, startBgm } = useSound();

  const [phase, setPhase] = useState("hidden");
  const [rotation, setRotation] = useState(0);
  const [pendingPrize, setPendingPrize] = useState(null);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState(() => cookieStore.getHistory());
  const [winningPrizeId, setWinningPrizeId] = useState(null);

  const timerRef = useRef(null);
  const rotationRef = useRef(0);
  rotationRef.current = rotation;

  useEffect(() => () => clearTimeout(timerRef.current), []);

  useEffect(() => {
    const start = () => startBgm();
    window.addEventListener("pointerdown", start, { once: true });
    window.addEventListener("keydown", start, { once: true });
    return () => {
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
  }, []);

  const handleSpin = () => {
    if (phase !== "hidden") return;
    startBgm();
    play("steps");
    setWinningPrizeId(null);
    setPhase("walking-in");

    timerRef.current = setTimeout(() => {
      setPhase("spinning");
      play("spin");

      const prize = pickPrizeByRate(prizes);
      setPendingPrize(prize);

      const idx = prizes.findIndex((p) => p.id === prize.id);
      const segment = 360 / prizes.length;
      const currentMod = rotationRef.current % 360;
      const targetAngle = 360 * 6 - (idx * segment + segment / 2) - currentMod;
      setRotation((prev) => prev + targetAngle);

      timerRef.current = setTimeout(() => {
        setPhase("celebrate");
        setResult(prize);
        play(prize.isSpecial ? "win-special" : "win-normal");

        setHistory((prev) => {
          const newHistory = [
            {
              id: Date.now(),
              name: prize.name,
              icon: prize.icon,
              isSpecial: prize.isSpecial,
              time: new Date().toLocaleTimeString("vi-VN"),
            },
            ...prev,
          ].slice(0, 10);
          cookieStore.setHistory(newHistory);
          return newHistory;
        });
      }, 5200);
    }, 2500);
  };

  // ===== NHẤN PHÍM CÁCH ĐỂ QUAY =====
  const handleSpinRef = useRef(handleSpin);
  handleSpinRef.current = handleSpin;

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code !== "Space" && e.key !== " ") return;

      // Đang gõ trong ô nhập liệu thì không quay
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.target?.isContentEditable)
        return;

      e.preventDefault(); // chặn trang cuộn xuống khi nhấn cách
      if (e.repeat) return; // giữ phím không quay liên tục
      handleSpinRef.current();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closePopup = () => {
    setWinningPrizeId(result?.id ?? null);
    setResult(null);
    setPendingPrize(null);
    setPhase("hidden");
  };

  const handleLogout = () => {
    cookieStore.logout();
    navigate("/login");
  };

  if (prizes.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#FFF7E6] via-[#FFE9F0] to-[#E0F7FF] p-6 text-center">
        <div className="text-7xl">🎁</div>
        <h1 className="text-2xl font-black mt-4">Chưa có quà nào!</h1>
        <p className="text-gray-500 mt-2 max-w-md">
          Admin chưa thêm quà. Nhờ Admin vào trang Admin để thêm quà trước nhé
          {user?.name ? `, ${user.name}` : ""}!
        </p>
        <button
          onClick={handleLogout}
          className="mt-6 px-6 py-3 rounded-full bg-red-500 text-white font-bold shadow-lg"
        >
          Đăng xuất
        </button>
      </div>
    );
  }

  const isSpinning = phase === "spinning";
  const canSpin = phase === "hidden";

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#FFF7E6] via-[#FFE9F0] to-[#E0F7FF] overflow-hidden">
      <Snowfall />

      <header className="relative z-20 flex items-center justify-between px-4 md:px-8 py-4">
        <div className="flex items-center gap-2">
          <span className="text-3xl">🎄</span>
          <div>
            <p className="font-black text-lg leading-none text-red-600">
              NOEL LUCKY SPIN
            </p>
            <p className="text-xs text-gray-500">
              Xin chào, {user?.name || "bạn"} 👋
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-block bg-white px-4 py-2 rounded-full shadow font-bold text-sm">
            ♾️ Lượt quay không giới hạn
          </span>
          <button
            onClick={handleLogout}
            className="bg-white px-4 py-2 rounded-full shadow font-bold text-sm"
          >
            Đăng xuất
          </button>
        </div>
      </header>

      {totalRate !== 100 && (
        <div className="relative z-20 mx-4 md:mx-auto md:max-w-xl bg-yellow-100 border border-yellow-300 text-yellow-800 text-sm font-bold px-4 py-2.5 rounded-2xl text-center">
          ⚠ Tổng tỷ lệ quà đang là {totalRate}% (chưa đủ 100%). Báo Admin chỉnh
          lại để quay chuẩn nhé!
        </div>
      )}

      <div className="relative z-10 text-center mt-2 px-4">
        <h1 className="text-3xl md:text-5xl font-black text-red-600 drop-shadow-sm leading-tight">
          VÒNG QUAY GIÁNG SINH
        </h1>
        <p className="sm:hidden text-sm font-bold mt-1">♾️ Lượt quay không giới hạn</p>
      </div>

      <main className="relative z-10 flex flex-col items-center mt-2 px-4">
        <div
          style={{
            position: "relative",
            width: "fit-content",
            margin: "0 auto",
          }}
        >
          <Wheel
            prizes={prizes}
            rotation={rotation}
            isSpinning={isSpinning}
            onCenterClick={handleSpin}
            canSpin={canSpin}
            hidePrizes={phase === "spinning" || phase === "celebrate"}
            winningPrizeId={winningPrizeId}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: "translate(-250px, 50px)",
              zIndex: 25,
              pointerEvents: "none",
            }}
          >
            <Santa phase={phase} />
          </div>
        </div>

        {/* NHẮC PHÍM CÁCH */}
        <div
          style={{
            marginTop: 14,
            background: "white",
            padding: "10px 20px",
            borderRadius: 999,
            fontWeight: 900,
            color: canSpin ? "#DC2626" : "#9CA3AF",
            boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
            fontSize: 15,
            animation: canSpin ? "spaceHint 1.6s ease-in-out infinite" : "none",
          }}
        >
          {phase === "walking-in"
            ? "🎅 Ông già Noel đang tới..."
            : phase === "spinning"
              ? "🎡 Đang quay..."
              : "⌨️ Nhấn phím CÁCH để quay"}
        </div>
        <style>{`
          @keyframes spaceHint { 0%,100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-4px) scale(1.04); } }
        `}</style>
      </main>

      {history.length > 0 && (
        <div
          style={{
            position: "absolute",
            right: 100,
            bottom: 180,
            zIndex: 20,
            width: 260,
            transform: "rotate(3deg)",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -8,
              left: "50%",
              transform: "translateX(-50%)",
              width: 18,
              height: 18,
              background: "#FDE047",
              borderRadius: "50%",
              border: "2px solid #92400E",
              zIndex: 2,
              boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
            }}
          />
          <div
            style={{
              background: "linear-gradient(180deg,#8B5A2B,#6B4423)",
              border: "4px solid #5A3A1E",
              borderRadius: 16,
              padding: "14px 12px 10px",
              boxShadow:
                "0 12px 24px rgba(0,0,0,0.25), inset 0 2px 0 rgba(255,255,255,0.15)",
            }}
          >
            <h3
              style={{
                margin: "0 0 8px",
                color: "#FFF7D6",
                fontSize: 14,
                fontWeight: 900,
                textAlign: "center",
              }}
            >
              🪵 LỊCH SỬ NHẬN QUÀ
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {history.slice(0, 5).map((h) => (
                <div
                  key={h.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "#FFF8E7",
                    borderRadius: 10,
                    padding: "7px 10px",
                    fontSize: 13,
                  }}
                >
                  <span
                    style={{
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      maxWidth: 150,
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <PrizeIcon icon={h.icon} size={22} />
                    {h.name}
                    {h.isSpecial && (
                      <span
                        style={{
                          fontSize: 10,
                          background: "#FDE047",
                          padding: "1px 6px",
                          borderRadius: 999,
                          fontWeight: 800,
                        }}
                      >
                        ⭐
                      </span>
                    )}
                  </span>
                  <span
                    style={{
                      color: "#9CA3AF",
                      fontSize: 11,
                      flexShrink: 0,
                      marginLeft: 8,
                    }}
                  >
                    {h.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 170,
          zIndex: 5,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 78,
            background: "linear-gradient(180deg, #FFFFFF, #D9F1FF)",
            borderTop: "3px solid #E0F2FF",
          }}
        />
        <img
          src="/images/cay_thong_doi.png"
          alt="Cây thông"
          style={{
            position: "absolute",
            bottom: 18,
            left: 165,
            width: 800,
            height: "auto",
            zIndex: 0,
            opacity: 0.1,
            filter: "blur(2px) drop-shadow(0 8px 12px rgba(0,0,0,0.15))",
            pointerEvents: "none",
          }}
        />
        <img
          src="/images/nha_noel.png"
          alt="Nhà Noel"
          style={{
            position: "absolute",
            bottom: 12,
            right: 390,
            width: 180,
            height: "auto",
            filter: "drop-shadow(0 8px 12px rgba(0,0,0,0.15))",
          }}
        />
        <img
          src="/images/hop_qua_hong.png"
          alt="Hộp quà hồng"
          style={{
            position: "absolute",
            bottom: 10,
            right: 340,
            width: 64,
            height: "auto",
            filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.18))",
          }}
        />
        <img
          src="/images/hop_qua_mint.png"
          alt="Hộp quà mint"
          style={{
            position: "absolute",
            bottom: 8,
            right: 292,
            width: 48,
            height: "auto",
            transform: "rotate(-4deg)",
            filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.18))",
          }}
        />
      </div>

      <img
        src="/images/cay_thong_tuyet.png"
        alt="Cây thông tuyết"
        style={{
          position: "absolute",
          bottom: 22,
          left: 10,
          width: 350,
          height: "auto",
          zIndex: 40,
          pointerEvents: "none",
          filter: "drop-shadow(0 8px 12px rgba(0,0,0,0.15))",
        }}
      />
      <img
        src="/images/hop_qua_do.png"
        alt="Hộp quà đỏ"
        style={{
          position: "absolute",
          bottom: 12,
          left: 248,
          width: 82,
          height: "auto",
          zIndex: 41,
          pointerEvents: "none",
          filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.2))",
        }}
      />
      <img
        src="/images/hop_qua_teal.png"
        alt="Hộp quà teal"
        style={{
          position: "absolute",
          bottom: 10,
          left: 322,
          width: 60,
          height: "auto",
          zIndex: 41,
          pointerEvents: "none",
          transform: "rotate(3deg)",
          filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.2))",
        }}
      />
      <img
        src="/images/hop_qua_vang.png"
        alt="Hộp quà vàng"
        style={{
          position: "absolute",
          bottom: 8,
          left: 200,
          width: 54,
          height: "auto",
          zIndex: 41,
          pointerEvents: "none",
          transform: "rotate(-5deg)",
          filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.2))",
        }}
      />

      {result && (
        <PrizePopup
          prize={result}
          onClose={closePopup}
          onSpinAgain={() => {
            setWinningPrizeId(result?.id ?? null);
            setResult(null);
            setPendingPrize(null);
            setPhase("hidden");
          }}
        />
      )}
    </div>
  );
}
 