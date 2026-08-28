export default function Welcome({ onEnter }) {
  return (
    <section style={styles.wrap}>
      <div style={styles.badge}>✦ THE INTERNET'S MOST IMPORTANT APP</div>
      <h1 style={styles.heading}>Welcome to<br /><span style={styles.gradient}>My App.</span></h1>
      <p style={styles.copy}>A peaceful little corner of the internet where absolutely nothing is free anymore.</p>
      <button type="button" onClick={onEnter} style={styles.button}>Enter App <span style={{ fontSize: 22 }}>→</span></button>
      <p style={styles.tiny}>No account required. Financial vulnerability encouraged.</p>
      <div style={styles.cards}>
        {[["☁", "One (1) cloud"], ["💨", "Fresh air pixels"], ["★", "Unnecessary prestige"]].map(([icon, text]) => (
          <div key={text} style={styles.card}><span style={styles.icon}>{icon}</span>{text}</div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  wrap: { position: "relative", zIndex: 1, maxWidth: 760, margin: "0 auto", minHeight: "calc(100vh - 78px)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" },
  badge: { color: "#a7f5d1", background: "#9bffcf18", border: "1px solid #9bffcf35", borderRadius: 99, padding: "9px 14px", fontSize: 11, fontWeight: 800, letterSpacing: 1.2 },
  heading: { fontSize: "clamp(58px, 12vw, 108px)", lineHeight: 0.94, letterSpacing: "-0.075em", margin: "26px 0 20px", fontWeight: 900 },
  gradient: { background: "linear-gradient(105deg, #9bffcf, #89b5ff 55%, #d1a5ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  copy: { maxWidth: 510, color: "#b7bad1", fontSize: "clamp(16px, 2.5vw, 19px)", lineHeight: 1.55, margin: "0 0 30px" },
  button: { border: 0, cursor: "pointer", color: "#102019", background: "#9bffcf", boxShadow: "0 14px 35px #54ce9b38", fontWeight: 850, fontSize: 17, padding: "16px 24px", borderRadius: 14, display: "flex", gap: 14, alignItems: "center" },
  tiny: { color: "#777b9a", fontSize: 12, margin: "15px 0 40px" },
  cards: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 },
  card: { color: "#bfc3db", border: "1px solid #ffffff15", background: "#ffffff09", borderRadius: 12, padding: "11px 14px", fontSize: 12, display: "flex", gap: 7, alignItems: "center" },
  icon: { fontSize: 16 }
};
