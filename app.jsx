import CardLivro from './components/CardLivro';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import BarraBusca from './components/BarraBusca';
import CardLivro from './components/CardLivro';
import Carrinho from './components/Carrinho';

{/* copiar */ } 

function app() {
    return (
        <div>
            <h1>Livraria XYZ</h1>
            {/* espaço */}
            <p> {QtdCarrinho} itens </p>
            {/* espaço */}
            
            <div style={{ margin: "16px 0" }}>
                <input
                    type="text"
                    placeholder="Buscar por autor..."
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                    style={{ padding: "8px", width: "240px", marginRight: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                />
                <button onClick={buscarLivros} style={{ padding: "8px 16px" }}>
                    Buscar
                </button>
            </div>

            {livros.map((livro) => (
                <CardLivro
                    key={livro.id}
                    id={livro.id}
                    titulo={livro.titulo}
                    autor={livro.autor}
                    preco={livro.preco}
                    onComprar={adicionarAoCarrinho}
                    carregando={carregando}
                />
            ))}

            <p>
                Carrinho: {QtdCarrinho} itens
                <button onClick={carregarCarrinho} style={{ marginLeft: "12px", padding: "4px 8px" }}>
                    Ver Carrinho
                </button>
            </p>

            {/* <CardLivro titulo="As Aventuras de Sally" autor="Antedeguemon" preco={400.00} /> 
            <CardLivro titulo="A Cozinha do Dave" autor="Deivão" preco={3000.00} /> */}
            
            {/* espaço */}
            <button onClick={adicionarItem} style={{ marginBottom: "16px" }}>
            Simular Adição de Livro (+1)

            <p>📚 Total de livros no catálogo: {livros.length}</p>
            </button>
        </div>
    );
}

const [QtdCarrinho, setQtdCarrinho] = useState(0);

function adicionarItem() {
    setQtdCarrinho(QtdCarrinho + 1);
}

{/* espaço */ } 
const [livros, setLivros] = useState([]);

useEffect(() => {
    fetch('http://localhost:3000/livros')
        .then((res) => res.json())
        .then((dados) => {
            console.log('Livros recebidos da API:', dados);
            setLivros(dados);
        })
        .catch((erro) => console.error('Erro ao conectar na API:', erro));
}, []);

const [busca, setBusca] = useState("");

function buscarLivros() {
    const url = busca.trim()
        ? `http://localhost:3000/livros?autor=${encodeURIComponent(busca.trim())}`
        : 'http://localhost:3000/livros';

fetch(url)
    .then((res) => res.json())
    .then((dados) => setLivros(dados))
    .catch((erro) => console.error("Erro na busca: ", erro));
}

function adicionarAoCarrinho(livroId) {
    fetch('http://localhost:3000/carrinho', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ livroId, quantidade: 1 })
    })
        .then((res) => res.json())
        .then((dados) => {
            console.log('Item adicionado:', dados);
            // Soma a quantidade total de itens no carrinho
            const totalItens = dados.carrinho.reduce((acc, item) => acc + item.quantidade, 0);
            setQuantidadeCarrinho(totalItens);
        })
        .catch((erro) => console.error('Erro ao adicionar ao carrinho:', erro));
}

const [mostrarCarrinho, setMostrarCarrinho] = useState(false);
const [dadosCarrinho, setDadosCarrinho] = useState({ itens: [], totalGeral: 0 });

function carregarCarrinho() {
    fetch('http://localhost:3000/carrinho')
        .then((res) => res.json())
        .then((dados) => {
            setDadosCarrinho(dados);
            setMostrarCarrinho(true);
        })
        .catch((erro) => console.error("Erro ao carregar carrinho:", erro));
}

