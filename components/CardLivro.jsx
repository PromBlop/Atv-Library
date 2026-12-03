function CardLivro({ titulo, autor, preco }) {
    return (
        <div style={{ border: "1px solid #ddd", padding: "16px", margin: "12px 0", borderRadius: "8px", maxWidth: "400px" }}>
            <h3> {titulo} </h3>
            <p> autor: <strong> {autor} </strong></p>
            <p>Preço: R$ {preco.toFixed(2)}</p>
            <button>Comprar</button>
        </div>
    );
}

function CardLivro({ id, titulo, preco, onComprar }) {
    <button onClick={() => onComprar(id)}>Adicionar ao Carrinho</button>
}

{
    livros.map((livro) => (
        <CardLivro
            key={livro.id}
            id={livro.id}
            titulo={livro.titulo}
            autor={livro.autor}
            preco={livro.preco}
            onComprar={adicionarAoCarrinho}
        />
    ))
}

function CardLivro ({ id, titulo, autor, preco, onComprar, carregando }) {
    <button
        onClick={() => onComprar(id)}
        disabled={carregando}
        style={{
            marginTop: '8px',
            padding: '8px 16px',
            backgroundColor: carregando ? '#95a5a6' : '#27ae60',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: carregando ? 'not-allowed' : 'pointer',
            fontWeight: 'bold'
        }}
    >
        {carregando ? 'Adicionando...' : 'Comprar'}
    </button> 
}
