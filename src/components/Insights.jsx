import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const fmt = (n) => "₹" + n.toLocaleString("en-IN");

const InsightCard = ({ title, value, sub, color, animDelay = 0 }) => (
  <div
    className="insight-card"
    style={{ animationDelay: `${animDelay}s` }}
    onMouseEnter={e => e.currentTarget.style.borderColor = color}
    onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
      
      {/* Modern indicator instead of emoji */}
      <div style={{
        width: 34,
        height: 34,
        borderRadius: 8,
        background: `${color}18`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0
      }}>
        <div style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: color,
          boxShadow: `0 0 8px ${color}`
        }} />
      </div>

      <span style={{ fontSize: 12, color: "var(--text-dim)", fontWeight: 500 }}>
        {title}
      </span>
    </div>

    <div style={{
      fontSize: 20,
      fontWeight: 700,
      color: "var(--text-h)",
      letterSpacing: "-0.3px"
    }}>
      {value}
    </div>

    {sub && (
      <div style={{
        fontSize: 11,
        color: "var(--text-dim)",
        marginTop: 4,
        lineHeight: 1.5
      }}>
        {sub}
      </div>
    )}
  </div>
);

export default function Insights() {

  const { transactions } = useContext(FinanceContext);

  if (!transactions.length) return (
    <div className="card" style={{ padding: 40, textAlign: "center", color: "var(--text-dim)", fontSize: 13 }}>
      No data available for insights.
    </div>
  );

  const catTotals = {};
  transactions.filter(t => t.type === "expense").forEach(t => {
    catTotals[t.category] = (catTotals[t.category] || 0) + t.amount;
  });

  const topCat = Object.entries(catTotals).sort((a, b) => b[1] - a[1])[0];

  const monthly = {};
  transactions.forEach(t => {
    const m = new Date(t.date).getMonth();
    if (!monthly[m]) monthly[m] = { income: 0, expense: 0 };
    monthly[m][t.type] += t.amount;
  });

  const monthKeys = Object.keys(monthly).sort((a, b) => a - b);
  const lastTwo = monthKeys.slice(-2);

  const prev = lastTwo[0] ? monthly[lastTwo[0]] : null;
  const curr = lastTwo[1] ? monthly[lastTwo[1]] : monthly[lastTwo[0]];

  let expChangePct = null;
  if (prev && curr && prev.expense > 0)
    expChangePct = (((curr.expense - prev.expense) / prev.expense) * 100).toFixed(1);

  const totalIncome  = transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);

  const avgMonthlySavings = monthKeys.length
    ? ((totalIncome - totalExpense) / monthKeys.length).toFixed(0)
    : 0;

  const catCount = {};
  transactions.forEach(t => {
    catCount[t.category] = (catCount[t.category] || 0) + 1;
  });

  const topFreq = Object.entries(catCount).sort((a, b) => b[1] - a[1])[0];

  return (
    <div>

      <div className="card-title" style={{ marginBottom: 4 }}>
        Insights
      </div>

      <div className="card-sub" style={{ marginBottom: 16 }}>
        Automated observations from your data
      </div>

      <div className="insights-grid">

        <InsightCard
          title="Highest Spending Category"
          value={topCat ? topCat[0] : "—"}
          sub={topCat ? `Total: ${fmt(topCat[1])} · ${((topCat[1]/totalExpense)*100).toFixed(0)}% of expenses` : ""}
          color="var(--red)"
        />

        <InsightCard
          title="Monthly Expense Change"
          value={expChangePct !== null ? `${expChangePct > 0 ? "+" : ""}${expChangePct}%` : "—"}
          sub={prev && curr ? `${months[lastTwo[0]]} → ${months[lastTwo[1]]}: ${fmt(prev.expense)} → ${fmt(curr.expense)}` : "Insufficient data"}
          color={expChangePct > 0 ? "var(--yellow)" : "var(--green)"}
        />

        <InsightCard
          title="Avg Monthly Savings"
          value={fmt(Math.abs(avgMonthlySavings))}
          sub={avgMonthlySavings >= 0 ? "Saving consistently" : "Spending exceeds income"}
          color="var(--accent)"
        />

        <InsightCard
          title="Most Active Category"
          value={topFreq ? topFreq[0] : "—"}
          sub={topFreq ? `${topFreq[1]} transactions recorded` : ""}
          color="var(--purple)"
        />

      </div>
    </div>
  );
}