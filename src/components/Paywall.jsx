import { useState } from "react";

const initialValues = { name: "", number: "", expiry: "", cvv: "" };

export default function Paywall({ onClose, onSuccess }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const update = (field, raw) => {
    let value = raw;
    if (field === "number") value = raw.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
    if (field === "expiry") { const digits = raw.replace(/\D/g, "").slice(0, 4); value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits; }
    if (field === "cvv") value = raw.replace(/\D/g, "").slice(0, 4);
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const submit = (event) => {
    event.preventDefault();
    const number = values.number.replace(/\s/g, "");
    const nextErrors = {};
    if (values.name.trim().length < 2) nextErrors.name = "Please tell us who to thank.";
    if (!/^\d{16}$/.test(number)) nextErrors.number = "Use a 16-digit number (it is only pretend).";
    const match = values.expiry.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
    if (!match) nextErrors.expiry = "Format: MM/YY";
    if (!/^\d{3,4}$/.test(values.cvv)) nextErrors.cvv = "Three or four digits, please.";
    if (Object.keys(nextErrors).length) return setErrors(nextErrors);
    setLoading(true);
    window.setTimeout(onSuccess, 1450);
  };

  return (
    <div style={styles.overlay} role="dialog" aria-modal="true" aria-labelledby="paywall-title">
      <form onSubmit={submit} style={styles.modal}>
        <button type="button" onClick={onClose} disabled={loading} aria-label="Close paywall" style={styles.close}>×</button>
        <div style={styles.eyebrow}>REQUIRED UPGRADE</div>
        <h2 id="paywall-title" style={styles.title}>Unlock oxygen<br />in <span style={{ color: "#9bffcf" }}>HD.</span></h2>
        <p style={styles.sub}>You were so close. A small tribute is required to access the free part of the app.</p>
        <div style={styles.price}><span style={styles.priceNumber}>$4.99</span><span style={styles.priceCopy}>per breath<br />billed emotionally</span></div>
        <div style={styles.notice}>🔒 100% fake checkout — no card data leaves this screen.</div>
        <Field label="Cardholder name" value={values.name} error={errors.name} onChange={(e) => update("name", e.target.value)} placeholder="Kennedy Nguyen" autoComplete="cc-name" />
        <Field label="Card number" value={values.number} error={errors.number} onChange={(e) => update("number", e.target.value)} placeholder="1234 5678 9012 3456" inputMode="numeric" autoComplete="cc-number" />
        <div style={styles.row}>
          <Field label="Expiry" value={values.expiry} error={errors.expiry} onChange={(e) => update("expiry", e.target.value)} placeholder="MM/YY" inputMode="numeric" autoComplete="cc-exp" />
          <Field label="CVV" value={values.cvv} error={errors.cvv} onChange={(e) => update("cvv", e.target.value)} placeholder="123" inputMode="numeric" autoComplete="cc-csc" />
        </div>
        <button type="submit" disabled={loading} style={{ ...styles.pay, ...(loading ? styles.disabled : {}) }}>{loading ? "Consulting the money cloud…" : "Pay for air →"}</button>
        <button type="button" onClick={onClose} disabled={loading} style={styles.cancel}>No thanks, I choose suffocation</button>
      </form>
    </div>
  );
}

function Field({ label, error, ...props }) {
  return <label style={styles.field}><span style={styles.label}>{label}</span><input {...props} style={{ ...styles.input, ...(error ? styles.inputError : {}) }} />{error && <span style={styles.error}>{error}</span>}</label>;
}

const styles = {
  overlay: { position: "fixed", inset: 0, zIndex: 5, background: "#080a16bb", backdropFilter: "blur(10px)", padding: 18, overflowY: "auto", display: "flex", alignItems: "center", justifyContent: "center" },
  modal: { position: "relative", boxSizing: "border-box", width: "min(100%, 510px)", color: "#f8f8ff", background: "linear-gradient(145deg, #222641, #171a30)", border: "1px solid #ffffff22", borderRadius: 24, padding: "34px clamp(22px, 6vw, 42px)", boxShadow: "0 30px 100px #00000088" },
  close: { position: "absolute", top: 15, right: 18, cursor: "pointer", border: 0, color: "#aeb1c6", background: "transparent", fontSize: 30, lineHeight: 1 },
  eyebrow: { color: "#ffca88", fontSize: 10, fontWeight: 850, letterSpacing: 1.6 }, title: { margin: "12px 0 8px", fontSize: "clamp(32px, 8vw, 42px)", lineHeight: 1, letterSpacing: -2, fontWeight: 900 }, sub: { color: "#b9bdd1", margin: "0 0 18px", lineHeight: 1.45, fontSize: 14 },
  price: { display: "flex", alignItems: "center", gap: 10, margin: "10px 0 16px" }, priceNumber: { fontSize: 34, fontWeight: 900, letterSpacing: -1.5 }, priceCopy: { color: "#8e94b2", fontSize: 11, lineHeight: 1.3 }, notice: { color: "#b9f6d6", background: "#9bffcf10", border: "1px solid #9bffcf25", padding: 10, borderRadius: 9, fontSize: 11, marginBottom: 16 },
  field: { display: "block", flex: 1, minWidth: 0, marginBottom: 12 }, label: { display: "block", color: "#d6d9ed", fontSize: 11, fontWeight: 700, marginBottom: 6 }, input: { boxSizing: "border-box", outline: "none", width: "100%", border: "1px solid #ffffff20", background: "#0d1022", color: "#fff", borderRadius: 9, padding: "12px", fontSize: 15 }, inputError: { borderColor: "#ff7893" }, error: { display: "block", color: "#ff9bad", fontSize: 10, marginTop: 4 }, row: { display: "flex", gap: 12 },
  pay: { width: "100%", cursor: "pointer", border: 0, borderRadius: 10, padding: "14px", fontWeight: 850, fontSize: 15, color: "#102019", background: "#9bffcf", marginTop: 3 }, disabled: { cursor: "wait", opacity: 0.7 }, cancel: { width: "100%", border: 0, cursor: "pointer", padding: "13px 4px 0", color: "#9da3c0", background: "transparent", fontSize: 12 }
};
