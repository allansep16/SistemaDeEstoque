const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// GET /api/produtos - lista todos os produtos
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM produtos ORDER BY id DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar produtos', detalhes: error.message });
  }
});

// GET /api/produtos/:id - busca um produto especifico
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM produtos WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ erro: 'Produto não encontrado' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar produto', detalhes: error.message });
  }
});

// POST /api/produtos - cria um novo produto
router.post('/', async (req, res) => {
  const { nome, categoria, quantidade, preco, fornecedor } = req.body;

  if (!nome || quantidade === undefined || preco === undefined) {
    return res.status(400).json({ erro: 'Nome, quantidade e preço são obrigatórios' });
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO produtos (nome, categoria, quantidade, preco, fornecedor) VALUES (?, ?, ?, ?, ?)',
      [nome, categoria || null, quantidade, preco, fornecedor || null]
    );
    const [novoProduto] = await pool.query('SELECT * FROM produtos WHERE id = ?', [result.insertId]);
    res.status(201).json(novoProduto[0]);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao criar produto', detalhes: error.message });
  }
});

// PUT /api/produtos/:id - atualiza um produto existente
router.put('/:id', async (req, res) => {
  const { nome, categoria, quantidade, preco, fornecedor } = req.body;

  try {
    const [existe] = await pool.query('SELECT * FROM produtos WHERE id = ?', [req.params.id]);
    if (existe.length === 0) {
      return res.status(404).json({ erro: 'Produto não encontrado' });
    }

    await pool.query(
      'UPDATE produtos SET nome = ?, categoria = ?, quantidade = ?, preco = ?, fornecedor = ? WHERE id = ?',
      [nome, categoria, quantidade, preco, fornecedor, req.params.id]
    );

    const [atualizado] = await pool.query('SELECT * FROM produtos WHERE id = ?', [req.params.id]);
    res.json(atualizado[0]);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao atualizar produto', detalhes: error.message });
  }
});

// DELETE /api/produtos/:id - remove um produto
router.delete('/:id', async (req, res) => {
  try {
    const [existe] = await pool.query('SELECT * FROM produtos WHERE id = ?', [req.params.id]);
    if (existe.length === 0) {
      return res.status(404).json({ erro: 'Produto não encontrado' });
    }

    await pool.query('DELETE FROM produtos WHERE id = ?', [req.params.id]);
    res.json({ mensagem: 'Produto removido com sucesso' });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao remover produto', detalhes: error.message });
  }
});

module.exports = router;
