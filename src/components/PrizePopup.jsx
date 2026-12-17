import { useEffect, useState } from "react";
import PrizeIcon from "./PrizeIcon";

// stage: jump -> shake -> open -> paper
export default function PrizePopup({ prize, onClose, onSpinAgain }) {
  const [stage, setStage] = useState("jump");

  useEffect(() => {
    const t1 = setTimeout(() => setStage("shake"), 750);
    const t2 = setTimeout(() => setStage("open"), 1500);
    const t3 = setTimeout(() => setStage("paper"), 1850);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, []);

  const opened = stage === "open" || stage === "paper";
  const showPaper = stage === "paper";
  const confetti = Array.from({ length: prize.isSpecial ? 90 : 45 });

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: "rgba(60,30,40,0.45)",
        backdropFilter: "blur(5px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {opened &&
        confetti.map((_, i) => (
          <span
            key={i}
            style={{
              position: "absolute",
              left: `${(i * 37) % 100}%`,
              top: -20,
              width: 9,
              height: 14,
              borderRadius: 2,
              background: ["#FF5A5A", "#F9A8C9", "#14B8A6", "#FACC15", "#A7E8C5"][i % 5],
              animation: `confettiFall ${2.2 + (i % 5) * 0.35}s ${(i % 10) * 0.08}s ease-in forwards`,
            }}
          />
        ))}

      <div
        style={{
          position: "relative",
          width: 220,
          height: 300,
          animation:
            stage === "jump"
              ? "giftJump 0.75s cubic-bezier(0.2,1.4,0.4,1) forwards"
              : stage === "shake"
                ? "giftShake 0.75s ease-in-out"
                : "giftFloat 2s ease-in-out infinite",
        }}
      >
        {/* TỜ GIẤY trồi lên từ trong hộp */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 118,
            width: 250,
            transform: showPaper
              ? "translate(-50%, -118px) rotate(-2deg) scale(1)"
              : "translate(-50%, 30px) rotate(0deg) scale(0.7)",
            opacity: showPaper ? 1 : 0,
            transition: "all 0.7s cubic-bezier(0.2,1.4,0.4,1)",
            background: "linear-gradient(180deg,#FFFDF5,#FFF3D6)",
            border: "3px dashed #F59E0B",
            borderRadius: 16,
            padding: "16px 14px 14px",
            textAlign: "center",
            boxShadow: "0 18px 36px rgba(0,0,0,0.25)",
            zIndex: 3,
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 900, color: "#DC2626", letterSpacing: 1 }}>
            {prize.isSpecial ? "⭐ QUÀ ĐẶC BIỆT ⭐" : "🎉 CHÚC MỪNG 🎉"}
          </div>

          {/* ICON FLATICON - dùng PrizeIcon, không in prize.icon ra chữ */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "8px 0 4px",
              minHeight: 70,
            }}
          >
            <PrizeIcon icon={prize.icon} size={66} />
          </div>

          <div style={{ fontSize: 24, fontWeight: 900, color: "#7C2D12", lineHeight: 1.25 }}>
            {prize.name}
          </div>
        </div>

        {/* NẮP HỘP mở bật ra sau */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 138,
            width: 216,
            height: 52,
            marginLeft: -108,
            background: "linear-gradient(180deg,#FF7A7A,#EF4444)",
            border: "4px solid white",
            borderRadius: 14,
            zIndex: 4,
            transformOrigin: "12% 100%",
            transform: opened ? "rotate(-118deg) translate(-46px, -26px)" : "rotate(0deg)",
            transition: "transform 0.55s cubic-bezier(0.2,1.5,0.4,1)",
            boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              bottom: 0,
              width: 38,
              transform: "translateX(-50%)",
              background: "#FACC15",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: -42,
              transform: "translateX(-50%)",
              fontSize: 52,
              lineHeight: 1,
            }}
          >
            🎀
          </div>
        </div>

        {/* THÂN HỘP */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 0,
            width: 192,
            height: 146,
            marginLeft: -96,
            background: "linear-gradient(180deg,#FF6B6B,#DC2626)",
            border: "4px solid white",
            borderRadius: "8px 8px 18px 18px",
            zIndex: 2,
            overflow: "hidden",
            boxShadow: "0 24px 44px rgba(0,0,0,0.28)",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              bottom: 0,
              width: 38,
              transform: "translateX(-50%)",
              background: "#FACC15",
            }}
          />
          <div style={{ position: "absolute", top: 10, left: 14, fontSize: 20 }}>❄️</div>
          <div style={{ position: "absolute", top: 52, right: 14, fontSize: 16 }}>❄️</div>
        </div>
      </div>

      <div
        style={{
          marginTop: 6,
          color: "white",
          fontSize: 24,
          fontWeight: 900,
          textShadow: "0 2px 10px rgba(0,0,0,0.45)",
          opacity: showPaper ? 0 : 1,
          transition: "opacity 0.3s",
          height: 32,
        }}
      >
        Đang mở quà...
      </div>

      <div
        style={{
          display: "flex",
          gap: 12,
          marginTop: 18,
          opacity: showPaper ? 1 : 0,
          transform: showPaper ? "translateY(0)" : "translateY(16px)",
          transition: "all 0.45s ease",
          pointerEvents: showPaper ? "auto" : "none",
        }}
      >
        <button
          onClick={onSpinAgain}
          style={{
            padding: "13px 26px",
            borderRadius: 999,
            border: "none",
            background: "#DC2626",
            color: "white",
            fontSize: 16,
            fontWeight: 900,
            cursor: "pointer",
            boxShadow: "0 12px 24px rgba(0,0,0,0.25)",
          }}
        >
          🎡 Quay tiếp
        </button>
        <button
          onClick={onClose}
          style={{
            padding: "13px 26px",
            borderRadius: 999,
            border: "none",
            background: "white",
            color: "#DC2626",
            fontSize: 16,
            fontWeight: 900,
            cursor: "pointer",
            boxShadow: "0 12px 24px rgba(0,0,0,0.2)",
          }}
        >
          Nhận quà
        </button>
      </div>

      <style>{`
        @keyframes giftJump {
          0% { transform: translateY(-42vh) scale(0.25) rotate(-14deg); opacity: 0; }
          55% { transform: translateY(26px) scale(1.08) rotate(4deg); opacity: 1; }
          75% { transform: translateY(-34px) scale(1) rotate(-3deg); }
          100% { transform: translateY(0) scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes giftShake {
          0%,100% { transform: rotate(0deg); }
          20% { transform: rotate(-5deg) translateX(-5px); }
          40% { transform: rotate(5deg) translateX(5px); }
          60% { transform: rotate(-6deg) translateX(-6px) scale(1.04); }
          80% { transform: rotate(6deg) translateX(6px) scale(1.06); }
        }
        @keyframes giftFloat {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes confettiFall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(105vh) rotate(680deg); opacity: 0.15; }
        }
      `}</style>
    </div>
  );
}