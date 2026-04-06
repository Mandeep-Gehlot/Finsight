import { useContext, useState } from "react";
import { FinanceContext } from "../context/FinanceContext";

const categoryColors = {
  Salary: "#4A9EFF", Freelance: "#3ecf8e", Investment: "#b985ff",
  Food: "#f5c842", Shopping: "#f16c7a", Transport: "#ff9f43",
  Utilities: "#00cec9", Healthcare: "#fd79a8", Subscriptions: "#a29bfe"
};
const fmt = (n) => "₹" + n.toLocaleString("en-IN");

export default function Transactions() {
  const { transactions, role, deleteTransaction, editTransaction } = useContext(FinanceContext);
  const [search, setSearch]       = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCat, setFilterCat]   = useState("all");
  const [sortField, setSortField]   = useState("date");
  const [sortDir, setSortDir]       = useState("desc");
  const [editingId, setEditingId]   = useState(null);
  const [editForm, setEditForm]     = useState({});
  const [page, setPage]             = useState(1);
  const PAGE_SIZE = 8;

  const categories = [...new Set(transactions.map(t => t.category))].sort();

  const filtered = transactions
    .filter(t => {
      const s = search.toLowerCase();
      if (s && !t.category.toLowerCase().includes(s) && !t.description?.toLowerCase().includes(s)) return false;
      if (filterType !== "all" && t.type !== filterType) return false;
      if (filterCat !== "all" && t.category !== filterCat) return false;
      return true;
    })
    .sort((a, b) => {
      let v;
      if (sortField === "date")     v = new Date(a.date) - new Date(b.date);
      else if (sortField === "amount") v = a.amount - b.amount;
      else                             v = a.category.localeCompare(b.category);
      return sortDir === "asc" ? v : -v;
    });

  const total = filtered.length;
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.ceil(total / PAGE_SIZE);

  const toggleSort = (field) => {
    if (sortField === field) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDir("desc"); }
  };

  const startEdit = (t) => { setEditingId(t.id); setEditForm({ ...t }); };
  const saveEdit  = () => { editTransaction(editingId, editForm); setEditingId(null); };

  const SortIcon = ({ field }) => (
    <span style={{ marginLeft: 4, opacity: sortField === field ? 1 : 0.3, fontSize: 10 }}>
      {sortField === field && sortDir === "asc" ? "▲" : "▼"}
    </span>
  );

  const inputStyle = {
    width: "100%", background: "var(--bg3)", border: "1px solid var(--border2)",
    borderRadius: 6, padding: "4px 8px", color: "var(--text-h)", fontSize: 12, fontFamily: "var(--font)"
  };

  return (
    <div className="card" style={{ padding: 0, overflow: "hidden" }}>
      {/* Header + filters */}
      <div className="txn-header">
        <div>
          <div className="card-title">Transactions</div>
          <div className="card-sub">{total} records</div>
        </div>
        <div className="txn-filters">
          <div style={{ position: "relative" }}>
            <svg style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--text-dim)", pointerEvents: "none" }}
              width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search..."
              className="filter-input" style={{ paddingLeft: 30 }}
            />
          </div>
          <select value={filterType} onChange={e => { setFilterType(e.target.value); setPage(1); }} className="filter-select">
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select value={filterCat} onChange={e => { setFilterCat(e.target.value); setPage(1); }} className="filter-select">
            <option value="all">All Categories</option>
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Table — desktop */}
      <div className="txn-table-wrap">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              {[["date","Date"],["category","Category"],["","Description"],["","Type"],["amount","Amount"]].map(([field, label]) => (
                <th key={label}
                  onClick={() => field && toggleSort(field)}
                  style={{
                    padding: "10px 14px", textAlign: label === "Amount" ? "right" : "left",
                    fontSize: 11, fontWeight: 600, color: "var(--text-dim)",
                    letterSpacing: "0.5px", textTransform: "uppercase",
                    cursor: field ? "pointer" : "default", userSelect: "none", whiteSpace: "nowrap"
                  }}>
                  {label}{field && <SortIcon field={field}/>}
                </th>
              ))}
              {role === "admin" && <th style={{ padding: "10px 14px", fontSize: 11, fontWeight: 600, color: "var(--text-dim)", letterSpacing: "0.5px", textTransform: "uppercase", textAlign: "center" }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {paged.length === 0 ? (
              <tr><td colSpan={role === "admin" ? 6 : 5} style={{ padding: 40, textAlign: "center", color: "var(--text-dim)", fontSize: 13 }}>
                No transactions found
              </td></tr>
            ) : paged.map(t => (
              <tr key={t.id}
                style={{ borderBottom: "1px solid var(--border)", transition: "background 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.background = "var(--bg3)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                {editingId === t.id ? (
                  <>
                    <td style={{ padding: "8px 14px" }}><input type="date" value={editForm.date} onChange={e => setEditForm(f => ({...f, date: e.target.value}))} style={inputStyle}/></td>
                    <td style={{ padding: "8px 14px" }}><input value={editForm.category} onChange={e => setEditForm(f => ({...f, category: e.target.value}))} style={inputStyle}/></td>
                    <td style={{ padding: "8px 14px" }}><input value={editForm.description || ""} onChange={e => setEditForm(f => ({...f, description: e.target.value}))} style={inputStyle}/></td>
                    <td style={{ padding: "8px 14px" }}>
                      <select value={editForm.type} onChange={e => setEditForm(f => ({...f, type: e.target.value}))} style={{ ...inputStyle, width: "auto" }}>
                        <option value="income">income</option><option value="expense">expense</option>
                      </select>
                    </td>
                    <td style={{ padding: "8px 14px" }}><input type="number" value={editForm.amount} onChange={e => setEditForm(f => ({...f, amount: e.target.value}))} style={{ ...inputStyle, textAlign: "right" }}/></td>
                    <td style={{ padding: "8px 14px", textAlign: "center" }}>
                      <div style={{ display: "flex", gap: 6, justifyContent: "center" }}>
                        <button onClick={saveEdit} style={{ background: "var(--green-bg)", border: "1px solid var(--green)", color: "var(--green)", borderRadius: 6, padding: "4px 10px", fontSize: 11, cursor: "pointer", fontFamily: "var(--font)" }}>Save</button>
                        <button onClick={() => setEditingId(null)} style={{ background: "var(--bg3)", border: "1px solid var(--border2)", color: "var(--text)", borderRadius: 6, padding: "4px 10px", fontSize: 11, cursor: "pointer", fontFamily: "var(--font)" }}>Cancel</button>
                      </div>
                    </td>
                  </>
                ) : (
                  <>
                    <td style={{ padding: "12px 14px", fontSize: 12, color: "var(--text-dim)", fontFamily: "var(--mono)", whiteSpace: "nowrap" }}>
                      {new Date(t.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                    </td>
                    <td style={{ padding: "12px 14px" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                        <span style={{ width: 8, height: 8, borderRadius: "50%", background: categoryColors[t.category] || "var(--accent)", flexShrink: 0 }}/>
                        <span style={{ fontSize: 13, color: "var(--text-h)", fontWeight: 500 }}>{t.category}</span>
                      </span>
                    </td>
                    <td style={{ padding: "12px 14px", fontSize: 12, color: "var(--text)", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {t.description || "—"}
                    </td>
                    <td style={{ padding: "12px 14px" }}>
                      <span className={`badge badge-${t.type}`}>{t.type}</span>
                    </td>
                    <td style={{ padding: "12px 14px", textAlign: "right", fontFamily: "var(--mono)", fontSize: 13, fontWeight: 500, color: t.type === "income" ? "var(--green)" : "var(--red)" }}>
                      {t.type === "income" ? "+" : "-"}{fmt(t.amount)}
                    </td>
                    {role === "admin" && (
                      <td style={{ padding: "12px 14px", textAlign: "center" }}>
                        <div style={{ display: "flex", gap: 6, justifyContent: "center" }}>
                          <button onClick={() => startEdit(t)} className="action-btn action-btn-edit" title="Edit">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                          </button>
                          <button onClick={() => deleteTransaction(t.id)} className="action-btn action-btn-delete" title="Delete">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
                          </button>
                        </div>
                      </td>
                    )}
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards view */}
      <div className="txn-mobile-list">
        {paged.length === 0 ? (
          <div style={{ padding: 32, textAlign: "center", color: "var(--text-dim)", fontSize: 13 }}>No transactions found</div>
        ) : paged.map(t => (
          <div key={t.id} style={{
            padding: "14px 16px", borderBottom: "1px solid var(--border)",
            display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: `${categoryColors[t.category] || "var(--accent)"}18`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16
              }}>
                {t.category === "Salary" ? "💼" : t.category === "Food" ? "🍜" : t.category === "Shopping" ? "🛍️" : t.category === "Transport" ? "🚗" : t.category === "Freelance" ? "💻" : t.category === "Utilities" ? "💡" : t.category === "Healthcare" ? "🏥" : t.category === "Subscriptions" ? "📱" : t.category === "Investment" ? "📈" : "💰"}
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-h)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t.category}</div>
                <div style={{ fontSize: 11, color: "var(--text-dim)", marginTop: 2 }}>
                  {new Date(t.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}
                </div>
              </div>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 600, fontFamily: "var(--mono)", color: t.type === "income" ? "var(--green)" : "var(--red)" }}>
                {t.type === "income" ? "+" : "-"}{fmt(t.amount)}
              </div>
              <span className={`badge badge-${t.type}`} style={{ marginTop: 3, display: "inline-flex" }}>{t.type}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ padding: "14px 16px", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
          <span style={{ fontSize: 12, color: "var(--text-dim)" }}>
            {(page-1)*PAGE_SIZE+1}–{Math.min(page*PAGE_SIZE, total)} of {total}
          </span>
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)} style={{
                width: 30, height: 30, borderRadius: 6,
                border: `1px solid ${p === page ? "var(--accent)" : "var(--border2)"}`,
                background: p === page ? "var(--accent-bg)" : "transparent",
                color: p === page ? "var(--accent)" : "var(--text-dim)",
                cursor: "pointer", fontSize: 12, fontFamily: "var(--font)"
              }}>{p}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
