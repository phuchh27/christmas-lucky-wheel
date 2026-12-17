import { useRef } from "react";

const FILES = {
  bgm: "/sounds/sounds-nhac_nen_noel.wav",
  spin: "/sounds/sounds-am_thanh_quay.wav",
  steps: "/sounds/sounds-buoc_chan_khop_hoat_anh.wav",
  "win-normal": "/sounds/sounds-thang_thuong.wav",
  "win-special": "/sounds/sounds-thang_dac_biet.wav",
};

const VOLUMES = {
  steps: 0.35,
  spin: 0.5,
  "win-normal": 0.9,
  "win-special": 0.9,
  bgm: 0.05,
};

export function useSound() {
  const bgmRef = useRef(null);

  const play = (name) => {
    const src = FILES[name];
    if (!src) return;
    const audio = new Audio(src);
    audio.volume = VOLUMES[name] ?? 0.9;
    audio.play().catch(() => { });
  };

  const startBgm = () => {
    if (bgmRef.current) return;
    const bgm = new Audio(FILES.bgm);
    bgm.loop = true;
    bgm.volume = VOLUMES.bgm;
    bgm.play().catch(() => { });
    bgmRef.current = bgm;
  };

  const stopBgm = () => {
    bgmRef.current?.pause();
    bgmRef.current = null;
  };

  return { play, startBgm, stopBgm };
}