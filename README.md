# 📊 Sales Dashboard

Dashboard de vendas full-stack com dados fictícios: visualização em gráficos e cadastro, edição e exclusão de vendas.

## Funcionalidades

- Cards com receita total, número de vendas e ticket médio
- Gráfico de receita por mês, vendas por região e produtos mais vendidos
- CRUD completo de vendas, com cards e gráficos atualizados na hora

## Tecnologias

| Camada | Ferramentas |
|---|---|
| Frontend | React, Vite, Recharts |
| Backend | Node.js, Express |
| Banco de dados | MySQL |

## Como rodar

### 1. Banco de dados

Execute o script uma única vez (ele cria o banco, a tabela e 15 vendas de exemplo):

```bash
mysql -u root -p -e "source database/schema.sql"
```

### 2. Backend

```bash
cd backend
npm install
```

Copie o arquivo `.env.example` para `.env` e coloque a senha do seu MySQL. Depois:

```bash
node server.js
```

A API sobe em `http://localhost:3001`.

### 3. Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:5173`.

## Endpoints da API

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/sales` | Lista todas as vendas |
| POST | `/api/sales` | Cadastra uma venda |
| PUT | `/api/sales/:id` | Edita uma venda |
| DELETE | `/api/sales/:id` | Remove uma venda |
| GET | `/api/stats/summary` | Totais gerais |
| GET | `/api/stats/by-month` | Receita por mês |
| GET | `/api/stats/by-region` | Receita por região |
| GET | `/api/stats/by-product` | Vendas por produto |

## Estrutura

```
sales-dashboard/
├── backend/     # API Node.js + Express
├── database/    # Script SQL
└── frontend/    # Interface React
```

## Licença

MIT