let vendas = [];

function cadastrar() {

let nomeVendedor = document.getElementById("nomeVendedor").value
let valorVenda = parseFloat(document.getElementById("valorVenda").value)
let dataVenda = document.getElementById("dataVenda").value

if (nomeVendedor && valorVenda && dataVenda) {

let desconto = 0.1
let valorComDesconto = valorVenda*(1-desconto)

let venda = {

id: vendas.length + 1,
nomeVendedor: nomeVendedor,
valorVenda: valorVenda,
desconto: desconto,
valorComDesconto: valorComDesconto.toFixed(2),
dataVenda: dataVenda

}

vendas.push(venda)

document.getElementById("formVenda").reset()

exibirVendas()

} else {

alert("Insira todos os campos")

}

}

function exibirVendas() {

let corpoTabela = document.getElementById("corpoTabela");

corpoTabela.innerHTML = "";

for (let venda of vendas) {

let novaLinha = corpoTabela.insertRow();

let idCell = novaLinha.insertCell();
//cria nova linha
let nomeVendedorCell = novaLinha.insertCell();
//nome do vendedor
let valorVendaCell = novaLinha.insertCell();
//valor da venda
let descontoCell = novaLinha.insertCell();
//quantidade de desconto da venda
let valorComDescontoCell = novaLinha.insertCell();
//valor com o desconto na venda
let dataVendaCell = novaLinha.insertCell();
//data da venda
let acoesCell = novaLinha.insertCell();
//ações para editar/excluir a venda (pondendo ser adicionado um botão de edição de venda)

idCell.textContent = venda.id;
nomeVendedorCell.textContent = venda.nomeVendedor;
valorVendaCell.textContent = venda.valorVenda.toFixed(2);
descontoCell.textContent = (venda.desconto * 100).toFixed(0) + "%";
valorComDescontoCell.textContent = venda.valorComDesconto;
dataVendaCell.textContent = venda.dataVenda;
acoesCell.innerHTML = `<button onclick="removerVenda(${venda.id})">Remover</button>`;

}

}
//função para apagar tudo
function limparCampos() {

if (vendas.length > 0) {

vendas = []

exibirVendas()

} else {

alert("Não existe venda para limpar!")

}

}
//função para excluir campos - sempre vai excluir o ultimo item
function removerUltimoElemento() {

if (vendas.length > 0) {

vendas.pop()

exibirVendas()

} else {

alert("Não existe venda para remover!")

}

}
//função para apagar uma venda a escolha do usuario
function removerVenda(id) {

vendas = vendas.filter(venda => venda.id !== id)

exibirVendas()

}