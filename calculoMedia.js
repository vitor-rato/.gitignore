const leitor = require("prompt-sync")();

let somaDasNotas = 0;
let quantidade = 0;
let notaAtual = -1;
let temNotaBaixa = false;
let notaValida = false;

/* PROCESSAMENTO DE DADOS */
notaAtual = Number(leitor("Digite a nota(ou -1 para sair): "));
notaValida = !(notaAtual < -1 || notaAtual > 10);

while (!notaValida) {
    console.log(`Nota ${notaAtual} não é uma nota válida`);
    notaAtual = Number(leitor("Digite a nota (ou -1 para sair): "));
    notaValida = !(notaAtual < -1 || notaAtual > 10);
}
while (notaAtual !== -1) {
    somaDasNotas += notaAtual; // somaDasNotas = somaDasNotas + notaAtual
    quantidade++; // quantidade = quantidade + 1
    if (notaAtual < 5) temNotaBaixa = true;

    // TODO: Precisa validar essa nota do loop como foi feito lá em cima;
    notaAtual = Number(leitor("Digite a nota (ou -1 para sair) : "));
}
const media = somaDasNotas / quantidade;

/* SAÍDA */ 
console.log(`${quantidade} notas, média: ${media}`);
if (temNotaBaixa) console.log("Atenção: existem notas abaixo de 5.");