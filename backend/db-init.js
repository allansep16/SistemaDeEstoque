const pool = require('./config/db');

async function initializeDatabase() {
  try {
    console.log('📊 Iniciando setup do banco de dados...');
    const connection = await pool.getConnection();

    await connection.query(`
      CREATE TABLE IF NOT EXISTS produtos (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nome VARCHAR(150) NOT NULL,
        categoria VARCHAR(100),
        quantidade INT NOT NULL DEFAULT 0,
        preco DECIMAL(10,2) NOT NULL DEFAULT 0,
        fornecedor VARCHAR(150),
        criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Tabela "produtos" criada ou já existe');

    const [countResult] = await connection.query('SELECT COUNT(*) as count FROM produtos');
    const rowCount = countResult[0].count;

    if (rowCount === 0) {
      await connection.query(`
        INSERT INTO produtos (nome, categoria, quantidade, preco, fornecedor) VALUES
        ('Notebook Dell Inspiron', 'Eletrônicos', 15, 3200.00, 'Dell Brasil'),
        ('Mouse sem fio Logitech', 'Periféricos', 50, 89.90, 'Logitech'),
        ('Teclado Mecânico', 'Periféricos', 8, 250.00, 'Redragon')
      `);
      console.log('✅ Dados de exemplo inseridos com sucesso (3 produtos)');
    } else {
      console.log(`ℹ️ Tabela "produtos" já contém ${rowCount} registros`);
    }

    connection.release();
    console.log('✅ Setup do banco de dados concluído!\n');
  } catch (error) {
    console.error('❌ Erro durante setup do banco de dados:', error.message);
  }
}

module.exports = { initializeDatabase };
