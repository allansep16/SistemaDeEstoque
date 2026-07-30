const express = require('express');
const cors = require('cors');
require('dotenv').config();

const produtosRoutes = require('./routes/produtos');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Rota de teste - use para confirmar que o backend está rodando
app.get('/', (req, res) => {
  res.json({ mensagem: 'API do Sistema de Estoque rodando com sucesso!' });
});

app.use('/api/produtos', produtosRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
