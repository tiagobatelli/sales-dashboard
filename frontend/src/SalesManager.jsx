import { useEffect, useRef, useState } from "react";
import { getSales, createSale, updateSale, deleteSale } from "./api";

const REGIONS = ["Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"];
const emptyForm = { product: "", region: "Sudeste", amount: "", sale_date: "" };

function formatDate(isoDate) {
  return isoDate.split("-").reverse().join("/");
}

function formatMoney(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export default function SalesManager({ onChange }) {
  const [sales, setSales] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const formRef = useRef(null);

  useEffect(() => {
    getSales()
      .then(setSales)
      .catch(() => setError("Não foi possível carregar as vendas."));
  }, []);

  // Recarrega a tabela e avisa o App para atualizar cards e gráficos
  async function refresh() {
    setSales(await getSales());
    onChange();
  }

  function handleField(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const payload = { ...form, amount: Number(form.amount) };
    try {
      if (editingId) {
        await updateSale(editingId, payload);
      } else {
        await createSale(payload);
      }
      setForm(emptyForm);
      setEditingId(null);
      await refresh();
    } catch {
      setError("Não foi possível salvar a venda.");
    }
  }

  function startEdit(sale) {
    setEditingId(sale.id);
    setForm({
      product: sale.product,
      region: sale.region,
      amount: sale.amount,
      sale_date: sale.sale_date,
    });
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleDelete(id) {
    if (!window.confirm("Tem certeza que deseja deletar esta venda?")) return;
    try {
      await deleteSale(id);
      await refresh();
    } catch {
      setError("Não foi possível deletar a venda.");
    }
  }

  return (
    <div className="chart-card sales-manager">
      <h2>{editingId ? "Editar venda" : "Nova venda"}</h2>

      {error && <p className="error">{error}</p>}

      <form className="sale-form" ref={formRef} onSubmit={handleSubmit}>
        <input
          name="product"
          placeholder="Produto"
          value={form.product}
          onChange={handleField}
          required
        />
        <select name="region" value={form.region} onChange={handleField}>
          {REGIONS.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
        <input
          name="amount"
          type="number"
          step="0.01"
          min="0.01"
          placeholder="Valor (R$)"
          value={form.amount}
          onChange={handleField}
          required
        />
        <input
          name="sale_date"
          type="date"
          value={form.sale_date}
          onChange={handleField}
          required
        />
        <button className="btn-primary" type="submit">
          {editingId ? "Salvar" : "Adicionar"}
        </button>
        {editingId && (
          <button className="btn-secondary" type="button" onClick={cancelEdit}>
            Cancelar
          </button>
        )}
      </form>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Data</th>
              <th>Produto</th>
              <th>Região</th>
              <th>Valor</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale) => (
              <tr key={sale.id} className={sale.id === editingId ? "editing" : ""}>
                <td>{formatDate(sale.sale_date)}</td>
                <td>{sale.product}</td>
                <td>{sale.region}</td>
                <td>{formatMoney(sale.amount)}</td>
                <td className="actions">
                  <button className="btn-secondary" onClick={() => startEdit(sale)}>
                    Editar
                  </button>
                  <button className="btn-delete" onClick={() => handleDelete(sale.id)}>
                    Deletar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}