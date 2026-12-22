import { useCallback, useEffect, useState } from "react";
import { getSummary, getByMonth, getByRegion, getByProduct } from "./api";
import { RevenueByMonth, SalesByRegion, TopProducts } from "./Charts";
import SalesManager from "./SalesManager";

function formatCurrency(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// O MySQL devolve DECIMAL como texto; os gráficos precisam de números
function toNumbers(rows, ...keys) {
  return rows.map((row) => {
    const copy = { ...row };
    keys.forEach((key) => {
      copy[key] = Number(copy[key]);
    });
    return copy;
  });
}

export default function App() {
  const [summary, setSummary] = useState(null);
  const [byMonth, setByMonth] = useState([]);
  const [byRegion, setByRegion] = useState([]);
  const [byProduct, setByProduct] = useState([]);
  const [error, setError] = useState("");

  const loadData = useCallback(() => {
    return Promise.all([getSummary(), getByMonth(), getByRegion(), getByProduct()])
      .then(([s, m, r, p]) => {
        setSummary(s);
        setByMonth(toNumbers(m, "revenue"));
        setByRegion(toNumbers(r, "revenue"));
        setByProduct(toNumbers(p, "quantity", "revenue"));
        setError("");
      })
      .catch(() =>
        setError("Não foi possível carregar os dados. O backend está rodando?")
      );
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <div className="container">
      <h1>Sales Dashboard</h1>

      {error && <p className="error">{error}</p>}

      {summary && (
        <div className="cards">
          <div className="stat-card">
            <span className="stat-label">Receita total</span>
            <span className="stat-value">
              {formatCurrency(summary.total_revenue)}
            </span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Vendas totais</span>
            <span className="stat-value">{summary.total_sales}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Ticket médio</span>
            <span className="stat-value">
              {formatCurrency(summary.average_ticket)}
            </span>
          </div>
        </div>
      )}

      {summary && (
        <div className="charts-grid">
          <RevenueByMonth data={byMonth} />
          <SalesByRegion data={byRegion} />
          <TopProducts data={byProduct} />
        </div>
      )}

      <SalesManager onChange={loadData} />
    </div>
  );
}