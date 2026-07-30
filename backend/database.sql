-- Execute este script no MySQL Workbench, DBeaver ou terminal do MySQL
-- antes de rodar o backend pela primeira vez.

CREATE DATABASE IF NOT EXISTS sistema_estoque;
USE sistema_estoque;

CREATE TABLE IF NOT EXISTS produtos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  categoria VARCHAR(100),
  quantidade INT NOT NULL DEFAULT 0,
  preco DECIMAL(10,2) NOT NULL DEFAULT 0,
  fornecedor VARCHAR(150),
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Alguns produtos de exemplo (opcional)
INSERT INTO produtos (nome, categoria, quantidade, preco, fornecedor) VALUES
('Notebook Dell Inspiron', 'Eletrônicos', 15, 3200.00, 'Dell Brasil'),
('Mouse sem fio Logitech', 'Periféricos', 50, 89.90, 'Logitech'),
('Teclado Mecânico', 'Periféricos', 8, 250.00, 'Redragon');
