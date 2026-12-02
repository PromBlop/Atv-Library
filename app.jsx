import CardLivro from './CardLivro';
import { useState, useEffect } from 'react';

{/* copiar */ } 

function app() {
    return (
        <div>
            <h1>Livraria XYZ</h1>
            {/* espaço */}
            <p> {QtdCarrinho} itens </p>
            {/* espaço */}

            <CardLivro titulo="As Aventuras de Sally" autor="Antedeguemon" preco={400.00} />
            <CardLivro titulo="A Cozinha do Dave" autor="Deivão" preco={3000.00} />
            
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
