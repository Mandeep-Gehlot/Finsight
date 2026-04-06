import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

const Card = ({ label, value, sub, color, icon }) => (
  <div
    className="summary-card"
    style={{ "--card-color": color }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.transform = "translateY(-2px)"; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; }}
  >
    <div className="summary-card-glow" />
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
      <span className="summary-card-label">{label}</span>
      <div className="summary-card-icon" style={{ background: `${color}18`, color }}>{icon}</div>
    </div>
    <div className="summary-card-value">{value}</div>
    {sub && <div className="summary-card-sub">{sub}</div>}
  </div>
);

const fmt = (n) => "₹" + n.toLocaleString("en-IN");

export default function SummaryCards() {
  const { transactions } = useContext(FinanceContext);

  const income  = transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance = income - expense;
  const savingsRate = income > 0 ? ((balance / income) * 100).toFixed(1) : 0;

  return (
    <div className="summary-grid">
      <Card label="Total Balance"  value={fmt(balance)}  sub={`Savings rate: ${savingsRate}%`}
        color="var(--accent)"
        icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>}/>
      <Card label="Total Income"   value={fmt(income)}   sub={`${transactions.filter(t => t.type === "income").length} transactions`}
        color="var(--green)"
        icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>}/>
      <Card label="Total Expenses" value={fmt(expense)}  sub={`${transactions.filter(t => t.type === "expense").length} transactions`}
        color="var(--red)"
        icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>}/>
      <Card label="Net Worth Trend" value={`+${savingsRate}%`} sub="Saving rate this period"
        color="var(--purple)"
        icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>}/>
    </div>
  );
}
