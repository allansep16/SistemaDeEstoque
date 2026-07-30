import { useState, useEffect } from 'react';
import axios from 'axios';
import ProdutoForm from './components/ProdutoForm.jsx';
import ProdutoTabela from './components/ProdutoTabela.jsx';

const API_URL = 'http://localhost:5000/api/produtos';

function App() {
  const [produtos, setProdutos] = useState([]);
  const [produtoEditando, setProdutoEditando] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const carregarProdutos = async () => {
    try {
      setCarregando(true);
      const resposta = await axios.get(API_URL);
      setProdutos(resposta.data);
      setErro(null);
    } catch (err) {
      setErro('Não foi possível conectar ao backend. Verifique se o servidor está rodando em http://localhost:5000');
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    carregarProdutos();
  }, []);

  const handleSalvar = async (produto) => {
    try {
      if (produtoEditando) {
        await axios.put(`${API_URL}/${produtoEditando.id}`, produto);
      } else {
        await axios.post(API_URL, produto);
      }
      setProdutoEditando(null);
      carregarProdutos();
    } catch (err) {
      alert('Erro ao salvar produto: ' + err.message);
    }
  };

  const handleExcluir = async (id) => {
    if (!confirm('Tem certeza que deseja excluir este produto?')) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      carregarProdutos();
    } catch (err) {
      alert('Erro ao excluir produto: ' + err.message);
    }
  };

  const totalItens = produtos.reduce((soma, p) => soma + p.quantidade, 0);
  const valorTotal = produtos.reduce((soma, p) => soma + p.quantidade * Number(p.preco), 0);

  return (
    <div className="container">
      <header>
        <h1>📦 Sistema de Gestão de Estoque</h1>
        <p className="subtitulo">React + Node.js + MySQL</p>
      </header>

      {erro && <div className="alerta-erro">{erro}</div>}

      <div className="resumo">
        <div className="card-resumo">
          <span>Produtos cadastrados</span>
          <strong>{produtos.length}</strong>
        </div>
        <div className="card-resumo">
          <span>Itens em estoque</span>
          <strong>{totalItens}</strong>
        </div>
        <div className="card-resumo">
          <span>Valor total</span>
          <strong>R$ {valorTotal.toFixed(2)}</strong>
        </div>
      </div>

      <div className="conteudo">
        <ProdutoForm
          produtoEditando={produtoEditando}
          onSalvar={handleSalvar}
          onCancelar={() => setProdutoEditando(null)}
        />

        {carregando ? (
          <p>Carregando produtos...</p>
        ) : (
          <ProdutoTabela
            produtos={produtos}
            onEditar={setProdutoEditando}
            onExcluir={handleExcluir}
          />
        )}
      </div>
    </div>
  );
}

export default App;
