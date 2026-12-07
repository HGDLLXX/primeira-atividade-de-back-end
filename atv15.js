// Dados da compra
let precoUnitario = 120;
let quantidade = 3;
let estoque = 10;
let percentualDesconto = 0.10;
let frete = 25;
let saldo = 400;

// Dados do cliente
let autenticado = true;
let bloqueado = false;
let premium = false;
let enderecoValido = true;
let pagamentoAutorizado = true;

let subtotal = precoUnitario*quantidade;
let valorDesconto = subtotal*percentualDesconto;
let subtotalComDesconto = subtotal -valorDesconto;
let totalComFrete = subtotalComDesconto +frete;
let totalSemFrete = subtotalComDesconto;
let freteGratis = subtotalComDesconto >= 300 || premium;
let valorFinal = subtotalComDesconto +(freteGratis ? 0 : frete);
let pedidoFinalizado =
    autenticado &&
    !bloqueado &&
    quantidade > 0 &&
    quantidade <= estoque &&
    enderecoValido &&
    pagamentoAutorizado &&
    saldo >= valorFinal;

console.log("Subtotal: ", subtotal);
console.log("Desconto: ", valorDesconto);
console.log("Subtotal com desconto: ", subtotalComDesconto);
console.log("Total com frete: ", totalComFrete);
console.log("Total sem frete: ", totalSemFrete);
console.log("Frete grátis:", freteGratis);
console.log("Valor final: ", valorFinal);
console.log("Pedido finalizado:", pedidoFinalizado);