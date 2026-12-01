console.log("Requisição recebida em: " + requestAnimationFrame.url);

servidor.listen(3000, () => {
    console.log("Servidor da livraria XYZ rodando em http://localhost:3000");
});

const http = require("node:http");

const servidor = http.createServer((req, res) => {
    let status = 200;
    let resposta = "";

    if (req.url === "/") {
        resposta = "Bem-vindo á API da livraria XYZ!";

    } else if (req.url === "/livros") {
        resposta = "Catálogo de livros (em construção)"
        status = 200;
    } else if (req.url === "/carrinho") {
        resposta = "Carrinho de compras (vazio)"
        status = 200;
    } else {
        resposta = "Endereço não encontrado"
        status = 404;
    };

    res.writeHead(status, { "content-type": "text/plain; charset=utf-8" });
    res.end(resposta);
});

servidor.listen(3000);
