import PrizeIcon from "./PrizeIcon";

export default function Wheel({
  prizes,
  rotation,
  isSpinning,
  onCenterClick,
  canSpin,
  hidePrizes = false,
  winningPrizeId = null,
}) {
  const safePrizes =
    prizes.length > 0
      ? prizes
      : [{ id: 1, name: "Chưa có quà", color: "#FF5A5A", icon: "", isSpecial: false }];
  const segment = 360 / safePrizes.length;
  const gradient = `conic-gradient(${safePrizes
    .map((p, i) => `${p.color || "#FF5A5A"} ${i * segment}deg ${(i + 1) * segment}deg`)
    .join(",")})`;
  const SIZE = 580;

  const winIndex = safePrizes.findIndex((p) => p.id === winningPrizeId);
  const showDim = winningPrizeId !== null && winIndex >= 0;
  const dimGradient = showDim
    ? `conic-gradient(rgba(30,20,40,0.62) 0deg ${winIndex * segment}deg, transparent ${winIndex * segment}deg ${(winIndex + 1) * segment}deg, rgba(30,20,40,0.62) ${(winIndex + 1) * segment}deg 360deg)`
    : "none";
  const compactLabels = safePrizes.length > 12;
  const labelWidth = Math.min(
    27.6,
    67.2 * Math.sin(Math.PI / safePrizes.length),
  );
  const labelFontSize = Math.max(
    1.25,
    Math.min(2.93, (270 / safePrizes.length / SIZE) * 100),
  );

  return (
    <div
      onClick={() => canSpin && onCenterClick()}
      style={{
        position: "relative",
        width: `min(${SIZE}px, 92vw)`,
        aspectRatio: "1",
        flexShrink: 0,
        margin: "10px auto",
        overflow: "visible",
        cursor: canSpin ? "pointer" : "default",
        containerType: "inline-size",
      }}
    >
      {/* KIM HOA TUYẾT */}
      <div
        style={{
          position: "absolute",
          top: "-5.5cqw",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 40,
          pointerEvents: "none",
        }}
      >
        <img
          src="/images/kim_hoa_tuyet.png"
          alt="Kim hoa tuyết"
          draggable={false}
          style={{
            width: "13.4cqw",
            height: "auto",
            pointerEvents: "none",
            filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.25))",
            animation: isSpinning
              ? "kimSpin 0.8s ease-in-out infinite"
              : "kimIdle 2.5s ease-in-out infinite",
          }}
        />
      </div>

      {/* VÒNG MÀU */}
      <div
        style={{
          position: "absolute",
          inset: "5.17%",
          borderRadius: "50%",
          overflow: "hidden",
          border: "0.7cqw solid white",
          background: gradient,
          boxShadow: "0 24px 50px rgba(0,0,0,0.22)",
          zIndex: 1,
          pointerEvents: "none",
          transform: `rotate(${rotation}deg)`,
          transition: isSpinning ? "transform 5s cubic-bezier(0.15, 0.9, 0.15, 1)" : "none",
          transformOrigin: "center center",
        }}
      >
        {safePrizes.map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              width: "0.5cqw",
              height: "50%",
              background: "rgba(255,255,255,0.6)",
              transformOrigin: "bottom center",
              transform: `rotate(${i * segment}deg)`,
            }}
          />
        ))}

        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            pointerEvents: "none",
          }}
        >
          {safePrizes.map((p, i) => {
            const angle = i * segment + segment / 2;
            return (
              <div
                key={p.id}
                style={{
                  position: "absolute",
                  inset: 0,
                  transform: `rotate(${angle}deg)`,
                  opacity: hidePrizes ? 0 : 1,
                  transition: "opacity 0.4s ease",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "12.5%",
                    width: `${labelWidth}cqw`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    transform: "translateX(-50%) rotate(180deg)",
                  }}
                >
                  {!compactLabels && <PrizeIcon icon={p.icon} size="9.3cqw" />}
                  <span
                    title={p.name}
                    style={{
                      marginTop: compactLabels ? 0 : "1.4cqw",
                      fontSize: `${labelFontSize}cqw`,
                      fontWeight: 900,
                      lineHeight: 1.05,
                      color: "white",
                      textShadow: "0 1px 4px rgba(0,0,0,0.8)",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {p.name}
                  </span>
                  {p.isSpecial && !compactLabels && (
                    <span
                      style={{
                        marginTop: "1cqw",
                        fontSize: "2.1cqw",
                        background: "#FDE047",
                        color: "#DC2626",
                        fontWeight: 900,
                        padding: "0.5cqw 1.4cqw",
                        borderRadius: 999,
                        whiteSpace: "nowrap",
                      }}
                    >
                      ⭐ ĐẶC BIỆT
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* LỚP MỜ CÁC Ô KHÔNG TRÚNG */}
      <div
        style={{
          position: "absolute",
          inset: "5.17%",
          borderRadius: "50%",
          background: dimGradient,
          zIndex: 15,
          pointerEvents: "none",
          opacity: showDim ? 1 : 0,
          transition: "opacity 0.6s ease",
          transform: `rotate(${rotation}deg)`,
          transformOrigin: "center center",
        }}
      />

      {/* VÒNG TUYẾT */}
      <img
        src="/images/vong_tuyet_mong.png"
        alt="Vòng tuyết"
        draggable={false}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "contain",
          zIndex: 20,
          pointerEvents: "none",
          transform: `rotate(${rotation}deg)`,
          transition: isSpinning ? "transform 5s cubic-bezier(0.15, 0.9, 0.15, 1)" : "none",
          transformOrigin: "center center",
          filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.18))",
        }}
      />

      {/* TÂM NGƯỜI TUYẾT - zIndex cao nhất, không bị lớp nào che */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (canSpin) onCenterClick();
        }}
        disabled={!canSpin}
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%,-50%)",
          zIndex: 60,
          pointerEvents: "auto",
          background: "transparent",
          border: "none",
          cursor: canSpin ? "pointer" : "default",
          padding: 0,
        }}
      >
        <img
          src="/images/nguoi_tuyet.png"
          alt="Người tuyết"
          draggable={false}
          style={{
            width: "18cqw",
            height: "auto",
            pointerEvents: "none",
            filter: "drop-shadow(0 10px 14px rgba(0,0,0,0.25))",
            animation: canSpin ? "centerSnowmanBounce 1.6s ease-in-out infinite" : "none",
          }}
        />
      </button>

      <style>{`
        @keyframes centerSnowmanBounce { 0%,100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-6px) scale(1.03); } }
        @keyframes kimIdle { 0%,100% { transform: rotate(-4deg) scale(1); } 50% { transform: rotate(4deg) scale(1.05); } }
        @keyframes kimSpin { 0%,100% { transform: rotate(-10deg); } 50% { transform: rotate(10deg); } }
      `}</style>
    </div>
  );
}