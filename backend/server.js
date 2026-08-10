const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { initializeDatabase } = require('./db-init');
const produtosRoutes = require('./routes/produtos');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensagem: 'API do Sistema de Estoque rodando com sucesso!' });
});

app.use('/api/produtos', produtosRoutes);

async function startServer() {
  await initializeDatabase();
  app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  });
}

startServer();
