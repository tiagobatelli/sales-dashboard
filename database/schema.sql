CREATE DATABASE IF NOT EXISTS sales_dashboard;
USE sales_dashboard;

CREATE TABLE IF NOT EXISTS sales (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product VARCHAR(100) NOT NULL,
  region VARCHAR(50) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  sale_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO sales (product, region, amount, sale_date) VALUES
('Notebook', 'Sudeste', 2500.00, '2026-01-15'),
('Mouse', 'Sul', 150.00, '2026-01-20'),
('Teclado', 'Nordeste', 200.00, '2026-02-05'),
('Monitor', 'Sudeste', 1200.00, '2026-02-10'),
('Notebook', 'Centro-Oeste', 2800.00, '2026-02-18'),
('Headset', 'Norte', 350.00, '2026-03-02'),
('Mouse', 'Sudeste', 150.00, '2026-03-15'),
('Monitor', 'Sul', 1100.00, '2026-03-20'),
('Teclado', 'Nordeste', 180.00, '2026-04-01'),
('Notebook', 'Sudeste', 3000.00, '2026-04-12'),
('Headset', 'Sul', 320.00, '2026-04-25'),
('Mouse', 'Norte', 140.00, '2026-05-03'),
('Monitor', 'Centro-Oeste', 1300.00, '2026-05-18'),
('Notebook', 'Nordeste', 2700.00, '2026-05-22'),
('Teclado', 'Sudeste', 220.00, '2026-06-07');