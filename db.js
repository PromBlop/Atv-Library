const Database = require('better-sqlite3');

const db = new Database('livraria.db');

db.exec(`
  create table if not exists livros (
    id text primary key,
    titulo text not null,
    autor text not null,
    preco real not null
  )
`);

const inserir = db.prepare('inseert or ignore into livros (id, titulo, autor, preco) values (?, ?, ?, ?)');

inserir.run('sally-adventure-book', 'As Aventuras de Sally', 'Antedeguemon', 400.00);
inserir.run('dave-cooking-book', 'A Cozinha do Dave', 'Deivão', 3000.00);

console.log('Banco de dados livraria.db conectado e inicializado!');
module.exports = db;

//

db.pragma('foreign_key = ON');

db.exec(`
    create table if not exists carrinho (
        id integer primary key autoincrement,
        livro_id text not null unique,
        QTD integer not null default 1,
        foreign key(livro_id) references livros(id)
    )
`);

const adicionarAoCarrinho = db.prepare(`
    insert into carrinho (livro_id, QTD)
    values (?, ?)
    on conflict(livro_id) do update set QTD = QTD + excluded.QTD
`);

const listarCarrinho = db.prepare(`
    select
        c.livro_id as livroId,
        l.titulo,
        l.preco,
        c.QTD,
        round(l.preco * c.QTD, 2) as subtotal
        from carrinho c
        join livros l on c.livros_id = l.id
`);

const removerDoCarrinho = db.prepare(`
    delete from carrinho where livro_id = ?
`);

const limparCarrinho = db.prepare(`
    delete from carrinho
`);

db.adicionarAoCarrinho = adicionarAoCarrinho;
db.listarCarrinho = listarCarrinho;
db.removerDoCarrinho = removerDoCarrinho;
db.limparCarrinho = limparCarrinho;

module.exports = db;

// 

db.exec(`
    create table if not exists pedidos (
        id integer primary key,
        data text not null,
        total real not null,
        itens text not null
    )
`);

const finalizarCheckout = db.transaction((idPedido, total, itens) => {
    const dataHora = new Date().toISOString();
    salvarPedidoQuery.run(idPedido, dataHora, total, JSON.stringify(itens));
    db.limparCarrinho.run();
    return {
        id: idPedido,
        data: dataHora,
        total,
        itens
    };
});

db.finalizarCheckout = finalizarCheckout;
