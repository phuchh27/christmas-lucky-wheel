import { useEffect, useRef, useState } from "react";

export default function Santa({ phase }) {
  const videoRef = useRef(null);
  const playedRef = useRef(false);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    // Về hidden thì reset để lượt quay sau mới được play tiếp
    if (phase === "hidden") {
      playedRef.current = false;
      setEnded(false);
      return;
    }

    // Chỉ play ĐÚNG 1 LẦN ở walking-in, sang spinning không play lại nữa
    if (phase !== "walking-in" || playedRef.current) return;
    playedRef.current = true;

    const video = videoRef.current;
    if (!video) return;
    video.loop = false;
    video.currentTime = 0;
    video.play().catch(() => {});
  }, [phase]);

  if (phase === "hidden" || ended) return null;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 35,
        pointerEvents: "none",
        overflow: "visible",
      }}
    >
      <video
        ref={videoRef}
        src="/videos/santa_center_transparent.webm"
        muted
        playsInline
        preload="auto"
        onEnded={() => setEnded(true)}
        style={{
          position: "absolute",
          // Đẩy ông già sang TRÁI vòng, không đứng giữa che người tuyết nữa
          left: "38%",
          bottom: -15,
          transform: "translateX(-50%)",
          // Nhỏ lại: 720 -> 460
          width: 460,
          maxWidth: "80vw",
          height: "auto",
          background: "transparent",
        }}
      />
    </div>
  );
}