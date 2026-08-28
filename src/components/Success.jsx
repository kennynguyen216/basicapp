export default function Success({ onRestart }) {
  return (
    <section style={styles.wrap}>
      <div style={styles.check}>✓</div>
      <div style={styles.badge}>TRANSACTION: QUESTIONABLY APPROVED</div>
      <h1 style={styles.heading}>You now own<br /><span style={styles.green}>the atmosphere.</span></h1>
      <p style={styles.copy}>Congratulations. The air around you has been upgraded from standard definition to Premium Oxygen™.</p>
      <div style={styles.content}>
        <span style={styles.contentIcon}>🌬️</span>
        <div><strong>Exclusive content unlocked</strong><br /><span style={styles.muted}>*inhales deeply*<br />That’s it. That’s the app.</span></div>
      </div>
      <button type="button" onClick={onRestart} style={styles.button}>Run the joke again</button>
    </section>
  );
}

const styles = {
  wrap: { position: "relative", zIndex: 1, maxWidth: 660, margin: "0 auto", minHeight: "calc(100vh - 78px)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" },
  check: { width: 70, height: 70, display: "grid", placeItems: "center", borderRadius: "50%", background: "#9bffcf", color: "#102019", fontSize: 39, fontWeight: 900, boxShadow: "0 0 0 10px #9bffcf15" }, badge: { marginTop: 28, color: "#a7f5d1", fontSize: 10, fontWeight: 800, letterSpacing: 1.3 }, heading: { fontSize: "clamp(45px, 9vw, 75px)", lineHeight: 0.98, letterSpacing: "-0.065em", margin: "16px 0", fontWeight: 900 }, green: { color: "#9bffcf" }, copy: { maxWidth: 510, color: "#b7bad1", fontSize: 17, lineHeight: 1.55, margin: "0 0 24px" }, content: { boxSizing: "border-box", width: "min(100%, 470px)", display: "flex", textAlign: "left", alignItems: "center", gap: 14, color: "#e9ebf8", background: "#ffffff0c", border: "1px solid #ffffff16", padding: "18px", borderRadius: 15, lineHeight: 1.55 }, contentIcon: { fontSize: 30 }, muted: { color: "#a5aac4", fontSize: 13 }, button: { cursor: "pointer", marginTop: 25, padding: "12px 18px", borderRadius: 11, border: "1px solid #ffffff30", color: "#f2f3ff", background: "#ffffff10", fontWeight: 700 }
};
