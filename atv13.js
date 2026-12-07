let cupomInformado = "FULLSTACK20";
let valorCompra = 200;
let cupomAtivo = true;
let jaUtilizou = false;
let podeUsarCupom;
let desconto;
let valorFinal;
podeUsarCupom = cupomInformado === "FULLSTACK20" &&
    valorCompra >= 150 &&
    cupomAtivo &&
    !jaUtilizou;
desconto = valorCompra * 0.20;
valorFinal = podeUsarCupom ? valorCompra - desconto : valorCompra;
console.log("Cupom válido:", podeUsarCupom);
console.log("Valor do desconto: R$", podeUsarCupom ? desconto : 0);
console.log("Valor final da compra: R$", valorFinal);