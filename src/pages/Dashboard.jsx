import { useContext, useState } from "react";
import { FinanceContext } from "../context/FinanceContext";
import Navbar from "../components/Navbar";
import SummaryCards from "../components/SummaryCards";
import Charts from "../components/Charts";
import Transactions from "../components/Transactions";
import Insights from "../components/Insights";
import AddTransaction from "../components/AddTransacation";

export default function Dashboard() {
  const { role, transactions } = useContext(FinanceContext);
  const [showAdd, setShowAdd] = useState(false);

  const exportCSV = () => {
    const header = "Date,Category,Description,Type,Amount\n";
    const rows = transactions.map(t =>
      `${t.date},${t.category},"${t.description || ""}",${t.type},${t.amount}`
    ).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "transactions.csv"; a.click();
  };

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar />
      <main className="main-content">

        {/* Page header */}
        <div className="page-header">
          <div>
            <h1 className="page-title">Overview</h1>
            <p className="page-sub">
              {role === "admin" ? "Admin mode — full access" : "Viewer mode — read only"} ·{" "}
              {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
            </p>
          </div>
          <div className="page-actions">
            <button onClick={exportCSV} className="btn-secondary">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              <span>Export CSV</span>
            </button>
            {role === "admin" && (
              <button onClick={() => setShowAdd(true)} className="btn-primary">
                <span style={{ fontSize: 16, lineHeight: 1 }}>+</span>
                <span>Add Transaction</span>
              </button>
            )}
          </div>
        </div>

        {/* Role notice */}
        {role === "viewer" && (
          <div className="role-notice">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <span>You're in Viewer mode. Switch to Admin using the role selector to add or edit transactions.</span>
          </div>
        )}

        <SummaryCards />
        <Charts />
        <Transactions />
        <Insights />
      </main>

      {showAdd && <AddTransaction onClose={() => setShowAdd(false)} />}
    </div>
  );
}
