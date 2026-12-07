const leitor = require("prompt-sync")();

const media = leitor("Digite a média: ");
const frequencia = leitor("digite a frequência (%): ");

if (media >= 7 && frequencia >= 75)
    console.log("Aprovado!");
else {
    console.log("Você foi reprovado")
    console.log("Procure o professor");
}

/* OPERADOR TERNARIO boolean ? valor_se_verdadeiro : valor_se_falso
// const situacao = media >= 7 ? "Aprovado" : "Reprovado";
console.log(media >= 7 ? "Aprovado" : "Reprovado\nProcure o professor");
*/

/* const valorDaCompra = Number(leitor("valor da compra: = R$ "));
let desconto;
if (valorDaCompra <= 0) 
    console.log("não volte mais aqui");
else {
if (valorDaCompra >= 500)
    desconto = 15;
else if (valorDaCompra >= 200)
    desconto = 10;
else if (valorDaCompra >= 100)
    desconto = 5;
else
    desconto = 0;


const valorFinal = valorDaCompra - valorDaCompra * desconto / 100;
console.log(`Desconto: ${desconto}%\nValor final: R$ ${valorFinal.toFixed(2)} reais.`);
} */

console.log("BEM VINDO Á PADOKA MÁGIKA");
console.log("Escolha um lanchinho:n1 - Pão de Queijo \n2 - Cuasõ\n3 - Pão na Chapa");

const opcao = leitor("Escolha o número do lanchinho:" )

switch (opcao) {
    case "1":
            console.log("Saindo um Pão de Queijo");
    break;
    case "2":
            console.log("Cuasõn");
    break;
    case "3":
            console.log("OH JAMES, EU QUERO UMA SALADA DE FRUTAS!");
    break;
    default:
            console.log("A gente não tem isso no cardápio :(");
}