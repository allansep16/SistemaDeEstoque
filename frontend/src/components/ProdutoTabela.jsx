function ProdutoTabela({ produtos, onEditar, onExcluir }) {
  if (produtos.length === 0) {
    return <p className="vazio">Nenhum produto cadastrado ainda.</p>;
  }

  return (
    <table className="produto-tabela">
      <thead>
        <tr>
          <th>Nome</th>
          <th>Categoria</th>
          <th>Qtd</th>
          <th>Preço</th>
          <th>Fornecedor</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {produtos.map((produto) => (
          <tr key={produto.id} className={produto.quantidade <= 5 ? 'estoque-baixo' : ''}>
            <td>{produto.nome}</td>
            <td>{produto.categoria || '-'}</td>
            <td>{produto.quantidade}</td>
            <td>R$ {Number(produto.preco).toFixed(2)}</td>
            <td>{produto.fornecedor || '-'}</td>
            <td>
              <button onClick={() => onEditar(produto)}>Editar</button>
              <button className="btn-excluir" onClick={() => onExcluir(produto.id)}>
                Excluir
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ProdutoTabela;
