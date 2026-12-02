console.log("Requisição recebida em: " + requestAnimationFrame.url);

servidor.listen(3000, () => {
    console.log("Servidor da livraria XYZ rodando em http://localhost:3000");
});

const livros = [
    { id: "sally-adventure-book", titulo: "As Aventuras de Sally", autor: "Antedeguemon", preço: 400.00 },
    { id: "dave-cooking-book", titulo: "A Cozinha do Dave", autor: "Deivão", preço: 3000.00 }
];


const [caminho, query] = req.url.split("?");
const params = new URLSearchParams(query || "");

const autor = params.get("autor");
const resultado = autor
    ? livros.filter((l) => l.autor.toLowerCase().includes(autor.toLowerCase()))
    : livros;
corpo = JSON.stringify(resultado);

const carrinho = [];
const pedidos = []; 

const http = require("node:http");

const servidor = http.createServer((req, res) => {
    let status = 200;
    let resposta = "";
    let corpoBruto = "";

    if (caminho === "/") {
        resposta = "Bem-vindo á API da livraria XYZ!";

        //(req.url === "/livros") <-- se caso der alguma coisa, coloque abaixo 
    } else if (JSON.stringify(livros)) { 
        resposta = "Catálogo de livros (em construção)"
        status = 200;
    } else if (JSON.stringify(carrinho)) {
        resposta = "Carrinho de compras (vazio)"
        status = 200;
        req.on("data", chunk => { corpoBruto += chunk; })
        carrinho.push(item);
        id: Date.now()
        pedidos.push();
        carrinho.length = 0;
    } else {
        resposta = JSON.stringify({ erro: "Rota não encontrada" })
        status = 404;
    };

    res.writeHead(status, { "content-type": "text/plain; charset=utf-8" }, { mensagem: "Item adicionado", carrinho });
    res.end(resposta);
    return;
});

//server abaixo, caso der erro crie outro arquivo com o mesmo nome na pasta da "livraria-API"

const express = require('express');
const cors = require('cors');
const db = require('./db');
const app = express();

// aqui abaixo, é encima do app.listen
app.use((req, res) => {
    res.status(404).json({ erro: 'Rota não encontrada' });
});

app.use(cors());

app.use(express.json());

app.get('/livros', (req, res) => {
    const livros = db.prepare('select * from livros').all();
    res.json(livros);
});

app.get('/carrinho', (req, res) => {
    const itens = db.listenCarrinho.all();
    const totalGeral = itens.reduce((acc, item) => acc + item.subtotal, 0);
    res.json({
        itens,
        totalGeral: Math.round(totalGeral * 100) / 100
    });
});

app.post('/carrinho', (req, res) => {
    const { livroId, quantidade } = req.body;

    if (!livroId || !quantidade || quantidade <= 0) {
        return res.status(400).json({ erro: 'livroId e quantidade válida (> 0) são obrigatórios' });
    }

    const livroExiste = db.prepare('SELECT id FROM livros WHERE id = ?').get(livroId);
    if (!livroExiste) {
        return res.status(400).json({ erro: 'Livro não encontrado no catálogo' });
    }

    db.adicionarAoCarrinho.run(livroId, Number(quantidade));
    const itensAtualizados = db.listarCarrinho.all();
    res.status(201).json({
        mensagem: 'Item adicionado ao carrinho com sucesso!',
        carrinho: itensAtualizados
    });
});

app.delete('/carrinho/:id', (req, res) => {
    const info = db.removerDoCarrinho.run(req.params.id);

    if (info.changes === 0) {
        return res.status(404).json({ erro: 'Item não encontrado no carrinho' });
    }

    const carrinhoAtualizado = db.listarCarrinho.all();
    res.json({
        mensagem: 'Item removido do carrinho com sucesso!',
        carrinho: carrinhoAtualizado
    });
});

app.post('/checkout', (req, res) => {
    const itens = db.listarCarrinho.all();
    if (itens.length === 0) {
        return res.status(400).json({ erro: 'O carrinho está vazio' });
    }

    const total = itens.reduce((acc, item) => acc + item.subtotal, 0);
    const idPedido = 'ped-' + Date.now();
    const pedido = db.finalizarCheckout(idPedido, Math.round(total * 100) / 100, itens);

    res.status(200).json({
        mensagem: 'Pedido finalizado com sucesso!',
        pedido
    });
});

if (req.query.autor) {
    const autorBuscado = `%${req.query.autor.toLowerCase()}%`;
    const filtrados = db.prepare('select * from livros where lower(autor) like ?').all(autorBuscado);
    return res.json(filtrados);

    // aqui abaixo, outra coisa

    return res.status(404).json({ erro: 'Livro não encontrado'});
    res.json(livros)

    // caso não existir, apenas coloque "db.prepare('SELECT * FROM livros').all()"
};

console.log('API da livraria XYZ rodando em http://localhost:3000');
servidor.listen(3000);
