import { useEffect, useState } from "react";

/**
 * Simulates a live data feed heartbeat: counts seconds since the last
 * "update", and resets at a randomized interval (8-15s) so the header
 * status pill feels alive instead of showing a hardcoded string.
 */
export function useLiveTicker() {
  const [secondsAgo, setSecondsAgo] = useState(0);

  useEffect(() => {
    let lastUpdate = Date.now();
    let nextResetIn = 8000 + Math.random() * 7000;

    const tick = window.setInterval(() => {
      const elapsedMs = Date.now() - lastUpdate;
      if (elapsedMs >= nextResetIn) {
        lastUpdate = Date.now();
        nextResetIn = 8000 + Math.random() * 7000;
        setSecondsAgo(0);
      } else {
        setSecondsAgo(Math.floor(elapsedMs / 1000));
      }
    }, 1000);

    return () => window.clearInterval(tick);
  }, []);

  return secondsAgo;
}
