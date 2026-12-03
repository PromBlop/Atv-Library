function Carrinho({
    mostrarCarrinho,
    dadosCarrinho,
    onRemover,
    onCheckout,
    mensagemErro,
    pedidoFinalizado
}) {
    if (!mostrarCarrinho) return null;

    return (
        <div style={{
            marginTop: '32px',
            padding: '16px',
            border: '2px solid #333',
            borderRadius: '8px',
            maxWidth: '650px'
        }}>
            <h2>🛒 Itens no Carrinho</h2>

            {dadosCarrinho.itens.length === 0 ? (
                <p>Seu carrinho está vazio.</p>
            ) : (
                <>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid #ddd' }}>
                                <th style={{ padding: '8px' }}>Título</th>
                                <th style={{ padding: '8px' }}>Qtd</th>
                                <th style={{ padding: '8px' }}>Preço</th>
                                <th style={{ padding: '8px' }}>Subtotal</th>
                                <th style={{ padding: '8px' }}>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {dadosCarrinho.itens.map((item) => (
                                <tr key={item.livroId} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '8px' }}>{item.titulo}</td>
                                    <td style={{ padding: '8px' }}>{item.quantidade}</td>
                                    <td style={{ padding: '8px' }}>R$ {item.preco.toFixed(2)}</td>
                                    <td style={{ padding: '8px' }}>R$ {item.subtotal.toFixed(2)}</td>
                                    <td style={{ padding: '8px' }}>
                                        <button
                                            onClick={() => onRemover(item.livroId)}
                                            style={{
                                                backgroundColor: '#e74c3c',
                                                color: 'white',
                                                border: 'none',
                                                padding: '4px 8px',
                                                cursor: 'pointer',
                                                borderRadius: '4px'
                                            }}
                                        >
                                            Remover
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <h3 style={{ marginTop: '16px', textAlign: 'right' }}>
                        Total Geral: R$ {dadosCarrinho.totalGeral.toFixed(2)}
                    </h3>
                </>
            )}

            <button
                onClick={onCheckout}
                style={{
                    marginTop: '12px',
                    padding: '10px 20px',
                    backgroundColor: '#27ae60',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '1rem'
                }}
            >
                Finalizar Compra
            </button>

            {mensagemErro && (
                <div style={{
                    marginTop: '12px',
                    padding: '10px 14px',
                    backgroundColor: '#fde8e8',
                    border: '1px solid #e74c3c',
                    borderRadius: '6px',
                    color: '#c0392b',
                    fontWeight: 'bold'
                }}>
                    ⚠️ {mensagemErro}
                </div>
            )}

            {pedidoFinalizado && (
                <div style={{
                    marginTop: '20px',
                    padding: '16px',
                    backgroundColor: '#e8f8f5',
                    border: '2px solid #2ecc71',
                    borderRadius: '8px'
                }}>
                    <h3 style={{ color: '#27ae60', margin: '0 0 10px 0' }}>🎉 Compra Realizada com Sucesso!</h3>
                    <p style={{ margin: '4px 0' }}>Número do Pedido: <strong>{pedidoFinalizado.id}</strong></p>
                    <p style={{ margin: '4px 0' }}>Data: <strong>{new Date(pedidoFinalizado.data).toLocaleString('pt-BR')}</strong></p>
                    <p style={{ margin: '4px 0', fontSize: '1.1rem' }}>
                        Total Pago: <strong>R$ {pedidoFinalizado.total.toFixed(2)}</strong>
                    </p>
                </div>
            )}
        </div>
    );
}

export default Carrinho;
