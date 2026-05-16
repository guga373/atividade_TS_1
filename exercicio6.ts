
type Usuario = {
  id: number;
  nome: string;
  email: string;
  status: "ativo" | "inativo";
};

type Produto = {
  nome: string;
  preco: number;
  categoria: "eletronico" | "livro" | "roupa";
};

const usuario: Usuario = {
  id: 1,
  nome: "João",
  email: "joao@email.com",
  status: "ativo",
};

const produto: Produto = {
  nome: "Teclado",
  preco: 199.9,
  categoria: "eletronico",
};

function registrarCompra(usuario: Usuario, produto: Produto): void {
  console.log(
    `Usuário ${usuario.nome} comprou ${produto.nome} por R$${produto.preco.toFixed(2)}.`
  );
}

registrarCompra(usuario, produto);

//aqui, criamos um sistema de compra aonde um usuário pode comprar um produto. defini os tipos Usuario e  Produto para garantir que os dados estejam estruturados corretamente
//a função registrarCompra recebe um usuário e um produto, e exibe uma mensagem confirmando a compra