{
    mostrarCarrinho && (
        <div style={{ marginTop: "32px", padding: "16px", border: "2px solid #333", borderRadius: "8px", maxWidth: "600px" }}>
            <h2> Itens no Carrinho</h2>
            {dadosCarrinho.itens.length === 0 ? (
                <p>Seu carrinho está vazio.</p>
            ) : (
                <>
                    <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                        <thead>
                            <tr style={{ borderBottom: "2px solid #ddd" }}>
                                <th style={{ padding: "8px" }}>Título</th>
                                <th style={{ padding: "8px" }}>Qtd</th>
                                <th style={{ padding: "8px" }}>Preço</th>
                                <th style={{ padding: "8px" }}>Subtotal</th>
                            </tr>
                        </thead>
                        <tbody>
                            {dadosCarrinho.itens.map((item) => (
                                <tr key={item.livroId} style={{ borderBottom: "1px solid #eee" }}>
                                    <td style={{ padding: "8px" }}>{item.titulo}</td>
                                    <td style={{ padding: "8px" }}>{item.quantidade}</td>
                                    <td style={{ padding: "8px" }}>R$ {item.preco.toFixed(2)}</td>
                                    <td style={{ padding: "8px" }}>R$ {item.subtotal.toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <h3 style={{ marginTop: "16px", textAlign: "right" }}>
                        Total Geral: R$ {dadosCarrinho.totalGeral.toFixed(2)}
                    </h3>
                        <button
                            onClick={finalizarCheckout}
                            actived={dadosCarrinho.itens.length === 0}
                            style={{
                                marginTop: '12px',
                                padding: '10px 20px',
                                backgroundColor: dadosCarrinho.itens.length === 0 ? '#ccc' : '#27ae60',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: dadosCarrinho.itens.length === 0 ? 'not-allowed' : 'pointer',
                                fontWeight: 'bold',
                                fontSize: '1rem'
                            }}
                        >

                            <button
                                onClick={finalizarCheckout}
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
                            </button>
                        </button>
                </>
            )}
        </div>
        
    )

    {
        pedidoFinalizado && (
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
        )
    }
}


function removerDoCarrinho(livroId) {
    fetch(`http://localhost:3000/carrinho/${livroId}`, {
        method: 'DELETE'
    })
    .then((res) => res.json())
    .then((dados) => {
        const totalItens = dados.carrinho
            ? dados.carrinho.reduce((acc, item) => + item.quantidade, 0)
            : 0;
        setQtdCarrinho(totalItens);
        carregarCarrinho();
    })
    .catch((err) => console.error('Erro ao remover do carrinho:', err));
}

return (
    <table>
        <thead>
            <tr>
                <th>Ações</th>
            </tr>
        </thead>
        <tbody>
            {carrinho.itens.map((item) => (
                <tr key={item.livroId}>
                    <td>
                        <button
                            onClick={() => removerDoCarrinho(item.livroId)}
                            style={{ backgroundColor: '#e74c3c', color: 'white', border: 'none', padding: '4px 8px', cursor: 'pointer', borderRadius: '4px' }}
                        >
                            Remover
                        </button>
                    </td>
                </tr>
            ))}
        </tbody>
    </table>
);

const [pedidoFinalizado, setPedidoFinalizado] = useState(null);

function finalizarCheckout() {
    {
        alert('Seu carrinho está vazio!');
        return;
    }

    fetch('http://localhost:3000/checkout', {
        method: 'POST'
    })
    .then((res) => {
        if (!res.ok) throw new Error('Falha ao processar checkout');
        return res.json();
    })
    .then((dados) => {
        setPedidoFinalizado(dados.pedido);
        setDadosCarrinho({ itens: [], totalGeral: 0 });
        setQtdCarrinho(0);
    })
    .catch((err) => console.error('Erro ao finalizar compra:', err));
}

const [mensagemErro, setMensagemErro] = useState ("");

function finalizarCheckout() {
    setMensagemErro("");

    fetch('http://localhost:3000/checkout', {
        method: 'POST'
    })
        .then(async (res) => {
            const dados = await res.json();
            if (!res.ok) {
                throw new Error(dados.erro || 'Falha ao processar pedido');
            }
            return dados;
        })
        .then((dados) => {
            setPedidoFinalizado(dados.pedido);
            setDadosCarrinho({ itens: [], totalGeral: 0 });
            setQuantidadeCarrinho(0);
        })
        .catch((err) => {
            setMensagemErro(err.message);
            console.error('Erro ao finalizar compra:', err);
        });
}

const [carregando, setCarregando] = useState(false);

function adicionarAoCarrinho(livroId) {
    setCarregando(true);

    fetch('http://localhost:3000/carrinho', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ livroId, quantidade: 1 })
    })
        .then((res) => res.json())
        .then((dados) => {
            const totalItens = dados.carrinho.reduce((acc, item) => acc + item.quantidade, 0);
            setQuantidadeCarrinho(totalItens);
        })
        .catch((erro) => console.error('Erro ao adicionar ao carrinho:', erro))
        .finally(() => {
            setCarregando(false);
        });
}

