import { useContext, useState } from "react";
import { FinanceContext } from "../context/FinanceContext";

const categories = ["Salary","Freelance","Investment","Food","Shopping","Transport","Utilities","Healthcare","Subscriptions","Other"];

export default function AddTransaction({ onClose }) {
  const { addTransaction } = useContext(FinanceContext);
  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    amount: "", category: "Food", type: "expense", description: ""
  });
  const [error, setError] = useState("");

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = () => {
    if (!form.amount || isNaN(form.amount) || +form.amount <= 0) {
      setError("Please enter a valid amount.");
      return;
    }
    addTransaction(form);
    onClose();
  };

  const inputStyle = {
    width: "100%", height: 38, padding: "0 12px", borderRadius: 8,
    border: "1px solid var(--border2)", background: "var(--bg3)",
    color: "var(--text-h)", fontSize: 13, outline: "none",
    fontFamily: "var(--font)", transition: "border-color 0.2s"
  };
  const labelStyle = { fontSize: 12, color: "var(--text-dim)", display: "block", marginBottom: 5 };

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200
    }}>
      <div style={{
        background: "var(--bg2)", border: "1px solid var(--border2)",
        borderRadius: 16, padding: 28, width: 420, maxWidth: "95vw",
        animation: "fadeUp 0.25s ease", boxShadow: "0 20px 60px rgba(0,0,0,0.5)"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 600, color: "var(--text-h)" }}>Add Transaction</div>
            <div style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 2 }}>Enter the transaction details below</div>
          </div>
          <button onClick={onClose} style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 8, width: 32, height: 32, cursor: "pointer", color: "var(--text)", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
        </div>

        <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
          {["expense", "income"].map(t => (
            <button key={t} onClick={() => setForm(f => ({...f, type: t}))}
              style={{
                flex: 1, height: 38, borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 500,
                fontFamily: "var(--font)", transition: "all 0.15s",
                background: form.type === t ? (t === "income" ? "var(--green-bg)" : "var(--red-bg)") : "var(--bg3)",
                border: `1px solid ${form.type === t ? (t === "income" ? "var(--green)" : "var(--red)") : "var(--border)"}`,
                color: form.type === t ? (t === "income" ? "var(--green)" : "var(--red)") : "var(--text-dim)"
              }}>{t.charAt(0).toUpperCase() + t.slice(1)}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div>
            <label style={labelStyle}>Date</label>
            <input type="date" name="date" value={form.date} onChange={handle} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Amount (₹)</label>
            <input type="number" name="amount" value={form.amount} onChange={handle} placeholder="0.00" style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Category</label>
            <select name="category" value={form.category} onChange={handle} style={{ ...inputStyle, cursor: "pointer" }}>
              {categories.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Description</label>
            <input name="description" value={form.description} onChange={handle} placeholder="Optional note" style={inputStyle} />
          </div>
        </div>

        {error && <div style={{ marginTop: 12, fontSize: 12, color: "var(--red)", background: "var(--red-bg)", padding: "8px 12px", borderRadius: 6 }}>{error}</div>}

        <button onClick={submit} style={{
          marginTop: 20, width: "100%", height: 42, borderRadius: 10, border: "none", cursor: "pointer",
          background: "linear-gradient(135deg, var(--accent), #7ec8ff)", color: "white",
          fontSize: 14, fontWeight: 600, fontFamily: "var(--font)", letterSpacing: "0.2px",
          transition: "opacity 0.2s", boxShadow: "0 4px 14px rgba(74,158,255,0.3)"
        }}
        onMouseEnter={e => e.currentTarget.style.opacity = "0.9"}
        onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >Add Transaction</button>
      </div>
    </div>
  );
}
