import { useState, useEffect } from 'react';

const vazio = { nome: '', categoria: '', quantidade: '', preco: '', fornecedor: '' };

function ProdutoForm({ produtoEditando, onSalvar, onCancelar }) {
  const [form, setForm] = useState(vazio);

  useEffect(() => {
    if (produtoEditando) {
      setForm(produtoEditando);
    } else {
      setForm(vazio);
    }
  }, [produtoEditando]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nome || form.quantidade === '' || form.preco === '') {
      alert('Preencha nome, quantidade e preço.');
      return;
    }
    onSalvar({
      ...form,
      quantidade: Number(form.quantidade),
      preco: Number(form.preco)
    });
    setForm(vazio);
  };

  return (
    <form className="produto-form" onSubmit={handleSubmit}>
      <h2>{produtoEditando ? 'Editar produto' : 'Novo produto'}</h2>

      <input
        name="nome"
        placeholder="Nome do produto"
        value={form.nome}
        onChange={handleChange}
      />
      <input
        name="categoria"
        placeholder="Categoria"
        value={form.categoria || ''}
        onChange={handleChange}
      />
      <input
        name="quantidade"
        type="number"
        placeholder="Quantidade"
        value={form.quantidade}
        onChange={handleChange}
      />
      <input
        name="preco"
        type="number"
        step="0.01"
        placeholder="Preço (R$)"
        value={form.preco}
        onChange={handleChange}
      />
      <input
        name="fornecedor"
        placeholder="Fornecedor"
        value={form.fornecedor || ''}
        onChange={handleChange}
      />

      <div className="form-botoes">
        <button type="submit">{produtoEditando ? 'Salvar alterações' : 'Adicionar produto'}</button>
        {produtoEditando && (
          <button type="button" className="btn-cancelar" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default ProdutoForm;
