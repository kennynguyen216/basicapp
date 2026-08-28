import { useState } from "react";
import Welcome from "./components/Welcome";
import Paywall from "./components/Paywall";
import Success from "./components/Success";

export default function App() {
  const [showPaywall, setShowPaywall] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const resetDemo = () => {
    setUnlocked(false);
    setShowPaywall(false);
  };

  return (
    <main style={styles.page}>
      <div style={styles.glowOne} />
      <div style={styles.glowTwo} />
      <div style={styles.nav}>
        <span style={styles.logo}>breathe<span style={{ color: "#9bffcf" }}>+</span></span>
        <span style={styles.status}><span style={styles.dot} /> SYSTEM UNNECESSARILY ONLINE</span>
      </div>
      {unlocked ? (
        <Success onRestart={resetDemo} />
      ) : (
        <Welcome onEnter={() => setShowPaywall(true)} />
      )}
      {showPaywall && (
        <Paywall
          onClose={() => setShowPaywall(false)}
          onSuccess={() => {
            setShowPaywall(false);
            setUnlocked(true);
          }}
        />
      )}
    </main>
  );
}

const styles = {
  page: { minHeight: "100vh", overflow: "hidden", position: "relative", boxSizing: "border-box", padding: "24px", color: "#f6f7ff", background: "#101324", fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" },
  nav: { position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 },
  logo: { fontWeight: 850, fontSize: 24, letterSpacing: -1.5 },
  status: { color: "#9ca3c7", fontSize: 10, fontWeight: 750, letterSpacing: 1.1, display: "flex", alignItems: "center", gap: 7 },
  dot: { width: 7, height: 7, borderRadius: "50%", background: "#72e6ac", display: "inline-block", boxShadow: "0 0 12px #72e6ac" },
  glowOne: { position: "absolute", width: 540, height: 540, background: "#663bf555", filter: "blur(110px)", borderRadius: "50%", top: -260, left: -200 },
  glowTwo: { position: "absolute", width: 450, height: 450, background: "#00c99a35", filter: "blur(100px)", borderRadius: "50%", bottom: -210, right: -120 }
};
