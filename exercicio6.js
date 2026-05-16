"use strict";
const usuario = {
    id: 1,
    nome: "João",
    email: "joao@email.com",
    status: "ativo",
};
const produto = {
    nome: "Teclado",
    preco: 199.9,
    categoria: "eletronico",
};
function registrarCompra(usuario, produto) {
    console.log(`Usuário ${usuario.nome} comprou ${produto.nome} por R$${produto.preco.toFixed(2)}.`);
}
registrarCompra(usuario, produto);

//aqui é o local aonde ele puxa as informações do usuario e do produto para mostrar a mensagem de compra realizada
