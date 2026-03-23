import styles from './components/Carrinho.module.css';


const Carrinho = ({ itens }) => {
  
  const valorTotal = itens.reduce((acumulador, item) => {
    return acumulador + (item.preco * item.quantidade);
  }, 0);

  return (
    <div className={styles.containerCarrinho}>
      <h2>Resumo da Compra</h2>
      
      <div className={styles.listaProdutos}>
        {itens.map((item) => (
          <div key={item.id} className={styles.cardItem}>
            <img src={item.imagem} alt={item.nome} className={styles.fotoProduto} />
            
            <div className={styles.infoProduto}>
              <h3>{item.nome}</h3>
              <p>Qtd: {item.quantidade}</p>
              <p>Unitário: R$ {item.preco.toFixed(2)}</p>
            </div>

            <div className={styles.precoBox}>
              R$ {(item.preco * item.quantidade).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <hr className={styles.linhaDivisoria} />

      <div className={styles.totalBox}>
        <span>Total:</span>
        <span className={styles.valorDestaque}>
          R$ {valorTotal.toFixed(2)}
        </span>
      </div>

      <button className={styles.botaoFinalizar}>
        Finalizar Pedido
      </button>
    </div>
  );
};

export default Carrinho;