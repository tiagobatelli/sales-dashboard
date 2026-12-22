const API_URL = "http://localhost:3001/api";

async function request(path, options) {
  const res = await fetch(`${API_URL}${path}`, options);
  if (!res.ok) throw new Error("Erro na requisição");
  return res.json();
}

// Vendas (CRUD)
export const getSales = () => request("/sales");

export const createSale = (sale) =>
  request("/sales", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(sale),
  });

export const updateSale = (id, sale) =>
  request(`/sales/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(sale),
  });

export const deleteSale = (id) => request(`/sales/${id}`, { method: "DELETE" });

// Estatísticas
export const getSummary = () => request("/stats/summary");
export const getByMonth = () => request("/stats/by-month");
export const getByRegion = () => request("/stats/by-region");
export const getByProduct = () => request("/stats/by-product");