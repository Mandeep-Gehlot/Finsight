import { useContext, useState } from "react";
import { FinanceContext } from "../context/FinanceContext";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, BarChart, Bar
} from "recharts";

const COLORS = ["#4A9EFF","#3ecf8e","#f5c842","#b985ff","#f16c7a","#ff9f43","#00cec9"];
const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "var(--bg3)", border: "1px solid var(--border2)",
      borderRadius: 8, padding: "10px 14px", fontSize: 12
    }}>
      <div style={{ color: "var(--text-dim)", marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || "var(--text-h)", fontWeight: 500 }}>
          {p.name}: ₹{p.value?.toLocaleString("en-IN")}
        </div>
      ))}
    </div>
  );
};

export default function Charts() {
  const { transactions } = useContext(FinanceContext);
  const [activeChart, setActiveChart] = useState("area");

  const monthlyMap = {};
  transactions.forEach(t => {
    const m = new Date(t.date).getMonth();
    if (!monthlyMap[m]) monthlyMap[m] = { income: 0, expense: 0 };
    if (t.type === "income") monthlyMap[m].income += t.amount;
    else monthlyMap[m].expense += t.amount;
  });
  const trendData = Object.entries(monthlyMap).map(([m, v]) => ({
    month: months[m], income: v.income, expense: v.expense,
    balance: v.income - v.expense
  }));

  const catMap = {};
  transactions.filter(t => t.type === "expense").forEach(t => {
    catMap[t.category] = (catMap[t.category] || 0) + t.amount;
  });
  const pieData = Object.entries(catMap).map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  const tabs = [
    { id: "area", label: "Balance Trend" },
    { id: "bar",  label: "Monthly" },
    { id: "pie",  label: "Categories" },
  ];

  const ChartContent = () => {
    if (activeChart === "area") return (
      <AreaChart data={trendData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="#4A9EFF" stopOpacity={0.2}/>
            <stop offset="95%" stopColor="#4A9EFF" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--text-dim)" }} axisLine={false} tickLine={false}/>
        <YAxis tick={{ fontSize: 11, fill: "var(--text-dim)" }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} width={48}/>
        <Tooltip content={<CustomTooltip />}/>
        <Area type="monotone" dataKey="balance" stroke="#4A9EFF" strokeWidth={2} fill="url(#balGrad)" name="Balance"/>
      </AreaChart>
    );
    if (activeChart === "bar") return (
      <BarChart data={trendData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }} barGap={4}>
        <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--text-dim)" }} axisLine={false} tickLine={false}/>
        <YAxis tick={{ fontSize: 11, fill: "var(--text-dim)" }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} width={48}/>
        <Tooltip content={<CustomTooltip />}/>
        <Bar dataKey="income"  fill="#3ecf8e" radius={[4,4,0,0]} name="Income"/>
        <Bar dataKey="expense" fill="#f16c7a" radius={[4,4,0,0]} name="Expense"/>
      </BarChart>
    );
    return (
      <PieChart>
        <Pie data={pieData} cx="50%" cy="50%" outerRadius={85} innerRadius={45} dataKey="value" paddingAngle={3}>
          {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]}/>)}
        </Pie>
        <Tooltip content={<CustomTooltip />}/>
        <Legend formatter={v => <span style={{ fontSize: 11, color: "var(--text)" }}>{v}</span>}/>
      </PieChart>
    );
  };

  return (
    <div className="charts-grid">
      {/* Main chart panel */}
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Financial Overview</div>
            <div className="card-sub">Jan – Apr 2026</div>
          </div>
          <div className="tab-group">
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveChart(tab.id)}
                className={`tab-btn${activeChart === tab.id ? " active" : ""}`}>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <ChartContent />
        </ResponsiveContainer>
      </div>

      {/* Spending breakdown sidebar */}
      <div className="card">
        <div className="card-title" style={{ marginBottom: 4 }}>Spending Breakdown</div>
        <div className="card-sub" style={{ marginBottom: 18 }}>By category</div>
        {pieData.slice(0, 6).map((item, i) => {
          const total = pieData.reduce((s, d) => s + d.value, 0);
          const pct = ((item.value / total) * 100).toFixed(1);
          return (
            <div key={item.name} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS[i % COLORS.length], flexShrink: 0 }}/>
                  <span style={{ fontSize: 13, color: "var(--text)" }}>{item.name}</span>
                </div>
                <span style={{ fontSize: 12, color: "var(--text-dim)", fontFamily: "var(--mono)" }}>
                  ₹{item.value.toLocaleString("en-IN")}
                </span>
              </div>
              <div style={{ height: 4, background: "var(--bg3)", borderRadius: 2, overflow: "hidden" }}>
                <div style={{
                  height: "100%", borderRadius: 2, width: `${pct}%`,
                  background: COLORS[i % COLORS.length], transition: "width 0.6s ease"
                }}/>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
