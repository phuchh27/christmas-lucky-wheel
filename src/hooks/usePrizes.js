import { useEffect, useState } from "react";
import Cookies from "js-cookie";

const STORAGE_KEY = "prizes";

function readPrizes() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  try {
    const legacy = Cookies.get(STORAGE_KEY);
    const parsed = legacy ? JSON.parse(legacy) : [];
    if (Array.isArray(parsed)) {
      if (legacy) localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      return parsed;
    }
  } catch {
    return [];
  }

  return [];
}

export function usePrizes() {
  const [prizes, setPrizesState] = useState(readPrizes);

  useEffect(() => {
    const syncPrizes = (event) => {
      if (event.key !== STORAGE_KEY) return;
      try {
        const parsed = event.newValue ? JSON.parse(event.newValue) : [];
        setPrizesState(Array.isArray(parsed) ? parsed : []);
      } catch {
        setPrizesState([]);
      }
    };

    window.addEventListener("storage", syncPrizes);
    return () => window.removeEventListener("storage", syncPrizes);
  }, []);

  const setPrizes = (newPrizes) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newPrizes));
    setPrizesState(newPrizes);
  };

  const totalRate = prizes.reduce((sum, p) => sum + Number(p.rate || 0), 0);

  return { prizes, setPrizes, totalRate };
}