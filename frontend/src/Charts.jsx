import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = ["#7c6af7", "#4caf50", "#ff9800", "#29b6f6", "#ef5350"];

function money(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

const tooltipStyle = {
  contentStyle: {
    background: "#1a1a1a",
    border: "1px solid #2a2a2a",
    borderRadius: 8,
  },
};

export function RevenueByMonth({ data }) {
  return (
    <div className="chart-card chart-wide">
      <h2>Receita por mês</h2>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data}>
          <CartesianGrid stroke="#2a2a2a" />
          <XAxis dataKey="region" stroke="#888" interval={0} angle={-20} textAnchor="end" height={60} tick={{ fontSize: 12 }} />
          <YAxis stroke="#888" />
          <Tooltip {...tooltipStyle} formatter={(v) => money(v)} />
          <Line
            type="monotone"
            dataKey="revenue"
            name="Receita"
            stroke="#7c6af7"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SalesByRegion({ data }) {
  return (
    <div className="chart-card">
      <h2>Vendas por região</h2>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <CartesianGrid stroke="#2a2a2a" />
          <XAxis dataKey="region" stroke="#888" />
          <YAxis stroke="#888" />
          <Tooltip {...tooltipStyle} formatter={(v) => money(v)} />
          <Bar dataKey="revenue" name="Receita" fill="#4caf50" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function TopProducts({ data }) {
  return (
    <div className="chart-card">
      <h2>Produtos mais vendidos</h2>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie data={data} dataKey="quantity" nameKey="product" outerRadius={90}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip {...tooltipStyle} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}