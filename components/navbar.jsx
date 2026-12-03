
function Navbar({ quantidadeCarrinho, onAbrirCarrinho, totalLivros }) {
    return (
        <header style={{ borderBottom: '2px solid #ddd', paddingBottom: '12px', marginBottom: '16px' }}>
            <h1>Livraria XYZ</h1>
            <p>
                Carrinho: <strong>{quantidadeCarrinho} itens</strong>
                <button
                    onClick={onAbrirCarrinho}
                    style={{ marginLeft: '12px', padding: '6px 12px', cursor: 'pointer' }}
                    >
                    Ver Carrinho
                </button>
            </p>
            <p> Total de livros no catálogo: {totalLivros}</p>
        </header>
    );
}

export default Navbar;
