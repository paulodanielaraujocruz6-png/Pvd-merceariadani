let produtos = JSON.parse(
localStorage.getItem("produtos") || "[]"
);

let carrinho = [];

function salvarProdutos() {
localStorage.setItem("produtos", JSON.stringify(produtos));
}

function cadastrarProduto() {
const codigo = document.getElementById("novoCodigo").value.trim();
const nome = document.getElementById("novoNome").value.trim();
const preco = Number(document.getElementById("novoPreco").value);

if (!codigo || !nome || !Number.isFinite(preco) || preco <= 0) {
alert("Preencha os dados corretamente!");
return;
}

if (produtos.some(p => p.codigo === codigo)) {
alert("Código já cadastrado!");
return;
}

produtos.push({codigo, nome, preco});
salvarProdutos();
mostrarProdutos();

document.getElementById("novoCodigo").value = "";
document.getElementById("novoNome").value = "";
document.getElementById("novoPreco").value = "";
}

function biparProduto() {
const campo = document.getElementById("codigo");
const codigo = campo.value.trim();

if (!codigo) return;

const produto = produtos.find(p => p.codigo === codigo);

if (!produto) {
document.getElementById("mensagem").textContent =
"Produto não cadastrado!";
campo.value = "";
campo.focus();
return;
}

const item = carrinho.find(p => p.codigo === codigo);

if (item) {
item.quantidade++;
} else {
carrinho.push({...produto, quantidade: 1});
}

campo.value = "";
mostrarCarrinho();
campo.focus();
}

function mostrarCarrinho() {
const lista = document.getElementById("lista");
lista.innerHTML = "";

let total = 0;

carrinho.forEach((produto, indice) => {
total += produto.preco * produto.quantidade;

lista.innerHTML += `
<tr>
<td>${produto.nome}</td>
<td>R$ ${produto.preco.toFixed(2)}</td>
<td>${produto.quantidade}</td>
<td>
<button class="remover"
onclick="removerProduto(${indice})">X</button>
</td>
</tr>`;
});

document.getElementById("total").textContent =
total.toFixed(2).replace(".", ",");
}

function removerProduto(indice) {
carrinho.splice(indice, 1);
mostrarCarrinho();
}

function mostrarProdutos() {
document.getElementById("produtos").innerHTML =
produtos.map(p =>
`<p>${p.nome} — R$ ${p.preco.toFixed(2)}</p>`
).join("");
}

function finalizarVenda() {
if (carrinho.length === 0) {
alert("Carrinho vazio!");
return;
}

const total = carrinho.reduce(
(soma, p) => soma + p.preco * p.quantidade, 0
);

alert("Venda registrada! Total: R$ " + total.toFixed(2));

carrinho = [];
mostrarCarrinho();
}

document.getElementById("codigo").addEventListener("keydown", event => {
if (event.key === "Enter") {
event.preventDefault();
biparProduto();
}
});

mostrarProdutos();
mostrarCarrinho();
